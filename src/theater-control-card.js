import { LitElement, html, svg, nothing } from 'lit';
import displayFont from '@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2';
import sansFont from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2';
import { icons } from './icons.js';
import { styles } from './styles.js';
import './slider.js';
import { ArtLoader } from './art.js';
import { loadData, saveData, watchData } from './base.js';
import { Notes, noteCss } from './notes.js';
import { settingsOf, seeStates, sceneVars, sceneDetail, sceneChanges, allPlayers } from './settings-model.js';
import { sceneCalls, devicesAt } from './devices.js';
import { extrasPill, extrasSheet, tileCss } from './tiles.js';
import { syncWatch } from './watch.js';
import { SHOW } from './parts.js';
import { SCRIPT_ID, SCENE_TEXT, followEntity, hasScript } from './parts.js';
import { movieOf, renderMovie, movieCss } from './movie.js';

/* A plain symbol for the kind of app, drawn here. Your own pictures, set in Settings, take its place. */
const APP_KINDS = [
  [/music|radio|spotify|pandora|tidal|sonos/i, 'note'], [/photo/i, 'photo'], [/search/i, 'search'], [/arcade|game|steam|xbox|playstation/i, 'game'], [/store|shop/i, 'bag'],
  [/facetime|zoom|call|meet/i, 'cam'], [/fitness|health|workout/i, 'pulse'], [/podcast/i, 'mic'], [/computer|desktop|airplay/i, 'screen'], [/setting/i, 'gear'],
  [/f1|espn|sport|nba|nfl|mlb|nhl|racing/i, 'flag'], [/movie|film/i, 'film'],
];
const appIcon = (name) => icons[(APP_KINDS.find(([re]) => re.test(name)) || [0, 'playbox'])[1]](30);
const VERSION = '1.18.0';

const DEFAULTS = {
  title: 'Theater',
  entities: {
    projector: 'media_player.theater_projector',
    receiver: 'media_player.theater_receiver',
    player: 'media_player.theater_apple_tv',
    remote: 'remote.theater_apple_tv',
    mode: 'input_select.theater_mode',
    follow: 'input_boolean.theater_follow_movie',
  },
  lights: [
    { entity: 'light.theater_ceiling', name: 'Ceiling', role: 'ceiling' },
    { entity: 'light.theater_sconces', name: 'Wall sconces', role: 'sconces' },
    { entity: 'light.theater_entry_sconces', name: 'Entry sconces', role: 'entry' },
  ],
  light_presets: [
    { name: 'Bright', levels: { ceiling: 100, sconces: 100, entry: 100 } },
    { name: 'Dim', levels: { ceiling: 30, sconces: 40, entry: 40 } },
    { name: 'Movie', levels: { ceiling: 0, sconces: 15, entry: 10 } },
    { name: 'Off', levels: { ceiling: 0, sconces: 0, entry: 0 } },
  ],
  scenes: [
    { name: 'Movie Night', script: 'script.theater_movie_night', mode: 'Movie Night', icon: 'film', detail: 'Projector on, lights down low', changes: ['Projector on', 'Receiver on, set to Apple TV', 'Ceiling lights off', 'Wall sconces to 15%', 'Entry sconces to 10%'] },
    { name: 'Gaming', script: 'script.theater_gaming', mode: 'Gaming', icon: 'game', detail: 'Console on the big screen', changes: ['Projector on', 'Receiver on, set to the console', 'Ceiling lights off', 'Wall sconces to 30%', 'Entry sconces to 20%'] },
    { name: 'Intermission', script: 'script.theater_intermission', mode: 'Intermission', icon: 'cup', detail: 'Pause and raise the lights', changes: ['Apple TV paused', 'Ceiling lights to 40%', 'Wall and entry sconces to 60%', 'Projector and receiver stay on'] },
  ],
  all_off: 'script.theater_all_off',
  off_mode: 'Off',
  sources: [
    { name: 'Apple TV', source: 'Apple TV' },
    { name: 'Console', source: 'Game' },
  ],
  max_volume: 80,
  usual_volume: 45,
  dark_room: true,
  dark_room_delay: 60,
  room: { ceiling_rows: 3, sconces_left: 3, sconces_right: 2 },
};

const LIVE = ['playing', 'paused', 'buffering'];
const DOWN = ['off', 'standby', 'unavailable', 'unknown'];

let fontsReady = false;
function loadFonts() {
  if (fontsReady || typeof FontFace === 'undefined') return;
  fontsReady = true;
  try {
    const faces = [
      new FontFace('TCC Display', `url(${displayFont}) format('woff2')`, { weight: '400 900', style: 'normal' }),
      new FontFace('TCC Sans', `url(${sansFont}) format('woff2')`, { weight: '100 900', stretch: '62% 125%', style: 'normal' }),
    ];
    faces.forEach((f) => {
      document.fonts.add(f);
      f.load().catch(() => {});
    });
  } catch (_) {}
}

