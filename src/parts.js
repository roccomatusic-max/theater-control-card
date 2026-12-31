/*
 * The Home Assistant side of Theater Control: a few scripts, two automations and four helpers.
 * The card creates and updates them itself (Settings, System, Set up), so there is no file to upload.
 */
import { sceneVars, allPlayers } from './settings-model.js';
import { sceneCalls, callFor } from './devices.js';
import { MSG, REPLY, SHARED, sharedOptions } from './notes.js';

export const PARTS_VERSION = 2;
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
  const glow = (L.glow || []).filter(Boolean);
  const on = (pct, fade, more = {}) => (!glow.length ? [] : [{ action: 'light.turn_on', target: { entity_id: glow }, data: { brightness_pct: pct, transition: fade, ...more } }]);
  const glowPlay = !glow.length ? [] : L.glowPlay === 'bias' ? on(L.glowBias, F.fade, { color_temp_kelvin: 6500 }) : [{ action: 'light.turn_off', target: { entity_id: glow }, data: { transition: F.fade } }];
  return {
    id: AUTO_ID,
    alias: 'Theater Control: lights follow the movie',
    description: NOTE,
    mode: 'restart',
    triggers: playerIds(st).length
      ? [
          { trigger: 'state', entity_id: playerIds(st), to: 'playing', id: 'play' },
          { trigger: 'state', entity_id: playerIds(st), to: 'paused', for: { seconds: 1 }, id: 'pause' },
          ...(glow.length && L.glowEnd ? [{ trigger: 'state', entity_id: playerIds(st), from: 'playing', to: ['idle', 'standby', 'off'], for: { seconds: 3 }, id: 'end' }] : []),
        ]
      : [{ trigger: 'event', event_type: 'theater_control_no_player_chosen' }],
    conditions: st.entities.receiver ? [{ condition: 'state', entity_id: st.entities.receiver, state: 'on' }] : [],
    actions: [
      {
        choose: [
          { conditions: [{ condition: 'trigger', id: 'play' }], sequence: [...lights(ceil, 0, F.fade), ...lights(sconces, F.play, F.fade), ...glowPlay] },
          { conditions: [{ condition: 'trigger', id: 'pause' }], sequence: [...lights(ceil, F.pauseCeiling, F.fade), ...lights(sconces, F.pause, F.fade), ...on(L.glowPause, F.fade)] },
          { conditions: [{ condition: 'trigger', id: 'end' }], sequence: on(L.glowPause, 30) },
        ],
      },
    ],
  };
}

/* ---------- shortcuts, messages and alerts ---------- */
export const EXTRA_ID = 'theater_control_extras';
/* Showtime is one date-and-time helper. Its seconds carry which scene to start, so no second helper is needed. */
export const SHOW = 'input_datetime.theater_showtime';
const DO = 'theater_do_';
const KEY = 'theater_key_';
const ent = (id) => ({ entity_id: id });
const allSconces = (st) => [...st.lighting.wall, ...st.lighting.entry];
const allCeiling = (st) => [...st.lighting.columns.left, ...st.lighting.columns.center, ...st.lighting.columns.right];
const lightsUp = (st) => [...lights(allCeiling(st), st.lighting.follow.pauseCeiling, 2), ...lights(allSconces(st), st.lighting.follow.pause, 2)];
const vol = (st, dir) => !st.entities.receiver ? [] : [{ repeat: { count: 4, sequence: [{ action: `media_player.volume_${dir}`, target: ent(st.entities.receiver) }] } }];
const runScene = (st, id) => {
  const sc = st.scenes.find((x) => x.id === id);
  return sc ? [{ action: `script.${SCRIPT_ID}`, data: sceneVars(sc, st) }, ...sceneCalls(sc, st).map(asAction)] : [];
};
const asAction = (c) => {
  const { entity_id, ...data } = c.data;
  return { action: `${c.domain}.${c.service}`, target: { entity_id }, ...(Object.keys(data).length ? { data } : {}) };
};
const playerIds = (st) => allPlayers(st).map((p) => p.entity).filter(Boolean);
const toggles = (st) => st.devices.extra.filter((d) => ['switch', 'light', 'fan', 'media', 'tv', 'other'].includes(d.kind));
/* One vocabulary for "what a press does", shared by the wall button, tags and phone buttons. */
export const DO_OPTIONS = (st) => [
  ['playpause', 'Play or pause'],
  ['lights', 'Lights up'],
  ['volup', 'Volume up'],
  ['voldown', 'Volume down'],
  ...st.scenes.map((x) => [`scene:${x.id}`, x.name]),
  ...toggles(st).map((d) => [`toggle:${d.id}`, `Switch ${d.name}`]),
  ['none', 'Nothing'],
];
const seqFor = (st, key) =>
  key === 'playpause' ? (st.entities.player ? [{ action: 'media_player.media_play_pause', target: ent(st.entities.player) }] : [])
  : key === 'lights' ? lightsUp(st)
  : key === 'volup' ? vol(st, 'up')
  : key === 'voldown' ? vol(st, 'down')
  : key && key.startsWith('scene:') ? runScene(st, key.slice(6))
  : key && key.startsWith('toggle:') ? st.devices.extra.filter((d) => d.id === key.slice(7)).map((d) => asAction(callFor(d, 'toggle')))
  : [];

