import { html, svg, nothing } from 'lit';
import { TcBase } from './base.js';
import { icons } from './icons.js';
import { styles } from './styles.js';
import { extra } from './extra.js';
import { extrasPill, extrasSheet, tileCss } from './tiles.js';
import { devicesAt } from './devices.js';
import { Notes, noteCss } from './notes.js';
import './slider.js';
import { settingsOf } from './settings-model.js';
import { artPalette, spread, hsToRgb } from './match.js';
import { AUTO_ID, buildAutomation, followEntity, isAdmin } from './parts.js';

const COLS = ['left', 'center', 'right'];
const COL_NAME = { all: 'All', left: 'Left', center: 'Center', right: 'Right' };

const col = (p) => [1, 2, 3, 4].map((n) => `light.theater_ceiling_${p}${n}`);
const DEFAULTS = {
  title: 'Theater',
  entities: {
    player: 'media_player.theater_apple_tv',
    projector: 'media_player.theater_projector',
    follow: 'input_boolean.theater_follow_movie',
    play_level: 'input_number.theater_follow_play',
    pause_level: 'input_number.theater_follow_pause',
    fade: 'input_number.theater_follow_fade',
  },
  ceiling: { left: col('l'), center: col('c'), right: col('r') },
  sconces: { wall: 'light.theater_sconces', entry: 'light.theater_entry_sconces' },
  room: { sconces_left: 3, sconces_right: 2 },
  screen_side: 1,
  colors: [
    { name: 'Warm white', color: { k: 2700 } },
    { name: 'Candle', color: { k: 2200 } },
    { name: 'Amber', color: { hs: [30, 92] } },
    { name: 'Velvet red', color: { hs: [350, 85] } },
    { name: 'Night blue', color: { hs: [228, 78] } },
  ],
  looks: [
    { id: 'bright', name: 'Bright', detail: 'Everything at full', levels: { left: 100, center: 100, right: 100, wall: 100, entry: 100 }, color: { k: 2700 } },
    { id: 'dim', name: 'Dim', detail: 'Soft, for talking', levels: { left: 30, center: 30, right: 30, wall: 40, entry: 40 }, color: { k: 2700 } },
    { id: 'movie', name: 'Movie', detail: 'Sconces low, ceiling off', levels: { left: 0, center: 0, right: 0, wall: 15, entry: 10 }, color: { k: 2700 } },
    { id: 'intermission', name: 'Intermission', detail: 'Halfway up', levels: { left: 40, center: 40, right: 40, wall: 60, entry: 60 }, color: { k: 2700 } },
    { id: 'cleanup', name: 'Clean-up', detail: 'Full, cool white', levels: { left: 100, center: 100, right: 100, wall: 100, entry: 100 }, color: { k: 5000 } },
    { id: 'off', name: 'Off', detail: 'All lights out', levels: { left: 0, center: 0, right: 0, wall: 0, entry: 0 } },
  ],
};

const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);
const colorArgs = (c) => (!c ? {} : { ...(c.k ? { color_temp_kelvin: c.k } : { hs_color: c.hs }), ...(c.b ? { brightness_pct: c.b } : {}) });
/* Rich colors a wheel makes hard to hit: fully saturated, and dim enough to read as deep rather than bright. */
const DEEP = [
  ['Crimson', [355, 100], 30],
  ['Ember', [16, 100], 30],
  ['Forest', [132, 100], 22],
  ['Teal', [178, 100], 22],
  ['Midnight', [238, 100], 22],
  ['Violet', [272, 100], 28],
  ['Wine', [325, 100], 26],
];
const colorCss = (c) => {
  if (!c) return '#ffb866';
  if (c.k) return c.k <= 2300 ? '#ffb866' : c.k <= 3000 ? '#ffd9a8' : c.k <= 4200 ? '#fff0dc' : '#dfe9ff';
  return `hsl(${c.hs[0]} 100% ${100 - c.hs[1] / 2}%)`;
};
const rgbToHs = (r, g, b) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return [Math.round(h), Math.round(max ? (d / max) * 100 : 0)];
};

