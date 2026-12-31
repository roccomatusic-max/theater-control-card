/* Helpers this panel used to create for messaging. Kept by name only so an update can remove them. */
export const MSG = 'input_text.theater_message';
export const REPLY = 'input_text.theater_reply';
export const SHARED = 'input_select.theater_messages';

export const phones = (hass) =>
  Object.keys((hass.services && hass.services.notify) || {})
    .filter((s) => s.startsWith('mobile_app_'))
    .sort();
export const phoneName = (svc) => svc.replace('mobile_app_', '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

/* ---------- the doorbell note that appears on the theater screens ---------- */
import { html, css, nothing } from 'lit';
import { settingsOf } from './settings-model.js';

export const notesHere = () => { try { return localStorage.getItem('tcc:notes') !== 'off'; } catch (_) { return true; } };
export const setNotesHere = (on) => { try { localStorage.setItem('tcc:notes', on ? 'on' : 'off'); } catch (_) {} };
const clock = (n) => new Date(n * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export class Notes {
  constructor(host) {
    this.host = host;
    this.note = null;
    window.addEventListener('tcc-note-done', (e) => this.note && this.note.i === e.detail && this._show(null));
  }
  get st() {
    return settingsOf(this.host._data);
  }
  _show(n) {
    this.note = n;
    this.host.requestUpdate();
  }
  check(hass) {
    if (!notesHere()) return;
    const st = this.st;
    const M = st.messages;
    const dbId = M.doorbell;
    const db = dbId ? hass.states[dbId] : undefined;
    if (db !== this._db) {
      const prev = this._db;
      this._db = db;
      const real = (s) => s && s.state !== 'unavailable' && s.state !== 'unknown';
      const justNow = db && db.last_changed && Date.now() - new Date(db.last_changed).getTime() < 10000;
      const changed = prev ? prev.state !== 'unavailable' && db && db.state !== prev.state : justNow;
      if (real(db) && changed && (dbId.startsWith('event.') || db.state === 'on') && !this.note) {
        const n = Math.round(Date.now() / 1000);
        this._show({ local: true, i: `door${n}`, t: "Someone's at the door", f: 'the doorbell', n });
      }
    }
  }
  done() {
    const n = this.note;
    if (!n) return;
    window.dispatchEvent(new CustomEvent('tcc-note-done', { detail: n.i }));
    this._show(null);
  }
  render() {
    const n = this.note;
    if (!n) return nothing;
    const st = this.st;
    const hass = this.host._hass;
    return html`<div class="note-veil"></div>
      <div class="note" role="alertdialog" aria-label="Doorbell">
        <div class="note-from"><span>From ${n.f}</span><span>${clock(n.n)}</span></div>
        <h3>${n.t}</h3>
        <div class="note-rep">
          ${st.entities.player ? html`<button @click=${() => { hass.callService('media_player', 'media_pause', { entity_id: st.entities.player }); this.done(); }}>Pause the movie</button>` : nothing}
          <button class="go" @click=${() => this.done()}>OK</button>
        </div>
      </div>`;
  }
}

export const noteCss = css`
  .note-veil {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(0, 0, 0, 0.62);
  }
  .note {
    position: fixed;
    left: 50%;
    top: 50%;
    z-index: 41;
    transform: translate(-50%, -50%);
    width: min(600px, calc(100% - 32px));
    padding: 30px 32px 28px;
    border-radius: 24px;
    background: #171512;
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 40px 120px rgba(0, 0, 0, 0.9);
  }
  .note-from {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--ink-2);
    font-size: 14.5px;
  }
  .note h3 {
    margin: 10px 0 8px;
    font-family: var(--display);
    font-weight: 500;
    font-size: clamp(34px, 7vw, 54px);
    line-height: 1.02;
    overflow-wrap: anywhere;
  }
  .note p {
    margin: 0;
    color: var(--ink-2);
    font-size: 15px;
  }
  .note-rep {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 24px;
  }
  .note-rep button {
    flex: 1 1 120px;
    min-height: 60px;
    padding: 0 14px;
    border: 0;
    border-radius: 15px;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 16.5px;
    font-weight: 600;
    cursor: pointer;
  }
  .note-rep button.go {
    background: var(--ink);
    color: #0a0a0a;
  }
  .note-rep button:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: no-preference) {
    .note {
      animation: note-in 0.22s ease-out;
    }
  }
  @keyframes note-in {
    from {
      opacity: 0;
      transform: translate(-50%, -46%);
    }
  }
`;