export function buildScripts(st) {
  const out = {};
  const mk = (id, alias, icon, sequence) => (out[id] = { alias, description: NOTE, icon, mode: 'single', sequence });
  st.scenes.forEach((sc) => mk(`${DO}${sc.id}`, `Theater: ${sc.name}`, 'mdi:theater', runScene(st, sc.id)));
  mk(`${KEY}pause`, 'Theater: Play or pause', 'mdi:play-pause', seqFor(st, 'playpause'));
  mk(`${KEY}volume_up`, 'Theater: Volume up', 'mdi:volume-plus', seqFor(st, 'volup'));
  mk(`${KEY}volume_down`, 'Theater: Volume down', 'mdi:volume-minus', seqFor(st, 'voldown'));
  mk(`${KEY}lights_up`, 'Theater: Lights up', 'mdi:lightbulb-on', seqFor(st, 'lights'));
  return out;
}

const NOW_ACTIONS = [
  ['TCC_PAUSE', 'Pause', 'playpause'],
  ['TCC_VOLDN', 'Vol -', 'voldown'],
  ['TCC_VOLUP', 'Vol +', 'volup'],
  ['TCC_LIGHTS', 'Lights up', 'lights'],
];
const say = (list, message, data, title = 'Theater') => list.map((svc) => ({ action: `notify.${svc}`, data: { title, message, ...(data ? { data } : {}) } }));
const on = (id, sequence) => ({ conditions: [{ condition: 'trigger', id }], sequence });
export const personPhone = (hass, person) => {
  const src = hass.states[person] && hass.states[person].attributes.source;
  const svc = src ? `mobile_app_${src.split('.')[1]}` : '';
  return svc && hass.services && hass.services.notify && hass.services.notify[svc] ? svc : '';
};

