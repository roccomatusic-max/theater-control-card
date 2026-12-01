/*
 * The Home Assistant side of Theater Control: one script, one automation and one helper.
 * The card creates and updates them itself (Settings, System, Set up), so there is no file to upload.
 */
export const PARTS_VERSION = 1;
export const SCRIPT_ID = 'theater_control_scene';
export const AUTO_ID = 'theater_control_follow';
export const SCENE_TEXT = 'input_text.theater_scene';
const NOTE = `Managed by Theater Control (parts v${PARTS_VERSION}). Changes made here are replaced on the next update.`;

const tmpl = (v) => ({ condition: 'template', value_template: v });
const lightOn = (extra = {}) => ({
  action: 'light.turn_on',
  target: { entity_id: '{{ repeat.item.entity_id }}' },
  data: { brightness_pct: '{{ repeat.item.brightness_pct | int }}', transition: '{{ fade | int(2) }}', ...extra },
});

export function buildScript() {
  return {
    alias: 'Theater Control: run a scene',
    description: NOTE,
    icon: 'mdi:theater',
    mode: 'restart',
    sequence: [
      { if: [tmpl("{{ projector == 'on' }}")], then: [{ action: 'media_player.turn_on', target: { entity_id: '{{ projector_id }}' } }] },
      { if: [tmpl("{{ receiver == 'on' }}")], then: [{ action: 'media_player.turn_on', target: { entity_id: '{{ receiver_id }}' } }, { delay: { seconds: 5 } }] },
      { if: [tmpl("{{ receiver != 'off' and (source | default('')) != '' }}")], then: [{ action: 'media_player.select_source', target: { entity_id: '{{ receiver_id }}' }, data: { source: '{{ source }}' } }] },
      { if: [tmpl("{{ player == 'pause' }}")], then: [{ action: 'media_player.media_pause', target: { entity_id: '{{ player_id }}' } }] },
      {
        repeat: {
          for_each: '{{ lights | default([]) }}',
          sequence: [
            {
              choose: [
                { conditions: [tmpl('{{ repeat.item.brightness_pct | int(0) == 0 }}')], sequence: [{ action: 'light.turn_off', target: { entity_id: '{{ repeat.item.entity_id }}' }, data: { transition: '{{ fade | int(2) }}' } }] },
                { conditions: [tmpl('{{ repeat.item.kelvin is defined }}')], sequence: [lightOn({ color_temp_kelvin: '{{ repeat.item.kelvin | int }}' })] },
                { conditions: [tmpl('{{ repeat.item.hs is defined }}')], sequence: [lightOn({ hs_color: '{{ repeat.item.hs }}' })] },
              ],
              default: [lightOn()],
            },
          ],
        },
      },
      { if: [tmpl("{{ receiver == 'off' }}")], then: [{ action: 'media_player.turn_off', target: { entity_id: '{{ receiver_id }}' } }] },
      { if: [tmpl("{{ projector == 'off' }}")], then: [{ action: 'media_player.turn_off', target: { entity_id: '{{ projector_id }}' } }] },
      { action: 'input_text.set_value', target: { entity_id: SCENE_TEXT }, data: { value: '{{ scene_name }}' } },
    ],
  };
}

const lights = (ids, pct, fade) =>
  !ids.length ? [] : pct > 0 ? [{ action: 'light.turn_on', target: { entity_id: ids }, data: { brightness_pct: pct, transition: fade } }] : [{ action: 'light.turn_off', target: { entity_id: ids }, data: { transition: fade } }];

/* Built from the saved settings, so it always names the real devices. */
export function buildAutomation(st) {
  const L = st.lighting;
  const F = L.follow;
  const ceil = [...L.columns.left, ...L.columns.center, ...L.columns.right];
  const sconces = [...L.wall, ...L.entry];
  return {
    id: AUTO_ID,
    alias: 'Theater Control: lights follow the movie',
    description: NOTE,
    mode: 'restart',
    triggers: [
      { trigger: 'state', entity_id: st.entities.player, to: 'playing', id: 'play' },
      { trigger: 'state', entity_id: st.entities.player, to: 'paused', for: { seconds: 1 }, id: 'pause' },
    ],
    conditions: [{ condition: 'state', entity_id: st.entities.receiver, state: 'on' }],
    actions: [
      {
        choose: [
          { conditions: [{ condition: 'trigger', id: 'play' }], sequence: [...lights(ceil, 0, F.fade), ...lights(sconces, F.play, F.fade)] },
          { conditions: [{ condition: 'trigger', id: 'pause' }], sequence: [...lights(ceil, F.pauseCeiling, F.fade), ...lights(sconces, F.pause, F.fade)] },
        ],
      },
    ],
  };
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export const isAdmin = (hass) => !hass.user || hass.user.is_admin !== false;
export const followEntity = (hass) => Object.keys(hass.states).find((id) => id.startsWith('automation.') && hass.states[id].attributes.id === AUTO_ID);
export const hasScript = (hass) => !!hass.states[`script.${SCRIPT_ID}`];
export const hasOldYaml = (hass) => !!hass.states['script.theater_movie_night'];

/* What is installed, compared with what this version of the card expects. */
export async function partsStatus(hass, st) {
  const want = { script: buildScript(), auto: buildAutomation(st) };
  const get = async (path) => {
    try {
      return await hass.callApi('GET', path);
    } catch (_) {
      return null;
    }
  };
  const [script, auto] = await Promise.all([get(`config/script/config/${SCRIPT_ID}`), get(`config/automation/config/${AUTO_ID}`)]);
  const pieces = [
    { key: 'script', name: 'Scene runner', state: !script || !hasScript(hass) ? 'missing' : same(script, want.script) ? 'ok' : 'old' },
    { key: 'auto', name: 'Follow the movie rule', state: !auto ? 'missing' : same(auto, want.auto) ? 'ok' : 'old' },
    { key: 'text', name: 'Running-scene memory', state: hass.states[SCENE_TEXT] ? 'ok' : 'missing' },
  ];
  const overall = pieces.every((p) => p.state === 'ok') ? 'ok' : pieces.every((p) => p.state === 'missing') ? 'none' : pieces.some((p) => p.state === 'missing') ? 'repair' : 'update';
  return { pieces, overall };
}

export async function installParts(hass, st) {
  const done = [];
  const failed = [];
  const step = async (name, fn) => {
    try {
      await fn();
      done.push(name);
    } catch (e) {
      failed.push(`${name}: ${(e && (e.body?.message || e.message)) || 'refused'}`);
    }
  };
  await step('Scene runner', () => hass.callApi('POST', `config/script/config/${SCRIPT_ID}`, buildScript()));
  await step('Follow the movie rule', () => hass.callApi('POST', `config/automation/config/${AUTO_ID}`, buildAutomation(st)));
  if (!hass.states[SCENE_TEXT]) await step('Running-scene memory', () => hass.callWS({ type: 'input_text/create', name: 'Theater scene', min: 0, max: 40, icon: 'mdi:theater' }));
  return { done, failed };
}
