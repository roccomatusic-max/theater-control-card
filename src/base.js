import { LitElement, html, nothing } from 'lit';
import displayFont from '@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2';
import sansFont from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2';

import { settingsOf } from './settings-model.js';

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
export async function loadData(hass) {
  try {
    const r = await hass.callWS({ type: 'frontend/get_user_data', key: DATA_KEY });
    if (r && r.value) return r.value;
  } catch (_) {}
  try {
    return JSON.parse(localStorage.getItem(`tcc:${DATA_KEY}`)) || {};
  } catch (_) {
    return {};
  }
}
export async function saveData(hass, data) {
  try {
    localStorage.setItem(`tcc:${DATA_KEY}`, JSON.stringify(data));
  } catch (_) {}
  window.dispatchEvent(new CustomEvent('tcc-data', { detail: data }));
  try {
    await hass.callWS({ type: 'frontend/set_user_data', key: DATA_KEY, value: data });
    return true;
  } catch (_) {
    return false;
  }
}

export class TcBase extends LitElement {
  static properties = {
    _config: { state: true },
    _tick: { state: true },
    _toast: { state: true },
    _data: { state: true },
  };

  constructor() {
    super();
    this._opt = new Map();
    this._throttles = new Map();
    this._expects = new Map();
    this._watched = [];
    this._sig = [];
    this._data = {};
    this._toast = null;
    this._onResize = () => this._measure();
    this._onData = (e) => (this._data = e.detail || {});
    this._onVisible = () => document.visibilityState === 'visible' && this._reload();
    loadFonts();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._reload();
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
    this._data = await loadData(this._hass);
  }
  async _saveData(patch) {
    this._data = { ...this._data, ...patch };
    const ok = await saveData(this._hass, this._data);
    if (!ok) this._say('Saved on this device only. Home Assistant did not accept it.');
    return ok;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('resize', this._onResize);
    window.addEventListener('tcc-data', this._onData);
    document.addEventListener('visibilitychange', this._onVisible);
    this._timer = setInterval(() => (this._tick = Date.now()), 5000);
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