export function buildExtras(st, hass) {
  const M = st.messages;
  const SC = st.shortcuts;
  const E = st.entities;
  const ph = M.phones;
  const msg = '(trigger.to_state.state | from_json)';
  const isJson = tmpl("{{ trigger.to_state is not none and trigger.to_state.state[:1] == '{' }}");
  const triggers = [
    { trigger: 'state', entity_id: MSG, id: 'msg' },
    { trigger: 'state', entity_id: REPLY, id: 'reply' },
    ...NOW_ACTIONS.map(([a]) => ({ trigger: 'event', event_type: 'mobile_app_notification_action', event_data: { action: a }, id: a })),
    { trigger: 'event', event_type: 'mobile_app_notification_action', event_data: { action: 'TCC_OFF' }, id: 'TCC_OFF' },
    ...M.houseReplies.map((_, i) => ({ trigger: 'event', event_type: 'mobile_app_notification_action', event_data: { action: `TCC_R${i}` }, id: `TCC_R${i}` })),
  ];
  const choose = [
    on('msg', [
      { condition: 'and', conditions: [isJson] },
      {
        choose: [
          { conditions: [tmpl(`{{ ${msg}.a == 'pause' }}`)], sequence: [...(E.player ? [{ action: 'media_player.media_pause', target: ent(E.player) }] : []), ...lightsUp(st)] },
          ...(M.tts && M.theaterSpeaker
            ? [{
                conditions: [tmpl(`{{ ${msg}.a == 'speak' and (${M.dnd ? 'false' : 'true'} or not is_state('${E.player}', 'playing') or ${msg}.t in ${JSON.stringify(M.allow)}) }}`)],
                sequence: [{ action: 'tts.speak', target: ent(M.tts), data: { media_player_entity_id: M.theaterSpeaker, message: `{{ ${msg}.t }}` } }],
              }]
            : []),
        ],
      },
    ]),
    on('reply', [
      { condition: 'and', conditions: [isJson, tmpl(`{{ ${msg}.h is not defined }}`)] },
      ...(M.notifyAnswers ? say(ph, `{{ ${msg}.t }}`, { tag: 'tcc-answer' }, 'Answer from the theater') : []),
    ]),
    ...NOW_ACTIONS.map(([a, , key]) => on(a, seqFor(st, key))),
    on('TCC_OFF', runScene(st, 'off')),
    ...M.houseReplies.map((t, i) => on(`TCC_R${i}`, [{ action: 'input_text.set_value', target: ent(REPLY), data: { value: `{{ {"h": 1, "t": ${JSON.stringify(t)}, "n": now().timestamp() | int} | to_json }}` } }])),
  ];
  SC.tags.forEach((t, i) => {
    triggers.push({ trigger: 'tag', tag_id: t.tag, id: `tag${i}` });
    const first = st.scenes.find((x) => x.id === t.first);
    choose.push(on(`tag${i}`, [{ if: [tmpl(`{{ is_state('${SCENE_TEXT}', ${JSON.stringify(first ? first.name : '')}) }}`)], then: runScene(st, t.second), else: runScene(st, t.first) }]));
  });
  if (SC.nowPlaying && ph.length && E.player) {
    triggers.push({ trigger: 'state', entity_id: E.player, to: 'playing', for: { seconds: 20 }, id: 'play' }, { trigger: 'state', entity_id: E.player, from: 'playing', for: { minutes: 2 }, id: 'stop' });
    choose.push(
      on('play', [...(E.receiver ? [{ condition: 'state', entity_id: E.receiver, state: 'on' }] : []), ...say(ph, `{{ state_attr('${E.player}', 'media_title') or 'Playing' }}`, { tag: 'tcc-now', actions: NOW_ACTIONS.map(([action, title]) => ({ action, title })) })]),
      on('stop', say(ph, 'clear_notification', { tag: 'tcc-now' }))
    );
  }
  if (SC.live && ph.length && E.player) {
    const p = E.player;
    const title = `state_attr('${p}', 'media_title') or 'Playing'`;
    const dur = `(state_attr('${p}', 'media_duration') or 0)`;
    const pos = `(state_attr('${p}', 'media_position') or 0)`;
    const base = { tag: 'tcc-live', live_update: true, notification_icon: 'mdi:theater', notification_icon_color: '#B0263F', progress_bar_color: '#FFB866', ...(SC.liveUrl ? { url: SC.liveUrl } : {}) };
    const bar = { progress: `{{ ${pos} | int }}`, progress_max: `{{ ${dur} | int }}` };
    const playing = [
      { condition: 'state', entity_id: p, state: 'playing' },
      {
        choose: [
          {
            conditions: [tmpl(`{{ ${dur} | int > 0 }}`)],
            sequence: say(ph, `{{ ${title} }}`, { ...base, ...bar, critical_text: 'Playing', chronometer: true, when: `{{ (as_timestamp(state_attr('${p}', 'media_position_updated_at'), as_timestamp(now())) + ${dur} - ${pos}) | int }}` }),
          },
        ],
        default: say(ph, `{{ ${title} }}`, { ...base, critical_text: 'Playing' }),
      },
    ];
    triggers.push(
      { trigger: 'state', entity_id: p, to: 'playing', for: { seconds: 3 }, id: 'live_on' },
      { trigger: 'state', entity_id: p, attribute: 'media_title', id: 'live_on' },
      { trigger: 'state', entity_id: p, to: 'paused', for: { seconds: 2 }, id: 'live_pause' },
      { trigger: 'state', entity_id: p, to: ['idle', 'standby', 'off', 'unavailable'], for: { seconds: 20 }, id: 'live_off' }
    );
    choose.push(
      on('live_on', playing),
      on('live_pause', say(ph, `Paused: {{ ${title} }}`, { ...base, ...bar, critical_text: 'Paused', silent: true })),
      on('live_off', say(ph, 'clear_notification', { tag: 'tcc-live' }))
    );
  }
  if (SC.leave && E.projector) {
    SC.people.forEach((p, i) => {
      const svc = personPhone(hass, p);
      if (!svc) return;
      triggers.push({ trigger: 'state', entity_id: p, from: 'home', id: `leave${i}` });
      choose.push(on(`leave${i}`, [{ condition: 'state', entity_id: E.projector, state: 'on' }, ...say([svc], 'You left home and the projector is still running.', { tag: 'tcc-left', actions: [{ action: 'TCC_OFF', title: 'Turn it all off' }, { action: 'TCC_KEEP', title: 'Leave it' }] }, 'The theater is still on')]));
    });
  }
  if (st.health.alert && ph.length) {
    const watch = [E.projector, E.receiver, E.player, E.music, ...st.basement.rooms.map((r) => r.zone)].filter((id) => id && hass.states[id]);
    if (watch.length) {
      triggers.push({ trigger: 'state', entity_id: watch, to: 'unavailable', for: { minutes: st.health.wait }, id: 'down' });
      choose.push(on('down', say(ph, `No answer for ${st.health.wait} minutes. Open Settings, System, Health to see more.`, { tag: 'tcc-down' }, '{{ trigger.to_state.name }} stopped answering')));
    }
  }
  triggers.push({ trigger: 'time', at: SHOW, id: 'show' });
  choose.push(on('show', [{ choose: st.scenes.map((sc, i) => ({ conditions: [tmpl(`{{ (state_attr('${SHOW}', 'timestamp') | int(0)) % 60 == ${i} }}`)], sequence: runScene(st, sc.id) })) }]));
  /* A door or motion sensor marked to pause the movie, and sensors with a warning level. */
  const pausers = st.devices.extra.filter((d) => d.kind === 'binary' && d.pause).flatMap((d) => d.ids);
  if (pausers.length && playerIds(st).length) {
    triggers.push({ trigger: 'state', entity_id: pausers, to: 'on', id: 'door' });
    choose.push(on('door', [{ action: 'media_player.media_pause', target: { entity_id: playerIds(st) } }]));
  }
  st.devices.extra.filter((d) => d.kind === 'sensor' && d.warn !== undefined && d.warn !== '' && ph.length).forEach((d, i) => {
    triggers.push({ trigger: 'numeric_state', entity_id: d.ids, above: Number(d.warn), id: `warn${i}` });
    choose.push(on(`warn${i}`, say(ph, `Now {{ trigger.to_state.state }}{{ trigger.to_state.attributes.unit_of_measurement | default('') }}. The warning level is ${d.warn}.`, { tag: `tcc-warn${i}` }, `${d.name} is high`)));
  });
  const B = SC.button;
  if (B.entity) {
    const kind = "(trigger.to_state.attributes.event_type | default('') | lower)";
    triggers.push({ trigger: 'state', entity_id: B.entity, id: 'btn' });
    choose.push(
      on('btn', [
        { condition: 'and', conditions: [tmpl("{{ trigger.to_state is not none and trigger.to_state.state not in ['unavailable', 'unknown'] and trigger.from_state is not none and trigger.from_state.state != 'unavailable' }}")] },
        {
          choose: [
            { conditions: [tmpl(`{{ 'double' in ${kind} or 'twice' in ${kind} }}`)], sequence: seqFor(st, B.twice) },
            { conditions: [tmpl(`{{ 'long' in ${kind} or 'hold' in ${kind} }}`)], sequence: seqFor(st, B.hold) },
          ],
          default: seqFor(st, B.once),
        },
      ])
    );
  }
  return { id: EXTRA_ID, alias: 'Theater Control: messages, shortcuts and alerts', description: NOTE, mode: 'queued', max: 10, triggers, conditions: [], actions: [{ choose }] };
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sameSet = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const staleScripts = (hass, want) => Object.keys(hass.states).filter((id) => id.startsWith(`script.${DO}`) && !want[id.slice(7)]).map((id) => id.slice(7));
const HELPERS = [MSG, REPLY, SHARED, SHOW];
export const hasMessages = (hass) => HELPERS.every((id) => hass.states[id]);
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
  const scripts = buildScripts(st);
  const ids = Object.keys(scripts);
  const [script, auto, extras, ...mine] = await Promise.all([get(`config/script/config/${SCRIPT_ID}`), get(`config/automation/config/${AUTO_ID}`), get(`config/automation/config/${EXTRA_ID}`), ...ids.map((id) => get(`config/script/config/${id}`))]);
  const gone = mine.filter((x) => !x).length;
  const shared = hass.states[SHARED];
  const pieces = [
    { key: 'script', name: 'Scene runner', state: !script || !hasScript(hass) ? 'missing' : same(script, want.script) ? 'ok' : 'old' },
    { key: 'auto', name: 'Follow the movie rule', state: !auto ? 'missing' : same(auto, want.auto) ? 'ok' : 'old' },
    { key: 'text', name: 'Running-scene memory', state: hass.states[SCENE_TEXT] ? 'ok' : 'missing' },
    { key: 'keys', name: 'Shortcut scripts', state: gone === ids.length ? 'missing' : gone || staleScripts(hass, scripts).length || mine.some((x, i) => x && !same(x, scripts[ids[i]])) ? 'old' : 'ok' },
    { key: 'extras', name: 'Messages, shortcuts and alerts rule', state: !extras ? 'missing' : same(extras, buildExtras(st, hass)) ? 'ok' : 'old' },
    { key: 'notes', name: 'Message helpers', state: !hasMessages(hass) ? 'missing' : sameSet(shared.attributes.options || [], sharedOptions(st)) ? 'ok' : 'old' },
  ];
  const core = pieces.slice(0, 3);
  const overall = pieces.every((p) => p.state === 'ok') ? 'ok' : pieces.every((p) => p.state === 'missing') ? 'none' : core.some((p) => p.state === 'missing') ? 'repair' : 'update';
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
  const scripts = buildScripts(st);
  for (const id of Object.keys(scripts)) await step(scripts[id].alias, () => hass.callApi('POST', `config/script/config/${id}`, scripts[id]));
  for (const id of staleScripts(hass, scripts)) await step(`Remove ${id}`, () => hass.callApi('DELETE', `config/script/config/${id}`));
  if (!hass.states[MSG]) await step('Message helper', () => hass.callWS({ type: 'input_text/create', name: 'Theater message', min: 0, max: 255, icon: 'mdi:message-text' }));
  if (!hass.states[REPLY]) await step('Answer helper', () => hass.callWS({ type: 'input_text/create', name: 'Theater reply', min: 0, max: 255, icon: 'mdi:message-reply-text' }));
  if (!hass.states[SHOW]) await step('Showtime helper', () => hass.callWS({ type: 'input_datetime/create', name: 'Theater showtime', has_date: true, has_time: true, icon: 'mdi:movie-open-play' }));
  const options = sharedOptions(st);
  if (!hass.states[SHARED]) await step('Shared message list', () => hass.callWS({ type: 'input_select/create', name: 'Theater messages', options, icon: 'mdi:format-list-bulleted' }));
  else if (!sameSet(hass.states[SHARED].attributes.options || [], options)) await step('Shared message list', () => hass.callService('input_select', 'set_options', { entity_id: SHARED, options }));
  await step('Messages, shortcuts and alerts rule', () => hass.callApi('POST', `config/automation/config/${EXTRA_ID}`, buildExtras(st, hass)));
  return { done, failed };
}
