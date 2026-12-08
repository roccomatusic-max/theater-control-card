import { html, css, nothing } from 'lit';
import { TcBase } from './base.js';
import { styles } from './styles.js';
import { extra } from './extra.js';
import { Notes, noteCss } from './notes.js';
import { renderTiles, tileCss } from './tiles.js';
import { devicesAt } from './devices.js';

/* A tab you made yourself: every device you placed on it, each with its own kind of tile. */
class TheaterMoreCard extends TcBase {
  static styles = [
    styles,
    extra,
    noteCss,
    tileCss,
    css`
      .mt {
        box-sizing: border-box;
        min-height: var(--tcc-h, 100vh);
        padding: 22px 26px 28px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        background: #000;
        color: var(--ink);
        font-family: var(--sans);
      }
      .mt h1 {
        margin: 0;
        font-family: var(--display);
        font-weight: 500;
        font-size: 38px;
        line-height: 1.05;
      }
      .mt .sec {
        margin: 6px 0 -6px;
        color: var(--ink-2);
        font-size: 14.5px;
      }
      @media (max-width: 560px) {
        .mt {
          padding: 18px 14px 24px;
        }
      }
    `,
  ];
  static getStubConfig() {
    return {};
  }
  constructor() {
    super();
    this._config = {};
    this._notes = new Notes(this);
  }
  setConfig(c) {
    this._config = c || {};
  }
  _settingsChanged(st) {
    const mine = st.devices.extra.filter((d) => d.place.startsWith('tab:'));
    this._watched = [...mine.flatMap((d) => d.ids), st.entities.player].filter(Boolean);
  }
  render() {
    if (!this._hass) return nothing;
    const st = this._stg;
    const want = this._config.tab;
    const tabs = st.devices.tabs.filter((t) => !want || t.id === want);
    const title = this._config.title || (tabs.length === 1 ? tabs[0].name : 'More');
    return html`<div class="mt" style=${this._dim()}>
      <h1>${title}</h1>
      ${!tabs.length ? html`<p class="sub">This tab has no devices yet. Open the Settings tab, go to Devices, and tap Add next to Add a device.</p>` : nothing}
      ${tabs.map((t) => {
        const list = devicesAt(st, `tab:${t.id}`);
        return html`${tabs.length > 1 ? html`<div class="sec">${t.name}</div>` : nothing}
          ${list.length ? renderTiles(this, list) : html`<p class="sub">Nothing is on ${t.name} yet. Add devices to it in Settings, Devices.</p>`}`;
      })}
      ${this._renderToast()} ${this._notes.render()}
    </div>`;
  }
}

if (!customElements.get('theater-more-card')) {
  customElements.define('theater-more-card', TheaterMoreCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'theater-more-card', name: 'Theater: your own tab', description: 'The devices you placed on a tab of your own.', preview: false });
}
