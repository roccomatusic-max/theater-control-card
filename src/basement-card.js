import { html, nothing } from 'lit';
import { TcBase } from './base.js';
import { icons } from './icons.js';
import { styles } from './styles.js';
import { extra } from './extra.js';
import { extrasPill, extrasSheet, tileCss } from './tiles.js';
import { devicesAt, setPower } from './devices.js';
import { Notes, noteCss } from './notes.js';
import './slider.js';
import { ArtLoader } from './art.js';
import { roomInputs, inputName, musicInput } from './inputs.js';

const DEFAULTS = {
  title: 'Basement',
  entities: { music: 'media_player.basement_music' },
  rooms: [
    { name: 'Kitchen', zone: 'media_player.lync_kitchen', limit: 60, sources: { Music: 'Music', Theater: 'Theater' } },
    { name: 'Dining and dry bar', zone: 'media_player.lync_dining', limit: 60, tv: { name: 'Frame TV', entity: 'media_player.frame_tv' }, sources: { Music: 'Music', TV: 'Frame TV', Theater: 'Theater' } },
    { name: 'Gym', zone: 'media_player.lync_gym', limit: 70, tv: { name: 'Gym TV', entity: 'media_player.gym_tv' }, sources: { Music: 'Music', TV: 'Gym TV', Theater: 'Theater' } },
    { name: 'Patio', zone: 'media_player.lync_patio', limit: 50, tv: { name: 'Outdoor TV', entity: 'media_player.outdoor_tv' }, sources: { Music: 'Music', TV: 'Outdoor TV', Theater: 'Theater' } },
  ],
  shortcuts: [
    { name: 'Music everywhere', detail: 'Same music in every room', script: 'script.basement_music_everywhere' },
    { name: 'Game day', detail: 'One channel on every TV, sound in every room', script: 'script.basement_game_day' },
  ],
};

class TheaterBasementCard extends TcBase {
  static properties = { ...TcBase.properties, _sheet: { state: true }, _holding: { state: true } };
  static styles = [styles, extra, noteCss, tileCss];
  static getStubConfig() {
    return {};
  }
  constructor() {
    super();
    this._notes = new Notes(this);
    this._sheet = null;
    this._holding = false;
    this._art = new ArtLoader(this);
    this.setConfig({});
  }
  setConfig(config) {
    const c = config || {};
    this._config = { ...DEFAULTS, ...c, entities: { ...DEFAULTS.entities, ...(c.entities || {}) } };
    const k = this._config;
    this._baseRooms = k.rooms.map((r) => ({ id: r.id || r.zone.split('.').pop(), ...r, tv: r.tv || null }));
    this._rooms = this._baseRooms;
    try {
      localStorage.setItem('tcc:base:basement', JSON.stringify({ rooms: this._baseRooms, entities: { music: k.entities.music } }));
    } catch (_) {}
    this._rewatch();
  }
  _rewatch() {
    const k = this._config;
    this._watched = [...(this._xtIds || []), this._legacy === false ? this._music : k.entities.music, ...this._rooms.flatMap((r) => [r.zone, r.tv && r.tv.entity]), ...k.shortcuts.map((s) => s.script).filter((id) => this._legacy !== false || (this._hass && this._hass.states[id])), 'sun.sun'].filter(Boolean);
    this._sig = [];
  }
  _settingsChanged(st) {
    this._xtIds = devicesAt(st, 'basement').flatMap((d) => d.ids);
    const B = st.saved.basement || {};
    this._rooms = (B.rooms || !st.legacy ? st.basement.rooms : this._baseRooms).filter((r) => !r.hidden);
    this._music = st.legacy ? st.saved.entities && st.saved.entities.music : st.entities.music;
    this._legacy = st.legacy;
    this._muteSkip = st.basement.muteSkip || [];
    this._B = st.basement;
    this._rewatch();
  }

