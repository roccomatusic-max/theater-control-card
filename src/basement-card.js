import { html, nothing } from 'lit';
import { TcBase } from './base.js';
import { icons } from './icons.js';
import { styles } from './styles.js';
import { extra } from './extra.js';
import { extrasPill, extrasSheet, tileCss } from './tiles.js';
import { devicesAt, setPower } from './devices.js';
import { Notes, noteCss, phones, phoneName, notify, speak, logNote } from './notes.js';
import './slider.js';
import { ArtLoader } from './art.js';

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
const STATUS = { Music: 'Playing music', Theater: 'Sound from the theater' };

class TheaterBasementCard extends TcBase {
  static properties = { ...TcBase.properties, _sheet: { state: true }, _holding: { state: true }, _house: { state: true } };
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
    this._rewatch();
  }

  _vol(r) {
    const s = this._st(r.zone);
    const v = s && s.attributes.volume_level != null ? Math.round(s.attributes.volume_level * 100) : 0;
    return this._optGet(`v:${r.zone}`, v);
  }
  _srcKey(r) {
    const s = this._st(r.zone);
    const cur = s && s.attributes.source;
    return Object.keys(r.sources || {}).find((k) => r.sources[k] === cur) || '';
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
  _source(r, key) {
    this._haptic();
    const from = this._srcKey(r);
    const mem = { ...(this._data.vol || {}) };
    const mine = { ...(mem[r.zone] || {}) };
    if (from) mine[from] = this._vol(r);
    mem[r.zone] = mine;
    this._saveData({ vol: mem });
    this._call('media_player', 'select_source', { entity_id: r.zone, source: r.sources[key] });
    if (mine[key] != null) this._setVol(r, mine[key], true);
    this._expect(r.zone, (s) => s.attributes.source === r.sources[key], r.name, () => this._source(r, key));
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
            <button class="pill" aria-haspopup="dialog" @click=${() => (this._house = { to: 'all', say: this._stg.messages.sayHouse, text: '' })}>${icons.chat(20)}<span class="pill-t">Message the house</span></button>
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
        ${this._renderHouse()} ${extrasSheet(this, 'basement')} ${this._renderToast()} ${this._notes.render()}
      </div>
    `;
  }

  _renderHouse() {
    const h = this._house;
    if (!h) return nothing;
    const st = this._stg;
    const M = st.messages;
    const mine = M.phones.filter((p) => phones(this._hass).includes(p));
    const canSay = !!M.tts && M.houseSpeakers.length > 0;
    const upd = (patch) => (this._house = { ...h, ...patch });
    const close = () => (this._house = null);
    const send = (text) => {
      text = (text || '').trim();
      if (!text) return;
      const list = h.to === 'all' ? mine : [h.to];
      const said = h.say && canSay;
      if (!list.length && !said) return this._say('No phones are chosen yet. Open Settings, then Messages, then Goes to.');
      notify(this._hass, list, text, { tag: 'tcc-house', actions: M.houseReplies.map((t, i) => ({ action: `TCC_R${i}`, title: t })) }, 'From the theater');
      if (said) speak(this._hass, st, M.houseSpeakers, text);
      logNote(this, { dir: 'out', t: text, f: h.to === 'all' ? 'everyone' : phoneName(h.to), n: Math.round(Date.now() / 1000) });
      this._haptic('medium');
      close();
      this._say(list.length ? `Sent to ${list.length === 1 ? phoneName(list[0]) : `${list.length} phones`}${said ? ' and said out loud' : ''}` : 'Said out loud');
    };
    const last = (this._data.noteLog || [])[0];
    return html`<div class="veil2" @click=${close}></div>
      <div class="sheet house" role="dialog" aria-label="Message the house">
        <div><p class="sheet-title" style="margin-bottom:2px">Message the house</p><span class="sub">${mine.length ? 'Sends a notification to the phones you pick' : 'No phones chosen yet. Add them in Settings, Messages.'}</span></div>
        ${mine.length
          ? html`<div class="chipset" style="justify-content:flex-start">
              <button class="chip2" aria-pressed=${h.to === 'all'} @click=${() => upd({ to: 'all' })}>Everyone, ${mine.length} ${mine.length === 1 ? 'phone' : 'phones'}</button>
              ${mine.length > 1 ? mine.map((p) => html`<button class="chip2" aria-pressed=${h.to === p} @click=${() => upd({ to: p })}>${phoneName(p)}</button>`) : nothing}
            </div>`
          : nothing}
        <div class="qm">${M.house.map((t) => html`<button class="key" @click=${() => send(t)}>${t}</button>`)}</div>
        <div style="display:flex;gap:8px">
          <input class="field" aria-label="Type your own message" placeholder="Type your own" maxlength="120" .value=${h.text} @input=${(e) => upd({ text: e.target.value })} @keydown=${(e) => e.key === 'Enter' && send(h.text)} />
          <button class="key go" style="flex:0 0 auto;padding:0 20px" ?disabled=${!h.text.trim()} @click=${() => send(h.text)}>Send</button>
        </div>
        <div class="setrow" style="border-top:0;padding:0"><div><b style="font-weight:550">Also say it out loud</b><br /><span class="sub">${canSay ? `Over ${M.houseSpeakers.length === 1 ? 'one speaker' : `${M.houseSpeakers.length} speakers`}` : 'Choose a voice and speakers in Settings, Messages'}</span></div>
          <button class="switch" role="switch" aria-label="Also say it out loud" aria-checked=${!!(h.say && canSay)} ?disabled=${!canSay} @click=${() => upd({ say: !h.say })}></button></div>
        ${last ? html`<span class="sub" style="border-top:1px solid var(--rule);padding-top:12px">Last: ${last.dir === 'out' ? `sent "${last.t}" to ${last.f}` : `"${last.t}" from ${last.f || 'the house'}`}</span>` : nothing}
      </div>`;
  }

  _renderMusic() {
    const c = this._config;
    const musicId = this._legacy === false ? this._music : this._music || c.entities.music;
    const m = this._st(musicId);
    const live = m && ['playing', 'paused'].includes(m.state) && m.attributes.media_title;
    const playing = m && m.state === 'playing';
    const pic = live && m.attributes.entity_picture;
    const url = this._art.get(pic ? (this._hass.hassUrl ? this._hass.hassUrl(pic) : pic) : '');
    const rooms = this._zonesOn()
      .filter((r) => this._srcKey(r) === 'Music')
      .map((r) => r.name);
    const where = rooms.length ? `Playing in ${rooms.length > 1 ? `${rooms.slice(0, -1).join(', ')} and ${rooms[rooms.length - 1]}` : rooms[0]}` : 'No room is set to Music';
    const cmd = (s) => () => {
      this._haptic();
      this._call('media_player', s, { entity_id: musicId });
    };
    return html`<section class="panel music" aria-label="Music">
      <div class="spill ${url ? 'on' : ''}" style=${url ? `background-image:url("${url}")` : ''}></div>
      <div class="scrim"></div>
      <span class="app from">Music</span>
      ${url ? html`<img class="art-sq" src=${url} alt="" />` : nothing}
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
    const key = this._srcKey(r);
    const vol = this._vol(r);
    const muted = on && s.attributes.is_volume_muted;
    const status = !s ? 'Not chosen' : !this._up(s) ? 'Offline' : !on ? 'Off' : muted ? 'Muted' : key === 'TV' && r.tv ? `Sound from the ${r.tv.name}` : STATUS[key] || 'On';
    const tvS = r.tv && this._st(r.tv.entity);
    const open = this._sheet && this._sheet.zone === r.zone;
    return html`<div class="zone ${on ? '' : 'off'}">
      <div class="zl">
        <div><b class="zn">${r.name}</b><small>${status}</small></div>
        <button class="switch" role="switch" aria-label=${`${r.name} on or off`} aria-checked=${on} ?disabled=${!s} @click=${() => this._power(r)}></button>
      </div>
      <theater-control-slider
        relative
        label=${`${r.name} volume`}
        .min=${0}
        .max=${r.limit || 100}
        .step=${1}
        .value=${on ? vol : 0}
        .disabled=${!on}
        @slide=${(e) => this._setVol(r, e.detail.value, false)}
        @commit=${(e) => this._setVol(r, e.detail.value, true)}
      >
        <div class="bar-label lit"><span>Volume</span><span>${on ? vol : 'Off'}</span></div>
      </theater-control-slider>
      <div class="zb">
        <div class="seg" role="group" aria-label=${`${r.name} listens to`}>
          ${Object.keys(r.sources || {}).map((k) => html`<button aria-pressed=${on && key === k} ?disabled=${!on} @click=${() => this._source(r, k)}>${k}</button>`)}
        </div>
        ${r.tv
          ? html`<button class="tv ${this._isOn(tvS) ? 'on' : ''}" @click=${() => (this._sheet = open ? null : { zone: r.zone })}>
              ${icons.tv(22)}
              <span class="tvt"><b>${r.tv.name}</b><small>${this._tvText(r.tv)}</small></span>
            </button>`
          : nothing}
      </div>
      ${open ? this._renderTvSheet(r, tvS) : nothing}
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
