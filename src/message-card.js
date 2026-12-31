import { LitElement, html, css } from 'lit';

/*
 * Messaging was removed in 1.19. Dashboards made before then still have a Message tab that points here,
 * so this stays as a small page that explains and offers to take the tab away.
 */
const isMsg = (v) => (v.cards || []).some((c) => c && c.type === 'custom:theater-message-card') || (v.sections || []).some((s) => (s.cards || []).some((c) => c && c.type === 'custom:theater-message-card'));

class TheaterMessageCard extends LitElement {
  static properties = { hass: { attribute: false }, _state: { state: true } };
  static styles = css`
    :host {
      display: block;
    }
    .gone {
      box-sizing: border-box;
      max-width: 520px;
      margin: 0 auto;
      padding: 40px 20px;
      color: #eeeae4;
      font: 16px/1.45 system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 26px;
      font-weight: 600;
    }
    p {
      margin: 0 0 18px;
      color: #b9b3a9;
    }
    button {
      min-height: 56px;
      padding: 0 22px;
      border: 0;
      border-radius: 15px;
      background: #eeeae4;
      color: #0a0a0a;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid #dde6fa;
      outline-offset: 2px;
    }
    ol {
      margin: 0;
      padding-left: 20px;
      color: #b9b3a9;
    }
  `;
  setConfig() {}
  getCardSize() {
    return 3;
  }
  async _remove() {
    const seg = location.pathname.split('/')[1];
    const url_path = seg && seg !== 'lovelace' ? seg : null;
    try {
      const cfg = await this.hass.callWS({ type: 'lovelace/config', url_path, force: false });
      if (!cfg || !Array.isArray(cfg.views)) throw new Error();
      const views = cfg.views.filter((v) => !isMsg(v));
      if (views.length === cfg.views.length || !views.length) throw new Error();
      await this.hass.callWS({ type: 'lovelace/config/save', url_path, config: { ...cfg, views } });
      this._state = 'done';
    } catch (_) {
      this._state = 'hand';
    }
  }
  render() {
    const admin = !this.hass || !this.hass.user || this.hass.user.is_admin !== false;
    return html`<div class="gone">
      <h1>Messaging has been removed</h1>
      ${this._state === 'done'
        ? html`<p>This tab is gone from the dashboard. Reload the page to see the change.</p>`
        : this._state === 'hand' || !admin
        ? html`<p>${admin ? 'Home Assistant would not let this page edit the dashboard. To remove the tab by hand:' : 'An admin login can remove this tab:'}</p>
            <ol>
              <li>Tap the pencil at the top right of the dashboard.</li>
              <li>Tap the pencil next to the Message tab name.</li>
              <li>Tap Delete, then confirm.</li>
              <li>Tap Done.</li>
            </ol>`
        : html`<p>Theater Control no longer sends notes between phones and the theater, so this tab has nothing to show.</p>
            <button @click=${() => this._remove()}>Remove this tab</button>`}
    </div>`;
  }
}
if (!customElements.get('theater-message-card')) customElements.define('theater-message-card', TheaterMessageCard);
