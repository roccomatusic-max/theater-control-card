import { html, css, nothing } from 'lit';
import { TcBase } from './base.js';
import { styles } from './styles.js';
import { extra } from './extra.js';
import { MSG, REPLY, parse, fresh, sendNote, readShared, actWord } from './notes.js';

/* The page people elsewhere in the house open to send the theater a note. */
class TheaterMessageCard extends TcBase {
  static properties = { ...TcBase.properties, _text: { state: true }, _sent: { state: true } };
  static styles = [
    styles,
    extra,
    css`
      .mc {
        box-sizing: border-box;
        max-width: 520px;
        min-height: var(--tcc-h, 100vh);
        margin: 0 auto;
        padding: 26px 18px calc(22px + env(safe-area-inset-bottom, 0px));
        display: flex;
        flex-direction: column;
        gap: 12px;
        color: var(--ink);
        font-family: var(--sans);
        background: #000;
      }
      .mc h1 {
        margin: 0;
        font-family: var(--display);
        font-weight: 500;
        font-size: 30px;
        line-height: 1.05;
      }
      .mc .sub {
        margin: 0 0 6px;
      }
      .q {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 60px;
        padding: 0 16px;
        border: 0;
        border-radius: 15px;
        background: var(--key-2);
        color: var(--ink);
        font: inherit;
        font-size: 16.5px;
        font-weight: 600;
        text-align: left;
        cursor: pointer;
      }
      .q small {
        font-weight: 400;
        font-size: 12.5px;
        color: var(--ink-2);
        white-space: nowrap;
      }
      .q:active {
        background: var(--ink);
        color: #0a0a0a;
      }
      .q:focus-visible {
        outline: 2px solid var(--screen);
        outline-offset: 2px;
      }
      .own {
        display: flex;
        gap: 8px;
      }
      .own .key {
        flex: 0 0 auto;
        padding: 0 20px;
      }
      .ans {
        margin-top: 6px;
        padding: 14px 16px;
        border-radius: 15px;
        box-shadow: inset 0 0 0 1px var(--rule-2);
      }
      .ans small {
        display: block;
        color: var(--ink-2);
        font-size: 12.5px;
      }
      .ans b {
        font-size: 17px;
        font-weight: 600;
      }
    `,
  ];
  static getStubConfig() {
    return {};
  }
  constructor() {
    super();
    this._config = {};
    this._text = '';
    this._sent = null;
    this._watched = [MSG, REPLY, 'input_select.theater_messages'];
  }
  setConfig(c) {
    this._config = c || {};
  }
  _send(text, act) {
    text = (text || '').trim();
    if (!text) return;
    const user = this._hass.user && this._hass.user.name;
    this._sent = sendNote(this._hass, text, act, this._config.from || user || '');
    this._text = '';
    this._haptic('medium');
    this._say('Sent to the theater');
  }
  render() {
    const H = this._hass;
    if (!H) return nothing;
    const shared = readShared(H);
    if (!shared || !H.states[MSG]) {
      return html`<div class="mc"><h1>Message the theater</h1>
        <p class="sub">This needs one more step. On an admin login, open the Settings tab, go to System and tap Set up (or Update if it says that).</p>${this._renderToast()}</div>`;
    }
    const p = H.states[shared.player];
    const a = (p && p.attributes) || {};
    let status = 'Nothing is playing in the theater';
    if (p && (p.state === 'playing' || p.state === 'paused')) {
      let left = '';
      if (a.media_duration) {
        let pos = a.media_position || 0;
        if (p.state === 'playing' && a.media_position_updated_at) pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
        const m = Math.max(0, Math.round((a.media_duration - pos) / 60));
        left = `, ${m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m} min`} left`;
      }
      status = `${p.state === 'playing' ? 'Playing' : 'Paused on'} ${a.media_title || 'something'}${left}`;
    }
    const r = parse(H.states[REPLY]);
    const mine = this._sent && r && !r.h && r.i === this._sent.i ? r : null;
    const waiting = this._sent && !mine && fresh(this._sent, 600);
    return html`<div class="mc">
      <h1>${this._config.title || 'Message the theater'}</h1>
      <p class="sub">${status}</p>
      ${shared.list.map((m) => html`<button class="q" @click=${() => this._send(m.text, m.act)}>${m.text}<small>${actWord[m.act] || ''}</small></button>`)}
      <div class="own">
        <input class="field" aria-label="Type your own message" placeholder="Type your own" maxlength="120" .value=${this._text} @input=${(e) => (this._text = e.target.value)} @keydown=${(e) => e.key === 'Enter' && this._send(this._text, 'note')} />
        <button class="key go" ?disabled=${!this._text.trim()} @click=${() => this._send(this._text, 'note')}>Send</button>
      </div>
      ${mine
        ? html`<div class="ans" role="status"><small>Answer from the theater to "${this._sent.t}"</small><b>${mine.t}</b></div>`
        : waiting
        ? html`<div class="ans" role="status"><small>Sent: "${this._sent.t}"</small><b style="color:var(--ink-2);font-weight:500">Waiting for an answer</b></div>`
        : nothing}
      ${this._renderToast()}
    </div>`;
  }
}

if (!customElements.get('theater-message-card')) {
  customElements.define('theater-message-card', TheaterMessageCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'theater-message-card', name: 'Theater Message', description: 'Send a note to the theater from anywhere in the house.', preview: false });
}