  _vol(r) {
    const s = this._st(r.zone);
    const v = s && s.attributes.volume_level != null ? Math.round(s.attributes.volume_level * 100) : 0;
    return this._optGet(`v:${r.zone}`, v);
  }
  /* The audio inputs as Settings has them, over the rooms on screen. */
  _bs() {
    return { ...(this._B || {}), rooms: this._rooms };
  }
  _inputs(r) {
    return roomInputs(r, this._bs(), this._hass.states);
  }
  _src(r) {
    const s = this._st(r.zone);
    return (s && s.attributes.source) || '';
  }
  _setVol(r, v, final) {
    v = Math.min(v, r.limit || 100);
    this._optSet(`v:${r.zone}`, v);
    const send = () => this._call('media_player', 'volume_set', { entity_id: r.zone, volume_level: v / 100 });
    if (final) {
      this._flush(r.zone);
      send();
    } else this._throttle(r.zone, send, 180);
  }
  _power(r) {
    this._haptic('medium');
    const on = this._isOn(this._st(r.zone));
    if (!setPower(this._hass, r.zone, !on)) return this._say(`${r.name} cannot be switched ${on ? 'off' : 'on'} from Home Assistant. Start it from its source instead.`);
    this._expect(r.zone, (s) => this._isOn(s) === !on, r.name, () => this._power(r));
  }
  /* Each source keeps its own volume per room, so switching never jumps to a loud level. */
  _source(r, src) {
    this._haptic();
    const from = this._src(r);
    if (from === src) return;
    const mem = { ...(this._data.vol || {}) };
    const mine = { ...(mem[r.zone] || {}) };
    if (from) mine[from] = this._vol(r);
    mem[r.zone] = mine;
    this._saveData({ vol: mem });
    this._call('media_player', 'select_source', { entity_id: r.zone, source: src });
    if (mine[src] != null) this._setVol(r, mine[src], true);
    this._expect(r.zone, (s) => s.attributes.source === src, r.name, () => this._source(r, src));
  }
  _zonesOn() {
    return this._rooms.filter((r) => this._isOn(this._st(r.zone)));
  }
  _muteAll() {
    this._haptic('medium');
    const on = this._zonesOn().filter((r) => !(this._muteSkip || []).includes(r.id));
    const allMuted = on.length && on.every((r) => this._st(r.zone).attributes.is_volume_muted);
    on.forEach((r) => this._call('media_player', 'volume_mute', { entity_id: r.zone, is_volume_muted: !allMuted }));
  }
  _allOff() {
    const c = this._config;
    const ids = this._rooms.flatMap((r) => [r.zone, r.tv && r.tv.entity]).filter((id) => this._st(id));
    this._call('media_player', 'turn_off', { entity_id: ids });
    if (this._st(c.entities.music)) this._call('media_player', 'media_pause', { entity_id: c.entities.music });
    this._say('Turning the basement off');
  }
  _holdStart(e) {
    if (e.button !== undefined && e.button !== 0) return;
    this._holding = true;
    this._held = false;
    clearTimeout(this._holdTimer);
    this._holdTimer = setTimeout(() => {
      this._held = true;
      this._holding = false;
      this._haptic('heavy');
      this._allOff();
    }, 900);
  }
  _holdEnd() {
    if (!this._holding) return;
    clearTimeout(this._holdTimer);
    this._holding = false;
    if (!this._held) this._say('Hold to turn every room and TV off');
  }
  _tvText(tv) {
    const s = this._st(tv.entity);
    if (!s) return 'Not chosen';
    if (!this._up(s)) return 'Offline';
    if (!this._isOn(s)) return 'Off';
    const a = s.attributes;
    const where = a.app_name || a.source;
    if (a.media_title) return where ? `${a.media_title}, on ${where}` : a.media_title;
    return where ? `On ${where}` : 'On';
  }

