import { html, nothing } from 'lit';
import { ADD_DOMAINS, KIND_NAME, KIND_GETS, PLACES, kindOf, placeName, sceneOptions, sceneOptionName, canPower, HELPER_DOMAINS } from './devices.js';
import { allPlayers } from './settings-model.js';
import { isAdmin } from './parts.js';

const uid = () => Math.random().toString(36).slice(2, 8);
const CARD = 'custom:theater-more-card';
const viewFor = (t) => ({ title: t.name, path: `more-${t.id}`, icon: 'mdi:dots-grid', type: 'panel', cards: [{ type: CARD, tab: t.id }] });
const tabOf = (v) => ((v.cards || []).find((c) => c && c.type === CARD && c.tab) || {}).tab;

export function installDevices(C) {
  const P = C.prototype;
  const set = (self, k) => (v) => self._put('devices', k, v);

  /* ---------- players ---------- */
  P._playersCard = function () {
    const st = this.d;
    const list = allPlayers(st);
    const row = (p) => {
      const s = this._st(p.entity);
      const ok = this._up(s);
      const bits = [!p.entity ? 'Not chosen yet' : !s ? 'Home Assistant no longer has it' : `${this._name(p.entity)}, ${ok ? 'responding' : 'not answering'}`, p.source ? `input ${p.source}` : '', p.remote && this._st(p.remote) ? 'has a remote' : ''].filter(Boolean);
      return this._row(
        p.name,
        bits.join(', '),
        html`${p.id === 'main' ? html`<span class="tag">Main</span>` : nothing}
          <button class="val ${p.entity ? '' : 'go'}" @click=${() => this._openPlayer(p.id)}>${p.entity ? 'Edit' : 'Choose'}</button>
          ${p.id !== 'main' ? html`<button class="val red" @click=${() => set(this, 'players')(st.devices.players.filter((x) => x.id !== p.id))}>Remove</button>` : nothing}`,
        html`<span class="dot ${!s ? '' : ok ? 'g' : 'o'}"></span>`
      );
    };
    return this._card(
      'Players in the theater',
      ...list.map(row),
      this._row('Add a player', 'A Blu-ray player, console or second streamer. With more than one, the Theater tab gets a player switch.', html`<button class="val go" ?disabled=${st.devices.players.length >= 4}
        @click=${() => this._pick({ title: 'Choose the player', crumb: 'Devices', domains: ['media_player'], multi: false, selected: [], done: (ids) => {
          if (!ids[0]) return;
          const id = uid();
          set(this, 'players')([...this.d.devices.players, { id, name: this._name(ids[0]).slice(0, 18), entity: ids[0], remote: '', source: '' }]);
          this._openPlayer(id);
        } })}>Add</button>`)
    );
  };
  P._openPlayer = function (id) {
    this._sheet = { type: 'player', id };
  };
  P._playerPatch = function (id, patch) {
    const D = this.d.devices;
    if (id === 'main') {
      if ('name' in patch) set(this, 'mainName')(patch.name);
      if ('source' in patch) set(this, 'mainSource')(patch.source);
      if ('entity' in patch) this._put('entities', 'player', patch.entity);
      if ('remote' in patch) this._put('entities', 'remote', patch.remote);
    } else set(this, 'players')(D.players.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  /* ---------- added devices and tabs ---------- */
  P._addedCards = function () {
    const st = this.d;
    const D = st.devices;
    const count = (t) => D.extra.filter((d) => d.place === `tab:${t.id}`).length;
    const pick = (multi) =>
      this._pick({ title: multi ? 'Choose devices to add' : 'Choose a device to add', crumb: 'Devices', domains: ADD_DOMAINS, multi, noun: 'device', flash: true, selected: [], done: (ids) => {
        if (!ids.length) return;
        const kind = kindOf(this._hass, ids[0]);
        this._sheet = { type: 'dev', isNew: true, joined: false, sameKind: ids.every((id) => kindOf(this._hass, id) === kind), dev: { id: uid(), name: this._name(ids[0]).slice(0, 28), ids, kind, place: 'theater' }, tabName: '' };
      } });
    return html`${this._card(
        'Added devices',
        ...D.extra.map((d) => {
          const live = d.ids.filter((id) => this._up(this._st(id))).length;
          return this._row(d.name, `${KIND_NAME[d.kind] || 'Device'}${d.ids.length > 1 ? `, ${d.ids.length} together` : ''}${live === d.ids.length ? '' : ', not answering'}`, html`<span class="tag">${placeName(st, d.place)}</span><button class="val" @click=${() => (this._sheet = { type: 'dev', dev: { ...d }, tabName: '' })}>Edit</button>`, html`<span class="dot ${live === d.ids.length ? 'g' : live ? 'o' : 'r'}"></span>`);
        }),
        this._row('Add a device', 'Anything Home Assistant knows about: plugs, shades, fans, TVs, sensors, locks, cameras and more', html`<button class="val" @click=${() => pick(true)}>Add many</button><button class="val go" @click=${() => pick(false)}>Add</button>`)
      )}
      ${D.tabs.length
        ? this._card(
            'Your tabs',
            ...D.tabs.map((t) =>
              this._row(
                t.name,
                `${count(t)} ${count(t) === 1 ? 'device' : 'devices'}`,
                html`<button class="val" @click=${() => this._askText('Tab name', t.name, (v) => set(this, 'tabs')(D.tabs.map((x) => (x.id === t.id ? { ...x, name: v } : x))))}>Rename</button>
                  <button class="val red" @click=${() => this._confirm(`Remove the ${t.name} tab?`, 'Its devices stay in your list and move to Scenes only.', 'Remove tab', () => { set(this, 'tabs')(D.tabs.filter((x) => x.id !== t.id)); set(this, 'extra')(this.d.devices.extra.map((d) => (d.place === `tab:${t.id}` ? { ...d, place: 'none' } : d))); })}>Remove</button>`
              )
            ),
            this._row('Tabs on the dashboard', isAdmin(this._hass) ? 'Added and removed for you when you save' : 'An admin has to save for tabs to appear', html`<button class="val" @click=${() => this._syncTabs(true)}>Check now</button>`)
          )
        : nothing}`;
  };

  /* Tabs are real dashboard tabs, so the dashboard itself is edited, only after settings are safely saved. */
  P._syncTabs = async function (loud) {
    const H = this._hass;
    const tabs = settingsOfSaved(this).devices.tabs;
    const seg = location.pathname.split('/')[1];
    const url_path = seg && seg !== 'lovelace' ? seg : null;
    try {
      const cfg = await H.callWS({ type: 'lovelace/config', url_path, force: false });
      if (!cfg || !Array.isArray(cfg.views)) throw new Error('This dashboard is not one that can be edited from here.');
      let views = cfg.views.filter((v) => !tabOf(v) || tabs.some((t) => t.id === tabOf(v)));
      views = views.map((v) => { const t = tabs.find((x) => x.id === tabOf(v)); return t && v.title !== t.name ? { ...v, title: t.name } : v; });
      tabs.forEach((t) => {
        if (views.some((v) => tabOf(v) === t.id)) return;
        const i = views.findIndex((v) => (v.cards || []).some((c) => c && c.type === 'custom:theater-settings-card'));
        views.splice(i < 0 ? views.length : i, 0, viewFor(t));
      });
      if (JSON.stringify(views) === JSON.stringify(cfg.views)) return loud && this._say('Your tabs are all on the dashboard');
      await H.callWS({ type: 'lovelace/config/save', url_path, config: { ...cfg, views } });
      this._say('Dashboard tabs updated');
    } catch (e) {
      if (!tabs.length && !loud) return;
      const yaml = tabs.map((t) => `  - title: ${t.name}\n    path: more-${t.id}\n    icon: mdi:dots-grid\n    type: panel\n    cards:\n      - type: custom:theater-more-card\n        tab: ${t.id}`).join('\n');
      this._sheet = { type: 'copy', title: 'Add the tabs by hand', hint: `Home Assistant would not let this panel edit the dashboard (${(e && e.message) || 'no reason given'}). Open the dashboard, tap the pencil, the three dots, then Raw configuration editor, and paste this at the very bottom.`, text: yaml };
    }
  };
  const settingsOfSaved = (self) => self.d;

  P._renderSheetDev = function (sh, wrap, close) {
    const st = this.d;
    const D = st.devices;
    if (sh.type === 'player') {
      const p = allPlayers(st).find((x) => x.id === sh.id);
      if (!p) return nothing;
      const back = () => this._openPlayer(p.id);
      const rcv = this._st(st.entities.receiver);
      const inputs = (rcv && rcv.attributes.source_list) || [];
      return wrap(p.name, html`<p class="sheet-title">${p.name}</p>
        <div class="setrow"><span>Name<br /><small class="sub">Shown on the player switch</small></span><button class="val" @click=${() => this._askText('Player name', p.name, (v) => { this._playerPatch(p.id, { name: v.slice(0, 18) }); back(); })}>${p.name}</button></div>
        <div class="setrow"><span>Device<br /><small class="sub">${p.entity ? this._name(p.entity) : 'Not chosen yet'}</small></span><button class="val ${p.entity ? '' : 'go'}" @click=${() => this._pick({ title: `Choose ${p.name}`, crumb: 'Devices', domains: ['media_player'], multi: false, selected: p.entity ? [p.entity] : [], done: (ids) => { if (ids[0]) this._playerPatch(p.id, { entity: ids[0] }); back(); } })}>${p.entity ? 'Change' : 'Choose'}</button></div>
        <div class="setrow"><span>Remote<br /><small class="sub">${p.remote ? this._name(p.remote) : 'None. The Remote view is hidden for this player.'}</small></span>
          <span style="display:flex;gap:6px">${p.remote ? html`<button class="val red" @click=${() => { this._playerPatch(p.id, { remote: '' }); back(); }}>Clear</button>` : nothing}<button class="val" @click=${() => this._pick({ title: `Choose the remote for ${p.name}`, crumb: 'Devices', domains: ['remote'], multi: false, selected: p.remote ? [p.remote] : [], done: (ids) => { if (ids[0]) this._playerPatch(p.id, { remote: ids[0] }); back(); } })}>${p.remote ? 'Change' : 'Choose'}</button></span></div>
        <div class="setrow"><span>Receiver input<br /><small class="sub">${inputs.length ? 'Switched to when you pick this player' : 'Choose the receiver first to see its inputs'}</small></span>
          <button class="val" ?disabled=${!inputs.length} @click=${() => this._opts({ title: `Receiver input for ${p.name}`, options: [['', 'None'], ...inputs.map((x) => [x, x])], selected: [p.source || ''], done: (v) => { this._playerPatch(p.id, { source: v }); back(); } })}>${p.source || 'None'}</button></div>
        <div class="btnrow"><button class="key go" @click=${close}>Done</button></div>`);
    }
    if (sh.type === 'dev') {
      const d = sh.dev;
      const upd = (patch, more = {}) => (this._sheet = { ...sh, ...more, dev: { ...d, ...patch } });
      const many = sh.isNew && d.ids.length > 1;
      const places = [...PLACES, ...D.tabs.map((t) => [`tab:${t.id}`, `${t.name} tab`]), ['new', 'A new tab'], ['none', 'Nowhere']];
      const kind = d.kind;
      const done = () => {
        let place = d.place;
        let tabs = D.tabs;
        if (place === 'new') {
          const name = (sh.tabName || '').trim();
          if (!name) return this._say('Type a name for the new tab');
          const t = { id: uid(), name: name.slice(0, 20) };
          tabs = [...tabs, t];
          set(this, 'tabs')(tabs);
          place = `tab:${t.id}`;
        }
        const name = (d.name || '').trim() || 'Device';
        let extra = D.extra;
        if (!sh.isNew) extra = extra.map((x) => (x.id === d.id ? { ...d, name, place } : x));
        else if (many && !sh.joined) extra = [...extra, ...d.ids.map((id) => ({ id: uid(), name: this._name(id).slice(0, 28), ids: [id], kind: kindOf(this._hass, id), place }))];
        else extra = [...extra, { ...d, name, place }];
        set(this, 'extra')(extra);
        this._sheet = null;
        this._say(sh.isNew ? 'Added. Tap Save to keep it.' : 'Changed. Tap Save to keep it.');
      };
      const title = sh.isNew ? (many ? `Add ${d.ids.length} devices` : `Add ${d.name}`) : d.name;
      return wrap(title, html`<p class="sheet-title" style="margin-bottom:2px">${title}</p>
        <p class="sub" style="margin:0 0 10px">${many && !sh.joined ? 'Each one becomes its own tile, named after the device.' : `Recognized as: ${(KIND_NAME[kind] || 'Device').toLowerCase()}. ${KIND_GETS[kind] || ''}`}</p>
        ${many && sh.sameKind ? html`<div class="setrow"><span>Treat them as one device<br /><small class="sub">One tile that controls all ${d.ids.length} together</small></span>${this._sw(sh.joined, () => upd({}, { joined: !sh.joined }), 'Treat them as one device', 'var(--screen)')}</div>` : nothing}
        ${!many || sh.joined ? html`<label class="sub" for="devname">Name</label><input id="devname" class="field" maxlength="28" .value=${d.name} @input=${(e) => (d.name = e.target.value)} />` : nothing}
        <p class="sub" style="margin:12px 0 6px">Where should it show?</p>
        <div class="chipset" style="justify-content:flex-start">${places.map(([k, n]) => html`<button class="chip2" aria-pressed=${d.place === k} @click=${() => upd({ place: k })}>${n}</button>`)}</div>
        <p class="sub" style="margin:8px 0 0">${d.place === 'new' ? '' : d.place === 'none' ? 'Hidden from the screens. Still usable in scenes, tap tags and the wall button.' : d.place.startsWith('tab:') ? 'Shown as a tile on that tab.' : 'Shown behind the Devices button at the top of that tab, so the layout you know does not move.'}</p>
        ${d.place === 'new' ? html`<input class="field" aria-label="Name for the new tab" placeholder="Name for the new tab, such as Snack bar" maxlength="20" .value=${sh.tabName || ''} @input=${(e) => (sh.tabName = e.target.value)} />` : nothing}
        ${!many && ['switch', 'light', 'fan', 'media', 'tv'].includes(kind) ? html`<div class="setrow"><span>Hold to turn off<br /><small class="sub">Stops it being switched off by a stray tap</small></span>${this._sw(!!d.guard, () => upd({ guard: !d.guard }), 'Hold to turn off', 'var(--screen)')}</div>` : nothing}
        ${!many && (kind === 'tv' || kind === 'media') ? html`<div class="setrow"><span>Turn on with<br /><small class="sub">${d.onWith ? this._name(d.onWith) : canPower(d.ids[0], this._st(d.ids[0]), true) ? 'The device itself. Nothing else needed.' : 'It does not accept a power-on command. Pick a script, switch or button that wakes it.'}</small></span>
          <span style="display:flex;gap:6px">${d.onWith ? html`<button class="val red" @click=${() => upd({ onWith: '' })}>Clear</button>` : nothing}<button class="val" @click=${() => { const keep = { ...sh, dev: { ...d } }; this._pick({ title: `What turns ${d.name} on?`, crumb: 'Devices', domains: HELPER_DOMAINS, multi: false, selected: d.onWith ? [d.onWith] : [], done: (ids) => (this._sheet = { ...keep, dev: { ...keep.dev, ...(ids[0] ? { onWith: ids[0] } : {}) } }) }); }}>Choose</button></span></div>` : nothing}
        ${!many && kind === 'binary' ? html`<div class="setrow"><span>Pause the movie when it opens<br /><small class="sub">For a theater door or motion sensor</small></span>${this._sw(!!d.pause, () => upd({ pause: !d.pause }), 'Pause the movie when it opens', 'var(--screen)')}</div>` : nothing}
        ${!many && kind === 'sensor' ? html`<div class="setrow"><span>Warn at<br /><small class="sub">${d.warn != null && d.warn !== '' ? 'Turns amber on screen and alerts the chosen phones' : 'No warning level'}</small></span>
          <span style="display:flex;gap:6px;align-items:center">${d.warn != null && d.warn !== '' ? html`${this._stepper(Number(d.warn), (v) => upd({ warn: v }), { step: 1, min: -50, max: 5000, label: 'Warn at' })}<button class="val red" @click=${() => upd({ warn: '' })}>Off</button>` : html`<button class="val" @click=${() => upd({ warn: Math.round(Number(this._st(d.ids[0])?.state) || 0) + 10 })}>Set a level</button>`}</span></div>` : nothing}
        <div class="btnrow">
          ${!sh.isNew ? html`<button class="key danger" @click=${() => { set(this, 'extra')(D.extra.filter((x) => x.id !== d.id)); this._sheet = null; }}>Remove</button>` : nothing}
          <button class="key" @click=${close}>Cancel</button><button class="key go" @click=${done}>${sh.isNew ? 'Add' : 'Done'}</button>
        </div>`);
    }
    return nothing;
  };

  /* ---------- scenes ---------- */
  P._sceneDevices = function (s, upd) {
    const st = this.d;
    const players = allPlayers(st).filter((p) => p.entity);
    const list = st.devices.extra.filter((d) => sceneOptions(d.kind, this._hass).length);
    const rows = list.map((d) => {
      const cur = (s.devices || {})[d.id] || 'leave';
      return this._row(d.name, KIND_NAME[d.kind] || '', html`<button class="val ${cur === 'leave' ? '' : 'go'}" @click=${() => this._opts({ title: `${d.name} in ${s.name}`, options: sceneOptions(d.kind, this._hass), selected: [cur], done: (v) => upd({ devices: { ...(s.devices || {}), [d.id]: v } }) })}>${sceneOptionName(d.kind, cur, this._hass)}</button>`);
    });
    return html`${players.length > 1
        ? this._card('Player', this._row('Which player this scene starts', 'Its receiver input is used instead of the Source above', this._seg([...players.map((p) => [p.id, p.name]), ['', 'Whichever is showing']], s.use || '', (v) => upd({ use: v }), 'Player')))
        : nothing}
      ${rows.length ? this._card('Added devices', ...rows) : nothing}`;
  };
}
