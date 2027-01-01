import { html, svg, nothing } from 'lit';
import { TcBase, watchData, seedData } from './base.js';
import { icons } from './icons.js';
import { styles } from './styles.js';
import { extra, settingsCss } from './extra.js';
import { SET_DEFAULTS, SECTIONS, settingsOf, seeStates, allPlayers, glowLevel } from './settings-model.js';
import './slider.js';
import { partsStatus, installParts, isAdmin, followEntity, hasOldYaml } from './parts.js';
import { installMore } from './settings-more.js';
import { installDevices } from './settings-devices.js';
import { installWatch } from './settings-watch.js';
import { canPower, HELPER_DOMAINS } from './devices.js';
import { movieOf, renderMovie, movieCss, SAMPLE_ART } from './movie.js';

import { VERSION } from './version.js';
import { namedInputs, reportedInputs, musicInput, inputName } from './inputs.js';
const NAV = [
  ['devices', 'Devices'],
  ['theater', 'Theater'],
  ['watch', 'Watch'],
  ['scenes', 'Scenes'],
  ['lighting', 'Lighting'],
  ['basement', 'Basement'],
  ['messages', 'Phones'],
  ['shortcuts', 'Shortcuts'],
  ['movie', 'Movie mode'],
  ['display', 'Display'],
  ['system', 'System'],
];
const HEAD = {
  devices: 'What each part is linked to',
  theater: 'Home screen options',
  watch: 'The movie wall and the Apple TV',
  scenes: 'What each scene does',
  lighting: 'Lights, looks and colors',
  basement: 'Rooms and what they play',
  movie: 'A stripped-down screen for playback',
  display: 'How the screens look',
  system: 'Backup, health and locks',
  messages: 'Phones that get notifications, and the doorbell',
  shortcuts: 'Ways to run the theater without this screen',
  health: 'Is everything answering?',
  search: 'Find a setting',
};
const COLS = ['left', 'center', 'right'];
const clone = (v) => JSON.parse(JSON.stringify(v));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const colorCss = (c) => (!c ? '#ffb866' : c.k ? (c.k <= 2300 ? '#ffb866' : c.k <= 3000 ? '#ffd9a8' : c.k <= 4200 ? '#fff0dc' : '#dfe9ff') : `hsl(${c.hs[0]} 100% ${100 - c.hs[1] / 2}%)`);
const check = svg`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

class TheaterSettingsCard extends TcBase {
  static properties = {
    ...TcBase.properties,
    _sec: { state: true },
    _draft: { state: true },
    _dirty: { state: true },
    _sheet: { state: true },
    _scene: { state: true },
    _unlocked: { state: true },
    _flashing: { state: true },
    _holdLock: { state: true },
    _parts: { state: true },
    _busy: { state: true },
    _q: { state: true },
  };
  static styles = [styles, extra, settingsCss, movieCss];
  static VERSION = VERSION;
  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this._config = {};
    this._sec = 'devices';
    this._draft = null;
    this._dirty = false;
    this._touched = new Set();
    this._changed = new Set();
    this._sheet = null;
    this._scene = 'movie';
    this._unlocked = false;
    this._flashing = '';
    this._q = '';
    this._watched = [];
  }
  setConfig(c) {
    this._config = c || {};
  }
  set hass(h) {
    const first = !this._hass;
    this._hass = h;
    seeStates(h.states);
    if (first) {
      const seed = seedData(h);
      if (seed) {
        this._data = seed;
        this._loaded = true;
      }
      this._setFor = null;
      watchData(h);
      this._reload().then(() => this._refreshParts());
    }
    this.requestUpdate();
  }
  async _refreshParts() {
    if (!this._hass) return;
    this._parts = await partsStatus(this._hass, settingsOf(this._data));
  }
  async _installParts(quiet) {
    if (this._busy) return;
    this._busy = true;
    const r = await installParts(this._hass, settingsOf(this._data));
    await new Promise((res) => setTimeout(res, 400));
    await this._refreshParts();
    this._busy = false;
    if (r.failed.length) this._say(`Home Assistant refused: ${r.failed[0]}`);
    else if (!quiet) this._say('Home Assistant parts are set up');
  }
  get hass() {
    return this._hass;
  }
  _settingsChanged() {
    if (!this._dirty) this._draft = null;
  }

  /* ---------- draft ---------- */
  get d() {
    if (!this._draft) {
      const st = settingsOf(this._data);
      const saved = st.saved;
      delete st.saved;
      /* Sections never saved here start from what the dashboard file says, as last seen on this device. */
      const base = (k) => { try { return JSON.parse(localStorage.getItem(`tcc:base:${k}`)) || {}; } catch (_) { return {}; } };
      const old = st.legacy;
      if (old && !saved.entities) st.entities = { ...st.entities, ...(base('home').entities || {}), ...(base('basement').entities || {}) };
      if (old && !saved.theater) st.theater = { ...st.theater, ...(base('home').theater || {}) };
      if (old && !saved.lighting) st.lighting = { ...st.lighting, ...base('lighting') };
      if (old && !saved.basement && base('basement').rooms) st.basement = { ...st.basement, rooms: base('basement').rooms };
      this._draft = st;
      this._orig = clone(st);
      this._touched = new Set(Object.keys((this._data && this._data.settings) || {}));
      this._changed = new Set();
    }
    return this._draft;
  }
  _put(sec, key, value) {
    const d = this.d;
    if (key == null) d[sec] = value;
    else d[sec] = { ...d[sec], [key]: value };
    this._touched.add(sec);
    this._changed.add(sec);
    this._dirty = true;
    this._draft = { ...d };
  }
  async _save(opt) {
    const undo = opt && opt.undo;
    const settings = {};
    /* Only the sections changed in this sitting are written, so nothing else can be disturbed. */
    SECTIONS.forEach((k) => this._changed.has(k) && (settings[k] = clone(this.d[k])));
    const tabsTouched = this._changed.has('devices') && JSON.stringify((this._orig.devices || {}).tabs || []) !== JSON.stringify(this.d.devices.tabs);
    const old = this._data.changes || [];
    const changes = undo ? old.filter((c) => !(c.t === undo.t && c.label === undo.label && c.sec === undo.sec)) : [...this._diff(this._orig || {}, this.d), ...old].slice(0, 12);
    this._dirty = false;
    const ok = await this._saveData({ settings, changes });
    this._draft = null;
    if (ok && !undo) this._say('Saved');
    if (ok && tabsTouched) this._syncTabs(false);
    /* Device or level changes can alter the Follow the movie rule, so keep it in step. */
    await this._refreshParts();
    if (this._parts && this._parts.overall !== 'none' && this._parts.overall !== 'ok' && isAdmin(this._hass)) await this._installParts(true);
  }
  _cancel() {
    this._dirty = false;
    this._draft = null;
    this._say('Changes discarded');
  }

  /* ---------- small controls ---------- */
  _row(t, desc, ctl, pre) {
    return html`<div class="sr">${pre || nothing}<div class="t"><b>${t}</b>${desc ? html`<small>${desc}</small>` : nothing}</div><div class="ctl">${ctl || nothing}</div></div>`;
  }
  _card(title, ...rows) {
    return html`<div class="cardx">${title ? html`<span class="ct">${title}</span>` : nothing}${rows}</div>`;
  }
  _sw(on, fn, label, color) {
    return html`<button class="switch" role="switch" style=${color ? `--on:${color}` : ''} aria-label=${label} aria-checked=${!!on} @click=${fn}></button>`;
  }
  _stepper(value, set, { step = 1, min = 0, max = 100, unit = '', label = 'Value' } = {}) {
    const fix = (v) => Math.round(Math.max(min, Math.min(max, v)) * 100) / 100;
    return html`<button class="val sq" aria-label=${`${label} down`} @click=${() => set(fix(value - step))}>${icons.minus(18)}</button>
      <span class="num2">${value}${unit}</span>
      <button class="val sq" aria-label=${`${label} up`} @click=${() => set(fix(value + step))}>${icons.plus(18)}</button>`;
  }
  _seg(options, current, set, label) {
    return html`<div class="seg mini" role="group" aria-label=${label}>${options.map(([k, n]) => html`<button aria-pressed=${current === k} @click=${() => set(k)}>${n}</button>`)}</div>`;
  }
  _name(id) {
    const s = this._st(id);
    return s ? s.attributes.friendly_name || id : id || 'Not set';
  }
  _askText(title, value, onDone, placeholder = '', max = 40) {
    this._sheet = { type: 'text', title, value, onDone, placeholder, max };
  }
  _confirm(title, text, yes, onYes) {
    this._sheet = { type: 'confirm', title, text, yes, onYes };
  }

  /* ---------- lights ---------- */
  async _flash(ids) {
    ids = ids.filter((id) => this._up(this._st(id)));
    if (!ids.length || this._flashing) return;
    const key = ids.join();
    this._flashing = key;
    const snap = ids.map((id) => {
      const s = this._st(id);
      return [id, s.state === 'on', s.attributes.brightness];
    });
    for (let i = 0; i < 3 && this._flashing === key; i++) {
      this._call('light', 'turn_on', { entity_id: ids, brightness_pct: 100 });
      await wait(380);
      this._call('light', 'turn_off', { entity_id: ids });
      await wait(320);
    }
    snap.forEach(([id, on, b]) => on && this._call('light', 'turn_on', { entity_id: id, brightness: b || 255 }));
    this._flashing = '';
  }
  _lightGroups() {
    const L = this.d.lighting;
    return [
      ['Ceiling', [...L.columns.left, ...L.columns.center, ...L.columns.right]],
      ['Wall sconces', L.wall],
      ['Entry sconces', L.entry],
      ...L.custom.map((g) => [g.name, g.ids]),
    ];
  }
  _usedIn(id) {
    const g = this._lightGroups().find(([, ids]) => ids.includes(id));
    return g ? g[0] : '';
  }
  _pick({ title, crumb, domains, multi, selected = [], flash, done, hide, noun }) {
    this._sheet = { type: 'pick', title, crumb, domains, multi, sel: new Set(selected.filter((id) => this._hass.states[id])), flash, done, hide, noun, filter: 'all', q: '' };
  }
  _setCeiling(ids) {
    const per = Math.ceil(ids.length / 3) || 1;
    this._put('lighting', 'columns', { left: ids.slice(0, per), center: ids.slice(per, per * 2), right: ids.slice(per * 2) });
  }

  /* ---------- render ---------- */
  render() {
    if (!this._hass) return nothing;
    void this._stg;
    const d = this.d;
    const locked = d.lock.settings && !this._unlocked && !this._dirty;
    return html`
      <div class="root tab set" style=${this._dim()}>
        <header class="top">
          <div class="brand"><h1>Settings</h1></div>
          <div class="top-right"><span class="clock">${this._clock()}</span></div>
        </header>
        ${locked
          ? html`<div class="lockscreen">
              <h2 class="pt">Settings are locked</h2>
              <p class="sub">Press and hold the button for one second to open them.</p>
              <button
                class="cta"
                style="margin-top:6px"
                @pointerdown=${() => {
                  this._lockTimer = setTimeout(() => (this._unlocked = true), 1000);
                }}
                @pointerup=${() => clearTimeout(this._lockTimer)}
                @pointerleave=${() => clearTimeout(this._lockTimer)}
              >
                Hold to open
              </button>
            </div>`
          : html`<nav class="nav" aria-label="Settings sections">
                <input class="field find" type="search" aria-label="Search settings" placeholder="Search settings" .value=${this._q} @input=${(e) => { this._q = e.target.value; if (this._q.trim()) { if (this._sec !== 'search') this._back = this._sec; this._sec = 'search'; } else if (this._sec === 'search') this._sec = this._back || 'devices'; }} />
                ${NAV.map(([k, n]) => html`<button aria-current=${this._sec === k || (k === 'system' && this._sec === 'health')} @click=${() => { this._sec = k; this._q = ''; this._sheet = null; if (k === 'system') this._refreshParts(); }}>${n}${k === 'system' && this._parts && this._parts.overall !== 'ok' ? html`<span class="dot o" style="display:inline-block;margin-left:8px"></span>` : nothing}</button>`)}
              </nav>
              <div class="content">
                <div>
                  <div class="crumb">${this._sec === 'health' ? 'System, Health' : this._sec === 'search' ? 'Search' : NAV.find(([k]) => k === this._sec)[1]}</div>
                  <h2 class="pt">${this._sec === 'search' && this._q.trim().length > 1 ? `Matches for "${this._q.trim()}"` : HEAD[this._sec]}</h2>
                </div>
                ${this[`_p_${this._sec}`]()}
                ${this._dirty
                  ? html`<div class="foot">
                      <span class="sub" style="margin-right:auto">You have changes that are not saved yet.</span>
                      <button class="key" @click=${this._cancel}>Cancel</button>
                      <button class="key go" @click=${this._save}>Save</button>
                    </div>`
                  : nothing}
                ${this._renderSheet()}
              </div>`}
        ${this._renderToast()}
      </div>
    `;
  }

  /* ---------- Devices ---------- */
  _p_devices() {
    const e = this.d.entities;
    const role = (key, label, domains) => {
      const id = e[key];
      const s = this._st(id);
      const ok = this._up(s);
      const choose = () =>
        this._pick({ title: `Choose the ${label.toLowerCase()}`, crumb: 'Devices', domains, multi: false, selected: s ? [id] : [], done: (ids) => ids[0] && this._put('entities', key, ids[0]) });
      return this._row(
        label,
        !id ? 'Not chosen yet. Tap Choose to pick it.' : !s ? 'Chosen, but Home Assistant no longer has it. Tap Choose to pick another.' : ok ? `${this._name(id)}, responding` : `${this._name(id)}, linked but not answering`,
        html`${key === 'receiver' && ok
            ? html`<button
                class="val"
                @click=${async () => {
                  this._call('media_player', 'volume_up', { entity_id: id });
                  await wait(700);
                  this._call('media_player', 'volume_down', { entity_id: id });
                  this._say('Volume went up one step, then back down');
                }}
              >
                Test
              </button>`
            : nothing}
          <button class="val ${s ? '' : 'go'}" @click=${choose}>${s ? 'Change' : 'Choose'}</button>`,
        html`<span class="dot ${!s ? '' : ok ? 'g' : 'o'}"></span>`
      );
    };
    const lg = this._lightGroups().slice(0, 3);
    return html`<div class="cols"><div class="stack">${this._playersCard()}
      ${this._card('Core equipment', role('projector', 'Projector', ['media_player']), role('receiver', 'Receiver', ['media_player']), role('music', 'Music player', ['media_player']))}
      ${this._card(
        'Lights',
        ...lg.map(([n, ids]) => {
          const live = ids.filter((id) => this._up(this._st(id))).length;
          return this._row(n, ids.length ? `${ids.length} ${ids.length === 1 ? 'light' : 'lights'}, ${live} responding` : 'No lights chosen', html`<button class="val" @click=${() => (this._sec = 'lighting')}>Edit in Lighting</button>`, html`<span class="dot ${!ids.length ? '' : live === ids.length ? 'g' : 'o'}"></span>`);
        })
      )}</div><div class="stack">${this._addedCards()}</div></div>`;
  }

  /* ---------- Theater ---------- */
  _p_theater() {
    const t = this.d.theater;
    const set = (k) => (v) => this._put('theater', k, v);
    const srcs = t.sources;
    const move = (i, by) => {
      const a = [...srcs];
      const [x] = a.splice(i, 1);
      a.splice(i + by, 0, x);
      this._put('theater', 'sources', a);
    };
    const rcv = this._st(this.d.entities.receiver);
    const inputs = (rcv && rcv.attributes.source_list) || [];
    const now = rcv && rcv.attributes.source;
    const list = inputs.filter((n) => !srcs.some((s) => s.source === n));
    const players = allPlayers(this.d);
    /* Inputs come straight from the receiver, so a name can never be mistyped. */
    const pickInput = (title, current, done, from = inputs) => this._opts({ title, options: from.map((x) => [x, x, x === now ? 'The receiver is on this now' : '']), selected: current ? [current] : [], hint: 'These are the inputs your receiver reports to Home Assistant.', done });
    return html`<div class="cols">
      <div class="stack">
        ${this._card(
          'Volume',
          this._row('Maximum level', 'The slider stops here', this._stepper(t.maxVolume, set('maxVolume'), { step: 5, min: 30, max: 98, label: 'Maximum level' })),
          this._row('Usual level', 'The small marker on the volume bar', this._stepper(t.usualVolume, set('usualVolume'), { step: 1, min: 0, max: t.maxVolume, label: 'Usual level' })),
          this._row('Plus and minus step', '', this._stepper(t.step, set('step'), { step: 0.5, min: 0.5, max: 5, label: 'Step' }))
        )}
        ${this._card('Power button', this._row('Hold time', 'How long to hold before everything turns off', this._stepper(t.hold, set('hold'), { step: 0.1, min: 0.5, max: 3, unit: ' s', label: 'Hold time' })))}
      </div>
      <div class="stack">
        ${this._card(
          'Source buttons',
          ...srcs.map((s, i) =>
            this._row(
              s.name,
              !inputs.length ? `Receiver input: ${s.source}` : inputs.includes(s.source) ? `Receiver input: ${s.source}${now === s.source ? '. The receiver is on this now.' : ''}` : `"${s.source}" is not an input on this receiver. Tap Input to fix it.`,
              html`<button class="val sq" aria-label="Move up" ?disabled=${i === 0} @click=${() => move(i, -1)}>${icons.up(18)}</button>
                <button class="val sq" aria-label="Move down" ?disabled=${i === srcs.length - 1} @click=${() => move(i, 1)}>${icons.down(18)}</button>
                <button class="val ${inputs.length && !inputs.includes(s.source) ? 'go' : ''}" ?disabled=${!inputs.length} @click=${() => pickInput(`Receiver input for ${s.name}`, s.source, (v) => this._put('theater', 'sources', srcs.map((x, j) => (j === i ? { ...x, source: v } : x))))}>Input</button>
                <button class="val" @click=${() => this._askText('Button name', s.name, (v) => this._put('theater', 'sources', srcs.map((x, j) => (j === i ? { ...x, name: v } : x))))}>Rename</button>
                <button class="val red" @click=${() => this._put('theater', 'sources', srcs.filter((_, j) => j !== i))}>Remove</button>`,
              inputs.length ? html`<span class="dot ${inputs.includes(s.source) ? 'g' : 'o'}"></span>` : ''
            )
          ),
          this._row(
            'Add a source',
            !rcv ? 'Choose the receiver under Devices first' : !inputs.length ? 'The receiver is not listing its inputs. Turn it on and come back.' : list.length ? `${list.length} receiver inputs not used yet` : 'Every receiver input already has a button',
            html`<button class="val go" ?disabled=${!list.length || srcs.length >= 6} @click=${() => pickInput('Which receiver input?', '', (v) => v && this._put('theater', 'sources', [...srcs, { name: v, source: v }]), list)}>Add</button>`
          ),
          this._row('Player inputs', players.map((p) => `${p.name}: ${p.source || 'not set'}`).join('. '), html`<button class="val" @click=${() => this._go('devices', players[0].name)}>Set under Devices</button>`)
        )}
        ${this._card(
          'Now playing',
          this._row('Show artwork', '', this._sw(t.art, () => set('art')(!t.art), 'Show artwork', 'var(--screen)')),
          this._row('Show the end time', '', this._sw(t.ends, () => set('ends')(!t.ends), 'Show the end time', 'var(--screen)')),
          this._row('Show the sound format badge', '', this._sw(t.badge, () => set('badge')(!t.badge), 'Show the sound format badge', 'var(--screen)'))
        )}
        ${this._appsCard()}
      </div>
    </div>`;
  }

  /* ---------- Scenes ---------- */
  _p_scenes() {
    const scenes = this.d.scenes;
    const s = scenes.find((x) => x.id === this._scene) || scenes[0];
    const upd = (patch) => this._put('scenes', null, scenes.map((x) => (x.id === s.id ? { ...x, ...patch } : x)));
    const ACT = [
      ['on', 'On'],
      ['off', 'Off'],
      ['leave', 'Leave'],
    ];
    const srcOpts = [...this.d.theater.sources.map((x) => [x.source, x.name]), ['', 'Leave']];
    const level = (key, name) =>
      this._row(
        name,
        '',
        html`<theater-control-slider class="mini-sl" label=${`${name} level`} .min=${0} .max=${100} .step=${5} .value=${s.levels[key] ?? 0} @commit=${(e) => upd({ levels: { ...s.levels, [key]: e.detail.value } })}>
          <div class="bar-label lit"><span></span><span>${s.levels[key] ? `${s.levels[key]}%` : 'Off'}</span></div>
        </theater-control-slider>`
      );
    const useCurrent = () => {
      const pct = (ids) => {
        const live = ids.map((id) => this._st(id)).filter(Boolean);
        return live.length ? Math.round(live.reduce((a, x) => a + (x.state === 'on' ? ((x.attributes.brightness || 255) / 255) * 100 : 0), 0) / live.length / 5) * 5 : 0;
      };
      const L = this.d.lighting;
      const e = this.d.entities;
      const on = (id) => (this._isOn(this._st(id)) ? 'on' : 'off');
      upd({
        projector: on(e.projector),
        receiver: on(e.receiver),
        source: this._st(e.receiver)?.attributes.source || '',
        levels: { ceiling: pct([...L.columns.left, ...L.columns.center, ...L.columns.right]), wall: pct(L.wall), entry: pct(L.entry), ...((L.glow || []).length ? { glow: pct(L.glow) } : {}) },
      });
      this._say('Copied the room as it is now');
    };
    return html`<div class="sl2">
      <div class="slist">
        ${scenes.map((x) => html`<button aria-current=${x.id === s.id} @click=${() => (this._scene = x.id)}>${x.name}</button>`)}
        <button
          class="add"
          @click=${() =>
            this._askText('Name the new scene', '', (v) => {
              const id = `s${Date.now()}`;
              const off = scenes.findIndex((x) => x.fixed);
              const a = [...scenes];
              a.splice(off < 0 ? a.length : off, 0, { ...clone(SET_DEFAULTS.scenes[0]), id, name: v, icon: 'film' });
              this._put('scenes', null, a);
              this._scene = id;
            }, 'Sports night')}
        >
          Add a scene
        </button>
      </div>
      <div class="stack">
        ${this._card(
          '',
          this._row('Name', s.fixed ? 'The power button uses this scene, so its name is fixed' : '', s.fixed ? html`<span class="sub">${s.name}</span>` : html`<button class="val" @click=${() => this._askText('Scene name', s.name, (v) => upd({ name: v }))}>${s.name}</button>`),
          this._row('Copy the room as it is now', 'Sets every row below from the real devices', html`<button class="val go" @click=${useCurrent}>Use current</button>`)
        )}
        <div class="cols">
          ${this._card(
            'Equipment',
            this._row('Projector', '', this._seg(ACT, s.projector, (v) => upd({ projector: v }), 'Projector')),
            this._row('Receiver', '', this._seg(ACT, s.receiver, (v) => upd({ receiver: v }), 'Receiver')),
            this._row('Source', '', this._seg(srcOpts, s.source || '', (v) => upd({ source: v }), 'Source')),
            this._row('Apple TV', '', this._seg([['leave', 'Leave'], ['pause', 'Pause']], s.player, (v) => upd({ player: v }), 'Apple TV'))
          )}
          ${this._card(
            'Lights',
            level('ceiling', 'Ceiling'),
            level('wall', 'Wall sconces'),
            level('entry', 'Entry sconces'),
            ...this._glowRows(s, upd),
            this._row('Color', '', html`<div class="sws">${this.d.lighting.colors.map((c) => html`<button aria-label=${c.name} title=${c.name} aria-pressed=${JSON.stringify(c.color) === JSON.stringify(s.color)} style="background:${colorCss(c.color)}" @click=${() => upd({ color: c.color })}></button>`)}</div>`),
            this._row('Fade time', '', this._stepper(s.fade, (v) => upd({ fade: v }), { step: 1, min: 0, max: 20, unit: ' s', label: 'Fade time' }))
          )}
        </div>
        ${this._sceneDevices(s, upd)}
        ${s.fixed
          ? html`<p class="sub">The power button uses this scene, so it cannot be deleted.</p>`
          : html`<div>
              <button
                class="key danger"
                style="padding:0 20px"
                @click=${() =>
                  this._confirm(`Delete ${s.name}?`, 'Its button disappears from the home screen. The devices are not changed.', 'Delete scene', () => {
                    this._put('scenes', null, scenes.filter((x) => x.id !== s.id));
                    this._scene = scenes[0].id;
                  })}
              >
                Delete this scene
              </button>
            </div>`}
      </div>
    </div>`;
  }

  /* ---------- Lighting ---------- */
  _p_lighting() {
    const L = this.d.lighting;
    const ceil = [...L.columns.left, ...L.columns.center, ...L.columns.right];
    const set = (k) => (v) => this._put('lighting', k, v);
    const edit = (name, ids, done) => this._pick({ title: 'Add or remove lights', crumb: `Lighting, ${name}`, domains: ['light'], multi: true, selected: ids, flash: true, done });
    const del = (name, fn) => html`<button class="val red" @click=${() => this._confirm(`Delete ${name}?`, 'Only the grouping is removed. The lights stay in Home Assistant and can go in another group.', 'Delete group', fn)}>Delete</button>`;
    const count = (ids) => { const gone = ids.filter((id) => !this._st(id)).length; return !ids.length ? 'No lights chosen yet' : `${ids.length} ${ids.length === 1 ? 'light' : 'lights'}${gone ? `, ${gone} not found in Home Assistant` : ''}`; };
    const ents = (this.hass && this.hass.entities) || {};
    const strips = (L.glow || []).filter(Boolean);
    const autoSeg = strips.flatMap((s) => (ents[s] && ents[s].device_id ? Object.keys(ents).filter((e) => e !== s && e.startsWith('light.') && ents[e].device_id === ents[s].device_id && this._st(e)) : []));
    const segN = (L.glowSeg || []).length || autoSeg.length;
    const grp = (name, ids, done, clear) => this._row(name, count(ids), html`<button class="val" @click=${() => edit(name, ids, done)}>Edit</button>${del(name, clear)}`);
    const num = (key, label, opt) => {
      const id = `input_number.theater_follow_${key}`;
      const s = this._st(id);
      return this._row(label, s ? 'Changes right away' : 'Not linked. Upload the latest theater.yaml.', s ? this._stepper(Math.round(Number(s.state)), (v) => this._call('input_number', 'set_value', { entity_id: id, value: v }), opt) : nothing);
    };
    const looks = Array.isArray(this._data.looks) ? this._data.looks : null;
    return html`<div class="cols">
      <div class="stack">
        ${this._card(
          'Layout',
          this._row('Ceiling layout', ceil.length ? `3 columns, ${ceil.length} ${ceil.length === 1 ? 'light' : 'lights'}` : 'Choose the ceiling lights under Groups first', html`<button class="val go" ?disabled=${!ceil.length} @click=${() => this._openPlace()}>Place lights</button>`),
          this._row('Screen side off', 'Lights at the screen end of each column', this._stepper(L.screenSide, set('screenSide'), { step: 1, min: 1, max: 4, label: 'Screen side lights' }))
        )}
        ${this._card(
          'Groups',
          grp('Ceiling', ceil, (ids) => this._setCeiling(ids), () => this._setCeiling([])),
          grp('Wall sconces', L.wall, set('wall'), () => set('wall')([])),
          grp('Entry sconces', L.entry, set('entry'), () => set('entry')([])),
          grp('Screen glow', L.glow || [], set('glow'), () => set('glow')([])),
          ...L.custom.map((g) =>
            grp(
              g.name,
              g.ids,
              (ids) => set('custom')(L.custom.map((x) => (x.id === g.id ? { ...x, ids } : x))),
              () => set('custom')(L.custom.filter((x) => x.id !== g.id))
            )
          ),
          this._row(
            'Add a group',
            'Any set of lights, shown as its own bar',
            html`<button class="val go" @click=${() => this._askText('Name the group', '', (name) => edit(name, [], (ids) => set('custom')([...this.d.lighting.custom, { id: `g${Date.now()}`, name, ids }])), 'Over the couch')}>Add</button>`
          )
        )}
      </div>
      <div class="stack">
        ${this._card(
          'Looks and colors',
          this._row('Looks', looks ? `${looks.length} saved` : 'The six that come built in', html`<button class="val" @click=${() => (this._sheet = { type: 'looks' })}>Manage</button>`),
          this._row('Preset colors', 'Tap one to change it', html`<div class="sws">${L.colors.map((c, i) => html`<button aria-label=${`Edit ${c.name}`} title=${c.name} style="background:${colorCss(c.color)}" @click=${() => (this._sheet = { type: 'color', i, name: c.name, color: clone(c.color) })}></button>`)}</div>`)
        )}
        ${followEntity(this._hass)
          ? this._card(
              'Follow the movie',
              this._row('Sconces when playing', '', this._stepper(L.follow.play, (v) => set('follow')({ ...L.follow, play: v }), { step: 5, min: 0, max: 100, unit: '%', label: 'Playing level' })),
              this._row('Sconces when paused', '', this._stepper(L.follow.pause, (v) => set('follow')({ ...L.follow, pause: v }), { step: 5, min: 0, max: 100, unit: '%', label: 'Paused level' })),
              this._row('Ceiling when paused', '', this._stepper(L.follow.pauseCeiling, (v) => set('follow')({ ...L.follow, pauseCeiling: v }), { step: 5, min: 0, max: 100, unit: '%', label: 'Ceiling when paused' })),
              this._row('Fade time', '', this._stepper(L.follow.fade, (v) => set('follow')({ ...L.follow, fade: v }), { step: 1, min: 0, max: 20, unit: ' s', label: 'Fade time' }))
            )
          : this._st('input_number.theater_follow_play')
          ? this._card('Follow the movie', num('play', 'Sconces when playing', { step: 5, min: 0, max: 100, unit: '%', label: 'Playing level' }), num('pause', 'Sconces when paused', { step: 5, min: 0, max: 100, unit: '%', label: 'Paused level' }), num('fade', 'Fade time', { step: 1, min: 0, max: 20, unit: ' s', label: 'Fade time' }))
          : this._card('Follow the movie', this._row('Not set up yet', 'Go to System and tap Set up', html`<button class="val" @click=${() => (this._sec = 'system')}>Open System</button>`))}
        ${(L.glow || []).length
          ? this._card(
              'Screen glow',
              this._row('During the movie', L.glowPlay === 'bias' ? 'A dim neutral white behind the screen, easier on the eyes' : 'The glow goes dark when you press play', this._seg([['off', 'Off'], ['bias', 'Dim white']], L.glowPlay, set('glowPlay'), 'Glow during the movie')),
              ...(L.glowPlay === 'bias' ? [this._row('Dim white level', '', this._stepper(L.glowBias, set('glowBias'), { step: 1, min: 1, max: 30, unit: '%', label: 'Dim white level' }))] : []),
              this._row('When paused', 'It comes back at this level', this._stepper(L.glowPause, set('glowPause'), { step: 5, min: 0, max: 100, unit: '%', label: 'Glow when paused' })),
              this._row('Fade up at the end', 'Rises slowly over 30 seconds when the movie stops', this._sw(L.glowEnd, () => set('glowEnd')(!L.glowEnd), 'Fade up at the end')),
              this._row(
                'Segments',
                (L.glowSeg || []).length ? `${L.glowSeg.length} chosen by hand` : autoSeg.length ? `${autoSeg.length} found on the ${strips.length === 1 ? 'strip' : 'strips'}` : 'None found. If Home Assistant lists the strip in sections, choose them here',
                html`<button class="val" @click=${() => edit('Screen glow segments', L.glowSeg || [], set('glowSeg'))}>${(L.glowSeg || []).length ? 'Edit' : 'Choose'}</button>${(L.glowSeg || []).length ? html`<button class="val" @click=${() => set('glowSeg')([])}>Find for me</button>` : nothing}`
              ),
              ...(strips.length + segN > 1 ? [this._row('Swap left and right', 'Turn on if poster colors come out mirrored', this._sw(L.glowFlip, () => set('glowFlip')(!L.glowFlip), 'Swap left and right'))] : []),
              this._row('In each scene', 'Level and effect are set per scene', html`<button class="val" @click=${() => this._go('scenes', 'Screen glow')}>Open Scenes</button>`)
            )
          : nothing}
        ${this._card('Match the movie', this._row('Color strength', strips.length ? 'How vivid the sconces and glow get' : 'How vivid the sconces get', this._stepper(L.matchStrength, set('matchStrength'), { step: 10, min: 30, max: 90, unit: '%', label: 'Color strength' })), ...(strips.length ? [this._row('Screen glow takes', L.matchGlow === 'one' ? 'The same single color as the sconces' : strips.length + segN > 1 ? 'The two main colors of the artwork, left and right. Change them per movie from the Colors button on the Lighting tab' : 'Needs two strips, or a strip with segments, to show more than one', this._seg([['one', 'One color'], ['poster', 'Poster colors']], L.matchGlow, set('matchGlow'), 'Screen glow takes'))] : []))}
      </div>
    </div>`;
  }

  /* The screen glow in a scene: how bright, and optionally one of the strip's own effects. */
  _glowRows(s, upd) {
    const ids = (this.d.lighting.glow || []).filter(Boolean);
    if (!ids.length) return [];
    const v = glowLevel(s) ?? 0;
    const fx = [...new Set(ids.flatMap((id) => this._st(id)?.attributes.effect_list || []))].filter((e) => !/^(off|none|solid)$/i.test(e));
    return [
      this._row(
        'Screen glow',
        '',
        html`<theater-control-slider class="mini-sl" label="Screen glow level" .min=${0} .max=${100} .step=${5} .value=${v} @commit=${(e) => upd({ levels: { ...s.levels, glow: e.detail.value } })}>
          <div class="bar-label lit"><span></span><span>${v ? `${v}%` : 'Off'}</span></div>
        </theater-control-slider>`
      ),
      this._row('Glow effect', !fx.length ? 'The strips list no effects in Home Assistant' : v ? '' : 'The glow is off in this scene', html`<button class="val" ?disabled=${!fx.length || !v} @click=${() => this._opts({ title: `Glow effect in ${s.name}`, options: [['', 'Plain color'], ...fx.map((e) => [e, e])], selected: [s.glowFx || ''], done: (e) => upd({ glowFx: e }) })}>${s.glowFx || 'Plain color'}</button>`),
    ];
  }

  /* ---------- place the ceiling lights ---------- */
  _openPlace() {
    const L = this.d.lighting;
    const n = Math.max(L.columns.left.length, L.columns.center.length, L.columns.right.length, 1);
    const spots = {};
    COLS.forEach((c) => (spots[c] = Array.from({ length: n }, () => null)));
    this._sheet = { type: 'place', spots, pool: [...L.columns.left, ...L.columns.center, ...L.columns.right], at: ['left', 0], cand: 0, n };
    this._flashCand();
  }
  _unplaced(sh) {
    const used = new Set(COLS.flatMap((c) => sh.spots[c]).filter(Boolean));
    return sh.pool.filter((id) => !used.has(id));
  }
  _flashCand() {
    const sh = this._sheet;
    if (!sh || sh.type !== 'place') return;
    const un = this._unplaced(sh);
    this._flashing = '';
    if (un.length) setTimeout(() => this._flash([un[sh.cand % un.length]]), 50);
  }
  _placeYes() {
    const sh = this._sheet;
    const un = this._unplaced(sh);
    if (!un.length) return;
    const id = un[sh.cand % un.length];
    const spots = clone(sh.spots);
    spots[sh.at[0]][sh.at[1]] = id;
    let at = sh.at;
    outer: for (const c of COLS) for (let i = 0; i < sh.n; i++) if (!spots[c][i]) { at = [c, i]; break outer; }
    this._sheet = { ...sh, spots, at, cand: 0 };
    this._flashCand();
  }
  _renderPlace(sh) {
    const xs = { left: 120, center: 210, right: 300 };
    const ys = Array.from({ length: sh.n }, (_, i) => (sh.n === 1 ? 255 : 135 + (i * 240) / (sh.n - 1)));
    const un = this._unplaced(sh);
    const placed = sh.pool.length - un.length;
    const cand = un.length ? un[sh.cand % un.length] : null;
    const DIM = 'rgba(238,234,228,.26)';
    return html`<div class="big-sheet" role="dialog" aria-label="Place the ceiling lights">
      <div><div class="crumb">Lighting, Layout</div><h2 class="pt">Place the ceiling lights</h2></div>
      <div class="two">
        <div class="panel">
          <svg viewBox="0 0 420 520" role="img" aria-label="Ceiling plan. Tap a spot to place it next.">
            <path d="M288 496H26V26h368v470h-34" fill="none" stroke="rgba(238,234,228,.28)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M96 46h228" stroke="rgba(238,234,228,.4)" stroke-width="5" stroke-linecap="round" />
            <text x="210" y="74" text-anchor="middle" font-size="12.5" fill="#a39d94">Screen</text>
            ${COLS.map((c) =>
              ys.map((y, i) => {
                const id = sh.spots[c][i];
                const cur = sh.at[0] === c && sh.at[1] === i && !id;
                const num = id ? sh.pool.indexOf(id) + 1 : '';
                return svg`<g class="spot" @click=${() => { const spots = clone(sh.spots); spots[c][i] = null; this._sheet = { ...sh, spots, at: [c, i], cand: 0 }; this._flashCand(); }}>
                  <circle cx=${xs[c]} cy=${y} r="26" fill="transparent"/>
                  ${cur ? svg`<circle cx=${xs[c]} cy=${y} r="24" fill="none" stroke="#eeeae4" stroke-width="1.6" stroke-dasharray="4 5"/><circle cx=${xs[c]} cy=${y} r="15" fill="#eeeae4"/><text x=${xs[c]} y=${y + 5} text-anchor="middle" font-size="15" font-weight="700" fill="#0a0a0a">?</text>`
                    : id ? svg`<circle cx=${xs[c]} cy=${y} r="15" fill="rgba(255,184,102,.18)" stroke="#ffb866" stroke-width="2"/><text x=${xs[c]} y=${y + 5} text-anchor="middle" font-size="13" font-weight="600" fill="#ffb866">${num}</text>`
                    : svg`<circle cx=${xs[c]} cy=${y} r="15" fill="none" stroke=${DIM} stroke-width="1.8" stroke-dasharray="3 4"/>`}
                </g>`;
              })
            )}
          </svg>
        </div>
        <div class="stack">
          <div class="cardx" style="padding:16px">
            ${cand
              ? html`<span class="sub">Flashing now, for the marked spot</span>
                  <p class="bigname">${this._name(cand)}</p>
                  <div class="btnrow" style="margin-top:0">
                    <button class="key go" style="flex:1.3" @click=${this._placeYes}>That one</button>
                    <button class="key" @click=${() => { this._sheet = { ...sh, cand: sh.cand + 1 }; this._flashCand(); }}>Not it, next</button>
                    <button class="key" style="flex:.8" @click=${() => this._flashCand()}>Flash again</button>
                  </div>`
              : html`<span class="sub">All done</span>
                  <p class="bigname">Every light has a spot</p>`}
          </div>
          <div class="cardx" style="padding:16px">
            <div class="head" style="margin-bottom:10px"><b>${placed} of ${sh.pool.length} placed</b><span class="sub">Tap any spot to redo it</span></div>
            <div class="prog2"><i style="width:${sh.pool.length ? (placed / sh.pool.length) * 100 : 0}%"></i></div>
          </div>
          ${un.length ? html`<div class="cardx" style="padding:16px"><span class="sub" style="display:block;margin-bottom:10px">Not placed yet</span><div class="un">${un.map((id) => html`<span class=${id === cand ? 'fl' : ''}>${this._name(id)}</span>`)}</div></div>` : nothing}
          <div class="btnrow" style="margin-top:auto">
            <button
              class="key"
              @click=${() => {
                const sorted = [...sh.pool].sort((a, b) => this._name(a).localeCompare(this._name(b), undefined, { numeric: true }));
                const spots = {};
                COLS.forEach((c, ci) => (spots[c] = Array.from({ length: sh.n }, (_, i) => sorted[ci * sh.n + i] || null)));
                this._flashing = '';
                this._sheet = { ...sh, spots };
              }}
            >
              Arrange by name
            </button>
            <button class="key" @click=${() => { this._flashing = ''; this._sheet = null; }}>Cancel</button>
            <button
              class="key go"
              @click=${() => {
                const leftover = this._unplaced(sh);
                const cols = {};
                COLS.forEach((c) => (cols[c] = sh.spots[c].filter(Boolean)));
                leftover.forEach((id, i) => cols[COLS[i % 3]].push(id));
                this._put('lighting', 'columns', cols);
                this._flashing = '';
                this._sheet = null;
              }}
            >
              Use this layout
            </button>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ---------- Basement ---------- */
  _p_basement() {
    const B = this.d.basement;
    const rooms = B.rooms;
    const setRooms = (r) => this._put('basement', 'rooms', r);
    const upd = (id, patch) => setRooms(rooms.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    const move = (i, by) => {
      const a = [...rooms];
      const [x] = a.splice(i, 1);
      a.splice(i + by, 0, x);
      setRooms(a);
    };
    const usedZones = rooms.map((r) => r.zone);
    /* The controller's inputs. Names come straight from the zones, so one can never be mistyped. */
    const ST = this._hass.states;
    const ins = namedInputs(B);
    const rep = reportedInputs(B, ST);
    const free = rep.filter((s) => !ins.some((x) => x.source === s));
    const setIns = (a) => this._put('basement', 'inputs', a);
    const moveIn = (i, by) => {
      const a = [...ins];
      const [x] = a.splice(i, 1);
      a.splice(i + by, 0, x);
      setIns(a);
    };
    const onNow = (src) => {
      const n = rooms.filter((r) => this._isOn(this._st(r.zone)) && this._st(r.zone).attributes.source === src).map((r) => r.name);
      return n.length ? `${n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]} are` : `${n[0]} is`} on this now` : '';
    };
    const pickSrc = (title, current, from, done) => this._opts({ title, options: from.map((x) => [x, x, onNow(x)]), selected: current ? [current] : [], hint: 'These are the inputs your audio controller reports to Home Assistant.', done });
    /* Pointing a name at another input carries the rooms that leave it out, and the music choice, along with it. */
    const repoint = (i, v) => {
      const old = ins[i].source;
      if (!v || v === old) return;
      setIns(ins.map((x, j) => (j === i ? { ...x, source: v } : x)));
      if (rooms.some((r) => (r.skip || []).includes(old))) setRooms(rooms.map((r) => ((r.skip || []).includes(old) ? { ...r, skip: r.skip.map((s) => (s === old ? v : s)) } : r)));
      if (B.musicInput === old) this._put('basement', 'musicInput', v);
    };
    const addIn = (src) => src && this._askText(`What is plugged into ${src}?`, '', (name) => setIns([...namedInputs(this.d.basement), { source: src, name: name || src }]), 'Sonos, Theater, Frame TV');
    const mi = musicInput(B, ST);
    const miPool = ins.length ? ins.map((x) => [x.source, x.name]) : rep.map((x) => [x, x]);
    return html`${this._card(
        'Rooms',
        ...rooms.map((r, i) =>
          this._row(
            r.name,
            `${this._name(r.zone)}, ${r.tv ? r.tv.name : 'no TV'}, limit ${r.limit}${r.hidden ? ', hidden' : ''}`,
            html`<button class="val sq" aria-label="Move up" ?disabled=${i === 0} @click=${() => move(i, -1)}>${icons.up(18)}</button>
              <button class="val sq" aria-label="Move down" ?disabled=${i === rooms.length - 1} @click=${() => move(i, 1)}>${icons.down(18)}</button>
              <button class="val" @click=${() => upd(r.id, { hidden: !r.hidden })}>${r.hidden ? 'Show' : 'Hide'}</button>
              <button class="val" @click=${() => (this._sheet = { type: 'room', id: r.id })}>Edit</button>
              <button class="val red" @click=${() => this._confirm(`Remove ${r.name}?`, 'It leaves the Basement tab. Nothing changes on the audio system itself, and you can add the room back later.', 'Remove room', () => setRooms(rooms.filter((x) => x.id !== r.id)))}>Remove</button>`
          )
        ),
        this._row(
          'Add a room',
          'Pick the audio zone, then name it',
          html`<button
            class="val go"
            @click=${() =>
              this._pick({
                title: 'Choose the audio zone',
                crumb: 'Basement, Rooms',
                domains: ['media_player'],
                multi: false,
                hide: usedZones,
                done: (ids) => ids[0] && this._askText('Name the room', this._name(ids[0]), (name) => setRooms([...this.d.basement.rooms, { id: `r${Date.now()}`, name, zone: ids[0], limit: 60, tv: null }])),
              })}
          >
            Add
          </button>`
        )
      )}
      ${this._card(
        'Audio inputs',
        ...ins.map((x, i) =>
          this._row(
            x.name,
            !rep.length ? `Controller input: ${x.source}` : rep.includes(x.source) ? `Controller input: ${x.source}${onNow(x.source) ? `. ${onNow(x.source)}.` : ''}` : `"${x.source}" is not an input on this controller. Tap Input to fix it.`,
            html`<button class="val sq" aria-label="Move up" ?disabled=${i === 0} @click=${() => moveIn(i, -1)}>${icons.up(18)}</button>
              <button class="val sq" aria-label="Move down" ?disabled=${i === ins.length - 1} @click=${() => moveIn(i, 1)}>${icons.down(18)}</button>
              <button class="val ${rep.length && !rep.includes(x.source) ? 'go' : ''}" ?disabled=${!rep.length} @click=${() => pickSrc(`Controller input for ${x.name}`, x.source, [...new Set([x.source, ...free])].filter((s) => rep.includes(s)), (v) => repoint(i, v))}>Input</button>
              <button class="val" @click=${() => this._askText('Input name', x.name, (v) => setIns(ins.map((y, j) => (j === i ? { ...y, name: v || y.source } : y))))}>Rename</button>
              <button class="val red" @click=${() => setIns(ins.filter((_, j) => j !== i))}>Remove</button>`,
            rep.length ? html`<span class="dot ${rep.includes(x.source) ? 'g' : 'o'}"></span>` : ''
          )
        ),
        ins.length ? nothing : this._row('Nothing named yet', rep.length ? `Until you name one, every room offers all ${rep.length} controller inputs under the controller's own names.` : 'Name each input on the back of the audio controller, and every room can switch to it.'),
        this._row(
          'Name an input',
          !rooms.length ? 'Add a room first' : !rep.length ? 'The audio controller is not listing its inputs, so type the name exactly as Home Assistant shows it' : free.length ? `${free.length} controller input${free.length > 1 ? 's' : ''} not named yet` : 'Every controller input has a name',
          html`<button class="val go" ?disabled=${!rooms.length || (rep.length > 0 && !free.length)} @click=${() => (rep.length ? pickSrc('Which controller input?', '', free, addIn) : this._askText('Input name in Home Assistant', '', addIn, 'Source 1'))}>Add</button>`
        ),
        miPool.length
          ? this._row(
              'Music player input',
              'Where the Sonos or other music player is plugged in. The Music panel uses it to say which rooms are playing.',
              html`<button class="val ${mi ? '' : 'go'}" @click=${() => this._opts({ title: 'Which input is the music player?', options: miPool.map(([id, n]) => [id, n, onNow(id)]), selected: mi ? [mi] : [], done: (v) => v && this._put('basement', 'musicInput', v) })}>${mi ? inputName(B, mi) : 'Choose'}</button>`
            )
          : nothing
      )}
      ${this._card(
        'Mute all',
        this._row(
          'Rooms included',
          'Tap a room to leave it out',
          html`<div class="chipset">${rooms.map((r) => { const on = !B.muteSkip.includes(r.id); return html`<button class="chip2" aria-pressed=${on} @click=${() => this._put('basement', 'muteSkip', on ? [...B.muteSkip, r.id] : B.muteSkip.filter((x) => x !== r.id))}>${r.name}</button>`; })}</div>`
        )
      )}`;
  }

  /* ---------- Movie mode ---------- */
  _p_movie() {
    const d = this.d;
    const M = movieOf(d.display);
    const set = (k) => (v) => this._put('display', 'movie', { ...M, [k]: v });
    const p = this._st(d.entities.player);
    const a = (p && p.attributes) || {};
    const live = !!p && ['playing', 'paused', 'buffering'].includes(p.state) && !!a.media_title;
    const pic = live && a.entity_picture;
    const dur = live ? Number(a.media_duration) || 0 : 0;
    const scenes = d.scenes.filter((s) => !s.fixed);
    const offName = (d.scenes.find((s) => s.fixed) || {}).name || 'All Off';
    const mode = this._stg.display.clock;
    return html`<div class="cols">
      <div class="stack">
        ${this._card('Movie mode', this._row('Use movie mode', 'Cover art, play/pause and power only. While this is off, the Theater tab never changes.', this._sw(M.on, () => set('on')(!M.on), 'Use movie mode')))}
        <div class="stack ${M.on ? '' : 'mm-off'}" ?inert=${!M.on}>
          ${this._card(
            'When it shows up',
            this._row('Start movie mode', 'Automatic switches once something is playing', this._seg([['auto', 'Automatically'], ['manual', 'Only when I tap']], M.start, set('start'), 'Start movie mode')),
            M.start === 'auto' ? this._row('Wait before switching', 'Keeps a quick preview from flipping the screen', this._seg([[0, 'None'], [5, '5 sec'], [15, '15 sec']], M.wait, set('wait'), 'Wait before switching')) : nothing,
            this._row('While paused', 'What the screen does when you pause', this._seg([['stay', 'Stay'], ['later', 'Back after 2 min'], ['now', 'Back right away']], M.paused, set('paused'), 'While paused')),
            this._row('When the movie ends', 'Go back to the full dashboard by itself', this._sw(M.endBack, () => set('endBack')(!M.endBack), 'Go back when the movie ends', 'var(--screen)'))
          )}
          ${this._card(
            "What's on screen",
            this._row('Background', 'Black is darkest for a projector room', this._seg([['black', 'Black'], ['color', 'Soft color'], ['art', 'Blurred art']], M.bg, set('bg'), 'Background')),
            this._row('Cover art size', '', this._seg([['small', 'Small'], ['medium', 'Medium'], ['large', 'Large']], M.size, set('size'), 'Cover art size')),
            this._row('Title and time left', 'Shown above the buttons', this._sw(M.title, () => set('title')(!M.title), 'Title and time left', 'var(--screen)')),
            this._row('Progress ring', 'A thin ring around play/pause that fills as the movie runs', this._sw(M.progress, () => set('progress')(!M.progress), 'Progress ring', 'var(--screen)')),
            this._row('Clock', 'Small, in the top left corner', this._sw(M.clock, () => set('clock')(!M.clock), 'Clock', 'var(--screen)'))
          )}
          ${this._card(
            'Buttons',
            this._row('Fade buttons when idle', 'They come back when you touch the screen', this._seg([[0, 'Never'], [5, '5 sec'], [15, '15 sec']], M.fade, set('fade'), 'Fade buttons when idle')),
            this._row('Power button', 'Hold avoids shutting down by accident in the dark', this._seg([['tap', 'Tap'], ['hold', 'Hold']], M.power, set('power'), 'Power button')),
            this._row(
              'Power runs',
              'The scene that runs when you press power',
              html`<select class="field" style="width:auto;min-width:150px" aria-label="Power runs" @change=${(e) => set('powerScene')(e.target.value)}>
                <option value="off" ?selected=${M.powerScene === 'off' || !scenes.some((s) => s.id === M.powerScene)}>${offName}</option>
                ${scenes.map((s) => html`<option value=${s.id} ?selected=${M.powerScene === s.id}>${s.name}</option>`)}
              </select>`
            )
          )}
        </div>
      </div>
      <div class="stack">
        ${this._card(
          'Preview',
          html`<div class="mm-prev">
            ${renderMovie({
              M,
              on: false,
              preview: true,
              art: pic ? (this._hass.hassUrl ? this._hass.hassUrl(pic) : pic) : SAMPLE_ART,
              title: live ? a.media_title : 'Movie title',
              left: live ? '' : '1 hr 12 min left',
              frac: dur ? (Number(a.media_position) || 0) / dur : 0.62,
              hasLength: live ? !!dur : true,
              playing: true,
              clock: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: mode !== '24' }),
              powerName: 'Power',
            })}
          </div>`,
          this._row(live ? 'Showing what is playing now' : 'Showing example artwork', 'Changes as you flip the settings. Tap Save to keep them.'),
          this._row('Opening it yourself', 'On the Theater tab, tap Movie mode at the top of the Now playing panel while something is playing. The grid button in its top right corner brings the full dashboard back.')
        )}
      </div>
    </div>`;
  }

  /* ---------- Display ---------- */
  _p_display() {
    const D = this.d.display;
    const set = (k) => (v) => this._put('display', k, v);
    return html`<div class="cols">
      <div class="stack">
        ${this._card(
          'Dark-room mode',
          this._row('Fade to dim red during a movie', '', this._sw(D.dark, () => set('dark')(!D.dark), 'Dark-room mode')),
          this._row('Start after', 'Time the movie has been playing', this._stepper(D.darkDelay, set('darkDelay'), { step: 10, min: 10, max: 600, unit: ' s', label: 'Start after' })),
          this._row('Controls stay up for', 'After you touch the screen', this._stepper(D.darkWake, set('darkWake'), { step: 5, min: 5, max: 60, unit: ' s', label: 'Controls stay up for' }))
        )}
        ${this._card('Name', this._row('Title on the home screen', '', html`<button class="val" @click=${() => this._askText('Title', D.title, set('title'))}>${D.title}</button>`))}
      </div>
      <div class="stack">
        ${this._card(
          'Appearance',
          this._row('Clock', '', this._seg([['12', '12 hour'], ['24', '24 hour'], ['off', 'Hidden']], D.clock, set('clock'), 'Clock')),
          this._row('Dim the screens after sunset', this._st('sun.sun') ? '' : 'Needs the Sun integration in Home Assistant', this._sw(D.dim, () => set('dim')(!D.dim), 'Dim after sunset')),
          this._row('Room plan style', 'On the Lighting tab', this._seg([['rings', 'Rings'], ['dots', 'Dots']], D.plan, set('plan'), 'Room plan style'))
        )}
        ${this._card('Feedback', this._row('Vibrate on tap', 'On phones and iPads that support it', this._sw(D.haptics, () => set('haptics')(!D.haptics), 'Vibrate on tap', 'var(--screen)')))}
      </div>
    </div>`;
  }

  /* ---------- System ---------- */
  _p_system() {
    const e = this.d.entities;
    const L = this.d.lighting;
    const all = [
      ['Projector', [e.projector]],
      ['Receiver', [e.receiver]],
      ['Apple TV', [e.player]],
      ['Music player', [e.music]],
      ['Ceiling lights', [...L.columns.left, ...L.columns.center, ...L.columns.right]],
      ['Sconces', [...L.wall, ...L.entry]],
      ...this.d.basement.rooms.map((r) => [r.name, [r.zone]]),
    ];
    const ago = (ids) => {
      const ss = ids.map((id) => this._st(id));
      if (!ss.length || ss.some((s) => !s)) return ['', 'Not linked'];
      if (ss.some((s) => !this._up(s))) return ['o', 'Not answering'];
      return ['g', 'Responding'];
    };
    const P = this._parts;
    const admin = isAdmin(this._hass);
    const word = { ok: 'Installed', old: 'Needs updating', missing: 'Missing' };
    const head = !P ? ['Checking', ''] : { ok: ['Installed and up to date', ''], none: ['Not installed', 'Set up'], update: ['Update needed', 'Update'], repair: ['Something is missing', 'Repair'] }[P.overall];
    const partsCard = this._card(
      'Home Assistant parts',
      this._row(
        head[0],
        !admin ? 'Only an admin login can change these' : P && P.overall === 'none' ? 'The scenes and Follow the movie need these. One tap, no files.' : 'Created and kept up to date by this screen',
        head[1] ? html`<button class="val go" ?disabled=${!admin || this._busy} @click=${() => this._installParts(false)}>${this._busy ? 'Working' : head[1]}</button>` : html`<button class="val" ?disabled=${this._busy} @click=${() => this._refreshParts().then(() => this._say('Checked'))}>Check again</button>`,
        html`<span class="dot ${!P ? '' : P.overall === 'ok' ? 'g' : 'o'}"></span>`
      ),
      ...(P && P.overall !== 'none' && P.overall !== 'ok' ? P.pieces.map((x) => this._row(x.name, word[x.state], nothing, html`<span class="dot ${x.state === 'ok' ? 'g' : 'o'}"></span>`)) : []),
      ...(hasOldYaml(this._hass) && P && P.overall === 'ok' ? [this._row('Old theater.yaml is still installed', 'It is no longer needed. Delete it from the packages folder and restart, so the two do not overlap.', nothing, html`<span class="dot o"></span>`)] : [])
    );
    const backup = () => JSON.stringify({ app: 'theater-control', version: VERSION, saved: new Date().toISOString(), data: this._data }, null, 2);
    return html`${partsCard}
    <div class="cols">
      <div class="stack">
        ${this._card(
          'Backup',
          this._row('Save all settings', 'Looks, scenes, rooms and devices, as text you can keep', html`<button class="val" @click=${() => (this._sheet = { type: 'backup', text: backup() })}>Back up</button>`),
          this._row('Restore', 'Paste a backup to bring everything back', html`<button class="val" @click=${() => (this._sheet = { type: 'restore', text: '' })}>Restore</button>`)
        )}
        ${this._card(
          'Reset',
          this._row('Reset this device list and options', 'Returns every setting to how it shipped. Looks are kept.', html`<button class="val red" @click=${() => this._confirm('Reset every setting?', 'Devices, scenes, rooms and options go back to how they shipped. Your saved looks are kept.', 'Reset', async () => { this._dirty = false; await this._saveData({ settings: {}, __replace: true }); this._draft = null; this._say('Settings reset'); })}>Reset</button>`)
        )}
        ${this._card('About', this._row('Theater Control', `Version ${VERSION}`, html`<button class="val" @click=${() => (this._sheet = { type: 'news' })}>What's new</button>`))}
      </div>
      <div class="stack">
        ${this._card('Guest lock', this._row('Hold to open Settings', 'Stops guests from changing things by accident', this._sw(this.d.lock.settings, () => this._put('lock', 'settings', !this.d.lock.settings), 'Hold to open Settings')))}
        ${this._card(
          'Health',
          this._row(all.every(([, ids]) => ago(ids)[0] === 'g') ? 'Everything is answering' : `${all.filter(([, ids]) => ago(ids)[0] !== 'g').length} of ${all.length} parts need attention`, 'Every device, tests, alerts and the support snapshot', html`<button class="val go" @click=${() => { this._sec = 'health'; }}>Open Health</button>`, html`<span class="dot ${all.every(([, ids]) => ago(ids)[0] === 'g') ? 'g' : 'o'}"></span>`)
        )}
        ${this._watchCard()}
        ${this._card('Recently changed', this._row(`${(this._data.changes || []).length} saved changes`, 'See them and undo any one', html`<button class="val" @click=${() => { this._sec = 'search'; }}>Open</button>`))}
      </div>
    </div>`;
  }

  /* ---------- sheets ---------- */
  _renderSheet() {
    const sh = this._sheet;
    if (!sh) return nothing;
    const close = () => (this._sheet = null);
    if (sh.type === 'place') return this._renderPlace(sh);
    if (sh.type === 'pick') return this._renderPick(sh);
    const wrap = (label, body) => html`<div class="veil2" @click=${close}></div><div class="sheet" style="left:0;right:0;top:20px;max-width:560px;margin:0 auto" role="dialog" aria-label=${label}>${body}</div>`;
    if (['opts', 'list', 'howto', 'log', 'news', 'copy', 'watch', 'appart'].includes(sh.type)) return this._renderSheetMore(sh, wrap, close);
    if (sh.type === 'player' || sh.type === 'dev') return this._renderSheetDev(sh, wrap, close);
    if (sh.type === 'owned') return this._renderSheetWatch(sh, wrap, close);
    if (sh.type === 'text') {
      const ok = () => {
        const v = (sh.value || '').trim();
        if (!v) return;
        this._sheet = null;
        sh.onDone(v);
      };
      return wrap(sh.title, html`<p class="sheet-title">${sh.title}</p>
        <label class="sub" for="settext">${sh.title}</label>
        <input id="settext" class="field" style="margin-top:6px" maxlength=${sh.max || 40} placeholder=${sh.placeholder} .value=${sh.value} @input=${(e) => (sh.value = e.target.value)} @keydown=${(e) => e.key === 'Enter' && ok()} />
        <div class="btnrow"><button class="key" @click=${close}>Cancel</button><button class="key go" @click=${ok}>Done</button></div>`);
    }
    if (sh.type === 'confirm') {
      return wrap(sh.title, html`<p class="sheet-title">${sh.title}</p><p class="sub">${sh.text}</p>
        <div class="btnrow"><button class="key" @click=${close}>Keep it</button><button class="key danger" @click=${() => { this._sheet = null; sh.onYes(); }}>${sh.yes}</button></div>`);
    }
    if (sh.type === 'backup') {
      return wrap('Backup', html`<p class="sheet-title">Your backup</p><p class="sub" style="margin-bottom:8px">Copy this text and keep it somewhere safe, like a note or an email to yourself.</p>
        <textarea class="field" readonly aria-label="Backup text" .value=${sh.text}></textarea>
        <div class="btnrow"><button class="key" @click=${close}>Close</button>
          <button class="key go" @click=${async () => { try { await navigator.clipboard.writeText(sh.text); this._say('Backup copied'); } catch (_) { this._say('Could not copy. Select the text and copy it by hand.'); } }}>Copy</button></div>`);
    }
    if (sh.type === 'restore') {
      return wrap('Restore', html`<p class="sheet-title">Restore from a backup</p><p class="sub" style="margin-bottom:8px">Paste the backup text here. It replaces every setting and saved look.</p>
        <textarea class="field" aria-label="Backup text to restore" placeholder="Paste here" @input=${(e) => (sh.text = e.target.value)}></textarea>
        <div class="btnrow"><button class="key" @click=${close}>Cancel</button>
          <button class="key go" @click=${async () => {
            try {
              const j = JSON.parse(sh.text);
              if (j.app !== 'theater-control' || typeof j.data !== 'object') throw new Error('x');
              this._dirty = false;
              await this._saveData({ ...j.data, __all: true });
              this._draft = null;
              this._sheet = null;
              this._say('Restored');
            } catch (_) {
              this._say('That is not a Theater Control backup. Nothing was changed.');
            }
          }}>Restore</button></div>`);
    }
    if (sh.type === 'looks') {
      const looks = Array.isArray(this._data.looks) ? this._data.looks : null;
      return wrap('Looks', html`<p class="sheet-title">Saved looks</p>
        ${looks
          ? looks.map((l) => html`<div class="setrow"><span>${l.name}</span><button class="val red" @click=${() => this._saveData({ looks: looks.filter((x) => x.id !== l.id) })}>Delete</button></div>`)
          : html`<p class="sub">You are using the six built-in looks. Save or edit one on the Lighting tab and it appears here.</p>`}
        ${looks ? html`<div class="setrow"><span class="sub">Bring back the six built-in looks</span><button class="val" @click=${() => { this._saveData({ looks: undefined }); }}>Restore built-in</button></div>` : nothing}
        <div class="btnrow"><button class="key go" @click=${close}>Done</button></div>`);
    }
    if (sh.type === 'color') {
      const c = sh.color;
      const hs = c.hs || [30, 80];
      const setc = (color) => (this._sheet = { ...sh, color });
      return wrap('Preset color', html`<p class="sheet-title">Edit this color</p>
        <div class="setrow"><span>Name</span><button class="val" @click=${() => { const back = sh; this._askText('Color name', sh.name, (v) => (this._sheet = { ...back, name: v })); }}>${sh.name}</button></div>
        <div class="setrow"><span>Preview</span><span style="width:44px;height:44px;border-radius:50%;background:${colorCss(c)}"></span></div>
        <div class="grad" style="margin-top:10px"><small class="sub">Color</small>
          <theater-control-slider label="Hue" style="--tcs-track:linear-gradient(90deg,hsl(0 100% 50%),hsl(60 100% 50%),hsl(120 100% 50%),hsl(180 100% 50%),hsl(240 100% 50%),hsl(300 100% 50%),hsl(360 100% 50%));${c.k ? '--tcs-edge:rgba(255,255,255,.35)' : ''}" .min=${0} .max=${359} .step=${1} .value=${hs[0]} @slide=${(e) => setc({ hs: [e.detail.value, hs[1]] })} @commit=${(e) => setc({ hs: [e.detail.value, hs[1]] })}></theater-control-slider></div>
        <div class="grad" style="margin-top:10px"><small class="sub">Color strength</small>
          <theater-control-slider label="Color strength" style="--tcs-track:linear-gradient(90deg,#f1ede6,hsl(${hs[0]} 100% 50%));${c.k ? '--tcs-edge:rgba(255,255,255,.35)' : ''}" .min=${8} .max=${100} .step=${1} .value=${hs[1]} @slide=${(e) => setc({ hs: [hs[0], e.detail.value] })} @commit=${(e) => setc({ hs: [hs[0], e.detail.value] })}></theater-control-slider></div>
        <div class="grad" style="margin-top:10px"><small class="sub">Or plain white, warm to cool</small>
          <theater-control-slider label="White temperature" style="--tcs-track:linear-gradient(90deg,#ffb866,#fff3e0,#d6e4ff);${c.k ? '' : '--tcs-edge:rgba(255,255,255,.35)'}" .min=${2200} .max=${6500} .step=${100} .value=${c.k || 2700} @slide=${(e) => setc({ k: e.detail.value })} @commit=${(e) => setc({ k: e.detail.value })}></theater-control-slider></div>
        <div class="btnrow"><button class="key" @click=${close}>Cancel</button>
          <button class="key go" @click=${() => { this._put('lighting', 'colors', this.d.lighting.colors.map((x, j) => (j === sh.i ? { name: sh.name, color: sh.color } : x))); this._sheet = null; }}>Use this color</button></div>`);
    }
    if (sh.type === 'room') {
      const rooms = this.d.basement.rooms;
      const r = rooms.find((x) => x.id === sh.id);
      if (!r) return nothing;
      const upd = (patch) => this._put('basement', 'rooms', rooms.map((x) => (x.id === r.id ? { ...x, ...patch } : x)));
      const back = sh;
      const reopen = () => (this._sheet = back);
      return wrap(r.name, html`<p class="sheet-title">${r.name}</p>
        <div class="setrow"><span>Name</span><button class="val" @click=${() => this._askText('Room name', r.name, (v) => { upd({ name: v }); reopen(); })}>${r.name}</button></div>
        <div class="setrow"><span>Audio zone</span><button class="val" @click=${() => this._pick({ title: 'Choose the audio zone', crumb: `Basement, ${r.name}`, domains: ['media_player'], multi: false, selected: [r.zone], done: (ids) => { ids[0] && upd({ zone: ids[0] }); reopen(); } })}>${this._name(r.zone)}</button></div>
        <div class="setrow"><span>TV</span><div class="ctl">
          <button class="val" @click=${() => this._pick({ title: 'Choose the TV', crumb: `Basement, ${r.name}`, domains: ['media_player'], multi: false, selected: r.tv ? [r.tv.entity] : [], done: (ids) => { if (ids[0]) { const nm = this._name(ids[0]); upd({ tv: { name: nm, entity: ids[0] } }); } reopen(); } })}>${r.tv ? r.tv.name : 'Choose'}</button>
          ${r.tv ? html`<button class="val red" @click=${() => upd({ tv: null })}>No TV</button>` : nothing}</div></div>
        ${r.tv ? html`<div class="setrow"><span>Turn the TV on with<br /><small class="sub">${r.tv.onWith ? this._name(r.tv.onWith) : canPower(r.tv.entity, this._st(r.tv.entity), true) ? 'The TV itself. Nothing else needed.' : 'This TV does not accept a power-on command. Pick a script, switch or button that wakes it.'}</small></span><div class="ctl">
          <button class="val ${r.tv.onWith || canPower(r.tv.entity, this._st(r.tv.entity), true) ? '' : 'go'}" @click=${() => this._pick({ title: 'What turns this TV on?', crumb: `Basement, ${r.name}`, domains: HELPER_DOMAINS, multi: false, selected: r.tv.onWith ? [r.tv.onWith] : [], done: (ids) => { ids[0] && upd({ tv: { ...r.tv, onWith: ids[0] } }); reopen(); } })}>Choose</button>
          ${r.tv.onWith ? html`<button class="val red" @click=${() => upd({ tv: { ...r.tv, onWith: '' } })}>Clear</button>` : nothing}</div></div>` : nothing}
        <div class="setrow"><span>Volume limit</span><div class="ctl">${this._stepper(r.limit, (v) => upd({ limit: v }), { step: 5, min: 20, max: 100, label: 'Volume limit' })}</div></div>
        ${(() => {
          /* Every input shows in every room until one is left out here. */
          const B = this.d.basement;
          const zl = (this._st(r.zone) || { attributes: {} }).attributes.source_list;
          const all = namedInputs(B).length ? namedInputs(B).map((x) => [x.source, x.name]) : (Array.isArray(zl) ? zl : []).map((x) => [x, x]);
          const skip = r.skip || [];
          if (!all.length) return nothing;
          return html`<div class="setrow rin"><span>Inputs in this room<br /><small class="sub">Tap one to leave it out of ${r.name}</small></span>
            <div class="chipset">${all.map(([id, n]) => { const on = !skip.includes(id); return html`<button class="chip2" aria-pressed=${on} @click=${() => upd({ skip: on ? [...skip, id] : skip.filter((x) => x !== id) })}>${n}</button>`; })}</div></div>`;
        })()}
        <div class="btnrow"><button class="key go" @click=${close}>Done</button></div>`);
    }
    return nothing;
  }

  _renderPick(sh) {
    const H = this._hass;
    const plat = (id) => (H.entities && H.entities[id] && H.entities[id].platform) || 'other';
    const label = (p) => ({ wiz: 'WiZ', hue: 'Hue', other: 'Other' }[p] || p.charAt(0).toUpperCase() + p.slice(1));
    const hide = new Set(sh.hide || []);
    const all = Object.keys(H.states)
      .filter((id) => sh.domains.includes(id.split('.')[0]) && !hide.has(id))
      .sort((a, b) => this._name(a).localeCompare(this._name(b), undefined, { numeric: true }));
    const counts = {};
    all.forEach((id) => (counts[plat(id)] = (counts[plat(id)] || 0) + 1));
    const q = sh.q.trim().toLowerCase();
    const shown = all.filter((id) => (sh.filter === 'all' || plat(id) === sh.filter) && (!q || this._name(id).toLowerCase().includes(q) || id.includes(q)));
    const upd = (patch) => (this._sheet = { ...sh, ...patch });
    const allOn = shown.length > 0 && shown.every((id) => sh.sel.has(id));
    const toggle = (id) => {
      if (!sh.multi) {
        this._flashing = '';
        this._sheet = null;
        return sh.done([id]);
      }
      const sel = new Set(sh.sel);
      sel.has(id) ? sel.delete(id) : sel.add(id);
      upd({ sel });
    };
    const flashBtn = (ids, text, key) => {
      const live = ids.some((id) => this._up(this._st(id)));
      const on = this._flashing === ids.join() && ids.length > 0;
      return live || !ids.length
        ? html`<button class="flash ${on ? 'on' : ''}" ?disabled=${!ids.length} @click=${(e) => { e.stopPropagation(); this._flash(ids); }}>${on ? 'Flashing' : text}</button>`
        : html`<small>Offline</small>`;
    };
    return html`<div class="big-sheet" role="dialog" aria-label=${sh.title}>
      <div><div class="crumb">${sh.crumb}</div><h2 class="pt">${sh.title}</h2></div>
      <div class="rowf">
        <button class="chip2" aria-pressed=${sh.filter === 'all'} @click=${() => upd({ filter: 'all' })}>All <i>${all.length}</i></button>
        ${Object.keys(counts).length > 1 ? Object.keys(counts).sort().map((p) => html`<button class="chip2" aria-pressed=${sh.filter === p} @click=${() => upd({ filter: p })}>${label(p)} <i>${counts[p]}</i></button>`) : nothing}
        <input class="field" aria-label="Search by name" placeholder="Search by name" .value=${sh.q} @input=${(e) => upd({ q: e.target.value })} />
      </div>
      <div class="list">
        ${sh.multi
          ? html`<div class="li hd">
              <button class="cb ${allOn ? 'on' : ''}" role="checkbox" aria-checked=${allOn} aria-label="Select all shown" @click=${() => { const sel = new Set(sh.sel); shown.forEach((id) => (allOn ? sel.delete(id) : sel.add(id))); upd({ sel }); }}>${check}</button>
              <span class="nm">Select all ${shown.length} shown</span><small>${sh.sel.size} selected</small>
              ${sh.flash ? flashBtn([...sh.sel], 'Flash all selected') : nothing}
            </div>`
          : nothing}
        ${shown.map((id) => {
          const on = sh.sel.has(id);
          const used = sh.flash ? this._usedIn(id) : '';
          return html`<div class="li" @click=${() => toggle(id)}>
            ${sh.multi ? html`<button class="cb ${on ? 'on' : ''}" role="checkbox" aria-checked=${on} aria-label=${this._name(id)}>${check}</button>` : html`<span class="dot ${on ? 'g' : ''}"></span>`}
            <span class="nm">${this._name(id)}</span>
            ${used && !on ? html`<small>In ${used}</small>` : nothing}<small>${label(plat(id))}</small>
            ${sh.flash ? flashBtn([id], 'Flash') : nothing}
            ${!sh.multi ? html`<button class="val ${on ? '' : 'go'}">${on ? 'Current' : 'Choose'}</button>` : nothing}
          </div>`;
        })}
        ${!shown.length ? html`<div class="li"><span class="nm" style="color:var(--ink-2);font-weight:400">Nothing matches. Try another filter or search.</span></div>` : nothing}
      </div>
      <div class="btnrow" style="margin-top:0;justify-content:flex-end">
        ${sh.flash ? html`<span class="sub" style="flex:2;align-self:center">Tap Flash and that light blinks three times, so you can check it is in this room.</span>` : html`<span style="flex:2"></span>`}
        <button class="key" @click=${() => { this._flashing = ''; this._sheet = null; }}>Cancel</button>
        ${sh.multi ? html`<button class="key go" @click=${() => { this._flashing = ''; this._sheet = null; sh.done([...sh.sel]); }}>${sh.sel.size ? `Use ${sh.sel.size} ${sh.noun === 'person' ? (sh.sel.size === 1 ? 'person' : 'people') : `${sh.noun || 'light'}${sh.sel.size === 1 ? '' : 's'}`}` : 'Use none'}</button>` : nothing}
      </div>
    </div>`;
  }
}

installMore(TheaterSettingsCard);
installDevices(TheaterSettingsCard);
installWatch(TheaterSettingsCard);

if (!customElements.get('theater-settings-card')) {
  customElements.define('theater-settings-card', TheaterSettingsCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'theater-settings-card', name: 'Theater Settings', description: 'Devices, scenes, lights, rooms and options for the theater screens.', preview: false });
}