  render() {
    if (!this._hass) return nothing;
    const c = this._config;
    void this._stg;
    const on = this._zonesOn();
    const allMuted = on.length > 0 && on.every((r) => this._st(r.zone).attributes.is_volume_muted);
    const missing = this._watched.filter((id) => !this._hass.states[id]).length;
    return html`
      <div class="root tab" style=${this._dim()}>
        <header class="top">
          <div class="brand">
            <h1>${c.title}</h1>
            <span class="mode">${on.length} of ${this._rooms.length} rooms playing${missing ? html`<span style="color:var(--lamp);margin-left:10px">${missing} not answering</span>` : nothing}</span>
          </div>
          <div class="top-right">
            ${extrasPill(this, 'basement')}
            <span class="clock">${this._clock()}</span>
            <button class="pill solid" aria-pressed=${allMuted} ?disabled=${!on.length} @click=${this._muteAll}>${icons.mute(20)}${allMuted ? 'Unmute all' : 'Mute all'}</button>
            <button
              class="hold ${this._holding ? 'holding' : ''}"
              aria-label="Turn every room and TV off. Press and hold."
              @pointerdown=${this._holdStart}
              @pointerup=${this._holdEnd}
              @pointerleave=${this._holdEnd}
              @pointercancel=${this._holdEnd}
              @contextmenu=${(e) => e.preventDefault()}
            >
              <svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5"></circle></svg>
              ${icons.power(22)}
            </button>
          </div>
        </header>
        <div class="col bs-left">${this._renderMusic()}
          <div class="acts">
            ${c.shortcuts.filter((s) => this._legacy !== false || this._st(s.script)).map((s) => {
              const st = this._st(s.script);
              return html`<button
                class="act"
                ?disabled=${!st}
                @click=${() => {
                  this._haptic('medium');
                  this._call('script', 'turn_on', { entity_id: s.script });
                  this._say(`Starting ${s.name}`);
                }}
              >
                <b>${s.name}</b><small>${st ? s.detail : 'Not chosen yet'}</small>
              </button>`;
            })}
          </div>
        </div>
        <section class="zones" aria-label="Rooms">${this._rooms.length ? this._rooms.map((r) => this._renderZone(r)) : html`<p class="sub" style="padding:8px 4px">No rooms yet. Open the Settings tab, go to Basement, and tap Add next to Add a room.</p>`}</section>
        ${extrasSheet(this, 'basement')} ${this._renderToast()} ${this._notes.render()}
      </div>
    `;
  }

  _renderMusic() {
    const c = this._config;
    const musicId = this._legacy === false ? this._music : this._music || c.entities.music;
    const m = this._st(musicId);
    const live = m && ['playing', 'paused'].includes(m.state) && m.attributes.media_title;
    const playing = m && m.state === 'playing';
    const pic = live && m.attributes.entity_picture;
    const url = this._art.get(pic ? (this._hass.hassUrl ? this._hass.hassUrl(pic) : pic) : '');
    const mi = musicInput(this._bs(), this._hass.states);
    const rooms = this._zonesOn()
      .filter((r) => mi && this._src(r) === mi)
      .map((r) => r.name);
    const where = rooms.length ? `Playing in ${rooms.length > 1 ? `${rooms.slice(0, -1).join(', ')} and ${rooms[rooms.length - 1]}` : rooms[0]}` : mi ? `No room is set to ${inputName(this._bs(), mi)}` : '';
    const cmd = (s) => () => {
      this._haptic();
      this._call('media_player', s, { entity_id: musicId });
    };
    return html`<section class="panel music" aria-label="Music">
      <div class="spill ${url ? 'on' : ''}" style=${url ? `background-image:url("${url}")` : ''}></div>
      <div class="scrim"></div>
      <span class="app from">Music</span>
      ${url ? html`<div class="art-box"><img class="art-sq" src=${url} alt="" /></div>` : nothing}
      <div>
        <h2 class="title">${!m ? 'No music player chosen' : live ? m.attributes.media_title : 'Nothing playing'}</h2>
        ${live && (m.attributes.media_artist || m.attributes.media_album_name) ? html`<p class="sub" style="font-size:16px;color:var(--ink)">${m.attributes.media_artist || m.attributes.media_album_name}</p>` : nothing}
        <p class="ends">${!m ? 'Choose one in the Settings tab, under Devices.' : live ? where : 'Start something in the Sonos app and it shows up here.'}</p>
      </div>
      <div class="transport" style="justify-content:flex-start;padding-top:0;gap:18px">
        <button class="round" aria-label="Previous" ?disabled=${!live} @click=${cmd('media_previous_track')}>${icons.left(26)}</button>
        <button class="round primary" style="width:68px;height:68px" aria-label=${playing ? 'Pause' : 'Play'} ?disabled=${!m} @click=${cmd('media_play_pause')}>${playing ? icons.pause(28) : icons.play(28)}</button>
        <button class="round" aria-label="Next" ?disabled=${!live} @click=${cmd('media_next_track')}>${icons.right(26)}</button>
      </div>
    </section>`;
  }