class TheaterLightingCard extends TcBase {
  static properties = {
    ...TcBase.properties,
    _col: { state: true },
    _target: { state: true },
    _glowSel: { state: true },
    _sheet: { state: true },
    _swatch: { state: true },
    _pick: { state: true },
    _sec: { state: true },
    _sel: { state: true },
    _planOpen: { state: true },
  };
  static styles = [styles, extra, noteCss, tileCss];
  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this._notes = new Notes(this);
    this._config = DEFAULTS;
    this._col = 'all';
    this._target = 'both';
    this._glowSel = 'all';
    this._sheet = null;
    this._swatch = null;
    this._pick = { hs: [170, 75] };
    this._sec = 'levels';
    this._sel = [];
    this._planOpen = false;
    this.setConfig({});
  }

  setConfig(config) {
    const c = config || {};
    this._config = {
      ...DEFAULTS,
      ...c,
      entities: { ...DEFAULTS.entities, ...(c.entities || {}) },
      ceiling: { ...DEFAULTS.ceiling, ...(c.ceiling || {}) },
      sconces: { ...DEFAULTS.sconces, ...(c.sconces || {}) },
      room: { ...DEFAULTS.room, ...(c.room || {}) },
    };
    const k = this._config;
    this._ids = {
      left: arr(k.ceiling.left),
      center: arr(k.ceiling.center),
      right: arr(k.ceiling.right),
      wall: arr(k.sconces.wall),
      entry: arr(k.sconces.entry),
      glow: [],
    };
    this._baseIds = this._ids;
    try {
      const i = this._ids;
      localStorage.setItem('tcc:base:lighting', JSON.stringify({ columns: { left: i.left, center: i.center, right: i.right }, wall: i.wall, entry: i.entry, screenSide: Number(k.screen_side) || 1 }));
    } catch (_) {}
    this._rewatch();
  }
  _rewatch() {
    const k = this._config;
    const custom = (this._custom || []).flatMap((g) => g.ids);
    this._auto = this._hass ? followEntity(this._hass) : undefined;
    const e = k.entities;
    const ents = this._auto ? [e.player, e.projector, this._auto] : Object.values(e);
    this._unsetLights = !Object.values(this._ids).flat().length;
    const segs = this._hass && this._stg && this._ids.glow.length ? this._glowParts().filter((p) => p.seg).map((p) => p.id) : [];
    this._watched = [...ents, ...Object.values(this._ids).flat(), ...segs, ...custom, ...(this._xtIds || []), 'sun.sun'].filter(Boolean);
    this._sig = [];
  }
  /* Saved settings win over the dashboard file. */
  _settingsChanged(st) {
    this._xtIds = devicesAt(st, 'lighting').flatMap((d) => d.ids);
    const L = st.legacy ? st.saved.lighting || {} : st.lighting;
    if (!st.legacy) this._config = { ...this._config, entities: { player: st.entities.player, projector: st.entities.projector } };
    this._ids = {
      left: L.columns ? st.lighting.columns.left : this._baseIds.left,
      center: L.columns ? st.lighting.columns.center : this._baseIds.center,
      right: L.columns ? st.lighting.columns.right : this._baseIds.right,
      wall: L.wall ? st.lighting.wall : this._baseIds.wall,
      entry: L.entry ? st.lighting.entry : this._baseIds.entry,
      glow: (st.lighting.glow || []).filter(Boolean),
    };
    if (this._glowSel !== 'all' && !this._ids.glow.includes(this._glowSel)) this._glowSel = 'all';
    this._custom = st.lighting.custom || [];
    const have = this._allIds();
    if (this._sel.some((id) => !have.includes(id))) this._setSel(this._sel.filter((id) => have.includes(id)));
    this._rewatch();
  }

  /* ---------- light helpers ---------- */
  _one(id) {
    const s = this._st(id);
    if (!s || s.state !== 'on') return 0;
    const b = s.attributes.brightness;
    return b == null ? 100 : Math.max(1, Math.round((b / 255) * 100));
  }
  _pct(ids) {
    const live = ids.filter((id) => this._st(id));
    const avg = live.length ? Math.round(live.reduce((a, id) => a + this._one(id), 0) / live.length) : 0;
    return this._optGet(ids.join(), avg);
  }
  _ok(ids) {
    return ids.some((id) => this._up(this._st(id)));
  }
  _ceilingIds(which = this._col) {
    return which === 'all' ? [...this._ids.left, ...this._ids.center, ...this._ids.right] : this._ids[which];
  }
  _allIds() {
    return Object.values(this._ids).flat();
  }
  _set(ids, pct, extraArgs = {}) {
    if (!ids.length) return;
    if (pct <= 0) this._call('light', 'turn_off', { entity_id: ids, ...(extraArgs.transition ? { transition: extraArgs.transition } : {}) });
    else this._call('light', 'turn_on', { entity_id: ids, brightness_pct: pct, ...extraArgs });
  }
  _slide(ids, pct, final) {
    const key = ids.join();
    this._optSet(key, pct);
    const allKey = this._ceilingIds('all').join();
    if (key === allKey) COLS.forEach((c) => this._optSet(this._ids[c].join(), pct));
    else this._opt.delete(allKey);
    if (final) {
      this._flush(key);
      this._set(ids, pct);
      this._check(ids, pct > 0, 'Those lights');
    } else this._throttle(key, () => this._set(ids, pct));
  }
  _toggle(ids, label) {
    this._haptic();
    const on = this._pct(ids) > 0;
    this._opt.delete(ids.join());
    this._call('light', on ? 'turn_off' : 'turn_on', { entity_id: ids });
    this._check(ids, !on, label, () => this._toggle(ids, label));
  }
  _check(ids, wantOn, label, retry) {
    const id = ids.find((i) => this._st(i));
    if (id) this._expect(id, (s) => (s.state === 'on') === wantOn, label, retry);
  }
  _colorOf(id) {
    const s = this._st(id);
    if (!s || s.state !== 'on') return null;
    const a = s.attributes;
    const b = a.brightness ? { b: Math.max(1, Math.round(a.brightness / 2.55)) } : {};
    if (a.color_mode === 'color_temp' && a.color_temp_kelvin) return { k: a.color_temp_kelvin, ...b };
    if (a.hs_color) return { hs: [Math.round(a.hs_color[0]), Math.round(a.hs_color[1])], ...b };
    return null;
  }
  _cssOf(id) {
    const s = this._st(id);
    const rgb = s && s.state === 'on' && s.attributes.rgb_color;
    return rgb ? `rgb(${rgb.join(',')})` : colorCss(this._colorOf(id));
  }

  /* ---------- looks ---------- */
  _looks() {
    return Array.isArray(this._data.looks) ? this._data.looks : this._config.looks;
  }
  _applyLook(l) {
    this._haptic('medium');
    this._lastLook = l.id;
    const args = { transition: 1, ...colorArgs(l.color) };
    Object.entries(this._ids).forEach(([g, ids]) => {
      const v = l.levels?.[g];
      if (v == null || !ids.length) return;
      this._optSet(ids.join(), v);
      this._set(ids, v, v > 0 ? args : { transition: 1 });
    });
    this._optSet(this._ceilingIds('all').join(), Math.round((l.levels.left + l.levels.center + l.levels.right) / 3));
    const probe = Object.entries(this._ids).find(([g, ids]) => ids.length && l.levels?.[g] != null);
    if (probe) this._check(probe[1], l.levels[probe[0]] > 0, `${l.name}`, () => this._applyLook(l));
  }
  _capture() {
    const levels = {};
    Object.entries(this._ids).forEach(([g, ids]) => (levels[g] = this._pct(ids)));
    const lit = this._allIds().find((id) => this._colorOf(id));
    return { levels, color: lit ? this._colorOf(lit) : undefined };
  }
  _describe(levels) {
    const ceil = Math.round((levels.left + levels.center + levels.right) / 3);
    const sc = Math.round((levels.wall + levels.entry) / 2);
    if (!ceil && !sc) return 'All lights out';
    return `Ceiling ${ceil ? `${ceil}%` : 'off'}, sconces ${sc ? `${sc}%` : 'off'}`;
  }
  _lookActive(l) {
    if (this._unsetLights) return false;
    return Object.entries(this._ids).every(([g, ids]) => !ids.length || l.levels?.[g] == null || Math.abs(this._pct(ids) - l.levels[g]) <= 1);
  }
  async _saveLook(name) {
    name = (name || '').trim();
    if (!name) return;
    const cap = this._capture();
    const look = { id: `u${Date.now()}`, name, detail: this._describe(cap.levels), ...cap };
    const ok = await this._saveData({ looks: [...this._looks(), look] });
    this._sheet = null;
    if (ok) this._say(`Saved ${name}`);
  }
  async _editLook(id, change) {
    let looks = this._looks();
    const cur = looks.find((l) => l.id === id);
    if (!cur) return;
    if (change === 'delete') looks = looks.filter((l) => l.id !== id);
    else if (change === 'update') {
      const cap = this._capture();
      looks = looks.map((l) => (l.id === id ? { ...l, ...cap, detail: this._describe(cap.levels) } : l));
    } else looks = looks.map((l) => (l.id === id ? { ...l, name: change.name.trim() || l.name } : l));
    const ok = await this._saveData({ looks });
    this._sheet = null;
    if (ok) this._say(change === 'delete' ? `Deleted ${cur.name}` : change === 'update' ? `${cur.name} now matches the room` : 'Saved');
  }
  _lookDown(l, e) {
    if (e.button !== undefined && e.button !== 0) return;
    this._heldAt = 0;
    clearTimeout(this._lookTimer);
    this._lookTimer = setTimeout(() => {
      this._heldAt = Date.now();
      this._haptic('medium');
      this._sheet = { type: 'look', look: l, name: l.name };
    }, 480);
  }
  _lookUp() {
    clearTimeout(this._lookTimer);
  }
  _lookClick(l) {
    const held = this._heldAt && Date.now() - this._heldAt < 1200;
    this._heldAt = 0;
    if (held || this._sheet) return;
    this._applyLook(l);
  }

  /* ---------- color ---------- */
  _targetIds() {
    const ceil = this._ceilingIds('all');
    const sc = [...this._ids.wall, ...this._ids.entry];
    if (this._target === 'sel' && this._sel.length) return this._sel;
    return this._target === 'ceiling' ? ceil : this._target === 'sconces' ? sc : this._target === 'glow' ? this._glowIds() : [...ceil, ...sc, ...this._ids.glow];
  }

  /* ---------- screen glow ---------- */
  /* The glow from left to right: each strip, or its separately colored segments when Home Assistant offers them. */
  _glowParts() {
    const L = this._stg.lighting;
    const strips = this._ids.glow;
    const ents = (this._hass && this._hass.entities) || {};
    const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true });
    const dev = (id) => ents[id] && ents[id].device_id;
    const chosen = (L.glowSeg || []).filter((id) => this._st(id));
    let parts;
    if (chosen.length) {
      parts = [...chosen].sort(byName).map((id) => ({ id, strip: strips.find((s) => dev(s) && dev(s) === dev(id)) || strips[0], seg: true }));
    } else {
      parts = strips.flatMap((s) => {
        const segs = dev(s) ? Object.keys(ents).filter((e) => e !== s && e.startsWith('light.') && dev(e) === dev(s) && this._st(e)).sort(byName) : [];
        return segs.length ? segs.map((id) => ({ id, strip: s, seg: true })) : [{ id: s, strip: s, seg: false }];
      });
    }
    return L.glowFlip ? parts.reverse() : parts;
  }
  /* Segment colors stand until the whole strip is given one color or an effect from this screen. */
  _glowPlain(ids) {
    this._plainAt = this._plainAt || {};
    ids.forEach((id) => (this._plainAt[id] = Date.now()));
    this._posterHold = true;
  }
  _partCss(p) {
    if (!p.seg) return this._cssOf(p.id);
    const s = this._st(p.id);
    const rgb = s && s.attributes.rgb_color;
    const fresh = s && Date.parse(s.last_updated || 0) > ((this._plainAt || {})[p.strip] || 0);
    return rgb && fresh ? `rgb(${rgb.join(',')})` : this._cssOf(p.strip);
  }
  _glowIds() {
    return this._glowSel === 'all' ? this._ids.glow : [this._glowSel];
  }
  _glowEffects() {
    const seen = new Set();
    this._glowIds().forEach((id) => ((this._st(id)?.attributes.effect_list) || []).forEach((e) => seen.add(e)));
    return [...seen];
  }
  _glowEffect(name) {
    this._haptic();
    let ids = this._glowIds();
    const off = ids.filter((id) => this._st(id)?.state !== 'on');
    if (off.length) this._set(off, 40);
    this._glowPlain(ids);
    if (name) {
      this._call('light', 'turn_on', { entity_id: ids, effect: name });
      return;
    }
    /* Back to a plain color. Strips that list an "off" effect get that; the rest get their own color sent again. */
    ids.forEach((id) => {
      const a = this._st(id)?.attributes || {};
      const none = (a.effect_list || []).find((e) => /^(off|none|solid)$/i.test(e));
      if (none) this._call('light', 'turn_on', { entity_id: id, effect: none });
      else this._call('light', 'turn_on', { entity_id: id, ...(a.hs_color ? { hs_color: a.hs_color } : { color_temp_kelvin: a.color_temp_kelvin || 2700 }) });
    });
  }
  _glowNow() {
    const fx = this._glowIds().map((id) => this._st(id)).filter((s) => s && s.state === 'on').map((s) => s.attributes.effect).filter((e) => e && !/^(off|none|solid)$/i.test(e));
    return fx[0] || '';
  }
  _paint(color, quiet) {
    const ids = this._targetIds().filter((id) => this._st(id)?.state === 'on');
    if (!ids.length) {
      if (!quiet) this._say('Turn those lights on first, then pick a color');
      return false;
    }
    this._glowPlain(ids.filter((id) => this._ids.glow.includes(id)));
    this._call('light', 'turn_on', { entity_id: ids, ...colorArgs(color) });
    return true;
  }
  _openPicker() {
    const snap = this._targetIds()
      .map((id) => [id, this._colorOf(id)])
      .filter(([, c]) => c);
    if (!snap.length) return this._say('Turn those lights on first, then pick a color');
    this._swatchBefore = this._swatch;
    this._swatch = 'custom';
    const first = snap[0][1];
    const avg = Math.round(snap.reduce((n, [, c]) => n + (c.b || 100), 0) / snap.length);
    this._pick = { ...(first.k ? { k: first.k } : { hs: first.hs }), b: avg };
    this._sheet = { type: 'color', snap };
  }
  _pickSet(color) {
    /* Brightness carries over unless this change sets it. */
    if (color.b == null && this._pick && this._pick.b) color = { ...color, b: this._pick.b };
    this._pick = color;
    this._throttle('pick', () => this._paint(color, true), 260);
  }
  _wheel(e) {
    if (e.type === 'pointerdown') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (_) {}
      this._wheeling = true;
    }
    if (!this._wheeling) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const h = (Math.round((Math.atan2(dy, dx) * 180) / Math.PI) + 360) % 360;
    const s = Math.max(8, Math.min(100, Math.round((Math.hypot(dx, dy) / (r.width / 2) / 0.78) * 100)));
    this._pickSet({ hs: [h, s] });
  }
  _closePicker(keep) {
    this._flush('pick');
    if (keep) this._paint(this._pick, true);
    else {
      (this._sheet.snap || []).forEach(([id, c]) => this._call('light', 'turn_on', { entity_id: id, ...colorArgs(c) }));
      this._swatch = this._swatchBefore;
    }
    this._sheet = null;
  }

  /* ---------- screen side, follow, match ---------- */
  _screenSide() {
    this._haptic();
    const n = Math.max(1, Number(this._stg.saved.lighting?.screenSide ?? this._config.screen_side) || 1);
    const ids = COLS.flatMap((c) => this._ids[c].slice(0, n));
    COLS.forEach((c) => this._opt.delete(this._ids[c].join()));
    this._opt.delete(this._ceilingIds('all').join());
    this._call('light', 'turn_off', { entity_id: [...ids, ...this._ids.glow], transition: 1 });
    this._check(ids, false, 'The screen-side lights', () => this._screenSide());
  }
  /* With the Home Assistant parts installed, the levels live in Settings and the rule is rebuilt from them. */
  async _followLevel(key, delta, min, max) {
    const cur = this._stg.lighting.follow;
    const follow = { ...cur, [key]: Math.max(min, Math.min(max, cur[key] + delta)) };
    const saved = (this._data && this._data.settings) || {};
    await this._saveData({ settings: { lighting: { ...(saved.lighting || {}), follow } } });
    if (!isAdmin(this._hass)) return this._say('Saved, but only an admin login can update the rule');
    try {
      await this._hass.callApi('POST', `config/automation/config/${AUTO_ID}`, buildAutomation({ ...settingsOf(this._data), entities: { ...settingsOf(this._data).entities } }));
    } catch (_) {
      this._say('Saved, but Home Assistant did not accept the updated rule');
    }
  }
  _num(key, delta, min, max) {
    const id = this._config.entities[key];
    const s = this._st(id);
    if (!s) return;
    const v = Math.max(min, Math.min(max, Number(s.state) + delta));
    this._call('input_number', 'set_value', { entity_id: id, value: v });
  }
  updated() {
    this._matchMovie();
  }
  async _matchMovie() {
    if (!this._data.matchMovie || !this._hass) return;
    const p = this._st(this._config.entities.player);
    const pic = p && p.attributes.entity_picture;
    const waiting = p && ['paused', 'idle'].includes(p.state) && p.attributes.media_title && pic;
    if (!waiting) {
      if (p && p.state === 'playing') this._matched = null;
      return;
    }
    if (this._matched === pic) {
      /* Same artwork: only catch up if the glow has come on since. */
      if (this._poster && this._poster.pic === pic) this._sendPoster();
      return;
    }
    this._matched = pic;
    const url = this._hass.hassUrl ? this._hass.hassUrl(pic) : pic;
    const hs = await this._artColor(url);
    if (!hs) return;
    const on = (id) => this._st(id)?.state === 'on';
    const ids = [...this._ids.wall, ...this._ids.entry].filter(on);
    const poster = this._ids.glow.length && this._stg.lighting.matchGlow !== 'one';
    if (!poster) ids.push(...this._ids.glow.filter(on));
    if (ids.length) this._call('light', 'turn_on', { entity_id: ids, hs_color: hs, transition: 2 });
    if (!poster) {
      this._poster = null;
      return;
    }
    /* The screen glow takes the two strongest colors of the artwork, in the order they sit in the picture. */
    const pal = await artPalette(url, 2);
    if (this._matched !== pic) return;
    const want = Number(this._stg.lighting.matchStrength) || 70;
    const auto = (pal && pal.length ? pal : []).map((c) => {
      const h = rgbToHs(c[0], c[1], c[2]);
      return [h[0], Math.max(want - 15, Math.min(want + 15, h[1]))];
    });
    if (!auto.length) auto.push(hs);
    if (auto.length < 2) auto.push(auto[0]);
    this._poster = { pic, title: p.attributes.media_title, auto };
    this._posterHold = false;
    this.requestUpdate();
    this._sendPoster();
  }
  /* The two colors in use for this movie: the ones being edited, then the user's own for this title, then the artwork's. */
  _posterColors() {
    if (this._sheet && this._sheet.type === 'poster') return this._sheet.colors;
    const own = this._poster && (this._data.posterColors || {})[this._poster.title];
    return Array.isArray(own) && own.length === 2 ? own : this._poster.auto;
  }
  _posterOwn() {
    return !!(this._poster && (this._data.posterColors || {})[this._poster.title]);
  }
  _posterLive() {
    const p = this._st(this._config.entities.player);
    return !!(this._data.matchMovie && this._poster && p && ['paused', 'idle'].includes(p.state) && p.attributes.entity_picture === this._poster.pic);
  }
  async _sendPoster(force) {
    if (!this._poster || (this._posterHold && !force)) return;
    const parts = this._glowParts().filter((p) => this._st(p.strip)?.state === 'on');
    if (!parts.length) return;
    const two = this._posterColors();
    const key = `${this._poster.pic}|${parts.map((p) => p.id).join()}|${two.join()}`;
    if (this._segSent === key) return;
    this._segSent = key;
    this._posterHold = false;
    const cols = parts.length === 1 ? [two[0]] : spread(two.map(hsToRgb), parts.length).map((c) => rgbToHs(c[0], c[1], c[2]).map(Math.round));
    /* A few at a time, so a strip with many segments is not flooded with commands. */
    for (let i = 0; i < parts.length; i++) {
      if (this._segSent !== key) return;
      this._call('light', 'turn_on', { entity_id: parts[i].id, hs_color: cols[i], ...(parts[i].seg ? {} : { transition: 1 }) });
      if (parts[i].seg) await new Promise((r) => setTimeout(r, 200));
    }
  }
  _posterOpen() {
    this._sheet = { type: 'poster', side: 0, colors: this._posterColors().map((c) => [...c]) };
  }
  _posterEdit(hs, send) {
    const sh = this._sheet;
    const colors = sh.colors.map((c, i) => (i === sh.side ? hs : c));
    this._sheet = { ...sh, colors };
    if (send) this._sendPoster(true);
  }
  _posterDone(reset) {
    const sh = this._sheet;
    const title = this._poster.title;
    const all = { ...(this._data.posterColors || {}) };
    const same = !reset && sh.colors.join() === this._poster.auto.join();
    delete all[title];
    if (!reset && !same) all[title] = sh.colors;
    /* Only the 40 most recent movies keep their own colors. */
    const keep = Object.fromEntries(Object.entries(all).slice(-40));
    this._sheet = reset ? { ...sh, colors: this._poster.auto.map((c) => [...c]) } : null;
    if (JSON.stringify(keep) !== JSON.stringify(this._data.posterColors || {})) this._saveData({ posterColors: keep });
    this._sendPoster(true);
  }
  _artColor(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = c.height = 24;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, 24, 24);
          const d = ctx.getImageData(0, 0, 24, 24).data;
          let r = 0, g = 0, b = 0, w = 0;
          for (let i = 0; i < d.length; i += 4) {
            const mx = Math.max(d[i], d[i + 1], d[i + 2]);
            const sat = mx ? (mx - Math.min(d[i], d[i + 1], d[i + 2])) / mx : 0;
            const k = sat * sat * (mx / 255) + 0.01;
            r += d[i] * k;
            g += d[i + 1] * k;
            b += d[i + 2] * k;
            w += k;
          }
          const hs = rgbToHs(r / w, g / w, b / w);
          const want = Number(this._stg.lighting.matchStrength) || 70;
          resolve([hs[0], Math.max(want - 15, Math.min(want + 15, hs[1]))]);
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  /* ---------- picking lights on the plan ---------- */
  /* Where every light sits on the plan (a 420 by 560 drawing), so drawing and touch agree. */
  _spots() {
    const room = this._config.room;
    const spread = (n, a, b) => Array.from({ length: n }, (_, i) => (n === 1 ? (a + b) / 2 : a + (i * (b - a)) / (n - 1)));
    const xs = { left: 120, center: 210, right: 300 };
    const out = [];
    COLS.forEach((k) => spread(this._ids[k].length, 135, 375).forEach((y, i) => out.push({ id: this._ids[k][i], x: xs[k], y, kind: 'ceil', col: k })));
    const pick = (ids, i) => ids[Math.min(i, ids.length - 1)];
    const nl = Math.max(0, Number(room.sconces_left) || 0);
    if (this._ids.wall.length) {
      spread(nl, 130, 410).forEach((y, i) => out.push({ id: pick(this._ids.wall, i), x: 26, y, kind: 'side' }));
      spread(Math.max(0, Number(room.sconces_right) || 0), 170, 330).forEach((y, i) => out.push({ id: pick(this._ids.wall, nl + i), x: 394, y, kind: 'side' }));
    }
    if (this._ids.entry.length) [268, 380].forEach((x, i) => out.push({ id: pick(this._ids.entry, i), x, y: 536, kind: 'rear' }));
    return out;
  }
  _setSel(list) {
    this._sel = list;
    if (list.length && this._target !== 'sel') {
      this._targetBefore = this._target;
      this._target = 'sel';
    } else if (!list.length && this._target === 'sel') this._target = this._targetBefore || 'both';
  }
  _hit(e) {
    const el = e.currentTarget;
    const m = el.getScreenCTM && el.getScreenCTM();
    if (!m) return null;
    const x = (e.clientX - m.e) / m.a;
    const y = (e.clientY - m.f) / m.d;
    const glow = this._ids.glow.length ? this._glowParts() : [];
    /* The screen glow is picked as one thing, however many strips it is made of. */
    if (this._ids.glow.length && y < 50 && x >= 84 && x <= 336) return this._ids.glow.join();
    let best = null;
    let near = 34;
    this._spots().forEach((p) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < near) {
        near = d;
        best = p.id;
      }
    });
    return best;
  }
  _planTouch(id) {
    const g = this._drag;
    if (!id || g.seen.has(id)) return;
    g.seen.add(id);
    const ids = id.split(',');
    const has = this._sel.includes(ids[0]);
    if (g.mode === 'add' && !has) this._setSel([...this._sel, ...ids]);
    else if (g.mode === 'del' && has) this._setSel(this._sel.filter((x) => !ids.includes(x)));
    else return;
    this._haptic();
  }
  /* Tap a light to pick it, or drag across several. Tapping empty floor clears the choice. */
  _planDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    const id = this._hit(e);
    this._drag = { mode: id && this._sel.includes(id.split(',')[0]) ? 'del' : 'add', seen: new Set(), any: !!id };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
    this._planTouch(id);
  }
  _planMove(e) {
    if (!this._drag) return;
    const id = this._hit(e);
    if (id) this._drag.any = true;
    this._planTouch(id);
  }
  _planUp(e) {
    const g = this._drag;
    this._drag = null;
    if (g && !g.any && e.type === 'pointerup' && this._sel.length) this._setSel([]);
  }

  /* ---------- render ---------- */
  render() {
    if (!this._hass) return nothing;
    const c = this._config;
    const st = this._stg;
    const colors = st.saved.lighting?.colors ? st.lighting.colors : c.colors;
    const all = this._allIds().filter((id) => this._st(id));
    const house = all.length ? all.reduce((a, id) => a + this._one(id), 0) / all.length / 100 : 0;
    const anyOn = all.some((id) => this._st(id).state === 'on');
    const ceilIds = this._ceilingIds();
    const ceilPct = this._pct(ceilIds);
    if (this._hass && followEntity(this._hass) !== this._auto) this._rewatch();
    const followId = this._auto || c.entities.follow;
    const follow = this._st(followId);
    const missing = this._watched.filter((id) => !this._hass.states[id]).length;

    const bar = (name, ids, label) => {
      const pct = this._pct(ids);
      const ok = this._ok(ids);
      const lit = ids.filter((i) => this._one(i) > 0).length;
      const some = ids.length > 2 && lit > 0 && lit < ids.length && !this._opt.has(ids.join());
      return html`<div class="lrow">
        <theater-control-slider
          label=${`${name} brightness`}
          value-text=${`${pct}%`}
          .min=${0}
          .max=${100}
          .step=${1}
          .value=${pct}
          .disabled=${!ok}
          @slide=${(e) => this._slide(ids, e.detail.value, false)}
          @commit=${(e) => this._slide(ids, e.detail.value, true)}
        >
          <div class="bar-label ${pct > 0 ? 'lit' : ''}"><span>${name}</span><span>${!ids.some((i) => this._st(i)) ? 'Not chosen' : !ok ? 'Offline' : some ? `${lit} of ${ids.length} on` : pct > 0 ? `${pct}%` : 'Off'}</span></div>
        </theater-control-slider>
        <button class="toggle lamp" aria-label=${`${label} on or off`} aria-pressed=${pct > 0} ?disabled=${!ok} @click=${() => this._toggle(ids, label)}>${icons.bulb(22)}</button>
      </div>`;
    };

    return html`
      <div class="root tab" style="--house:${house.toFixed(3)};${this._dim()}">
        <header class="top">
          <div class="brand">
            <h1>Lighting</h1>
            <span class="mode">${st.display.title || c.title}${this._unsetLights ? html`<span style="color:var(--lamp);margin-left:10px">No lights chosen yet. Add them in Settings, Lighting.</span>` : missing ? html`<span style="color:var(--lamp);margin-left:10px">${missing} not answering</span>` : nothing}</span>
          </div>
          <div class="top-right">
            ${extrasPill(this, 'lighting')}
            <span class="clock">${this._clock()}</span>
            <button
              class="switch"
              role="switch"
              aria-label="All theater lights"
              aria-checked=${anyOn}
              @click=${() => {
                this._haptic('medium');
                this._opt.clear();
                this._call('light', anyOn ? 'turn_off' : 'turn_on', { entity_id: this._allIds(), transition: 1 });
              }}
            ></button>
          </div>
        </header>

        ${this._renderStrip()}
        <section class="panel plan-wrap ${this._planOpen ? 'open' : ''}" aria-label="Room plan">
          ${this._renderPlan()}
          ${this._renderSelBar()}
        </section>

        <section class="col lt-side" aria-label="Lighting controls">
          <div class="seg lt-tabs" role="tablist" aria-label="Lighting sections">
            ${[['looks', 'Looks'], ['levels', 'Levels'], ['color', 'Color']].map(([k, n]) => html`<button role="tab" aria-selected=${this._sec === k} aria-pressed=${this._sec === k} @click=${() => (this._sec = k)}>${n}</button>`)}
          </div>

          <div class="sec ${this._sec === 'looks' ? 'cur' : ''}" role="group" aria-label="Looks">
            <div class="head">
              <span class="label"><span class="sec-name">Looks</span><span class="hintline">Hold one to rename, update or delete</span></span>
              <button class="pill" @click=${() => (this._sheet = { type: 'save', name: '' })}>Save current as a look</button>
            </div>
            <div class="looks">
              ${this._looks().map(
                (l) => html`<button
                  class="look"
                  aria-pressed=${this._lookActive(l)}
                  @pointerdown=${(e) => this._lookDown(l, e)}
                  @pointerup=${this._lookUp}
                  @pointerleave=${this._lookUp}
                  @pointercancel=${this._lookUp}
                  @contextmenu=${(e) => e.preventDefault()}
                  @click=${() => this._lookClick(l)}
                >
                  <b>${l.name}</b><small>${l.detail || ''}</small>
                </button>`
              )}
            </div>
          </div>

          <div class="sec ${this._sec === 'levels' ? 'cur' : ''}" role="group" aria-label="Levels">
            <div class="head">
              <span class="label"><span class="sec-name">Levels</span>${this._lookLine()}</span>
              <span style="display:flex;gap:8px">${this._ids.glow.length ? html`<button class="pill" aria-haspopup="dialog" @click=${() => (this._sheet = { type: 'glow' })}>Glow effects</button>` : nothing}<button class="pill" @click=${this._screenSide}>Screen side off</button></span>
            </div>
            ${bar(this._col === 'all' ? 'Ceiling' : `Ceiling, ${COL_NAME[this._col].toLowerCase()} column`, ceilIds, 'The ceiling lights')}
            <div class="seg" role="group" aria-label="Ceiling column">
              ${['all', ...COLS].map((k) => html`<button aria-pressed=${this._col === k} @click=${() => (this._col = k)}>${COL_NAME[k]}</button>`)}
            </div>
            ${this._ids.wall.length ? bar('Wall sconces', this._ids.wall, 'The wall sconces') : nothing} ${this._ids.entry.length ? bar('Entry sconces', this._ids.entry, 'The entry sconces') : nothing}
            ${this._ids.glow.length ? bar(this._glowNow() ? `Screen glow, ${this._glowNow()}` : 'Screen glow', this._ids.glow, 'The screen glow') : nothing}
            ${(this._custom || []).filter((g) => g.ids.length).map((g) => bar(g.name, g.ids, g.name))}
          </div>

          <div class="sec ${this._sec === 'color' ? 'cur' : ''}" role="group" aria-label="Color">
            <div class="head">
              <span class="label"><span class="sec-name">Color</span><span class="hintline">Applies to</span></span>
              <div class="seg mini" role="group" aria-label="Color applies to">
                ${[
                  ...(this._sel.length ? [['sel', 'Selected']] : []),
                  ['ceiling', 'Ceiling'],
                  ['sconces', 'Sconces'],
                  ...(this._ids.glow.length ? [['glow', 'Glow']] : []),
                  ['both', this._ids.glow.length ? 'All, matched' : 'Both, matched'],
                ].map(([k, n]) => html`<button aria-pressed=${this._target === k} @click=${() => (this._target = k)}>${n}</button>`)}
              </div>
            </div>
            <div class="swatches">
              ${colors.map(
                (s) => html`<button
                  class="swatch"
                  aria-label=${s.name}
                  aria-pressed=${this._swatch === s.name}
                  @click=${() => {
                    this._haptic();
                    if (this._paint(s.color)) this._swatch = s.name;
                  }}
                >
                  <i style="background:${colorCss(s.color)}"></i><span>${s.name}</span>
                </button>`
              )}
              <button class="swatch" aria-label="Custom color" aria-pressed=${this._swatch === 'custom'} @click=${this._openPicker}>
                <i style="background:conic-gradient(#f44,#fc3,#4d4,#3cc,#46f,#c4f,#f44)"></i><span>Custom</span>
              </button>
            </div>
          </div>

          <div class="rule"></div>
          <div class="follow">
            <div><b>Follow the movie</b><small>Lights change when you play or pause</small></div>
            <div style="display:flex;gap:12px;align-items:center">
              <button class="pill" @click=${() => (this._sheet = { type: 'levels' })}>Levels</button>
              <button class="switch" role="switch" aria-label="Follow the movie" aria-checked=${!!follow && follow.state === 'on'} ?disabled=${!follow} @click=${() => this._call(followId.split('.')[0], 'toggle', { entity_id: followId })}></button>
            </div>
          </div>
          <div class="follow">
            <div><b>Match the movie</b><small>${this._ids.glow.length ? "Before it starts, sconces and glow take the poster's colors" : "Before it starts, the sconces take the poster's color"}</small></div>
            ${this._posterLive() && this._stg.lighting.matchGlow !== 'one' && this._ids.glow.length
              ? html`<button class="pill duo" aria-haspopup="dialog" aria-label="Poster colors" @click=${() => this._posterOpen()}>${this._posterColors().map((c) => html`<i style="background:${colorCss({ hs: c })}"></i>`)}Colors</button>`
              : nothing}
            <button
              class="switch"
              role="switch"
              aria-label="Match the movie"
              aria-checked=${!!this._data.matchMovie}
              @click=${() => {
                this._matched = null;
                this._segSent = null;
                this._posterHold = false;
                this._saveData({ matchMovie: !this._data.matchMovie });
              }}
            ></button>
          </div>
          ${this._renderSheet()}
        </section>
        ${extrasSheet(this, 'lighting')} ${this._renderToast()} ${this._notes.render()}
      </div>
    `;
  }

  /* Which look the room is in, and whether it has been changed since. */
  _lookLine() {
    const looks = this._looks();
    const on = looks.find((l) => this._lookActive(l));
    const was = on || looks.find((l) => l.id === this._lastLook);
    if (!was) return nothing;
    return html`<span class="hintline">Look now: <b style="color:var(--lamp);font-weight:600">${was.name}</b>${on ? '' : ', changed'}</span>`;
  }

  _renderSelBar() {
    const sel = this._sel;
    const glowIn = this._ids.glow.length > 1 && this._ids.glow.every((id) => sel.includes(id));
    const n = sel.length - (glowIn ? this._ids.glow.length - 1 : 0);
    if (!n) return html`<div class="selbar tip"><span>Tap a light, or drag across several, to set them together</span>${this._planOpen ? html`<button class="pill" @click=${() => (this._planOpen = false)}>Done</button>` : nothing}</div>`;
    const pct = this._pct(sel);
    return html`<div class="selbar">
      <b>${n} ${n === 1 ? 'light' : 'lights'} selected</b>
      <theater-control-slider
        label="Brightness of the selected lights"
        value-text=${`${pct}%`}
        .min=${0}
        .max=${100}
        .step=${1}
        .value=${pct}
        @slide=${(e) => this._slide(sel, e.detail.value, false)}
        @commit=${(e) => this._slide(sel, e.detail.value, true)}
      >
        <div class="bar-label lit"><span></span><span>${pct > 0 ? `${pct}%` : 'Off'}</span></div>
      </theater-control-slider>
      <button class="pill" @click=${() => this._setSel([])}>Clear</button>
      ${this._planOpen ? html`<button class="pill" @click=${() => (this._planOpen = false)}>Done</button>` : nothing}
    </div>`;
  }

  /* Phones get the room as a slim strip, turned so the screen is on the left. The Room button opens the full plan. */
  _renderStrip() {
    const DIM = 'rgba(238,234,228,.45)';
    const fx = (y) => 30 + ((y - 110) / 430) * 236;
    const fy = (x) => 70 - ((x - 26) / 368) * 64;
    const glow = this._ids.glow.length ? this._glowParts() : [];
    const projOn = this._isOn(this._st(this._config.entities.projector));
    return html`<button class="plan-strip" aria-label="Room plan. Tap to open the full plan." @click=${() => (this._planOpen = true)}>
      <svg aria-hidden="true" viewBox="0 0 276 76" fill="none">
        <rect x="6" y="6" width="264" height="64" rx="3" stroke="rgba(238,234,228,.34)" stroke-width="1.4" />
        ${glow.map((p, i) => {
          const h = 44 / glow.length;
          const lv = this._one(p.strip);
          return svg`<rect x="11" y=${60 - (i + 1) * h + 0.5} width="5" height=${Math.max(1.5, h - 1)} rx="2" fill=${lv > 0 ? this._partCss(p) : 'none'} stroke=${lv > 0 ? 'none' : DIM} stroke-width="1"/>`;
        })}
        <path d="M22 16v44" stroke=${projOn ? '#dde6fa' : 'rgba(238,234,228,.34)'} stroke-width="3" stroke-linecap="round" />
        ${this._spots().map((p) => {
          const lv = this._one(p.id);
          const c = lv > 0 ? this._cssOf(p.id) : 'none';
          const st = lv > 0 ? 'none' : DIM;
          const x = fx(p.y);
          const y = fy(p.x);
          if (p.kind === 'ceil') return svg`<circle cx=${x} cy=${y} r="5" fill=${c} stroke=${st} stroke-width="1.4"/>`;
          return p.kind === 'side'
            ? svg`<rect x=${x - 8} y=${y - 3} width="16" height="6" rx="3" fill=${lv > 0 ? c : '#0a0a0a'} stroke=${st} stroke-width="1.2"/>`
            : svg`<rect x="267" y=${y - 6} width="6" height="12" rx="3" fill=${lv > 0 ? c : '#0a0a0a'} stroke=${st} stroke-width="1.2"/>`;
        })}
      </svg>
      <span>${icons.expand(22)}Room</span>
    </button>`;
  }

  _renderPlan() {
    const DIM = 'rgba(238,234,228,.32)';
    const projOn = this._isOn(this._st(this._config.entities.projector));
    const picked = (id) => this._sel.includes(id);
    const ring = (id, x, y) => {
      const s = this._st(id);
      const lv = this._one(id) / 100;
      const r = 13;
      const circ = 2 * Math.PI * r;
      const colr = this._cssOf(id);
      const mark = picked(id) ? svg`<circle cx=${x} cy=${y} r="21" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>` : nothing;
      if (this._stg.display.plan === 'dots') {
        return svg`${mark}<circle cx=${x} cy=${y} r="9" fill=${lv > 0 ? colr : 'none'} opacity=${lv > 0 ? (0.3 + 0.7 * lv).toFixed(2) : 1} stroke=${lv > 0 ? 'none' : DIM} stroke-width="2"/>`;
      }
      return svg`${mark}<circle cx=${x} cy=${y} r=${r} fill="none" stroke=${s && !this._up(s) ? 'rgba(255,143,134,.7)' : DIM} stroke-width="2.4"/>
        ${lv > 0
          ? svg`<circle cx=${x} cy=${y} r=${r} fill="none" stroke=${colr} stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${(circ * lv).toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 ${x} ${y})"/>
              <circle cx=${x} cy=${y} r="6" fill=${colr} opacity=${(0.35 + 0.65 * lv).toFixed(2)}/>`
          : nothing}`;
    };
    const cap = (p) => {
      const lv = this._one(p.id) / 100;
      const colr = this._cssOf(p.id);
      const len = 34;
      const f = Math.max(0, len * lv - 3);
      const v = p.kind === 'side';
      const x = v ? p.x - 5 : p.x;
      const y = v ? p.y : p.y - 5;
      return svg`${picked(p.id) ? (v ? svg`<rect x=${x - 6} y=${y - len / 2 - 6} width="22" height=${len + 12} rx="9" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>` : svg`<rect x=${x - len / 2 - 6} y=${y - 6} width=${len + 12} height="22" rx="9" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>`) : nothing}
        ${v
          ? svg`<rect x=${x} y=${y - len / 2} width="10" height=${len} rx="4" fill="#0b0b0b" stroke=${DIM} stroke-width="1.6"/><rect x=${x + 1.5} y=${y + len / 2 - 1.5 - f} width="7" height=${f} rx="2.5" fill=${colr}/>`
          : svg`<rect x=${x - len / 2} y=${y} width=${len} height="10" rx="4" fill="#0b0b0b" stroke=${DIM} stroke-width="1.6"/><rect x=${x - len / 2 + 1.5} y=${y + 1.5} width=${f} height="7" rx="2.5" fill=${colr}/>`}`;
    };
    const spots = this._spots();
    const glow = this._ids.glow.length ? this._glowParts() : [];
    const xs = { left: 120, center: 210, right: 300 };
    return svg`<svg viewBox="0 0 420 560" role="img" aria-label=${`Room plan. ${this._sel.length ? `${this._sel.length} selected.` : ''} Tap a light or drag across several to select them.`}
      @pointerdown=${this._planDown} @pointermove=${this._planMove} @pointerup=${this._planUp} @pointercancel=${this._planUp}>
      <path d="M288 536H26V26h368v510h-34" fill="none" stroke="rgba(238,234,228,.32)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${glow.map((p, i, all) => {
        /* The glow is drawn as a crisp band just behind the screen line, one stretch per strip or segment. */
        const lv = this._one(p.strip) / 100;
        const gap = all.length > 8 ? 1 : 2;
        const w = 244 / all.length;
        const x = 88 + i * w;
        return svg`<rect x=${x + gap} y="32" width=${Math.max(2, w - gap * 2)} height="9" rx=${Math.min(4.5, (w - gap * 2) / 2)} fill=${lv > 0 ? this._partCss(p) : 'none'} opacity=${lv > 0 ? (0.35 + 0.65 * lv).toFixed(2) : 1} stroke=${lv > 0 ? 'none' : DIM} stroke-width="1.4"/>`;
      })}
      ${this._ids.glow.some(picked) ? svg`<rect x="82" y="26" width="256" height="21" rx="9" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>` : nothing}
      <path d="M96 56h228" stroke=${projOn ? '#dde6fa' : 'rgba(238,234,228,.34)'} stroke-width="5" stroke-linecap="round"/>
      <text x="210" y="82" text-anchor="middle" font-size="13.5" fill="#c9c3b9">Screen</text>
      <rect x="130" y="420" width="160" height="46" rx="10" fill="none" stroke="rgba(238,234,228,.24)" stroke-width="1.4"/>
      <rect x="130" y="466" width="160" height="12" rx="5" fill="none" stroke="rgba(238,234,228,.24)" stroke-width="1.4"/>
      ${COLS.map((k) => (this._col === k ? svg`<rect x=${xs[k] - 30} y="102" width="60" height="306" rx="30" fill="none" stroke="rgba(238,234,228,.4)" stroke-width="1.2"/>` : nothing))}
      ${spots.map((p) => (p.kind === 'ceil' ? ring(p.id, p.x, p.y) : cap(p)))}
    </svg>`;
  }

  _renderSheet() {
    const sh = this._sheet;
    if (!sh) return nothing;
    const close = () => (this._sheet = null);
    if (sh.type === 'color') {
      const hs = this._pick.hs || [40, 0];
      const k = this._pick.k;
      const rad = ((hs[0] * Math.PI) / 180);
      const rr = k ? 0 : (hs[1] / 2) * 0.78;
      const bri = this._pick.b || 100;
      const full = colorCss(this._pick);
      const strong = `hsl(${hs[0]} 100% 50%)`;
      return html`<div class="veil2" @click=${() => this._closePicker(false)}></div>
        <div class="sheet cp" role="dialog" aria-label="Custom color">
          <div class="wheel" @pointerdown=${this._wheel} @pointermove=${this._wheel} @pointerup=${() => (this._wheeling = false)} @pointercancel=${() => (this._wheeling = false)}>
            <i style="left:${50 + Math.cos(rad) * rr}%;top:${50 + Math.sin(rad) * rr}%;background:${colorCss(this._pick)}"></i>
          </div>
          <div class="cpr">
            <p class="sheet-title" style="margin:0">Custom color</p>
            <div class="grad">
              <small>Color strength</small>
              <theater-control-slider label="Color strength" style="--tcs-track:linear-gradient(90deg,#f1ede6,${strong})" .min=${8} .max=${100} .step=${1} .value=${k ? 8 : hs[1]}
                @slide=${(e) => this._pickSet({ hs: [hs[0], e.detail.value] })} @commit=${(e) => this._pickSet({ hs: [hs[0], e.detail.value] })}></theater-control-slider>
            </div>
            <div class="grad">
              <small>Brightness, ${bri}%. Low with full strength gives deep colors</small>
              <theater-control-slider label="Brightness" style="--tcs-track:linear-gradient(90deg,#000,${full})" .min=${1} .max=${100} .step=${1} .value=${bri}
                @slide=${(e) => this._pickSet({ ...(k ? { k } : { hs }), b: e.detail.value })} @commit=${(e) => this._pickSet({ ...(k ? { k } : { hs }), b: e.detail.value })}></theater-control-slider>
            </div>
            <div class="grad">
              <small>Deep colors</small>
              <div class="deep">${DEEP.map(([name, d, b]) => html`<button aria-label=${name} title=${name} aria-pressed=${!k && hs[0] === d[0] && hs[1] === 100 && bri === b} style="background:hsl(${d[0]} 100% ${Math.round(14 + b / 2.2)}%)" @click=${() => this._pickSet({ hs: d, b })}></button>`)}</div>
            </div>
            <div class="grad">
              <small>Or plain white, warm to cool</small>
              <theater-control-slider label="White temperature" style="--tcs-track:linear-gradient(90deg,#ffb866,#fff3e0,#d6e4ff);${k ? '' : '--tcs-edge:rgba(255,255,255,.35)'}" .min=${2200} .max=${6500} .step=${100} .value=${k || 2700}
                @slide=${(e) => this._pickSet({ k: e.detail.value })} @commit=${(e) => this._pickSet({ k: e.detail.value })}></theater-control-slider>
            </div>
            <div class="btnrow" style="margin-top:auto">
              <button class="key" @click=${() => this._closePicker(false)}>Cancel</button>
              <button class="key go" @click=${() => this._closePicker(true)}>Use this color</button>
            </div>
          </div>
        </div>`;
    }
    if (sh.type === 'poster') {
      const hs = sh.colors[sh.side];
      const one = this._glowParts().length < 2;
      const own = this._posterOwn() || sh.colors.join() !== this._poster.auto.join();
      return html`<div class="veil2" @click=${() => this._posterDone()}></div>
        <div class="sheet glow" role="dialog" aria-label="Poster colors">
          <p class="sheet-title" style="margin-bottom:2px">Poster colors</p>
          <span class="sub">${this._poster.title}. ${own ? 'Your own colors, kept for this movie.' : 'The two main colors of the artwork.'}${one ? ' This glow shows one color at a time, so it uses the left one.' : ''}</span>
          <div class="duo-row" role="group" aria-label="Which side">
            ${['Left', 'Right'].map((n, i) => html`<button aria-pressed=${sh.side === i} @click=${() => (this._sheet = { ...sh, side: i })}><i style="background:${colorCss({ hs: sh.colors[i] })}"></i><b>${n}</b></button>`)}
          </div>
          <div class="grad">
            <small>Color</small>
            <theater-control-slider label="Color" style="--tcs-track:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)" .min=${0} .max=${359} .step=${1} .value=${Math.round(hs[0])}
              @slide=${(e) => this._posterEdit([e.detail.value, hs[1]])} @commit=${(e) => this._posterEdit([e.detail.value, hs[1]], true)}></theater-control-slider>
          </div>
          <div class="grad">
            <small>Color strength</small>
            <theater-control-slider label="Color strength" style="--tcs-track:linear-gradient(90deg,#f1ede6,hsl(${hs[0]} 100% 50%))" .min=${8} .max=${100} .step=${1} .value=${Math.round(hs[1])}
              @slide=${(e) => this._posterEdit([hs[0], e.detail.value])} @commit=${(e) => this._posterEdit([hs[0], e.detail.value], true)}></theater-control-slider>
          </div>
          <div class="btnrow" style="margin-top:18px">
            <button class="key" @click=${() => { this._sheet = { ...sh, colors: [sh.colors[1], sh.colors[0]] }; this._sendPoster(true); }}>Swap sides</button>
            <button class="key" ?disabled=${!own} @click=${() => this._posterDone(true)}>Use the poster's</button>
            <button class="key go" @click=${() => this._posterDone()}>Done</button>
          </div>
        </div>`;
    }
    if (sh.type === 'glow') {
      const ids = this._ids.glow;
      const list = this._glowEffects();
      const now = this._glowNow();
      const q = (sh.q || '').toLowerCase();
      const shown = list.filter((e) => !/^(off|none|solid)$/i.test(e) && e.toLowerCase().includes(q));
      return html`<div class="veil2" @click=${close}></div>
        <div class="sheet glow" role="dialog" aria-label="Screen glow effects">
          <p class="sheet-title" style="margin-bottom:2px">Screen glow</p>
          <span class="sub">${list.length ? `${shown.length} effects from the ${ids.length === 1 ? 'strip' : 'strips'}. Color and brightness are set on the Lighting tab as usual.` : 'These strips do not list any effects in Home Assistant, so only color and brightness are available.'}</span>
          ${ids.length > 1
            ? html`<div class="seg" role="group" aria-label="Which strip" style="margin-top:12px">
                <button aria-pressed=${this._glowSel === 'all'} @click=${() => (this._glowSel = 'all')}>Both together</button>
                ${ids.map((id) => html`<button aria-pressed=${this._glowSel === id} @click=${() => (this._glowSel = id)}>${this._st(id)?.attributes.friendly_name || id}</button>`)}
              </div>`
            : nothing}
          ${list.length > 12 ? html`<input class="field" style="margin-top:12px" type="search" aria-label="Search effects" placeholder="Search effects" .value=${sh.q || ''} @input=${(e) => (this._sheet = { ...sh, q: e.target.value })} />` : nothing}
          <div class="fxgrid">
            <button class="key ${now ? '' : 'go'}" aria-pressed=${!now} @click=${() => this._glowEffect('')}>Plain color</button>
            ${shown.map((e) => html`<button class="key ${now === e ? 'go' : ''}" aria-pressed=${now === e} @click=${() => this._glowEffect(e)}>${e}</button>`)}
          </div>
          <div class="btnrow"><button class="key" @click=${() => { this._call('light', 'turn_off', { entity_id: this._glowIds(), transition: 1 }); }}>Glow off</button><button class="key go" @click=${close}>Done</button></div>
        </div>`;
    }
    if (sh.type === 'levels') {
      const e = this._config.entities;
      const row = (label, key, step, min, max, unit) => {
        const s = this._st(e[key]);
        return html`<div class="setrow">
          <span>${label}</span>
          ${s
            ? html`<div class="stepper">
                <button aria-label=${`${label} down`} @click=${() => this._num(key, -step, min, max)}>${icons.minus(20)}</button>
                <b>${Math.round(Number(s.state))}${unit}</b>
                <button aria-label=${`${label} up`} @click=${() => this._num(key, step, min, max)}>${icons.plus(20)}</button>
              </div>`
            : html`<span class="sub">Not chosen</span>`}
        </div>`;
      };
      const F = this._stg.lighting.follow;
      const srow = (label, key, step, min, max, unit) => html`<div class="setrow">
        <span>${label}</span>
        <div class="stepper">
          <button aria-label=${`${label} down`} @click=${() => this._followLevel(key, -step, min, max)}>${icons.minus(20)}</button>
          <b>${F[key]}${unit}</b>
          <button aria-label=${`${label} up`} @click=${() => this._followLevel(key, step, min, max)}>${icons.plus(20)}</button>
        </div>
      </div>`;
      return html`<div class="veil2" @click=${close}></div>
        <div class="sheet" style="left:0;right:0;bottom:60px" role="dialog" aria-label="Follow the movie levels">
          <p class="sheet-title">Follow the movie</p>
          ${this._auto
            ? html`${srow('Sconces when playing', 'play', 5, 0, 100, '%')} ${srow('Sconces when paused', 'pause', 5, 0, 100, '%')} ${srow('Ceiling when paused', 'pauseCeiling', 5, 0, 100, '%')} ${srow('Fade time', 'fade', 1, 0, 20, ' s')}`
            : html`${row('Sconces when playing', 'play_level', 5, 0, 100, '%')} ${row('Sconces when paused', 'pause_level', 5, 0, 100, '%')} ${row('Fade time', 'fade', 1, 0, 20, ' s')}`}
          <div class="btnrow"><button class="key go" @click=${close}>Done</button></div>
        </div>`;
    }
    if (sh.type === 'save') {
      return html`<div class="veil2" @click=${close}></div>
        <div class="sheet" style="left:0;right:0;top:44px" role="dialog" aria-label="Save a look">
          <p class="sheet-title">Save the lights as they are now</p>
          <label class="sub" for="lookname">Name</label>
          <input id="lookname" class="field" style="margin-top:6px" maxlength="24" placeholder="Card night" .value=${sh.name} @input=${(e) => (sh.name = e.target.value)} @keydown=${(e) => e.key === 'Enter' && this._saveLook(sh.name)} />
          <div class="btnrow">
            <button class="key" @click=${close}>Cancel</button>
            <button class="key go" @click=${() => this._saveLook(sh.name)}>Save look</button>
          </div>
        </div>`;
    }
    const l = sh.look;
    return html`<div class="veil2" @click=${close}></div>
      <div class="sheet" style="left:0;right:0;top:44px" role="dialog" aria-label=${`Edit ${l.name}`}>
        <p class="sheet-title">Edit this look</p>
        <label class="sub" for="lookedit">Name</label>
        <input id="lookedit" class="field" style="margin-top:6px" maxlength="24" .value=${sh.name} @input=${(e) => (sh.name = e.target.value)} />
        <div class="btnrow">
          <button class="key danger" @click=${() => this._editLook(l.id, 'delete')}>Delete</button>
          <button class="key" @click=${() => this._editLook(l.id, 'update')}>Update to current lights</button>
          <button class="key go" @click=${() => this._editLook(l.id, { name: sh.name })}>Save name</button>
        </div>
      </div>`;
  }
}

if (!customElements.get('theater-lighting-card')) {
  customElements.define('theater-lighting-card', TheaterLightingCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'theater-lighting-card', name: 'Theater Lighting', description: 'Room plan, looks, groups and color for the theater lights.', preview: false });
}
