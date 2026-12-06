/* Notes between the house and the theater travel through three small Home Assistant helpers,
   so any login can send one without special rights. */
export const MSG = 'input_text.theater_message';
export const REPLY = 'input_text.theater_reply';
export const SHARED = 'input_select.theater_messages';
export const ACTS = [
  ['note', 'Show a note'],
  ['pause', 'Pause the movie'],
  ['speak', 'Speak it'],
];
export const actWord = { note: 'Shows a note', pause: 'Pauses the movie', speak: 'Said out loud' };

const newId = () => Math.random().toString(36).slice(2, 8);
const now = () => Math.round(Date.now() / 1000);
export const parse = (s) => {
  if (!s || !s.state || s.state[0] !== '{') return null;
  try {
    return JSON.parse(s.state);
  } catch (_) {
    return null;
  }
};
const put = (hass, entity, obj) => hass.callService('input_text', 'set_value', { entity_id: entity, value: JSON.stringify(obj) });

export function sendNote(hass, text, act, from) {
  const m = { i: newId(), t: String(text).slice(0, 150), a: act || 'note', f: String(from || '').slice(0, 24), n: now() };
  put(hass, MSG, m);
  return m;
}
export const sendReply = (hass, id, text) => put(hass, REPLY, { i: id, t: String(text).slice(0, 150), n: now() });
export const fresh = (m, secs = 600) => !!m && Math.abs(now() - (m.n || 0)) < secs;

/* What other logins need to know, packed into the options of one dropdown helper. */
export const sharedOptions = (st) => [`p|${st.entities.player}`, ...st.messages.toTheater.map((m) => `m|${m.text}|${m.act}`)];
export function readShared(hass) {
  const s = hass.states[SHARED];
  if (!s) return null;
  const out = { player: '', list: [] };
  (s.attributes.options || []).forEach((o) => {
    const [k, a, b] = o.split('|');
    if (k === 'p') out.player = a;
    if (k === 'm') out.list.push({ text: a, act: b || 'note' });
  });
  return out;
}
export const phones = (hass) =>
  Object.keys((hass.services && hass.services.notify) || {})
    .filter((s) => s.startsWith('mobile_app_'))
    .sort();
export const phoneName = (svc) => svc.replace('mobile_app_', '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
export function notify(hass, list, message, data, title = 'Theater') {
  list.forEach((svc) => hass.callService('notify', svc, { title, message, ...(data ? { data } : {}) }));
}
export function speak(hass, st, speakers, message) {
  if (!st.messages.tts || !speakers.length) return false;
  hass.callService('tts', 'speak', { entity_id: st.messages.tts, media_player_entity_id: speakers, message });
  return true;
}

/* ---------- the note that appears on the theater screens ---------- */
import { html, css, nothing } from 'lit';
import { saveData } from './base.js';
import { settingsOf } from './settings-model.js';

const SEEN = 'tcc:noteSeen';
const getSeen = () => { try { return localStorage.getItem(SEEN) || ''; } catch (_) { return ''; } };
const setSeen = (v) => { try { localStorage.setItem(SEEN, v); } catch (_) {} };
export const notesHere = () => { try { return localStorage.getItem('tcc:notes') !== 'off'; } catch (_) { return true; } };
export const setNotesHere = (on) => { try { localStorage.setItem('tcc:notes', on ? 'on' : 'off'); } catch (_) {} };
const clock = (n) => new Date(n * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export function logNote(host, entry) {
  const key = `${entry.dir}${entry.n}${entry.t}`;
  window.__tccLogged = window.__tccLogged || new Set();
  if (window.__tccLogged.has(key)) return;
  window.__tccLogged.add(key);
  const data = host._data || {};
  const noteLog = [entry, ...(data.noteLog || [])].slice(0, 20);
  host._data = { ...data, noteLog };
  saveData(host._hass, { noteLog }, host._data);
}

export class Notes {
  constructor(host) {
    this.host = host;
    this.note = null;
    this.held = [];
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
    const playing = hass.states[st.entities.player] && hass.states[st.entities.player].state === 'playing';
    const ms = hass.states[MSG];
    if (ms !== this._ms) {
      this._ms = ms;
      const m = parse(ms);
      if (m && m.i && fresh(m, 300) && m.i !== getSeen() && (!this.note || this.note.i !== m.i) && !this.held.some((h) => h.i === m.i)) {
        logNote(this.host, { dir: 'in', t: m.t, f: m.f || '', n: m.n });
        if (M.dnd && playing && m.a !== 'pause' && !M.allow.includes(m.t)) this.held.push({ ...m, held: true });
        else this._show(m);
      }
    }
    const rs = hass.states[REPLY];
    if (rs !== this._rs) {
      const first = this._rs === undefined;
      this._rs = rs;
      const r = parse(rs);
      if (r && !first && fresh(r, 120)) {
        if (r.h) {
          logNote(this.host, { dir: 'in', t: r.t, f: 'the house, answering', n: r.n });
          this.host._say && this.host._say(`Answer from the house: ${r.t}`);
        } else if (this.note && this.note.i === r.i) {
          setSeen(r.i);
          this._show(null);
        }
      }
    }
    if (this.held.length && !playing && !this.note) this._show(this.held.shift());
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
        logNote(this.host, { dir: 'in', t: "Someone's at the door", f: 'the doorbell', n });
        this._show({ local: true, i: `door${n}`, t: "Someone's at the door", f: 'the doorbell', n });
      }
    }
  }
  reply(text) {
    const n = this.note;
    if (!n) return;
    setSeen(n.i);
    window.dispatchEvent(new CustomEvent('tcc-note-done', { detail: n.i }));
    if (!n.local) sendReply(this.host._hass, n.i, text);
    this._show(null);
    this.host._say && !n.local && this.host._say(`Answered: ${text}`);
  }
  render() {
    const n = this.note;
    if (!n) return nothing;
    const st = this.st;
    const hass = this.host._hass;
    const sub = n.a === 'pause' ? 'The movie is paused and the lights are up.' : n.held ? 'This arrived during the movie and was held until now.' : n.local ? '' : 'Your answer goes back to the phone that sent it.';
    const replies = n.local ? ['OK'] : st.messages.replies;
    return html`<div class="note-veil"></div>
      <div class="note" role="alertdialog" aria-label="Message for the theater">
        <div class="note-from"><span>From ${n.f || 'the house'}</span><span>${clock(n.n)}</span></div>
        <h3>${n.t}</h3>
        ${sub ? html`<p>${sub}</p>` : nothing}
        <div class="note-rep">
          ${n.local ? html`<button @click=${() => { hass.callService('media_player', 'media_pause', { entity_id: st.entities.player }); this.reply('OK'); }}>Pause the movie</button>` : nothing}
          ${replies.map((r, i) => html`<button class=${i === 0 ? 'go' : ''} @click=${() => this.reply(r)}>${r}</button>`)}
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