  _renderZone(r) {
    const s = this._st(r.zone);
    const on = this._isOn(s);
    const cur = this._src(r);
    const ins = s ? this._inputs(r) : [];
    const curName = cur ? inputName(this._bs(), cur) : '';
    const vol = this._vol(r);
    const muted = on && s.attributes.is_volume_muted;
    const status = !s ? 'Not chosen' : !this._up(s) ? 'Offline' : !on ? 'Off' : muted ? 'Muted' : !cur ? 'On' : cur === musicInput(this._bs(), this._hass.states) ? 'Playing music' : `Listening to ${curName}`;
    const tvS = r.tv && this._st(r.tv.entity);
    const open = this._sheet && this._sheet.zone === r.zone && !this._sheet.inputs;
    const pick = this._sheet && this._sheet.zone === r.zone && this._sheet.inputs;
    /* A few inputs sit side by side. More than fit open as a list instead. */
    const few = ins.length <= (r.tv ? 3 : 4);
    /* A room that is off folds to one line, so the rooms that are playing get the space. */
    if (!on) {
      return html`<div class="zone off">
        <div class="zl">
          <div><b class="zn">${r.name}</b><small>${status}${r.tv && tvS ? `. ${r.tv.name} ${this._isOn(tvS) ? 'on' : 'off'}` : ''}</small></div>
          <span class="zr">
            ${r.tv ? html`<button class="tv mini ${this._isOn(tvS) ? 'on' : ''}" aria-label=${`${r.tv.name}. ${this._tvText(r.tv)}`} aria-haspopup="dialog" @click=${() => (this._sheet = open ? null : { zone: r.zone })}>${icons.tv(22)}</button>` : nothing}
            <button class="switch" role="switch" aria-label=${`${r.name} on or off`} aria-checked="false" ?disabled=${!s} @click=${() => this._power(r)}></button>
          </span>
        </div>
        ${open ? this._renderTvSheet(r, tvS) : nothing}
      </div>`;
    }
    return html`<div class="zone">
      <div class="zl">
        <div><b class="zn">${r.name}</b><small>${status}</small></div>
        <button class="switch" role="switch" aria-label=${`${r.name} on or off`} aria-checked=${on} ?disabled=${!s} @click=${() => this._power(r)}></button>
      </div>
      <theater-control-slider
        relative
        label=${`${r.name} volume`}
        value-text=${muted ? 'Muted' : String(vol)}
        .min=${0}
        .max=${r.limit || 100}
        .step=${1}
        .value=${on ? vol : 0}
        .disabled=${!on}
        @slide=${(e) => this._setVol(r, e.detail.value, false)}
        @commit=${(e) => this._setVol(r, e.detail.value, true)}
      >
        <div class="bar-label lit"><span class="vico">${muted ? icons.mute(20) : icons.volume(20)}</span><span>${vol}</span></div>
      </theater-control-slider>
      <div class="zb">
        ${!ins.length
          ? html`<p class="sub noin">This zone lists no inputs. Add them in Settings, under Basement.</p>`
          : few
            ? html`<div class="seg" role="group" aria-label=${`${r.name} listens to`}>
                ${ins.map((x) => html`<button aria-pressed=${cur === x.source} @click=${() => this._source(r, x.source)}>${x.name}</button>`)}
              </div>`
            : html`<button class="tv inp" aria-haspopup="dialog" aria-label=${`${r.name} input. ${curName || 'None chosen'}`} @click=${() => (this._sheet = pick ? null : { zone: r.zone, inputs: true })}>
                <span class="tvt"><small>Input</small><b>${curName || 'Choose'}</b></span>
                ${icons.down(20)}
              </button>`}
        ${r.tv
          ? html`<button class="tv ${this._isOn(tvS) ? 'on' : ''}" @click=${() => (this._sheet = open ? null : { zone: r.zone })}>
              ${icons.tv(22)}
              <span class="tvt"><b>${r.tv.name}</b><small>${this._tvText(r.tv)}</small></span>
            </button>`
          : nothing}
      </div>
      ${open ? this._renderTvSheet(r, tvS) : nothing} ${pick ? this._renderInputSheet(r, ins, cur) : nothing}
    </div>`;
  }

