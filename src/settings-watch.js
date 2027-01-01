import { html, nothing } from 'lit';
import { icons } from './icons.js';
import { isAdmin } from './parts.js';
import { Catalog, cleanKey, SERVICES, SERVICE_IDS, STORE_NAME, STYLES, STYLE_HELP, DEFAULT_STYLE, plan, linkFor, appFor, parseOwned, addOwned } from './catalog.js';
import { People, cleanPeopleKey } from './people.js';

const WATCH_CARD = 'custom:theater-watch-card';
const WATCH_VIEW = { title: 'Watch', path: 'watch', icon: 'mdi:movie-open-play', type: 'panel', cards: [{ type: WATCH_CARD }] };
const WATCH_YAML = `  - title: Watch\n    path: watch\n    icon: mdi:movie-open-play\n    type: panel\n    cards:\n      - type: ${WATCH_CARD}`;
const ORDINAL = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth'];

/* Settings, Watch: the movie catalog key, which services you have and in what order, and how each app is handed a movie. */
export function installWatch(C) {
  const P = C.prototype;

  P._p_watch = function () {
    const W = this.d.watch;
    const set = (k) => (v) => this._put('watch', k, v);
    const on = W.services.filter((s) => SERVICES[s]);
    const off = SERVICE_IDS.filter((s) => !on.includes(s));
    const owned = Array.isArray(W.owned) ? W.owned : [];
    const scenes = this.d.scenes.filter((x) => !x.fixed);
    const scene = scenes.find((x) => x.id === W.sceneId) || scenes[0];
    const tail = W.key ? `Saved. It ends in ${W.key.slice(-4)}.` : 'Needed for the movie wall. Free for light use from developers.movieofthenight.com.';
    const move = (s) => {
      const i = on.indexOf(s);
      const next = [...on];
      next.splice(i, 1);
      next.splice(i - 1, 0, s);
      set('services')(next);
    };
    /* The Apple TV lists its apps, so a service switched on here without its app there can be pointed out. */
    const apps = ((this._st(this.d.entities.player) || { attributes: {} }).attributes.source_list || []);
    const absent = (s) => apps.length > 0 && !appFor(s, apps);
    const service = (s, i) =>
      this._row(
        SERVICES[s].name,
        i < 0 ? 'Not used' : absent(s) ? `The ${SERVICES[s].name} app is not installed on the Apple TV. Install it there, or switch this off.` : on.length < 2 ? 'Included movies open here' : `${ORDINAL[i]} choice when a movie is on more than one`,
        html`${i > 0 ? html`<button class="val sq" aria-label=${`Move ${SERVICES[s].name} up`} @click=${() => move(s)}>${icons.up(18)}</button>` : nothing}
          ${this._sw(i >= 0, () => set('services')(i >= 0 ? on.filter((x) => x !== s) : [...on, s]), SERVICES[s].name, 'var(--screen)')}`
      );
    const styleName = (k) => (STYLES.find(([id]) => id === k) || STYLES[0])[1];
    const link = (s) => {
      const cur = W.links[s] || DEFAULT_STYLE[s];
      const options = STYLES.filter(([id]) => (s === 'apple' ? id !== 'app' && id !== 'tv' : SERVICES[s].apart ? id !== 'tv' : true));
      return this._row(
        SERVICES[s].name,
        STYLE_HELP[cur],
        html`<button class="val" ?disabled=${this._trying === s} @click=${() => this._tryLink(s)}>${this._trying === s ? 'Sending' : 'Try it'}</button>
          <button class="val" @click=${() => this._opts({ title: `Opening a movie in ${SERVICES[s].name}`, hint: 'Apps differ in which kind of link they accept. Pick one, tap Try it, and keep the one that starts the movie.', options: options.map(([id, n]) => [id, n]), selected: [cur], done: (v) => set('links')({ ...W.links, [s]: v }) })}>${styleName(cur)}</button>`
      );
    };
    return html`<div class="cols">
      <div class="stack">
        ${this._card(
          'Movie catalog',
          this._row(
            'Catalog key',
            tail,
            html`${W.key ? html`<button class="val red" @click=${() => set('key')('')}>Clear</button>` : nothing}
              <button class="val ${W.key ? '' : 'go'}" @click=${() => this._askText('Catalog key', '', (v) => (cleanKey(v).length < 8 ? this._say('That does not look like a whole key') : set('key')(cleanKey(v))), 'Paste the key', 400)}>${W.key ? 'Change' : 'Add'}</button>`
          ),
          this._row('Check the key', 'Asks the catalog for one page of movies', html`<button class="val" ?disabled=${!W.key || this._trying === 'key'} @click=${() => this._checkKey()}>${this._trying === 'key' ? 'Checking' : 'Check'}</button>`),
          this._row('Load fresh movies', 'The wall keeps what it loaded for half a day, to save lookups', html`<button class="val" @click=${() => { new Catalog(W.key).clear(); this._say('Cleared. The wall loads fresh movies next time.'); }}>Refresh</button>`)
        )}
        ${this._card(
          'Search by actor',
          this._row(
            'TMDB key',
            W.tmdb ? 'Saved. Type an actor or a director into the search on the Watch tab.' : 'Optional. With it, a name such as "tom hanks" brings that person\'s movies. Free from themoviedb.org: make an account, open Settings, then API, and copy the API Read Access Token.',
            html`${W.tmdb ? html`<button class="val red" @click=${() => set('tmdb')('')}>Clear</button>` : nothing}
              <button class="val" @click=${() => this._askText('TMDB key', '', (v) => (cleanPeopleKey(v).length < 20 ? this._say('That does not look like a whole key') : set('tmdb')(cleanPeopleKey(v))), 'Paste the token or the key', 600)}>${W.tmdb ? 'Change' : 'Add'}</button>`
          ),
          W.tmdb ? this._row('Check the key', 'Asks TMDB for one name', html`<button class="val" ?disabled=${this._trying === 'tmdb'} @click=${() => this._checkPeople()}>${this._trying === 'tmdb' ? 'Checking' : 'Check'}</button>`) : nothing,
          html`<p class="sub" style="padding:10px 2px 2px">Names and the list of each person's movies come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>`
        )}
        ${this._card('Your services', ...on.map((s, i) => service(s, i)), ...off.map((s) => service(s, -1)))}
        ${this._card(
          'Movies you own',
          this._row(
            `Owned on ${STORE_NAME}`,
            owned.length ? `${owned.length} marked. They show as Owned with no price, and Watch opens your copy.` : 'Mark a movie as yours on its page in the Watch tab, or paste a list of titles here',
            html`${owned.length ? html`<button class="val red" @click=${() => this._confirm('Clear the owned list?', `All ${owned.length} movies stop showing as Owned. Nothing changes on your Apple account.`, 'Clear', () => set('owned')([]))}>Clear</button>` : nothing}
              <button class="val" @click=${() => (this._sheet = { type: 'owned', text: '' })}>Paste a list</button>`
          )
        )}
        ${this._card(
          'Prices',
          this._row(`Show ${STORE_NAME} prices`, 'The rent or buy price on a poster, when none of your services has the movie', this._sw(W.prices, () => set('prices')(!W.prices), 'Show prices', 'var(--lamp)')),
          this._row('Paying', 'This panel never rents or buys. It opens the movie and you confirm on the TV.', nothing)
        )}
      </div>
      <div class="stack">
        ${this._card(
          'When you tap Watch',
          this._row('Start a scene too', 'Projector, sound and lights set themselves. Skipped when the scene is already on.', this._sw(W.scene, () => set('scene')(!W.scene), 'Start a scene too')),
          this._row('Scene', '', html`<button class="val" ?disabled=${!W.scene || !scenes.length} @click=${() => this._opts({ title: 'Scene to start with Watch', options: scenes.map((x) => [x.id, x.name]), selected: [scene ? scene.id : ''], done: (v) => set('sceneId')(v) })}>${scene ? scene.name : 'None'}</button>`)
        )}
        ${this._card('How each app is handed a movie', ...on.map((s) => link(s)), on.length ? nothing : this._row('No services are switched on', '', nothing))}
        ${this._card('Dashboard', this._row('Watch tab', isAdmin(this._hass) ? 'Puts the Watch tab next to Theater' : 'An admin has to add the tab', html`<button class="val" @click=${() => this._addWatchTab()}>Add the tab</button>`))}
      </div>
    </div>`;
  };

  P._renderSheetWatch = function (sh, wrap, close) {
    const add = () => {
      const more = parseOwned(sh.text);
      if (!more.length) return this._say('Nothing to add yet. Put one title on each line.');
      const before = Array.isArray(this.d.watch.owned) ? this.d.watch.owned : [];
      const next = addOwned(before, more);
      this._put('watch', 'owned', next);
      this._sheet = null;
      this._say(`${next.length - before.length} added. Tap Save to keep them.`);
    };
    return wrap('Movies you own', html`<p class="sheet-title">Movies you own</p>
      <p class="sub" style="margin-bottom:8px">One title on each line. A year helps when two movies share a name, as in Dune (2021). These are added to the ones already marked.</p>
      <textarea class="field" style="min-height:220px;padding:12px 14px" aria-label="Titles of movies you own" placeholder="Paste or type titles here" @input=${(e) => (sh.text = e.target.value)}></textarea>
      <div class="btnrow"><button class="key" @click=${close}>Cancel</button><button class="key go" @click=${add}>Add</button></div>`);
  };

  P._checkPeople = async function () {
    this._trying = 'tmdb';
    this.requestUpdate();
    try {
      await new People(this.d.watch.tmdb, { storage: null }).check();
      this._say('The key works. TMDB answered.');
    } catch (e) {
      this._say(e.message || 'TMDB did not answer.');
    }
    this._trying = '';
    this.requestUpdate();
  };

  P._checkKey = async function () {
    const W = this.d.watch;
    this._trying = 'key';
    this.requestUpdate();
    try {
      const cat = new Catalog(W.key, { storage: null });
      const r = await cat.browse({ services: W.services });
      this._say(r.movies.length ? `The key works. The catalog sent ${r.movies.length} movies.` : 'The key works, but the catalog sent no movies for your services.');
    } catch (e) {
      this._say(e.message || 'The catalog did not answer.');
    }
    this._trying = '';
    this.requestUpdate();
  };

  /* Send one popular movie from a service to the Apple TV, to see what that app does with this kind of link. */
  P._tryLink = async function (s) {
    const W = this.d.watch;
    const player = this.d.entities.player;
    const ps = this._st(player);
    const name = SERVICES[s].name;
    if (!W.key) return this._say('Add the catalog key first');
    if (!ps) return this._say('Choose the Apple TV under Devices first');
    if (['off', 'standby', 'unavailable', 'unknown'].includes(ps.state)) return this._say('Wake the Apple TV first, then try again');
    this._trying = s;
    this.requestUpdate();
    try {
      const { movies } = await new Catalog(W.key).browse({ services: [s], only: s });
      const hit = movies.map((m) => [m, plan(m, { services: [s] })]).find(([, p]) => p.pick);
      if (!hit) this._say(`The catalog had no ${name} movie to try`);
      else {
        const [m, p] = hit;
        const how = W.links[s] || DEFAULT_STYLE[s];
        const url = linkFor(p.pick, how, p.tv) || (how === 'tv' ? linkFor(p.pick, 'page') : '');
        if (url) await this._call('media_player', 'play_media', { entity_id: player, media_content_type: 'url', media_content_id: url });
        else {
          const app = appFor(s, ps.attributes.source_list);
          if (!app) throw new Error(`${name} is not in the Apple TV's list of apps`);
          await this._call('media_player', 'select_source', { entity_id: player, source: app });
        }
        this._say(`Sent ${m.title} to the Apple TV. See whether ${name} starts it.`);
      }
    } catch (e) {
      this._say((e && e.message) || 'The Apple TV would not take it');
    }
    this._trying = '';
    this.requestUpdate();
  };

  /* The Watch tab is a real dashboard tab, added right after the Theater tab. */
  P._addWatchTab = async function () {
    const H = this._hass;
    const seg = location.pathname.split('/')[1];
    const url_path = seg && seg !== 'lovelace' ? seg : null;
    const has = (v, type) => (v.cards || []).some((c) => c && c.type === type);
    try {
      const cfg = await H.callWS({ type: 'lovelace/config', url_path, force: false });
      if (!cfg || !Array.isArray(cfg.views)) throw new Error('This dashboard is not one that can be edited from here.');
      if (cfg.views.some((v) => has(v, WATCH_CARD))) return this._say('The Watch tab is already on the dashboard');
      const views = [...cfg.views];
      const i = views.findIndex((v) => has(v, 'custom:theater-control-card'));
      views.splice(i < 0 ? views.length : i + 1, 0, WATCH_VIEW);
      await H.callWS({ type: 'lovelace/config/save', url_path, config: { ...cfg, views } });
      this._say('Watch tab added. Reload this page to see it.');
    } catch (e) {
      this._sheet = { type: 'copy', title: 'Add the Watch tab by hand', hint: `Home Assistant would not let this panel edit the dashboard (${(e && e.message) || 'no reason given'}). Open the dashboard, tap the pencil, the three dots, then Raw configuration editor, and paste this under the Theater tab.`, text: WATCH_YAML };
    }
  };
}