const clock = (sec) => {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = String(sec % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

const titleCase = (t) =>
  String(t || '')
    .toLowerCase()
    .replace(/(^|[\s\-+/])([a-z])/g, (_, a, b) => a + b.toUpperCase())
    .replace(/\bDts\b/g, 'DTS')
    .replace(/\bPcm\b/g, 'PCM')
    .replace(/\bHd\b/g, 'HD');

const remaining = (sec) => {
  const m = Math.max(0, Math.round(sec / 60));
  if (m < 1) return 'Less than a minute left';
  const h = Math.floor(m / 60);
  const r = m % 60;
  return `${h ? `${h} hr ` : ''}${r || !h ? `${r} min ` : ''}left`;
};

/* What the receiver says it is decoding. Lit only for a real surround format, not an upmix. */
const soundFormat = (a) => {
  const raw = String(a.sound_mode_raw || a.sound_mode || '').toUpperCase();
  if (!raw) return null;
  if (raw.includes('ATMOS')) return { name: 'Dolby Atmos', lit: true };
  if (raw.includes('DTS:X') || raw.includes('DTS-X')) return { name: 'DTS:X', lit: true };
  if (raw.includes('TRUEHD')) return { name: 'Dolby TrueHD', lit: true };
  if (raw.includes('DTS') && (raw.includes('HD') || raw.includes('MSTR'))) return { name: 'DTS-HD', lit: true };
  if (raw.includes('DOLBY SURROUND') || raw.includes('NEURAL')) return { name: titleCase(a.sound_mode || raw), lit: false };
  if (raw.includes('DTS')) return { name: 'DTS', lit: true };
  if (raw.includes('DOLBY')) return { name: 'Dolby Digital', lit: true };
  return { name: titleCase(a.sound_mode || raw), lit: false };
};

const USUAL_KEY = 'theater-control-card:usual-volume';

class TheaterControlCard extends LitElement {
  static properties = {
    _config: { state: true },
    _view: { state: true },
    _holding: { state: true },
    _hint: { state: true },
    _tick: { state: true },
    _starting: { state: true },
    _preview: { state: true },
    _scrub: { state: true },
    _usual: { state: true },
    _data: { state: true },
  };

  static styles = [styles, noteCss, tileCss, movieCss];

  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this._notes = new Notes(this);
    this._config = DEFAULTS;
    this._view = 'playing';
    this._holding = false;
    this._hint = '';
    this._tick = 0;
    this._starting = null;
    this._preview = null;
    this._scrub = null;
    this._usual = null;
    try {
      const u = Number(localStorage.getItem(USUAL_KEY));
      if (u > 0) this._usual = u;
    } catch (_) {}
    this._art = new ArtLoader(this);
    this._mmArt = new ArtLoader(this);
    this._mm = false;
    this._mmTouch = 0;
    this._wakeUntil = 0;
    this._playSince = 0;
    this._opt = new Map();
    this._throttles = new Map();
    this._watched = [];
    this._sig = [];
    this._onResize = () => this._measure();
    loadFonts();
  }

  setConfig(config) {
    const c = config || {};
    this._config = {
      ...DEFAULTS,
      ...c,
      entities: { ...DEFAULTS.entities, ...(c.entities || {}) },
      room: { ...DEFAULTS.room, ...(c.room || {}) },
    };
    this._base = this._config;
    try {
      const b = this._config;
      const e = b.entities;
      localStorage.setItem('tcc:base:home', JSON.stringify({ entities: { projector: e.projector, receiver: e.receiver, player: e.player, remote: e.remote }, theater: { sources: b.sources, maxVolume: b.max_volume, usualVolume: b.usual_volume } }));
    } catch (_) {}
    this._applySettings();
  }

  /* Saved settings (from the Settings tab) laid over the dashboard file. */
  _applySettings() {
    const b = this._base;
    const st = settingsOf(this._data);
    const sv = st.saved;
    const c = { ...b, entities: { ...b.entities } };
    const D = sv.display || {};
    const T = sv.theater || {};
    if (D.title) c.title = D.title;
    if (D.dark != null) c.dark_room = D.dark;
    if (D.darkDelay != null) c.dark_room_delay = D.darkDelay;
    c.dark_wake = D.darkWake ?? 10;
    c.clock = D.clock || '12';
    c.dim = !!D.dim;
    c.haptics = D.haptics !== false;
    c.movie = movieOf(D);
    if (T.maxVolume != null) c.max_volume = T.maxVolume;
    if (T.usualVolume != null) c.usual_volume = T.usualVolume;
    c.usual_saved = T.usualVolume != null;
    c.step = T.step ?? 0.5;
    c.hold = T.hold ?? 0.9;
    c.show_art = T.art !== false;
    c.show_ends = T.ends !== false;
    c.show_badge = T.badge !== false;
    if (T.sources) c.sources = T.sources;
    const legacy = st.legacy;
    if (legacy) ['projector', 'receiver', 'player', 'remote'].forEach((k) => sv.entities && sv.entities[k] && (c.entities[k] = sv.entities[k]));
    else c.entities = { projector: st.entities.projector, receiver: st.entities.receiver, player: st.entities.player, remote: st.entities.remote };
    /* More than one player: the screen follows whichever is chosen, and the player switch replaces the source row. */
    this._players = legacy ? [] : allPlayers(st).filter((p) => p.entity);
    if (this._players.length > 1) {
      const act = this._players.find((p) => p.id === this._playerId) || this._players[0];
      this._playerId = act.id;
      c.entities.player = act.entity;
      c.entities.remote = act.remote || '';
      c.sources = [];
    }
    this._sceneSt = st;
    this._apps = st.theater.apps || [];
    this._appArt = st.theater.appArt || {};
    this._lead = st.theater.showLead == null ? 3 : st.theater.showLead;
    this._sceneList = st.scenes;
    this._offGen = null;
    /* With the Home Assistant parts installed, lights and scenes come from Settings, never from a file. */
    const parts = !!this._hass && hasScript(this._hass);
    const L = st.lighting;
    if (sv.lighting || parts || !legacy) {
      c.lights = [
        { name: 'Ceiling', role: 'ceiling', ids: [...L.columns.left, ...L.columns.center, ...L.columns.right] },
        { name: 'Wall sconces', role: 'sconces', ids: L.wall },
        { name: 'Entry sconces', role: 'entry', ids: L.entry },
      ].filter((l) => l.ids.length);
    } else c.lights = b.lights.map((l) => ({ ...l, ids: l.ids || [l.entity] }));
    c.lights.forEach((l) => (l.entity = l.ids.join()));
    const scriptId = parts ? `script.${SCRIPT_ID}` : 'script.theater_scene';
    if (sv.scenes || parts) {
      st.entities = { ...st.entities, ...c.entities };
      const srcName = (v) => (c.sources.find((x) => x.source === v) || {}).name;
      const mk = (g) => ({ name: g.name, script: scriptId, mode: g.name, icon: g.icon || 'film', detail: sceneDetail(g), changes: sceneChanges(g, srcName(g.source)), gen: g, vars: sceneVars(g, st) });
      c.scenes = st.scenes.filter((g) => !g.fixed).map(mk);
      const off = st.scenes.find((g) => g.fixed);
      if (off) {
        this._offGen = mk(off);
        c.off_mode = off.name;
      }
      c.entities.mode = SCENE_TEXT;
    }
    this._config = c;
    this._followAuto = this._hass ? followEntity(this._hass) : undefined;
    if (this._followAuto) delete c.entities.follow;
    if (parts || !legacy) c.all_off = null;
    this._unset = legacy ? [] : [['Projector', c.entities.projector], ['Receiver', c.entities.receiver], ['Apple TV', c.entities.player], ['Theater lights', c.lights.length]].filter(([, v]) => !v).map(([n]) => n);
    this._needSetup = !!this._hass && !parts && !legacy;
    this._partsSeen = parts;
    this._watched = [...Object.values(c.entities), ...(this._players || []).map((p) => p.entity), ...devicesAt(st, 'theater').flatMap((d) => d.ids), ...c.lights.flatMap((l) => l.ids), ...c.scenes.map((x) => x.script), c.all_off, 'sun.sun', this._followAuto].filter(Boolean);
    this._sig = [];
  }
  async _reloadData() {
    if (!this._hass) return;
    const data = await loadData(this._hass);
    if (JSON.stringify(data) === JSON.stringify(this._data) && this._applied) return;
    this._data = data;
    this._applied = true;
    this._applySettings();
    if (Date.now() - (this._watchAt || 0) > 6 * 3600000) {
      this._watchAt = Date.now();
      syncWatch(this);
    }
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    seeStates(hass.states);
    this._notes.check(hass);
    this._syncPlayer(hass);
    if (first) {
      watchData(hass);
      this._reloadData();
    }
    else if (hasScript(hass) !== this._partsSeen || followEntity(hass) !== this._followAuto) this._applySettings();
    const ps = hass.states[this._config.entities.player];
    const isPlaying = !!ps && ps.state === 'playing';
    if (isPlaying && !this._playSince) this._playSince = Date.now();
    if (!isPlaying) this._playSince = 0;
    const sig = this._watched.map((id) => hass.states[id]);
    if (sig.length !== this._sig.length || sig.some((s, i) => s !== this._sig[i])) {
      this._sig = sig;
      this.requestUpdate();
    }
  }
  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 12;
  }
  getGridOptions() {
    return { columns: 'full' };
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('resize', this._onResize);
    this._onData = (e) => {
      this._data = e.detail || {};
      this._applySettings();
    };
    this._onVisible = () => document.visibilityState === 'visible' && this._reloadData();
    window.addEventListener('tcc-data', this._onData);
    document.addEventListener('visibilitychange', this._onVisible);
    this._timer = setInterval(() => (this._tick = Date.now()), 1000);
    this._poll = setInterval(() => document.visibilityState === 'visible' && this._reloadData(), 60000);
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this._measure());
      this._ro.observe(this);
    }
    requestAnimationFrame(() => this._measure());
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('tcc-data', this._onData);
    document.removeEventListener('visibilitychange', this._onVisible);
    clearInterval(this._timer);
    clearInterval(this._poll);
    if (this._ro) this._ro.disconnect();
    clearTimeout(this._holdTimer);
    clearTimeout(this._mmHoldTimer);
    this._mmArt.stop();
  }
  firstUpdated() {
    this._measure();
  }

  /* Fill the space under whatever header the dashboard has. */
  _measure() {
    const top = Math.max(0, this.getBoundingClientRect().top);
    const h = Math.round(window.innerHeight - top);
    if (h <= 0) return;
    this.style.setProperty('--tcc-h', `${h}px`);
    const wide = this.offsetWidth >= 900;
    this.toggleAttribute('compact', wide && h < 760);
    this.toggleAttribute('roomy', wide && h >= 900);
  }

  /* ---------- state helpers ---------- */
  _st(id) {
    return id && this._hass ? this._hass.states[id] : undefined;
  }
  _up(s) {
    return !!s && s.state !== 'unavailable' && s.state !== 'unknown';
  }
  _isOn(s) {
    return !!s && !DOWN.includes(s.state) && s.state !== 'idle_off';
  }
  _call(domain, service, data) {
    if (!this._hass) return;
    this._hass.callService(domain, service, data);
  }
  _haptic(kind = 'light') {
    if (this._config.haptics === false) return;
    window.dispatchEvent(new CustomEvent('haptic', { detail: kind }));
  }
  _optSet(key, v) {
    this._opt.set(key, { v, t: Date.now() });
    this.requestUpdate();
  }
  _optGet(key, actual) {
    const o = this._opt.get(key);
    if (o && Date.now() - o.t < 2500) return o.v;
    return actual;
  }
  _throttle(key, fn, ms = 180) {
    const t = this._throttles.get(key) || { last: 0, timer: null };
    const now = Date.now();
    clearTimeout(t.timer);
    if (now - t.last >= ms) {
      t.last = now;
      fn();
    } else {
      t.timer = setTimeout(() => {
        t.last = Date.now();
        fn();
      }, ms - (now - t.last));
    }
    this._throttles.set(key, t);
  }

  /* ---------- lights ---------- */
  _lightPct(l) {
    const live = l.ids.map((id) => this._st(id)).filter(Boolean);
    let pct = 0;
    if (live.length) {
      pct = Math.round(
        live.reduce((a, s) => {
          if (s.state !== 'on') return a;
          const b = s.attributes.brightness;
          return a + (b == null ? 100 : Math.max(1, Math.round((b / 255) * 100)));
        }, 0) / live.length
      );
    }
    return this._optGet(`light:${l.entity}`, pct);
  }
  _setLight(l, pct, final) {
    this._optSet(`light:${l.entity}`, pct);
    const send = () => {
      if (pct <= 0) this._call('light', 'turn_off', { entity_id: l.ids });
      else this._call('light', 'turn_on', { entity_id: l.ids, brightness_pct: pct });
    };
    if (final) {
      const t = this._throttles.get(l.entity);
      if (t) clearTimeout(t.timer);
      send();
    } else this._throttle(l.entity, send);
  }
  _toggleLight(l) {
    this._haptic();
    const on = this._lightPct(l) > 0;
    this._opt.delete(`light:${l.entity}`);
    this._call('light', on ? 'turn_off' : 'turn_on', { entity_id: l.ids });
  }
  _applyPreset(p) {
    this._haptic();
    this._config.lights.forEach((l) => {
      const v = p.levels?.[l.role];
      if (v == null) return;
      this._optSet(`light:${l.entity}`, v);
      if (v <= 0) this._call('light', 'turn_off', { entity_id: l.ids, transition: 1 });
      else this._call('light', 'turn_on', { entity_id: l.ids, brightness_pct: v, transition: 1 });
    });
  }

  /* ---------- sound ---------- */
  _setVolume(v, final) {
    const id = this._config.entities.receiver;
    this._optSet('vol', v);
    const send = () => this._call('media_player', 'volume_set', { entity_id: id, volume_level: Math.round(v * 10) / 1000 });
    if (final) {
      const t = this._throttles.get('vol');
      if (t) clearTimeout(t.timer);
      send();
    } else this._throttle('vol', send, 160);
  }
  _nudgeVolume(dir, current) {
    this._haptic();
    const id = this._config.entities.receiver;
    const step = Number(this._config.step) || 0.5;
    if (step === 0.5) {
      this._optSet('vol', Math.max(0, Math.min(98, current + dir * 0.5)));
      this._call('media_player', dir > 0 ? 'volume_up' : 'volume_down', { entity_id: id });
    } else this._setVolume(Math.max(0, Math.min(98, current + dir * step)), true);
  }

  /* ---------- scenes and power ---------- */
  _runScene(s) {
    this._haptic('medium');
    this._starting = s.gen ? s.gen.id : s.script;
    clearTimeout(this._startTimer);
    this._startTimer = setTimeout(() => (this._starting = null), 1400);
    if (s.gen) {
      this._lastGen = s.gen.id;
      this._call('script', 'turn_on', { entity_id: s.script, variables: s.vars });
      this._extras(s.gen);
    } else this._call('script', 'turn_on', { entity_id: s.script });
  }
  /* Added devices a scene sets are sent straight from here, alongside the scene itself. */
  _extras(scene) {
    if (!this._sceneSt) return;
    sceneCalls(scene, this._sceneSt).forEach((c) => this._hass.callService(c.domain, c.service, c.data).catch(() => {}));
  }
  /* ---------- apps ---------- */
  _launch(app) {
    const id = this._config.entities.player;
    const s = this._st(id);
    this._haptic('light');
    if (s && ['off', 'standby'].includes(s.state)) this._call('media_player', 'turn_on', { entity_id: id });
    this._call('media_player', 'select_source', { entity_id: id, source: app });
    /* Put the receiver on this player's input too, so the app is what you actually see. */
    const act = (this._players || []).find((x) => x.entity === id);
    const r = this._config.entities.receiver;
    const rs = this._st(r);
    if (act && act.source && rs && rs.attributes.source !== act.source) this._call('media_player', 'select_source', { entity_id: r, source: act.source });
    this._view = 'playing';
    this._say && this._say(`Opening ${app}`);
  }

  /* ---------- showtime ---------- */
  _showtime() {
    const s = this._hass && this._hass.states[SHOW];
    const ts = s && Number(s.attributes.timestamp);
    if (!ts || !this._sceneList) return null;
    const at = (Math.floor(ts / 60) * 60 + (this._lead || 0) * 60) * 1000;
    const left = at - Date.now();
    if (left < -10 * 60000) return null;
    const scene = this._sceneList[ts % 60] || this._sceneList[0];
    const clock = new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const mins = Math.ceil(left / 60000);
    const short = left <= 0 ? 'It is showtime' : mins <= 90 ? `Showtime in ${mins} min` : `Showtime ${clock}`;
    return { at, short, text: left <= 0 ? 'It is showtime' : `Showtime at ${clock}, in ${mins >= 120 ? `${Math.round(mins / 60)} hours` : `${mins} min`}`, sceneName: scene ? scene.name : 'The scene', sceneIdx: ts % 60 };
  }
  _openShow() {
    const cur = this._showtime();
    const d = new Date(cur ? cur.at : Date.now() + 30 * 60000);
    const idx = cur ? cur.sceneIdx : Math.max(0, (this._sceneList || []).findIndex((x) => x.id === 'movie'));
    this._show = { time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`, scene: idx };
    this.requestUpdate();
  }
  _setShow(atMs, sceneIdx) {
    const startGear = Math.max(Date.now() + 5000, atMs - (this._lead || 0) * 60000);
    const ts = Math.floor(startGear / 60000) * 60 + sceneIdx;
    this._call('input_datetime', 'set_datetime', { entity_id: SHOW, timestamp: ts });
    this._show = null;
    this._haptic('medium');
    this.requestUpdate();
  }
  _renderShow() {
    const sh = this._show;
    if (!sh) return nothing;
    const close = () => { this._show = null; this.requestUpdate(); };
    const upd = (p) => { this._show = { ...sh, ...p }; this.requestUpdate(); };
    const scenes = (this._sceneList || []).map((x, i) => [i, x]).filter(([, x]) => !x.fixed);
    const fromTime = () => {
      const [h, m] = sh.time.split(':').map(Number);
      const d = new Date();
      d.setHours(h, m, 0, 0);
      if (d.getTime() < Date.now() + 30000) d.setDate(d.getDate() + 1);
      return d.getTime();
    };
    const inMin = (n) => { const d = new Date(Date.now() + n * 60000); upd({ time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }); };
    return html`<div class="xt-veil" @click=${close}></div>
      <div class="xt-sheet" role="dialog" aria-label="Showtime" style="width:min(520px,calc(100% - 28px))">
        <div class="xt-h" style="margin-bottom:6px"><b class="xt-title">Showtime</b></div>
        <p class="xt-n" style="margin:0 0 14px;font-size:14px">Pick when the movie starts. The scene runs ${this._lead ? `${this._lead} minutes early so the projector is warm` : 'at that time'}, even if this screen is closed.</p>
        <div class="xt-r" style="margin-bottom:10px">${[15, 30, 60, 120].map((n) => html`<button class="xt-b" @click=${() => inMin(n)}>${n < 60 ? `In ${n} min` : `In ${n / 60} hr`}</button>`)}</div>
        <label class="xt-n" for="showtime" style="font-size:14px">Movie starts at</label>
        <input id="showtime" class="showtime" type="time" .value=${sh.time} @input=${(e) => e.target.value && upd({ time: e.target.value })} />
        <p class="xt-n" style="margin:14px 0 6px;font-size:14px">Start with</p>
        <div class="xt-r">${scenes.map(([i, x]) => html`<button class="xt-b ${sh.scene === i ? 'on' : ''}" aria-pressed=${sh.scene === i} @click=${() => upd({ scene: i })}>${x.name}</button>`)}</div>
        <div class="xt-r" style="margin-top:18px">
          ${this._showtime() ? html`<button class="xt-b" @click=${() => { this._call('input_datetime', 'set_datetime', { entity_id: SHOW, timestamp: 0 }); close(); }}>Cancel showtime</button>` : nothing}
          <button class="xt-b" @click=${close}>Close</button>
          <button class="xt-b on" @click=${() => this._setShow(fromTime(), sh.scene)}>Set showtime</button>
        </div>
      </div>`;
  }
  _pickPlayer(p) {
    this._haptic('light');
    this._playerId = p.id;
    this._playerAt = Date.now();
    const r = this._config.entities.receiver;
    if (p.source && r) this._call('media_player', 'select_source', { entity_id: r, source: p.source });
    this._applySettings();
  }
  _syncPlayer(hass) {
    const list = this._players || [];
    if (list.length < 2 || Date.now() - (this._playerAt || 0) < 4000) return;
    const r = hass.states[this._config.entities.receiver];
    const src = r && r.attributes.source;
    const m = src && list.find((p) => p.source && p.source === src);
    if (m && m.id !== this._playerId) {
      this._playerId = m.id;
      this._applySettings();
    }
  }
  _holdStart(e) {
    if (e.button !== undefined && e.button !== 0) return;
    this._holding = true;
    this._held = false;
    this._hint = 'Keep holding to turn everything off';
    clearTimeout(this._hintTimer);
    clearTimeout(this._holdTimer);
    this._holdTimer = setTimeout(() => {
      this._held = true;
      this._holding = false;
      this._hint = 'Turning everything off';
      this._haptic('heavy');
      this._allOff();
      this._hintTimer = setTimeout(() => (this._hint = ''), 2200);
    }, (Number(this._config.hold) || 0.9) * 1000);
  }
  _allOff() {
    if (this._offGen) {
      this._lastGen = this._offGen.gen.id;
      this._call('script', 'turn_on', { entity_id: this._offGen.script, variables: this._offGen.vars });
      this._extras(this._offGen.gen);
    } else if (this._config.all_off) this._call('script', 'turn_on', { entity_id: this._config.all_off });
  }
  _holdEnd() {
    if (!this._holding) return;
    clearTimeout(this._holdTimer);
    this._holding = false;
    if (!this._held) {
      this._hint = 'Hold to turn everything off';
      clearTimeout(this._hintTimer);
      this._hintTimer = setTimeout(() => (this._hint = ''), 2200);
    }
  }
  _holdKey(e) {
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
      e.preventDefault();
      this._holdStart({});
    }
  }

  _sceneDown(s, e) {
    if (e.button !== undefined && e.button !== 0) return;
    this._skipClick = false;
    clearTimeout(this._sceneTimer);
    this._sceneTimer = setTimeout(() => {
      this._skipClick = Date.now();
      this._preview = s;
      this._haptic('medium');
    }, 480);
  }
  _sceneUp() {
    clearTimeout(this._sceneTimer);
  }
  _sceneClick(s) {
    const held = this._skipClick && Date.now() - this._skipClick < 1200;
    this._skipClick = false;
    if (held || this._preview) return;
    this._runScene(s);
  }
  _say(text) {
    this._hint = text;
    clearTimeout(this._hintTimer);
    this._hintTimer = setTimeout(() => (this._hint = ''), 2600);
  }
  _usualDown(vol, e) {
    if (e.button !== undefined && e.button !== 0) return;
    clearTimeout(this._usualTimer);
    this._usualTimer = setTimeout(() => {
      this._usual = vol;
      if (this._config.usual_saved) {
        const cur = (this._data && this._data.settings) || {};
        this._data = { ...this._data, settings: { ...cur, theater: { ...(cur.theater || {}), usualVolume: vol } } };
        saveData(this._hass, { settings: { theater: this._data.settings.theater } }, this._data);
      }
      try {
        localStorage.setItem(USUAL_KEY, String(vol));
      } catch (_) {}
      this._haptic('medium');
      this._say(`Saved ${vol} as your usual level`);
    }, 650);
  }
  _usualUp() {
    clearTimeout(this._usualTimer);
  }
  _seek(v) {
    this._scrub = null;
    this._seeked = { pos: v, t: Date.now() };
    this._haptic();
    this._call('media_player', 'media_seek', { entity_id: this._config.entities.player, seek_position: v });
  }
  _wake() {
    this._wakeUntil = Date.now() + (Number(this._config.dark_wake) || 10) * 1000;
  }

  /* ---------- movie mode ---------- */
  /* Decides, once a second and on every change, whether the movie-mode screen should be up. */
  _movieStep() {
    const M = this._config.movie;
    if (!M || !M.on) {
      this._mm = false;
      return;
    }
    const now = Date.now();
    const p = this._st(this._config.entities.player);
    const live = !!p && LIVE.includes(p.state) && !!p.attributes.media_title;
    const paused = live && p.state === 'paused';
    const playing = live && !paused;
    if (playing) {
      if (!this._mmPlay) this._mmPlay = now;
      this._mmPause = 0;
    } else {
      this._mmPlay = 0;
      if (paused && !this._mmPause) this._mmPause = now;
      if (!live) this._mmPause = 0;
    }
    if (!live) {
      /* The movie is over: forget that it was closed by hand, and go back if that is the setting. */
      if (this._mmWasLive) {
        this._mmDismissed = false;
        this._mmResume = false;
        if (M.endBack) this._mm = false;
      }
      this._mmWasLive = false;
      return;
    }
    this._mmWasLive = true;
    if (this._mm) {
      if (paused && (M.paused === 'now' || (M.paused === 'later' && now - this._mmPause >= 120000))) {
        this._mm = false;
        this._mmResume = true;
      }
    } else if (playing && (this._mmResume || (M.start === 'auto' && !this._mmDismissed && now - this._mmPlay >= (Number(M.wait) || 0) * 1000))) {
      this._movieOpen();
    }
  }
  _movieOpen() {
    this._mm = true;
    this._mmDismissed = false;
    this._mmResume = false;
    this._mmTouch = Date.now();
    this._view = 'playing';
    this.requestUpdate();
  }
  _movieClose() {
    this._haptic();
    this._mm = false;
    this._mmDismissed = true;
    this._mmResume = false;
    this._mmHolding = false;
    clearTimeout(this._mmHoldTimer);
    this.requestUpdate();
  }
  _moviePower() {
    const M = this._config.movie;
    const s = M.powerScene && M.powerScene !== 'off' ? this._config.scenes.find((x) => x.gen && x.gen.id === M.powerScene) : null;
    this._haptic('heavy');
    if (s) this._runScene(s);
    else this._allOff();
    this._movieClose();
  }
  _movieHint(text) {
    this._mmHint = text;
    clearTimeout(this._mmHintTimer);
    this._mmHintTimer = setTimeout(() => {
      this._mmHint = '';
      this.requestUpdate();
    }, 2200);
    this.requestUpdate();
  }
  _renderMovie() {
    const c = this._config;
    const M = c.movie;
    if (!M || !M.on) return nothing;
    const p = this._st(c.entities.player);
    const a = (p && p.attributes) || {};
    const live = !!p && LIVE.includes(p.state) && !!a.media_title;
    const playing = live && p.state !== 'paused';
    const on = this._mm && !this._preview;
    const pic = live && a.entity_picture;
    const art = this._mmArt.get(pic ? (this._hass.hassUrl ? this._hass.hassUrl(pic) : pic) : '');
    const dur = live ? Number(a.media_duration) || 0 : 0;
    const pos = dur ? this._position(p) : 0;
    const now = Date.now();
    const off = M.powerScene && M.powerScene !== 'off' ? c.scenes.find((x) => x.gen && x.gen.id === M.powerScene) : null;
    const powerName = off ? `Run ${off.name}` : 'Turn everything off';
    const holdEnd = () => {
      if (!this._mmHolding) return;
      clearTimeout(this._mmHoldTimer);
      this._mmHolding = false;
      this._movieHint(`Hold to ${off ? `run ${off.name}` : 'turn everything off'}`);
    };
    const holdStart = (e) => {
      if (e && e.button !== undefined && e.button !== 0) return;
      this._mmHolding = true;
      this._movieHint('Keep holding');
      clearTimeout(this._mmHoldTimer);
      this._mmHoldTimer = setTimeout(() => {
        this._mmHolding = false;
        this._moviePower();
      }, (Number(c.hold) || 0.9) * 1000);
      this.requestUpdate();
    };
    return renderMovie({
      M,
      on,
      art,
      title: live ? a.media_title : '',
      left: dur ? remaining(dur - pos) : '',
      frac: dur ? pos / dur : 0,
      hasLength: !!dur,
      playing,
      clock: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: c.clock !== '24' }),
      faded: on && Number(M.fade) > 0 && playing && !this._mmHolding && now - this._mmTouch > Number(M.fade) * 1000,
      holding: !!this._mmHolding,
      hint: this._mmHint || '',
      powerName,
      handlers: {
        touch: (e) => {
          e.stopPropagation();
          this._mmTouch = Date.now();
          this.requestUpdate();
        },
        exit: () => this._movieClose(),
        toggle: () => this._player('media_play_pause'),
        power: () => this._moviePower(),
        holdStart,
        holdEnd,
        holdKey: (e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
            e.preventDefault();
            holdStart({});
          }
        },
      },
    });
  }

  /* ---------- player ---------- */
  _player(cmd) {
    this._haptic();
    this._call('media_player', cmd, { entity_id: this._config.entities.player });
  }
  _remote(cmd) {
    this._haptic();
    this._call('remote', 'send_command', { entity_id: this._config.entities.remote, command: cmd });
  }
  _skip(dir) {
    if (this._st(this._config.entities.remote)) this._remote(dir > 0 ? 'skip_forward' : 'skip_backward');
    else this._player(dir > 0 ? 'media_next_track' : 'media_previous_track');
  }

  /* ---------- render ---------- */
  render() {
    if (!this._hass) return nothing;
    const c = this._config;
    const e = c.entities;
    this._movieStep();
    const levels = c.lights.filter((l) => l.ids.some((id) => this._st(id))).map((l) => this._lightPct(l) / 100);
    const house = levels.length ? levels.reduce((a, b) => a + b, 0) / levels.length : 0;
    const missing = this._needSetup ? [] : this._watched.filter((id) => !this._hass.states[id]);

    return html`
      <div class="root" style="--house:${house.toFixed(3)};--hold:${Number(c.hold) || 0.9}s;${c.dim && this._st('sun.sun')?.state === 'below_horizon' ? 'filter:brightness(.72);' : ''}" @pointerdown=${this._wake} @keydown=${this._wake}>
        ${this._renderTop(missing)} ${this._renderStage()} ${this._renderScenes()}
        <div class="side">${this._renderSound()}
          <div class="rule"></div>
          ${this._renderLights()}
        </div>
        ${this._renderEquip()} ${this._renderDark()} ${this._renderMovie()} ${extrasSheet(this, 'theater')} ${this._renderShow()} ${this._notes.render()}
      </div>
    `;
  }

  _renderDark() {
    const c = this._config;
    const p = this._st(c.entities.player);
    const now = Date.now();
    const playing = !!p && p.state === 'playing' && !!p.attributes.media_title;
    const on =
      c.dark_room !== false &&
      playing &&
      this._playSince > 0 &&
      now - this._playSince >= (Number(c.dark_room_delay) || 60) * 1000 &&
      now > this._wakeUntil &&
      !this._mm &&
      !this._preview;
    let title = '';
    let left = '';
    let vol = '';
    if (playing) {
      const a = p.attributes;
      title = a.media_title;
      const dur = Number(a.media_duration) || 0;
      if (dur) left = remaining(dur - this._position(p));
      const r = this._st(c.entities.receiver);
      if (this._isOn(r) && r.attributes.volume_level != null) {
        const v = Math.round(r.attributes.volume_level * 200) / 2;
        vol = r.attributes.is_volume_muted ? 'Muted' : `Volume ${Number.isInteger(v) ? v : v.toFixed(1)}`;
      }
    }
    return html`
      <div
        class="dark ${on ? 'on' : ''}"
        aria-hidden=${on ? 'false' : 'true'}
        @pointerdown=${(e) => {
          e.stopPropagation();
          this._wake();
          this.requestUpdate();
        }}
      >
        <div class="dark-main">
          <p class="dark-title">${title}</p>
          <p class="dark-left">${left}</p>
        </div>
        <div class="dark-foot"><span>${vol}</span><span>Touch for controls</span></div>
      </div>
    `;
  }

  _position(p) {
    const a = p.attributes;
    const dur = Number(a.media_duration) || 0;
    const sk = this._seeked;
    let pos;
    if (sk && Date.now() - sk.t < 3000) {
      pos = sk.pos + (p.state === 'playing' ? (Date.now() - sk.t) / 1000 : 0);
    } else {
      pos = Number(a.media_position) || 0;
      if (p.state === 'playing' && a.media_position_updated_at) {
        pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
      }
    }
    return Math.max(0, dur ? Math.min(dur, pos) : pos);
  }

  _renderTop(missing) {
    const c = this._config;
    const mode = this._st(c.entities.mode);
    const modeName = mode && this._up(mode) ? mode.state : '';
    const live = modeName && modeName !== c.off_mode;
    const now = c.clock === 'off' ? '' : new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: c.clock !== '24' });
    return html`
      <header class="top">
        <div class="brand">
          <h1>${c.title}</h1>
          ${modeName ? html`<span class="mode">${live ? html`<i></i>` : nothing}${modeName}</span>` : nothing}
        </div>
        ${missing.length || this._needSetup || (this._unset || []).length ? this._renderSetup(missing) : nothing}
        <div class="top-right">
          <span class="hint ${this._hint ? 'show' : ''}" role="status">${this._hint}</span>
          ${this._showtime() ? html`<button class="xt-pill" aria-haspopup="dialog" @click=${() => this._openShow()}>${this._showtime().short}</button>` : nothing}
          ${extrasPill(this, 'theater')}
          <span class="clock">${now}</span>
          <button
            class="hold ${this._holding ? 'holding' : ''}"
            aria-label="Turn everything off. Press and hold."
            @pointerdown=${this._holdStart}
            @pointerup=${this._holdEnd}
            @pointerleave=${this._holdEnd}
            @pointercancel=${this._holdEnd}
            @keydown=${this._holdKey}
            @keyup=${this._holdEnd}
            @contextmenu=${(ev) => ev.preventDefault()}
          >
            <svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5"></circle></svg>
            ${icons.power(22)}
          </button>
        </div>
      </header>
    `;
  }

  _renderStage() {
    const c = this._config;
    const e = c.entities;
    const p = this._st(e.player);
    const proj = this._st(e.projector);
    const recv = this._st(e.receiver);
    const hasRemote = !!this._st(e.remote);
    const live = p && LIVE.includes(p.state) && !!p.attributes.media_title;
    const theaterOff = !this._isOn(proj) && !this._isOn(recv);
    const playing = p && p.state === 'playing';
    const pic = live && c.show_art !== false && p.attributes.entity_picture;
    const picUrl = this._art.get(pic ? (this._hass.hassUrl ? this._hass.hassUrl(pic) : pic) : '');
    const allApps = (p && p.attributes.source_list) || [];
    const apps = (this._apps || []).length ? this._apps.filter((a) => allApps.includes(a)) : allApps.slice(0, 12);
    const view = this._view === 'remote' && hasRemote ? 'remote' : this._view === 'apps' && apps.length ? 'apps' : 'playing';
    const show = this._showtime();

    let body;
    if (view === 'apps') {
      /* Fewer apps get bigger tiles: the grid is sized to the number chosen, and scrolls only when there are many. */
      const n = apps.length;
      const cols = n <= 4 ? Math.min(n, 2) : n <= 9 ? 3 : n <= 16 ? 4 : 5;
      const rows = Math.ceil(n / cols);
      const narrow = n <= 4 ? Math.min(n, 2) : 3;
      const pic = n <= 2 ? 120 : n <= 4 ? 96 : n <= 6 ? 76 : n <= 9 ? 60 : n <= 12 ? 48 : 38;
      const type = n <= 4 ? 20 : n <= 6 ? 17.5 : n <= 12 ? 15 : 13.5;
      body = html`<div class="apps" role="group" aria-label="Apps" style="--cols:${cols};--cols-n:${narrow};--rows:${rows};--rows-n:${Math.ceil(n / narrow)};--pic:${pic}px;--type:${type}px">
        ${apps.map((a) => html`<button aria-pressed=${live && p.attributes.app_name === a} @click=${() => this._launch(a)}>${(this._appArt || {})[a] ? html`<img alt="" src=${this._appArt[a]} @error=${(e) => (e.target.style.display = 'none')} />` : appIcon(a)}<span>${a}</span></button>`)}
      </div>`;
    } else if (view === 'remote') {
      body = html`
        <div class="remote">
          <div class="pad" role="group" aria-label="Direction pad">
            <span></span>
            <button aria-label="Up" @click=${() => this._remote('up')}>${icons.up(30)}</button>
            <span></span>
            <button aria-label="Left" @click=${() => this._remote('left')}>${icons.left(30)}</button>
            <button class="select" @click=${() => this._remote('select')}>Select</button>
            <button aria-label="Right" @click=${() => this._remote('right')}>${icons.right(30)}</button>
            <span></span>
            <button aria-label="Down" @click=${() => this._remote('down')}>${icons.down(30)}</button>
            <span></span>
          </div>
          <div class="remote-keys">
            <button class="key" @click=${() => this._remote('menu')}>${icons.back(20)}Back</button>
            <button class="key" @click=${() => this._player('media_play_pause')}>
              ${playing ? icons.pause(20) : icons.play(20)}${playing ? 'Pause' : 'Play'}
            </button>
            <button class="key" @click=${() => this._remote('home')}>${icons.tv(20)}Home</button>
          </div>
        </div>
      `;
    } else if (live) {
      const a = p.attributes;
      const dur = Number(a.media_duration) || 0;
      const real = this._position(p);
      const pos = this._scrub ?? real;
      const left = Math.max(0, dur - pos);
      const sub = a.media_series_title || a.media_artist || '';
      let ends = '';
      if (dur && playing && c.show_ends !== false) {
        ends = `Ends at ${new Date(Date.now() + left * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: c.clock !== '24' })}`;
      } else if (p.state === 'paused') ends = 'Paused';
      body = html`
        <div class="np">
          ${picUrl ? html`<div class="art"><img src=${picUrl} alt="" /></div>` : nothing}
          <div class="np-text">
            <h2 class="title">${a.media_title}</h2>
            ${sub ? html`<p class="sub">${sub}</p>` : nothing}
            ${ends ? html`<p class="ends">${ends}</p>` : nothing}
          </div>
        </div>
        ${dur
          ? html`<div class="progress">
              <span>${clock(pos)}</span>
              <theater-control-slider
                thin
                class="scrub"
                label="Playback position. Drag to jump."
                value-text=${clock(pos)}
                .min=${0}
                .max=${Math.round(dur)}
                .step=${1}
                .value=${Math.round(real)}
                @slide=${(ev) => (this._scrub = ev.detail.value)}
                @commit=${(ev) => this._seek(ev.detail.value)}
              ></theater-control-slider>
              <span>-${clock(left)}</span>
            </div>`
          : nothing}
        <div class="transport">
          <button class="round" aria-label="Back 10 seconds" @click=${() => this._skip(-1)}>${icons.back10(28)}</button>
          <button class="round primary" aria-label=${playing ? 'Pause' : 'Play'} @click=${() => this._player('media_play_pause')}>
            ${playing ? icons.pause(32) : icons.play(32)}
          </button>
          <button class="round" aria-label="Forward 10 seconds" @click=${() => this._skip(1)}>${icons.fwd10(28)}</button>
        </div>
      `;
    } else {
      const first = c.scenes[0];
      body = html`
        <div class="idle">
          <h2 class="title">${theaterOff ? 'The theater is off' : 'Nothing playing'}</h2>
          <p>
            ${theaterOff
              ? 'Start a scene and the projector, sound and lights set themselves.'
              : !p
              ? 'No Apple TV is chosen yet.'
              : 'Pick something on the Apple TV and it shows up here.'}
          </p>
          ${show ? html`<p class="showline">${show.text}. ${show.sceneName} starts ${this._lead ? `${this._lead} min before so the projector is warm` : 'then'}.</p>` : nothing}
          <div class="ctas">
            ${theaterOff && first ? html`<button class="cta" @click=${() => this._runScene(first)}>Start ${first.name}</button>` : nothing}
            ${!theaterOff && apps.length ? html`<button class="cta" @click=${() => (this._view = 'apps')}>Open an app</button>` : nothing}
            ${theaterOff && this._hass.states[SHOW] ? html`<button class="cta quiet" @click=${() => this._openShow()}>${show ? 'Change showtime' : 'Set a showtime'}</button>` : nothing}
          </div>
        </div>
      `;
    }

    return html`
      <section class="stage" aria-label="Now playing">
        <div class="spill ${picUrl && view === 'playing' ? 'on' : ''}" style=${picUrl ? `background-image:url("${picUrl}")` : ''}></div>
        <div class="scrim"></div>
        <div class="stage-top">
          ${(this._players || []).length > 1
            ? html`<div class="seg" role="group" aria-label="Player">${this._players.map((x) => html`<button aria-pressed=${x.id === this._playerId} @click=${() => this._pickPlayer(x)}>${x.name}</button>`)}</div>`
            : html`<span class="app">${live ? p.attributes.app_name || 'Apple TV' : ''}</span>`}
          ${hasRemote || apps.length || (c.movie.on && live)
            ? html`<div class="seg" role="group" aria-label="Stage view">
                <button aria-pressed=${view === 'playing'} @click=${() => (this._view = 'playing')}>Now playing</button>
                ${hasRemote ? html`<button aria-pressed=${view === 'remote'} @click=${() => (this._view = 'remote')}>Remote</button>` : nothing}
                ${apps.length ? html`<button aria-pressed=${view === 'apps'} @click=${() => (this._view = 'apps')}>Apps</button>` : nothing}
                ${c.movie.on && live ? html`<button aria-pressed="false" @click=${() => { this._haptic(); this._movieOpen(); }}>Movie mode</button>` : nothing}
              </div>`
            : nothing}
        </div>
        ${body}
      </section>
    `;
  }

  _renderScenes() {
    const c = this._config;
    const mode = this._st(c.entities.mode);
    const pv = this._preview;
    return html`
      <section class="scenes" aria-label="Scenes">
        ${c.scenes.map((s) => {
          const st = this._st(s.script);
          const running = s.gen ? (st && st.state === 'on' && this._lastGen === s.gen.id) || this._starting === s.gen.id : (st && st.state === 'on') || this._starting === s.script;
          const on = !!mode && !!s.mode && mode.state === s.mode;
          return html`
            <button
              class="scene ${on ? 'on' : ''} ${running ? 'running' : ''}"
              aria-pressed=${on}
              ?disabled=${!st}
              @pointerdown=${(e) => this._sceneDown(s, e)}
              @pointerup=${this._sceneUp}
              @pointerleave=${this._sceneUp}
              @pointercancel=${this._sceneUp}
              @contextmenu=${(e) => e.preventDefault()}
              @click=${() => this._sceneClick(s)}
            >
              <span class="ico">${(icons[s.icon] || icons.film)(24)}</span>
              <span class="txt"><b>${s.name}</b><small>${running ? 'Starting' : s.detail || ''}</small></span>
            </button>
          `;
        })}
        ${pv
          ? html`
              <div class="veil" @pointerdown=${(e) => { e.stopPropagation(); this._preview = null; }}></div>
              <div class="preview at-${Math.min(2, Math.max(0, c.scenes.indexOf(pv)))}${c.scenes.indexOf(pv) === c.scenes.length - 1 && c.scenes.length > 1 ? ' at-end' : ''}" role="dialog" aria-label=${`What ${pv.name} does`}>
                <p class="preview-title">${pv.name} will set</p>
                ${pv.changes && pv.changes.length
                  ? html`<ul>${pv.changes.map((t) => html`<li>${t}</li>`)}</ul>`
                  : html`<p class="preview-none">${pv.detail || 'No details listed for this scene.'}</p>`}
                <div class="preview-actions">
                  <button class="key" @click=${() => (this._preview = null)}>Cancel</button>
                  <button class="key go" @click=${() => { const s = pv; this._preview = null; this._runScene(s); }}>Run ${pv.name}</button>
                </div>
              </div>
            `
          : nothing}
      </section>
    `;
  }

  _renderSound() {
    const c = this._config;
    const r = this._st(c.entities.receiver);
    const on = this._isOn(r);
    const a = (r && r.attributes) || {};
    const actual = a.volume_level != null ? Math.round(a.volume_level * 200) / 2 : 0;
    const vol = this._optGet('vol', actual);
    const muted = !!a.is_volume_muted;
    const max = Math.max(c.max_volume, Math.ceil(actual));
    const fmt = on && c.show_badge !== false ? soundFormat(a) : null;
    const usual = c.usual_saved ? Number(c.usual_volume) || 0 : this._usual ?? (Number(c.usual_volume) || 0);
    const shown = Number.isInteger(vol) ? String(vol) : vol.toFixed(1);
    return html`
      <section class="sound" aria-label="Sound">
        <div class="head">
          <span class="label">Volume</span>
          ${!r || !on
            ? html`<span class="readout">${!r ? 'Not chosen' : 'Receiver is off'}</span>`
            : fmt
            ? html`<span class="badge ${fmt.lit ? 'lit' : ''}" title=${fmt.lit ? 'The receiver reports it is decoding this format' : 'Sound mode'}>${fmt.name}</span>`
            : nothing}
        </div>
        <div class="vol-row">
          <button
            class="num ${!on || muted ? 'quiet' : ''}"
            aria-label=${on ? `Volume ${shown}. Press and hold to save as your usual level.` : 'Receiver is off'}
            ?disabled=${!on}
            @pointerdown=${(e) => this._usualDown(vol, e)}
            @pointerup=${this._usualUp}
            @pointerleave=${this._usualUp}
            @pointercancel=${this._usualUp}
            @contextmenu=${(e) => e.preventDefault()}
          >
            ${on ? shown : 'Off'}
          </button>
          <button
            class="toggle screen"
            aria-label="Mute"
            aria-pressed=${muted}
            ?disabled=${!on}
            @click=${() => {
              this._haptic();
              this._call('media_player', 'volume_mute', { entity_id: c.entities.receiver, is_volume_muted: !muted });
            }}
          >
            ${muted ? icons.mute(24) : icons.volume(24)}
          </button>
        </div>
        <div class="ribbon">
          <button class="step" aria-label="Volume down" ?disabled=${!on} @click=${() => this._nudgeVolume(-1, vol)}>${icons.minus(22)}</button>
          <theater-control-slider
            relative
            label="Volume"
            style="--tcs-tick-gap:${(100 / (max / 2)).toFixed(4)}%"
            .min=${0}
            .max=${max}
            .step=${0.5}
            .value=${on ? vol : 0}
            .disabled=${!on}
            @slide=${(ev) => this._setVolume(ev.detail.value, false)}
            @commit=${(ev) => this._setVolume(ev.detail.value, true)}
          >
            ${on && usual > 0 && usual <= max ? html`<i class="usual" style="left:${((usual / max) * 100).toFixed(2)}%"></i>` : nothing}
          </theater-control-slider>
          <button class="step" aria-label="Volume up" ?disabled=${!on} @click=${() => this._nudgeVolume(1, vol)}>${icons.plus(22)}</button>
        </div>
        ${c.sources.length
          ? html`<div class="seg sources" role="group" aria-label="Source">
              ${c.sources.map(
                (s) => html`<button
                  aria-pressed=${on && a.source === s.source}
                  ?disabled=${!on}
                  @click=${() => {
                    this._haptic();
                    this._call('media_player', 'select_source', { entity_id: c.entities.receiver, source: s.source });
                  }}
                >
                  ${s.name}
                </button>`
              )}
            </div>`
          : nothing}
      </section>
    `;
  }

  _renderPlan(byRole) {
    const room = this._config.room;
    const projOn = this._isOn(this._st(this._config.entities.projector));
    const lamp = (lvl) => (lvl > 0 ? `rgba(255,184,102,${(0.45 + 0.55 * lvl).toFixed(2)})` : 'rgba(238,234,228,0.2)');
    const glow = (lvl) => (lvl > 0 ? 0.12 + Math.sqrt(lvl) * 0.5 : 0).toFixed(2);
    const rows = Math.max(1, Number(room.ceiling_rows) || 1);
    const ceil = byRole.ceiling ?? 0;
    const sc = byRole.sconces ?? 0;
    const en = byRole.entry ?? 0;
    const spread = (n, a, b) => Array.from({ length: n }, (_, i) => (n === 1 ? (a + b) / 2 : a + (i * (b - a)) / (n - 1)));
    const dots = [];
    spread(rows, 46, 132).forEach((y) => [34, 58, 82, 106].forEach((x) => dots.push([x, y])));
    const left = spread(Math.max(0, Number(room.sconces_left) || 0), 42, 138);
    const right = spread(Math.max(0, Number(room.sconces_right) || 0), 52, 112);
    return svg`
      <svg class="plan" viewBox="0 0 140 184" role="img" aria-label="Room plan showing which lights are on">
        <defs>
          <radialGradient id="tcc-lamp"><stop offset="0" stop-color="#ffb866" stop-opacity="0.6"/><stop offset="1" stop-color="#ffb866" stop-opacity="0"/></radialGradient>
          <radialGradient id="tcc-screen"><stop offset="0" stop-color="#dde6fa" stop-opacity="0.55"/><stop offset="1" stop-color="#dde6fa" stop-opacity="0"/></radialGradient>
        </defs>
        <path d="M94 176H7V7h126v169h-11" fill="none" stroke="rgba(238,234,228,0.26)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        ${projOn ? svg`<ellipse cx="70" cy="18" rx="50" ry="22" fill="url(#tcc-screen)"/>` : nothing}
        <path d="M32 15h76" stroke=${projOn ? '#dde6fa' : 'rgba(238,234,228,0.3)'} stroke-width="2.6" stroke-linecap="round"/>
        <rect x="42" y="150" width="56" height="15" rx="4" fill="none" stroke="rgba(238,234,228,0.2)" stroke-width="1.2"/>
        ${dots.map(([x, y]) => svg`<circle cx=${x} cy=${y} r="19" fill="url(#tcc-lamp)" opacity=${glow(ceil)}/>`)}
        ${dots.map(([x, y]) => svg`<circle cx=${x} cy=${y} r="2.4" fill=${lamp(ceil)}/>`)}
        ${left.map((y) => svg`<circle cx="11" cy=${y} r="19" fill="url(#tcc-lamp)" opacity=${glow(sc)}/><rect x="9" y=${y - 5} width="3.4" height="10" rx="1.2" fill=${lamp(sc)}/>`)}
        ${right.map((y) => svg`<circle cx="129" cy=${y} r="19" fill="url(#tcc-lamp)" opacity=${glow(sc)}/><rect x="127.6" y=${y - 5} width="3.4" height="10" rx="1.2" fill=${lamp(sc)}/>`)}
        ${[88, 127].map((x) => svg`<circle cx=${x} cy="173" r="17" fill="url(#tcc-lamp)" opacity=${glow(en)}/><rect x=${x - 5} y="171" width="10" height="3.4" rx="1.2" fill=${lamp(en)}/>`)}
      </svg>
    `;
  }

  _renderLights() {
    const c = this._config;
    const byRole = {};
    const pcts = c.lights.map((l) => {
      const pct = this._lightPct(l);
      if (l.role) byRole[l.role] = pct / 100;
      return pct;
    });
    const followId = this._followAuto || c.entities.follow;
    const follow = this._st(followId);
    const followOn = !!follow && follow.state === 'on';
    return html`
      <section class="lights" aria-label="Lights">
        <div class="head">
          <span class="label">Lights</span>
          <div class="chips" role="group" aria-label="Light presets">
            ${c.light_presets.map((p) => {
              const match = c.lights.length > 0 && c.lights.every((l, i) => p.levels?.[l.role] == null || p.levels[l.role] === pcts[i]);
              return html`<button class="chip" aria-pressed=${match} @click=${() => this._applyPreset(p)}>${p.name}</button>`;
            })}
          </div>
        </div>
        <div class="lights-body">
          ${this._renderPlan(byRole)}
          <div class="bars">
            ${c.lights.map((l, i) => {
              const s = l.ids.map((id) => this._st(id)).find(Boolean);
              const ok = l.ids.some((id) => this._up(this._st(id)));
              const pct = pcts[i];
              return html`
                <div class="bar-row">
                  <theater-control-slider
                    label=${`${l.name} brightness`}
                    value-text=${`${pct}%`}
                    .min=${0}
                    .max=${100}
                    .step=${1}
                    .value=${pct}
                    .disabled=${!ok}
                    @slide=${(ev) => this._setLight(l, ev.detail.value, false)}
                    @commit=${(ev) => this._setLight(l, ev.detail.value, true)}
                  >
                    <div class="bar-label ${pct > 0 ? 'lit' : ''}"><span>${l.name}</span><span>${!s ? 'Not chosen' : !ok ? 'Offline' : pct > 0 ? `${pct}%` : 'Off'}</span></div>
                  </theater-control-slider>
                  <button class="toggle lamp" aria-label=${`${l.name} on or off`} aria-pressed=${pct > 0} ?disabled=${!ok} @click=${() => this._toggleLight(l)}>
                    ${icons.bulb(22)}
                  </button>
                </div>
              `;
            })}
          </div>
        </div>
        <div class="follow">
          <div><b>Follow the movie</b><small>Dim on play, raise on pause</small></div>
          <button
            class="switch"
            role="switch"
            aria-label="Follow the movie"
            aria-checked=${followOn}
            ?disabled=${!follow}
            @click=${() => {
              this._haptic();
              this._call(followId.split('.')[0], 'toggle', { entity_id: followId });
            }}
          ></button>
        </div>
      </section>
    `;
  }

  _renderEquip() {
    const e = this._config.entities;
    const device = (id, name, icon) => {
      const s = this._st(id);
      const on = this._isOn(s);
      return html`
        <div class="device ${on ? 'is-on' : ''}">
          <span class="dico">${icon(26)}</span>
          <span class="txt"><b>${name}</b><small>${!s ? 'Not chosen' : !this._up(s) ? 'Offline' : on ? 'On' : 'Off'}</small></span>
          <button
            class="switch"
            role="switch"
            aria-label=${name}
            aria-checked=${on}
            ?disabled=${!s}
            @click=${() => {
              this._haptic('medium');
              this._call('media_player', on ? 'turn_off' : 'turn_on', { entity_id: id });
            }}
          ></button>
        </div>
      `;
    };
    return html`
      <section class="equip" aria-label="Equipment">
        ${device(e.projector, 'Projector', icons.projector)} ${device(e.receiver, 'Receiver', icons.receiver)}
      </section>
    `;
  }

  _renderSetup(missing) {
    if (this._needSetup) {
      return html`
        <details class="setup">
          <summary>Set up needed</summary>
          <div class="setup-panel">
            <p>Open the Settings tab, go to System, and tap Set up. Then choose your devices under Devices and Lighting.</p>
          </div>
        </details>
      `;
    }
    const unset = this._unset || [];
    return html`
      <details class="setup">
        <summary>${unset.length ? `${unset.length} still to choose` : `${missing.length} not answering`}</summary>
        <div class="setup-panel">
          ${unset.length ? html`<p>Not chosen yet: ${unset.join(', ')}. Open the Settings tab and pick them under Devices and Lighting.</p>` : nothing}
          ${missing.length
            ? html`<p>These were chosen but Home Assistant no longer has them. Pick replacements in the Settings tab.</p>
                <ul>
                  ${missing.map((id) => html`<li><code>${id}</code></li>`)}
                </ul>`
            : nothing}
        </div>
      </details>
    `;
  }
}

if (!customElements.get('theater-control-card')) {
  customElements.define('theater-control-card', TheaterControlCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: 'theater-control-card',
    name: 'Theater Control',
    description: 'One-screen control for a home theater: scenes, now playing, sound, lights and equipment.',
    preview: false,
  });
  console.info(`%c THEATER CONTROL %c ${VERSION} `, 'background:#47101b;color:#eeeae4', 'background:#eeeae4;color:#0a0a0a');
}