  _renderInputSheet(r, ins, cur) {
    return html`<div class="veil2" style="background:none" @click=${() => (this._sheet = null)}></div>
      <div class="sheet tvsheet insheet" role="dialog" aria-label=${`${r.name} input`}>
        <p class="sheet-title">${r.name} listens to</p>
        <div class="inlist">
          ${ins.map(
            (x) => html`<button
              class="inrow"
              aria-pressed=${cur === x.source}
              @click=${() => {
                this._sheet = null;
                this._source(r, x.source);
              }}
            >
              ${x.name}
            </button>`
          )}
        </div>
      </div>`;
  }

  _renderTvSheet(r, tvS) {
    const on = this._isOn(tvS);
    const pics = r.tv.pictures || [];
    return html`<div class="veil2" style="background:none" @click=${() => (this._sheet = null)}></div>
      <div class="sheet tvsheet" role="dialog" aria-label=${r.tv.name}>
        <p class="sheet-title">${r.tv.name}</p>
        ${pics.length
          ? pics.map(
              (p) => html`<div class="setrow">
                <span>${p.name}</span>
                <button
                  class="pill"
                  @click=${() => {
                    this._call('script', 'turn_on', { entity_id: p.script });
                    this._sheet = null;
                    this._say(`${r.tv.name}: ${p.name}`);
                  }}
                >
                  Show
                </button>
              </div>`
            )
          : html`<p class="sub">Choosing what this TV shows needs the TV switcher, which is not linked yet.</p>`}
        <div class="btnrow">
          <button
            class="key ${on ? '' : 'go'}"
            ?disabled=${!tvS}
            @click=${() => {
              this._haptic('medium');
              if (!setPower(this._hass, r.tv.entity, !on, r.tv.onWith)) {
                this._sheet = null;
                return this._say(on ? `${r.tv.name} does not accept a power-off command from Home Assistant.` : `${r.tv.name} cannot be switched on from Home Assistant yet. Open Settings, Basement, Edit this room, and set Turn the TV on with.`);
              }
              this._expect(r.tv.entity, (s) => this._isOn(s) === !on, r.tv.name);
              this._sheet = null;
            }}
          >
            ${!tvS ? 'Not chosen' : on ? 'Turn TV off' : 'Turn TV on'}
          </button>
        </div>
      </div>`;
  }
}

if (!customElements.get('theater-basement-card')) {
  customElements.define('theater-basement-card', TheaterBasementCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'theater-basement-card', name: 'Basement Audio and TVs', description: 'Rooms, volume, sources, TVs and music for the basement.', preview: false });
}
