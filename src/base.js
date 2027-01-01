import { LitElement, html, nothing } from 'lit';
import displayFont from '@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2';
import sansFont from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2';

import { settingsOf, seeStates } from './settings-model.js';

const DATA_KEY = 'theater_control';
const DOWN = ['off', 'standby', 'unavailable', 'unknown'];

function loadFonts() {
  if (window.__tccFonts || typeof FontFace === 'undefined') return;
  window.__tccFonts = true;
  try {
    [
      new FontFace('TCC Display', `url(${displayFont}) format('woff2')`, { weight: '400 900', style: 'normal' }),
      new FontFace('TCC Sans', `url(${sansFont}) format('woff2')`, { weight: '100 900', stretch: '62% 125%', style: 'normal' }),
    ].forEach((f) => {
      document.fonts.add(f);
      f.load().catch(() => {});
    });
  } catch (_) {}
}

/* Settings that follow the person, not the device: kept in Home Assistant, with a local copy as fallback. */
const LOCAL = `tcc:${DATA_KEY}`;
const whoIs = (hass) => (hass && hass.user && hass.user.id) || '';
/* The settings this page saw last. A tab opened later draws from them at once. */
let seen = null;
const keep = (hass, data) => {
  seen = data;
  try {
    localStorage.setItem(LOCAL, JSON.stringify(data));
    localStorage.setItem(`${LOCAL}:who`, whoIs(hass));
  } catch (_) {}
};
/* Something to draw from before Home Assistant has answered: what this page saw last, or the copy this
   device kept for the same person. Nothing at all on a device that has never loaded the settings. */
export function seedData(hass) {
  if (seen) return seen;
  try {
    if (localStorage.getItem(`${LOCAL}:who`) !== whoIs(hass)) return null;
    const d = JSON.parse(localStorage.getItem(LOCAL));
    return d && typeof d === 'object' && Object.keys(d).length ? d : null;
  } catch (_) {
    return null;
  }
}
/* ok is false only when Home Assistant did not answer, so "nothing saved" is never mistaken for "not loaded yet". */
export async function askData(hass) {
  let ok = false;
  try {
    const r = await hass.callWS({ type: 'frontend/get_user_data', key: DATA_KEY });
    ok = true;
    if (r && r.value) {
      keep(hass, r.value);
      return { data: r.value, ok };
    }
  } catch (_) {}
  try {
    return { data: JSON.parse(localStorage.getItem(LOCAL)) || {}, ok };
  } catch (_) {
    return { data: {}, ok };
  }
}
export async function loadData(hass) {
  return (await askData(hass)).data;
}
/* How often to ask again when Home Assistant does not answer, before drawing with what there is. */
export const LOAD_TRIES = 4;
export const LOAD_WAIT = 1500;
/* A save changes only the keys it names, on top of whatever Home Assistant holds right now.
   Another screen that has been open for days can no longer write its old copy over newer settings. */
export function mergeData(latest, patch) {
  if (patch.__all) {
    const all = { ...patch };
    delete all.__all;
    return all;
  }
  const out = { ...(latest || {}) };
  Object.keys(patch).forEach((k) => {
    if (k === '__replace') return;
    if (patch[k] === undefined) delete out[k];
    else if (k === 'settings' && !patch.__replace) out.settings = { ...(out.settings || {}), ...patch.settings };
    else out[k] = patch[k];
  });
  return out;
}
const readLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(`tcc:${DATA_KEY}`)) || {};
  } catch (_) {
    return {};
  }
};
let chain = Promise.resolve();
export function saveData(hass, patch, local) {
  const run = async () => {
    let latest = null;
    try {
      const r = await hass.callWS({ type: 'frontend/get_user_data', key: DATA_KEY });
      latest = (r && r.value) || null;
    } catch (_) {}
    const data = mergeData(latest || local || readLocal(), patch);
    try {
      localStorage.setItem(`tcc:${DATA_KEY}`, JSON.stringify(data));
    } catch (_) {}
    seen = data;
    try {
      localStorage.setItem(`${LOCAL}:who`, whoIs(hass));
    } catch (_) {}
    window.dispatchEvent(new CustomEvent('tcc-data', { detail: data }));
    let ok = true;
    try {
      await hass.callWS({ type: 'frontend/set_user_data', key: DATA_KEY, value: data });
      /* Read it back, so "Saved" is only ever said when Home Assistant really holds it. */
      const r = await hass.callWS({ type: 'frontend/get_user_data', key: DATA_KEY });
      ok = JSON.stringify((r && r.value) || null) === JSON.stringify(data);
    } catch (_) {
      ok = false;
    }
    return { ok, data };
  };
  chain = chain.then(run, run);
  return chain;
}
/* Keep every open screen in step: listen for changes where Home Assistant offers it. */
export function watchData(hass) {
  if (window.__tccWatch || !hass.connection || !hass.connection.subscribeMessage) return;
  window.__tccWatch = true;
  try {
    Promise.resolve(
      hass.connection.subscribeMessage((m) => m && m.value && (keep(hass, m.value), window.dispatchEvent(new CustomEvent('tcc-data', { detail: m.value }))), { type: 'frontend/subscribe_user_data', key: DATA_KEY })
    ).catch(() => {});
  } catch (_) {}
}

export class TcBase extends LitElement {
  static properties = {
    _config: { state: true },
    _tick: { state: true },
    _toast: { state: true },
    _data: { state: true },
    _loaded: { state: true },
  };

  constructor() {
    super();
    this._opt = new Map();
    this._throttles = new Map();
    this._expects = new Map();
    this._watched = [];
    this._sig = [];
    this._data = {};
    this._loaded = false;
    this._toast = null;
    this._onResize = () => this._measure();
    this._onData = (e) => {
      this._data = e.detail || {};
      this._loaded = true;
    };
    this._onVisible = () => document.visibilityState === 'visible' && this._reload();
    loadFonts();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    seeStates(hass.states);
    if (first) {
      const seed = seedData(hass);
      if (seed) {
        this._data = seed;
        this._loaded = true;
      }
      this._setFor = null;
      this._reload();
      watchData(hass);
    }
    if (this._notes) this._notes.check(hass);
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

  async _reload() {
    if (!this._hass) return;
    const r = await askData(this._hass);
    if (JSON.stringify(r.data) !== JSON.stringify(this._data)) this._data = r.data;
    if (this._loaded) return;
    /* No answer and nothing kept on this device: ask a few more times before drawing a first-run screen. */
    if (r.ok || Object.keys(r.data).length || (this._tries = (this._tries || 0) + 1) >= LOAD_TRIES) this._loaded = true;
    else setTimeout(() => this._reload(), LOAD_WAIT);
  }
  /* Nothing is drawn until the saved settings are known, so a tab never shows "not set up" for a moment
     to someone who set it up long ago. */
  shouldUpdate() {
    return this._loaded;
  }
  async _saveData(patch) {
    this._data = mergeData(this._data, patch);
    const r = await saveData(this._hass, patch, this._data);
    this._data = r.data;
    if (!r.ok) this._say('Not saved in Home Assistant. It is kept on this device only, so check the connection and save again.');
    return r.ok;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('resize', this._onResize);
    window.addEventListener('tcc-data', this._onData);
    document.addEventListener('visibilitychange', this._onVisible);
    this._timer = setInterval(() => (this._tick = Date.now()), 5000);
    this._poll = setInterval(() => document.visibilityState === 'visible' && !this._dirty && this._reload(), 60000);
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
  }
  firstUpdated() {
    this._measure();
  }
  _measure() {
    const top = Math.max(0, this.getBoundingClientRect().top);
    const h = Math.round(window.innerHeight - top);
    if (h <= 0) return;
    this.style.setProperty('--tcc-h', `${h}px`);
    const wide = this.offsetWidth >= 900;
    this.toggleAttribute('compact', wide && h < 760);
    this.toggleAttribute('roomy', wide && h >= 900);
  }

  _st(id) {
    return id && this._hass ? this._hass.states[id] : undefined;
  }
  _up(s) {
    return !!s && s.state !== 'unavailable' && s.state !== 'unknown';
  }
  _isOn(s) {
    return !!s && !DOWN.includes(s.state);
  }
  _call(domain, service, data) {
    if (this._hass) return this._hass.callService(domain, service, data);
  }
  get _stg() {
    if (this._setFor !== this._data) {
      this._setFor = this._data;
      this._setCache = settingsOf(this._data);
      this._settingsChanged && this._settingsChanged(this._setCache);
    }
    return this._setCache;
  }
  _dim() {
    const sun = this._st('sun.sun');
    return this._stg.display.dim && sun && sun.state === 'below_horizon' ? 'filter:brightness(.72);' : '';
  }
  _haptic(kind = 'light') {
    if (this._stg.display.haptics === false) return;
    window.dispatchEvent(new CustomEvent('haptic', { detail: kind }));
  }
  _optSet(key, v) {
    this._opt.set(key, { v, t: Date.now() });
    this.requestUpdate();
  }
  _optGet(key, actual) {
    const o = this._opt.get(key);
    return o && Date.now() - o.t < 2500 ? o.v : actual;
  }
  _throttle(key, fn, ms = 200) {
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
  _flush(key) {
    const t = this._throttles.get(key);
    if (t) clearTimeout(t.timer);
  }

  /* Say something briefly at the foot of the screen. */
  _say(text, retry) {
    clearTimeout(this._toastTimer);
    this._toast = { text, retry };
    this._toastTimer = setTimeout(() => (this._toast = null), retry ? 9000 : 3200);
  }
  /* After a command, check the device really did it. If not, say so and offer to try again. */
  _expect(id, test, label, retry) {
    clearTimeout(this._expects.get(id));
    this._expects.set(
      id,
      setTimeout(() => {
        const s = this._st(id);
        if (!s || !test(s)) this._say(`${label} did not respond`, retry);
      }, 5000)
    );
  }
  _renderToast() {
    const t = this._toast;
    return html`<div class="toast ${t ? 'show' : ''}" role="status">
      ${t
        ? html`<span>${t.text}</span>${t.retry
              ? html`<button
                  @click=${() => {
                    this._toast = null;
                    t.retry();
                  }}
                >
                  Try again
                </button>`
              : nothing}`
        : nothing}
    </div>`;
  }
  _clock() {
    const mode = this._stg.display.clock;
    if (mode === 'off') return '';
    return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: mode !== '24' });
  }
}
