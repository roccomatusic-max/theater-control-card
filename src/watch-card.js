import { html, svg, nothing } from 'lit';
import { TcBase } from './base.js';
import { icons } from './icons.js';
import { styles } from './styles.js';
import { extra } from './extra.js';
import { Catalog, cleanKey, SERVICES, SERVICE_IDS, STORE_NAME, GENRES, DEFAULT_STYLE, plan, tagOf, linkFor, appFor, isApp, money, toggleOwned, rankTitles, tidy, shorten, readIntent, titleFloor, worthRetry } from './catalog.js';
import { People, PeopleError, PEOPLE_MOST, GROUP_MOST, studioFor, nameBlocked, nameLeads } from './people.js';
import { watchCss } from './watch-css.js';
import { SCENE_TEXT, SCRIPT_ID, hasScript } from './parts.js';
import { sceneVars } from './settings-model.js';
import { sceneCalls } from './devices.js';

const ASLEEP = ['off', 'standby'];
const GONE = ['unavailable', 'unknown'];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const check = svg`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const dash = svg`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5" opacity=".45"/></svg>`;
const keys = svg`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M8 14h8"/></svg>`;
const cross = svg`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>`;
/* The small mark for a movie you own: a shelf tag, empty or ticked. */
const ownedOff = svg`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.8h10a1.2 1.2 0 0 1 1.2 1.2v15l-6.2-3.6L5.8 20V5A1.2 1.2 0 0 1 7 3.8z"/><path d="M12 8v5M9.5 10.5h5"/></svg>`;
const ownedOn = svg`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M7 3.2h10A1.8 1.8 0 0 1 18.8 5v15a.6.6 0 0 1-.9.52L12 17.1l-5.9 3.42a.6.6 0 0 1-.9-.52V5A1.8 1.8 0 0 1 7 3.2z"/><path d="M9 10.6l2.2 2.2L15.2 8.6" fill="none" stroke="#0a0a0a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const runtime = (min) => (!min ? '' : min >= 60 ? `${Math.floor(min / 60)} hr${min % 60 ? ` ${min % 60} min` : ''}` : `${min} min`);

/* The Watch tab: a wall of movies from every service you have, and the Apple TV's remote.
   Tapping Watch sends the movie to the Apple TV. Nothing here can buy or rent: that is always confirmed on the TV. */
class TheaterWatchCard extends TcBase {
  static properties = {
    ...TcBase.properties,
    _view: { state: true },
    _only: { state: true },
    _free: { state: true },
    _genre: { state: true },
    _q: { state: true },
    _movies: { state: true },
    _found: { state: true },
    _next: { state: true },
    _busy: { state: true },
    _err: { state: true },
    _open: { state: true },
    _ways: { state: true },
    _run: { state: true },
    _keyDraft: { state: true },
    _typed: { state: true },
  };
  static styles = [styles, extra, watchCss];
  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this._config = {};
    this._view = 'movies';
    this._only = '';
    this._free = false;
    this._genre = '';
    this._q = '';
    this._movies = null;
    this._found = null;
    this._next = '';
    this._busy = false;
    this._err = null;
    this._open = null;
    this._ways = false;
    this._run = null;
    this._keyDraft = '';
    this._typed = '';
    this._broken = new Set();
    this._ask = 0;
  }
  setConfig(c) {
    this._config = c || {};
  }
  _settingsChanged(st) {
    const e = st.entities;
    this._watched = [e.player, e.remote, e.receiver, e.projector, SCENE_TEXT].filter(Boolean);
    const sig = JSON.stringify([st.watch.key, st.watch.services]);
    if (sig !== this._catSig) {
      this._catSig = sig;
      this._cat = st.watch.key ? new Catalog(st.watch.key) : null;
      Promise.resolve().then(() => this._load(true));
    }
    if (st.watch.tmdb !== this._pplSig) {
      this._pplSig = st.watch.tmdb;
      this._ppl = new People(st.watch.tmdb);
    }
  }

  /* ---------- the wall ---------- */
  async _load(fresh) {
    const W = this._stg.watch;
    if (!this._cat) {
      this._movies = null;
      return;
    }
    const ask = ++this._ask;
    this._busy = true;
    this._err = null;
    try {
      const r = await this._cat.browse({ services: W.services, only: this._only, free: this._free, genre: this._genre, cursor: fresh ? '' : this._next });
      if (ask !== this._ask) return;
      const seen = new Set(fresh ? [] : (this._movies || []).map((m) => m.id));
      const add = r.movies.filter((m) => !seen.has(m.id) && seen.add(m.id));
      this._movies = fresh ? add : [...(this._movies || []), ...add];
      this._next = r.next;
    } catch (e) {
      if (ask !== this._ask) return;
      this._err = { code: e.code || 'api', text: e.message || 'The movie catalog did not answer.' };
      if (fresh) this._movies = [];
    }
    this._busy = false;
  }
  _filter(patch) {
    Object.assign(this, patch);
    this._haptic();
    this._load(true);
    const wall = this.renderRoot.querySelector('.wall');
    if (wall) wall.scrollTop = 0;
  }
  /* Search answers in three steps, each on top of the last: movies this device already knows, at once;
     the catalog's own title search, a quarter of a second after the last key; and, once typing has
     settled, movies whose kind, decade or story fit the words. */
  _search(v) {
    this._q = v;
    const q = v.trim();
    clearTimeout(this._qTimer);
    clearTimeout(this._aTimer);
    this._ask++;
    this._err = null;
    if (q.length < 2 || !this._cat) {
      if (this._nameDone) this._nameDone(false);
      if (this._titlesDone) this._titlesDone([]);
      this._found = null;
      this._busy = false;
      if (!this._movies) this._load(true);
      return;
    }
    const intent = readIntent(q);
    const top = tidy(rankTitles(q, this._cat.known(), this._stg.watch, Math.max(0.6, titleFloor(intent)))).slice(0, 40).map((r) => r.m);
    /* A studio, a series or a person is looked for when the words could be one: a known studio, or words that do
       not already describe a kind of movie ("scary 80s" is never somebody's name). */
    const names = !!this._ppl && this._ppl.on && (!!studioFor(q) || (q.length >= 4 && (!intent || intent.plain)));
    /* The title search waits on this before it spends lookups repairing a "misspelling" that is really somebody's name. */
    if (this._nameDone) this._nameDone(false);
    this._isName = names ? new Promise((done) => (this._nameDone = done)) : Promise.resolve(false);
    /* And the name search waits on the titles, which decide whether one word is a name at all. */
    if (this._titlesDone) this._titlesDone([]);
    this._titles = new Promise((done) => (this._titlesDone = done));
    this._found = { q, top, best: 0, about: [], label: '', who: null, cast: [], pnote: '', t: true, a: true, p: names };
    this._qTimer = setTimeout(() => this._find(q), 250);
    this._aTimer = setTimeout(() => {
      this._findAbout(q);
      if (names) this._findPeople(q);
    }, 650);
    const wall = this.renderRoot.querySelector('.wall');
    if (wall) wall.scrollTop = 0;
  }
  async _find(q) {
    const ask = this._ask;
    const W = this._stg.watch;
    const intent = readIntent(q);
    const titles = this._titlesDone;
    let ranked = [];
    const show = (extra) => {
      if (ask !== this._ask) return -1;
      ranked = tidy(rankTitles(q, [...extra, ...this._cat.known()], W, titleFloor(intent))).slice(0, 40);
      const best = ranked[0] ? ranked[0].score : 0;
      this._found = { ...this._found, top: ranked.map((r) => r.m), best };
      return best;
    };
    try {
      const first = (await this._cat.search(q)).movies;
      const best = show(first);
      titles(ranked);
      if (best < 0) return;
      /* Nothing close: most likely a slip of the fingers. Ask again with the words cut short, then let the matching sort it out. */
      if (best < 0.8 && worthRetry(intent) && !(await this._isName) && ask === this._ask) {
        const more = await Promise.all(shorten(q).map((v) => this._cat.search(v).then((r) => r.movies, () => [])));
        if (show([...first, ...more.flat()]) < 0) return;
      }
    } catch (e) {
      titles(ranked);
      if (ask !== this._ask) return;
      this._err = { code: e.code || 'api', text: e.message || 'The movie catalog did not answer.' };
    }
    if (ask === this._ask) this._found = { ...this._found, t: false };
  }
  async _findAbout(q) {
    const ask = this._ask;
    const intent = readIntent(q);
    let about = [];
    if (intent && !(intent.plain && q.length < 4)) {
      try {
        about = (await this._cat.about({ services: this._stg.watch.services, ...intent })).movies;
      } catch (_) {
        /* The title search reports trouble with the catalog; one note is enough. */
      }
    }
    if (ask === this._ask) this._found = { ...this._found, about, label: about.length ? intent.label : '', a: false };
  }
  /* Words that name a studio, a series or a person: TMDB says which, and which movies go with it, and the catalog
     says where those play. */
  async _findPeople(q) {
    const ask = this._ask;
    const mine = () => ask === this._ask;
    const done = this._nameDone;
    const titles = this._titles;
    try {
      let hit = await this._ppl.lookup(q);
      let lead = false;
      if (hit && hit.kind === 'person') {
        const ranked = await titles;
        if (nameBlocked(q, hit.person, ranked)) hit = null;
        else lead = nameLeads(hit.person, ranked);
      }
      done(!!hit);
      if (!mine()) return;
      if (hit) {
        /* With a person's name typed in full, titles that only resemble the name are left out. */
        const top = lead ? (await titles).filter((r) => r.literal || r.score >= 0.85).map((r) => r.m) : this._found.top;
        if (!mine()) return;
        this._found = { ...this._found, top, who: { label: hit.label, kind: hit.kind, lead } };
        const ids = hit.films.slice(0, hit.kind === 'person' ? PEOPLE_MOST : GROUP_MOST).map((f) => f.tmdb);
        const cast = await this._cat.byTmdb(ids, (part) => mine() && (this._found = { ...this._found, cast: part }));
        if (mine()) this._found = { ...this._found, cast };
      }
    } catch (e) {
      /* A refused key is worth a line, since the search would otherwise just seem not to know anybody. */
      if (mine() && e instanceof PeopleError && e.code === 'key') this._found = { ...this._found, pnote: 'Search by actor is off: TMDB did not accept its key. Check it under Settings, Watch.' };
    }
    done(false);
    if (mine()) this._found = { ...this._found, p: false };
  }
  _clearSearch() {
    this._search('');
    const box = this.renderRoot.querySelector('.finder input');
    if (box) box.focus();
  }
  _retry() {
    const q = this._q.trim();
    if (q.length >= 2) this._search(this._q);
    else this._load(true);
  }
  async _saveWatch(patch) {
    const saved = (this._data.settings && this._data.settings.watch) || {};
    return this._saveData({ settings: { watch: { ...saved, ...patch } } });
  }
  async _saveKey() {
    const key = cleanKey(this._keyDraft);
    if (key.length < 8) return this._say('That does not look like a whole key');
    const same = key === this._stg.watch.key;
    if (await this._saveWatch({ key })) this._say(same ? 'That is the key already saved. Trying it again.' : 'Key saved. Loading movies.');
    this._keyDraft = '';
    if (same) this._load(true);
  }

  /* ---------- watching ---------- */
  /* The scene Watch can start, run the same way the Theater tab runs it. */
  _sceneScript() {
    const st = this._stg;
    if (!hasScript(this._hass)) return null;
    const list = st.scenes.filter((s) => !s.fixed);
    const sc = list.find((s) => s.id === st.watch.sceneId) || list[0];
    if (!sc) return null;
    return {
      name: sc.name,
      run: () => {
        /* A scene that pauses the player would stop the movie that is about to start, so that one step is left out. */
        this._call('script', 'turn_on', { entity_id: `script.${SCRIPT_ID}`, variables: { ...sceneVars(sc, st), player: 'leave' } });
        sceneCalls(sc, st).forEach((c) => this._hass.callService(c.domain, c.service, c.data).catch(() => {}));
      },
    };
  }
  _sceneOn(sc) {
    const e = this._stg.entities;
    const last = this._st(SCENE_TEXT);
    const proj = this._st(e.projector);
    return !!last && last.state === sc.name && (!e.projector || this._isOn(proj));
  }
  async _try(domain, service, data) {
    try {
      await this._call(domain, service, data);
      return '';
    } catch (e) {
      return (e && e.message) || 'Home Assistant refused';
    }
  }
  /* Send one movie to the Apple TV. `paid` opens Apple's own page for it and stops there. */
  async _start(m, opt, paid, style) {
    const st = this._stg;
    const P = st.entities.player;
    if (!P || !this._st(P)) return this._say('Choose the Apple TV under Settings, Devices first');
    const p = plan(m, st.watch);
    const owned = opt.type === 'owned';
    /* Your own copy lives in the Apple TV app. Without Apple's link for it, the app is opened and the title typed. */
    const how = paid ? 'page' : owned ? style || (opt.link ? 'page' : 'open') : style || st.watch.links[opt.service] || DEFAULT_STYLE[opt.service] || 'page';
    let url = linkFor(opt, how, p.tv);
    /* The Apple TV app route needs Apple's own link for the movie. Without one, the service's link is the next best. */
    if (how === 'tv' && !url) url = linkFor(opt, 'page');
    const viaTv = paid || owned || (how === 'tv' && !!p.tv);
    const run = { id: m.id, title: m.title, poster: m.poster, service: viaTv ? 'apple' : opt.service, from: opt.service, name: viaTv ? STORE_NAME : SERVICES[opt.service].name, paid, kind: opt.type, price: opt.price, how, opt, tv: p.tv, t: Date.now(), sent: false, fail: '' };
    this._run = run;
    this._open = null;
    this._ways = false;
    this._view = 'remote';
    this._haptic('medium');
    const same = () => this._run === run;

    const sc = st.watch.scene ? this._sceneScript() : null;
    if (sc && !this._sceneOn(sc)) {
      run.scene = sc.name;
      sc.run();
    }
    const asleep = () => {
      const now = this._st(P);
      return !now || ASLEEP.includes(now.state) || GONE.includes(now.state);
    };
    const say = (note) => {
      run.note = note;
      this.requestUpdate();
    };
    let woke = false;
    if (asleep()) {
      woke = true;
      this._call('media_player', 'turn_on', { entity_id: P });
      for (let i = 0; i < 30 && same() && asleep(); i++) await wait(500);
      if (!same()) return;
      if (asleep()) {
        this._run = { ...run, sent: true, t: Date.now(), fail: 'It is still asleep', where: 'wake' };
        return;
      }
      /* Awake in name only: the Apple TV refuses links for the first few seconds. */
      await wait(2500);
    }
    if (!same()) return;
    /* Put the receiver on the Apple TV's input, unless a scene is doing that already. */
    const R = st.entities.receiver;
    const rs = this._st(R);
    const input = st.devices.mainSource;
    if (!run.scene && input && this._isOn(rs) && rs.attributes.source !== input) this._call('media_player', 'select_source', { entity_id: R, source: input });

    const apps = () => (this._st(P) || { attributes: {} }).attributes.source_list || [];
    /* The Apple TV lists its apps. When that list is there and the app is not on it, the app is not installed. */
    const missing = () => apps().length > 0 && !appFor(run.service, apps());
    const openApp = () => {
      const app = appFor(run.service, apps());
      return app ? this._try('media_player', 'select_source', { entity_id: P, source: app }) : Promise.resolve(`${run.name} is not in the Apple TV's list of apps`);
    };
    let fail = '';
    let where = '';
    let opened = !url;
    let refused = '';
    if (url) {
      const send = () => this._try('media_player', 'play_media', { entity_id: P, media_content_type: 'url', media_content_id: url });
      fail = await send();
      /* The Apple TV turns a link down while it is still waking ("Open URL failed"), and takes the same link a moment
         later. So it is offered again a few times before anything else is tried. */
      for (const ms of woke ? [2000, 3000, 4000] : [2000, 3000]) {
        if (!fail || !same() || missing()) break;
        say('The Apple TV is not ready yet. Trying again.');
        await wait(ms);
        if (same()) fail = await send();
      }
      if (!same()) return;
      if (fail && !missing()) {
        /* Still refused. Opening the app by name is a different request, and once the app is up the link gets one last try. */
        refused = fail;
        say(`The Apple TV would not take the link. Opening ${run.name} instead.`);
        const appFail = await openApp();
        if (!same()) return;
        if (appFail) {
          fail = appFail;
          where = 'app';
        } else {
          await wait(3500);
          if (!same()) return;
          fail = await send();
          if (fail) {
            fail = '';
            opened = true;
          } else refused = '';
        }
      } else if (fail) where = 'link';
    } else {
      fail = await openApp();
      if (fail) where = 'app';
    }
    if (!same()) return;
    this._run = { ...run, note: '', sent: true, t: Date.now(), fail, where, refused, gone: !!fail && missing(), opened };
  }
  _openApp(service) {
    const P = this._stg.entities.player;
    const s = this._st(P);
    const app = appFor(service, s && s.attributes.source_list);
    if (!app) return this._say(`${SERVICES[service].name} is not in the Apple TV's list of apps`);
    this._haptic();
    if (ASLEEP.includes(s.state)) this._call('media_player', 'turn_on', { entity_id: P });
    this._call('media_player', 'select_source', { entity_id: P, source: app });
    this._say(`Opening ${SERVICES[service].name}`);
  }

  /* ---------- remote ---------- */
  _remote(cmd) {
    const id = this._stg.entities.remote;
    if (!this._st(id)) return this._say('Choose the Apple TV remote under Settings, Devices');
    this._haptic();
    this._call('remote', 'send_command', { entity_id: id, command: cmd });
  }
  _playPause() {
    this._haptic();
    this._call('media_player', 'media_play_pause', { entity_id: this._stg.entities.player });
  }
  _volume(dir) {
    const st = this._stg;
    const R = st.entities.receiver;
    const r = this._st(R);
    if (!this._isOn(r)) return this._say('The receiver is off');
    const max = Number(st.theater.maxVolume) || 80;
    const step = Math.max(0.5, Number(st.theater.step) || 0.5) * 2;
    const cur = this._optGet('vol', Math.round((r.attributes.volume_level || 0) * 200) / 2);
    const next = Math.max(0, Math.min(max, cur + dir * step));
    if (dir > 0 && cur >= max) return this._say(`${max} is the loudest this room is set to go`);
    this._haptic();
    this._optSet('vol', next);
    this._throttle('vol', () => this._call('media_player', 'volume_set', { entity_id: R, volume_level: next / 100 }));
  }
  /* Typing goes to whatever text box is open on the TV. It needs the Apple TV's own id inside Home Assistant. */
  async _entry() {
    if (this._entryId !== undefined) return this._entryId;
    const P = this._stg.entities.player;
    const H = this._hass;
    let id = '';
    const reg = H.entities && H.entities[P];
    const dev = reg && H.devices && H.devices[reg.device_id];
    if (dev && dev.config_entries && dev.config_entries[0]) id = dev.config_entries[0];
    if (!id) {
      try {
        const r = await H.callWS({ type: 'config/entity_registry/get', entity_id: P });
        id = (r && r.config_entry_id) || '';
      } catch (_) {}
    }
    this._entryId = id;
    return id;
  }
  _canType() {
    const sv = this._hass.services || {};
    return !!(sv.apple_tv && sv.apple_tv.set_keyboard_text);
  }
  _type(text, loud) {
    this._typed = text;
    this._throttle(
      'type',
      async () => {
        const id = await this._entry();
        if (!id) return this._say('Typing needs the Apple TV integration in Home Assistant');
        const fail = await this._try('apple_tv', text ? 'set_keyboard_text' : 'clear_keyboard_text', text ? { config_entry_id: id, text } : { config_entry_id: id });
        if (fail) this._say('Open a search box on the TV first, then type');
        else if (loud) this._say(`Typed "${text}" on the TV`);
      },
      350
    );
  }

  /* ---------- render ---------- */
  render() {
    if (!this._hass) return nothing;
    const st = this._stg;
    const p = this._st(st.entities.player);
    const status = !st.entities.player ? '' : !p || GONE.includes(p.state) ? 'Apple TV is not answering' : ASLEEP.includes(p.state) ? 'Apple TV is asleep' : p.state === 'playing' && p.attributes.media_title ? `Playing ${p.attributes.media_title}` : p.attributes.app_name ? `${p.attributes.app_name} is open` : 'Apple TV is on';
    return html`<div class="wt" style=${this._dim()}>
      <header class="top">
        <div class="brand">
          <h1>Watch</h1>
          ${status ? html`<span class="mode">${status}</span>` : nothing}
        </div>
        <div class="top-right">
          <div class="seg" role="group" aria-label="View">
            <button aria-pressed=${this._view === 'movies'} @click=${() => (this._view = 'movies')}>Movies</button>
            <button aria-pressed=${this._view === 'remote'} @click=${() => (this._view = 'remote')}>Remote</button>
          </div>
          <span class="clock">${this._clock()}</span>
        </div>
      </header>
      ${this._view === 'remote' ? this._renderRemote() : this._renderMovies()} ${this._open ? this._renderDetails(this._open) : nothing} ${this._renderToast()}
    </div>`;
  }

  _renderMovies() {
    const st = this._stg;
    const W = st.watch;
    if (!W.key) return this._renderNeedKey();
    const mine = W.services.filter((s) => SERVICES[s]);
    const F = this._q.trim().length >= 2 ? this._found : null;
    const searching = !!F;
    /* A name typed in full puts that person's movies first; otherwise titles lead and the other groups follow. */
    const who = F && F.who && F.cast.length ? F.who : null;
    const lead = !!who && who.lead;
    const shown = new Set();
    const fresh = (ms) => ms.filter((m) => !shown.has(m.id) && shown.add(m.id));
    const cast0 = who && lead ? fresh(F.cast) : [];
    const list = fresh(F ? F.top : this._movies || []);
    const cast = who && !lead ? fresh(F.cast) : cast0;
    /* Once a name is recognised, movies that merely mention it are noise; and a studio is not a kind of movie. */
    const about = F && !(who && (who.kind === 'studio' || F.label.startsWith('About'))) ? fresh(F.about) : [];
    const waiting = F ? F.t || F.a || F.p : this._busy;
    const any = list.length || about.length || cast.length;
    const group = (label, ms) => (ms.length ? html`<p class="grp">${label}</p>${ms.map((m) => this._renderPoster(m))}` : nothing);
    return html`
      <div class="bar1">
        <div class="seg" role="group" aria-label="Service">
          <button aria-pressed=${!this._only} ?disabled=${searching} @click=${() => this._filter({ _only: '' })}>All</button>
          ${mine.map((s) => html`<button aria-pressed=${this._only === s} ?disabled=${searching} @click=${() => this._filter({ _only: s })}>${SERVICES[s].name}</button>`)}
        </div>
        <button class="pill ${this._free ? 'on' : ''}" aria-pressed=${this._free} ?disabled=${searching || !!this._only} @click=${() => this._filter({ _free: !this._free })}>No extra cost</button>
        <label class="finder">
          ${icons.search(20)}
          <input type="search" aria-label="Search movies" placeholder="Title, or a kind of movie" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" .value=${this._q} @input=${(e) => this._search(e.target.value)} />
          ${this._q ? html`<button class="clr" aria-label="Clear search" @click=${(e) => { e.preventDefault(); this._clearSearch(); }}>${cross}</button>` : nothing}
        </label>
      </div>
      <div class="bar2" role="group" aria-label="Kind of movie">
        ${GENRES.map(([id, name]) => html`<button class="pill ${!searching && this._genre === id ? 'on' : ''}" aria-pressed=${!searching && this._genre === id} ?disabled=${searching} @click=${() => this._filter({ _genre: id })}>${name}</button>`)}
      </div>
      ${this._err ? html`<div class="note" role="alert"><span>${this._err.text}</span><button class="val" @click=${() => this._retry()}>Try again</button></div>` : nothing}
      ${this._err && this._err.code === 'key'
        ? html`<div class="keyrow again">
            <input class="field" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Catalog key" placeholder="Or paste the key again here" .value=${this._keyDraft} @input=${(e) => (this._keyDraft = e.target.value)} />
            <button class="cta" ?disabled=${!this._keyDraft.trim()} @click=${() => this._saveKey()}>Save</button>
          </div>`
        : nothing}
      <div class="wall" aria-busy=${waiting}>
        ${!any && waiting ? Array.from({ length: 14 }, () => html`<div class="pc ghost"></div>`) : nothing}
        ${!any && !waiting && !this._err
          ? html`<p class="empty">${searching ? `Nothing found for "${this._q.trim()}". Try fewer words, or a kind of movie such as "funny 90s".` : !mine.length ? 'No services are switched on. Choose yours under Settings, Watch.' : 'Nothing to show for this choice.'}</p>`
          : nothing}
        ${lead ? group(who.label, cast) : nothing}
        ${lead && list.length ? html`<p class="grp">Titles</p>` : nothing}
        ${list.map((m) => this._renderPoster(m))}
        ${who && !lead ? group(who.label, cast) : nothing}
        ${group(F ? F.label : '', about)}
        ${F && F.pnote ? html`<p class="grp note-line">${F.pnote}</p>` : nothing}
        ${!searching && this._next && list.length ? html`<button class="more" ?disabled=${this._busy} @click=${() => this._load(false)}>${this._busy ? 'Loading' : 'Show more'}</button>` : nothing}
      </div>
      ${any ? html`<p class="legend"><span class="tag inc">Service</span> included with what you have <span class="tag pay">Rent $</span> costs extra on ${STORE_NAME}${(W.owned || []).length ? html` <span class="tag own">Owned</span> yours already` : nothing}</p>` : nothing}
    `;
  }
  _renderPoster(m) {
    const t = tagOf(plan(m, this._stg.watch), this._stg.watch.prices);
    const art = m.poster && !this._broken.has(m.id);
    return html`<button class="pc ${art ? '' : 'bare'}" aria-label=${`${m.title}. ${t.say}`} @click=${() => { this._open = m; this._ways = false; this._haptic(); }}>
      ${art ? html`<img loading="lazy" alt="" src=${m.poster} @error=${() => { this._broken.add(m.id); this.requestUpdate(); }} />` : html`<span class="wpt">${m.title}</span>`}
      <span class="tag ${t.kind}">${t.text}</span>
    </button>`;
  }
  _renderNeedKey() {
    return html`<div class="need">
      <h2>Set up the movie wall</h2>
      <p>The wall gets its posters, which service has each movie, and Apple's rent and buy prices from a movie catalog service. It needs a key, which is free for light use.</p>
      <ol>
        <li>On any device, open <b>developers.movieofthenight.com</b> and make a free account.</li>
        <li>Copy the key it gives you for the Streaming Availability API.</li>
        <li>Paste it here and tap Save.</li>
      </ol>
      <div class="keyrow">
        <input class="field" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Catalog key" placeholder="Paste the key" .value=${this._keyDraft} @input=${(e) => (this._keyDraft = e.target.value)} />
        <button class="cta" ?disabled=${!this._keyDraft.trim()} @click=${() => this._saveKey()}>Save</button>
      </div>
      <p class="quiet">The key is kept with your settings in Home Assistant. The Remote works without it.</p>
    </div>`;
  }

  _renderDetails(m) {
    const st = this._stg;
    const W = st.watch;
    const p = plan(m, W);
    const t = tagOf(p, true);
    const sc = this._sceneScript();
    /* What Watch opens: your own copy first, then a service that includes it. Nothing paid is ever first. */
    const first = p.own || p.pick;
    const others = p.own ? p.included : p.included.slice(1);
    /* Rent and buy are not offered for a movie you already own. */
    const paid = !p.own && (p.rent || p.buy);
    const meta = [m.year || '', runtime(m.runtime), m.genres.join(', ')].filter(Boolean).join(' \u00b7 ');
    const art = m.big && !this._broken.has(`big:${m.id}`);
    const player = st.devices.mainName || 'Apple TV';
    const close = () => (this._open = null);
    return html`<div class="dt" role="dialog" aria-modal="true" aria-label=${m.title} @keydown=${(e) => e.key === 'Escape' && close()}>
      <div class="dt-top">
        <button class="backb" @click=${close}>${icons.left(20)}All movies</button>
        <button class="own-btn" aria-pressed=${!!p.own} aria-label=${`I own this on ${STORE_NAME}`} title=${p.own ? 'You own this. Tap to unmark.' : `I own this on ${STORE_NAME}`} @click=${() => this._toggleOwned(m, !!p.own)}>${p.own ? ownedOn : ownedOff}</button>
      </div>
      <div class="dt-body">
        <div class="dt-art ${art ? '' : 'bare'}">${art ? html`<img alt="" src=${m.big} @error=${() => { this._broken.add(`big:${m.id}`); this.requestUpdate(); }} />` : html`<span>${m.title}</span>`}</div>
        <div class="dt-side">
          <span class="wchip ${t.kind}">${t.kind === 'own' || t.kind === 'inc' ? t.say : t.kind === 'pay' ? 'Costs extra' : 'Not on your services'}</span>
          <h2>${m.title}</h2>
          ${meta ? html`<p class="meta">${meta}</p>` : nothing}
          ${m.overview ? html`<p class="over">${m.overview}</p>` : nothing}
          ${first
            ? html`<div class="wgo">
                  <button class="watch" @click=${() => this._start(m, first, false)}>${icons.play(24)}${p.own ? `Watch in the ${STORE_NAME} app` : `Watch on ${SERVICES[first.service].name}`}</button>
                  <span class="why"><b>No extra cost</b><span>${p.own ? 'Picked for you because you own it' : 'Picked for you because it is included'}</span></span>
                </div>
                ${others.length || paid
                  ? html`<button class="ways" aria-expanded=${this._ways} @click=${() => (this._ways = !this._ways)}>Other ways to watch${this._ways ? icons.up(16) : icons.down(16)}</button>
                      ${this._ways
                        ? html`<div class="waylist">
                            ${others.map((o) => html`<button class="way" @click=${() => this._start(m, o, false)}><b>${SERVICES[o.service].name}</b><span>Included</span></button>`)}
                            ${paid && p.rent ? html`<button class="way" @click=${() => this._start(m, p.rent, true)}><b>Rent on ${STORE_NAME}</b><span>${money(p.rent.price)}</span></button>` : nothing}
                            ${paid && p.buy ? html`<button class="way" @click=${() => this._start(m, p.buy, true)}><b>Buy on ${STORE_NAME}</b><span>${money(p.buy.price)}</span></button>` : nothing}
                          </div>`
                        : nothing}`
                  : nothing}`
            : p.rent || p.buy
            ? html`<p class="meta">Not on ${this._mineText()} right now.</p>
                <div class="wpay">
                  ${p.rent ? html`<button class="rent" @click=${() => this._start(m, p.rent, true)}><b>Rent ${money(p.rent.price)}</b><span>on ${STORE_NAME}</span></button>` : nothing}
                  ${p.buy ? html`<button class="buy" @click=${() => this._start(m, p.buy, true)}><b>Buy ${money(p.buy.price)}</b><span>on ${STORE_NAME}</span></button>` : nothing}
                </div>
                <p class="quiet">Either button opens the movie in the ${STORE_NAME} app. You confirm the purchase on the TV. This panel never pays for anything.</p>`
            : html`<p class="meta">This one is not on ${this._mineText()}, and ${STORE_NAME} does not list it to rent or buy.</p>`}
          <div class="dt-foot">
            ${sc && (first || p.rent || p.buy)
              ? html`<div class="row">
                  <span><b>Start ${sc.name} too</b><small>${this._sceneOn(sc) ? `${sc.name} is already on` : 'Projector, sound and lights set themselves'}</small></span>
                  <button class="switch" role="switch" aria-label=${`Start ${sc.name} too`} aria-checked=${!!W.scene} @click=${() => this._saveWatch({ scene: !W.scene })}></button>
                </div>`
              : nothing}
            <p class="quiet">Plays on ${player}. This screen becomes the remote.</p>
          </div>
        </div>
      </div>
    </div>`;
  }
  async _toggleOwned(m, was) {
    this._haptic();
    if (await this._saveWatch({ owned: toggleOwned(this._stg.watch.owned, m) })) this._say(was ? 'No longer marked as owned' : `Marked as owned on ${STORE_NAME}`);
  }
  _mineText() {
    const names = this._stg.watch.services.filter((s) => SERVICES[s]).map((s) => SERVICES[s].name);
    return names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}` : names[0] || 'your services';
  }

  _renderRemote() {
    const st = this._stg;
    const e = st.entities;
    const p = this._st(e.player);
    const r = this._st(e.receiver);
    const hasRemote = !!this._st(e.remote);
    const playing = !!p && p.state === 'playing';
    const apps = (p && p.attributes.source_list) || [];
    const vol = this._isOn(r) && r.attributes.volume_level != null ? this._optGet('vol', Math.round(r.attributes.volume_level * 200) / 2) : null;
    const max = Number(st.theater.maxVolume) || 80;
    return html`<div class="rm">
      <section class="wnow">${this._run ? this._renderRun(this._run, p) : this._renderIdle(p)}</section>
      <div class="wapps" role="group" aria-label="Apps">
        ${SERVICE_IDS.filter((s) => appFor(s, apps)).map((s) => {
          const on = !!p && !ASLEEP.includes(p.state) && isApp(s, p.attributes);
          return html`<button aria-pressed=${on} @click=${() => this._openApp(s)}><b>${SERVICES[s].name}</b><span>${on ? 'Open now' : 'Open app'}</span></button>`;
        })}
      </div>
      <div class="wctl">
        ${hasRemote
          ? html`<div class="pad" role="group" aria-label="Direction pad">
                <span></span>
                <button aria-label="Up" @click=${() => this._remote('up')}>${icons.up(30)}</button>
                <span></span>
                <button aria-label="Left" @click=${() => this._remote('left')}>${icons.left(30)}</button>
                <button class="select" @click=${() => this._remote('select')}>Select</button>
                <button aria-label="Right" @click=${() => this._remote('right')}>${icons.right(30)}</button>
                <span></span>
                <button aria-label="Down" @click=${() => this._remote('down')}>${icons.down(30)}</button>
                <span></span>
              </div>
              <div class="keys3">
                <button class="key" @click=${() => this._remote('menu')}>${icons.back(20)}Back</button>
                <button class="key" @click=${() => this._remote('home')}>${icons.tv(20)}Home</button>
                <button class="key" @click=${() => this._playPause()}>${playing ? icons.pause(20) : icons.play(20)}${playing ? 'Pause' : 'Play'}</button>
              </div>`
          : html`<p class="quiet pad-none">${e.player ? 'No remote is chosen for the Apple TV. Pick one under Settings, Devices, and the arrows appear here.' : 'No Apple TV is chosen yet. Pick it under Settings, Devices.'}</p>`}
        ${this._canType()
          ? html`<label class="type">
              <span>Type on the TV</span>
              <span class="typebox">${keys}<input type="text" autocomplete="off" autocapitalize="off" aria-label="Type on the TV" placeholder="Open a search box on the TV, then type here" .value=${this._typed} @input=${(ev) => this._type(ev.target.value)} /></span>
            </label>`
          : nothing}
        ${vol != null
          ? html`<div class="wvol">
              <div class="wvol-head"><span>Volume</span><b>${r.attributes.is_volume_muted ? 'Muted' : Number.isInteger(vol) ? vol : vol.toFixed(1)}</b></div>
              <div class="wvol-row">
                <button class="wsq" aria-label="Volume down" @click=${() => this._volume(-1)}>${icons.minus(22)}</button>
                <div class="vbar" role="img" aria-label=${`Volume ${vol} of ${max}`}><i style="width:${Math.min(100, (vol / max) * 100)}%"></i></div>
                <button class="wsq" aria-label="Volume up" @click=${() => this._volume(1)}>${icons.plus(22)}</button>
              </div>
            </div>`
          : nothing}
      </div>
    </div>`;
  }
  _renderIdle(p) {
    const live = !!p && ['playing', 'paused'].includes(p.state) && !!p.attributes.media_title;
    return html`<div class="idle2">
      <h2>${live ? p.attributes.media_title : !p || ASLEEP.includes(p.state) ? 'The Apple TV is asleep' : 'Nothing picked yet'}</h2>
      <p>${live ? `${p.attributes.app_name || 'Apple TV'}${p.state === 'paused' ? ', paused' : ''}` : 'Pick a movie and it opens on the Apple TV. Or use the remote on its own.'}</p>
      <button class="cta" @click=${() => (this._view = 'movies')}>Browse movies</button>
    </div>`;
  }
  _renderRun(run, p) {
    const awake = !!p && !ASLEEP.includes(p.state) && !GONE.includes(p.state);
    /* Home Assistant names the Apple TV's app only while that app is playing something. A movie's page, a search
       screen or a menu all look the same from here, so "the Apple TV took it" is as much as can be known until
       the movie starts. */
    const seen = awake && isApp(run.service, p.attributes);
    const took = run.sent && !run.fail;
    const playing = seen && p.state === 'playing';
    const paused = seen && p.state === 'paused';
    const inApp = seen || took;
    const stuck = run.sent && !!run.fail;
    const canRemote = !!this._st(this._stg.entities.remote);
    const step = (ok, text) => html`<li class=${ok ? 'ok' : ''}>${ok ? check : dash}${text}</li>`;
    let hint;
    let actions = nothing;
    const said = (t) => String(t || '').replace(/\.+$/, '');
    if (run.where === 'wake') hint = 'The Apple TV did not wake up. Wake it with its own remote and tap Try again. If that keeps happening, Home Assistant has lost touch with the Apple TV: look under Settings, Devices & services, Apple TV.';
    else if (run.gone) hint = `${run.name} is not installed on this Apple TV, so it could not open the movie. Install ${run.name} from the App Store on the Apple TV and sign in, then tap Try again.`;
    else if (run.fail && run.refused) hint = `The Apple TV is awake, but it refused the link to the movie and would not open ${run.name} either. On the link it said: ${said(run.refused)}. On the app it said: ${said(run.fail)}.`;
    else if (run.fail) hint = `The Apple TV would not open ${run.name}. What it said: ${said(run.fail)}.`;
    else if (!run.sent && run.note) hint = run.note;
    else if (!run.sent) hint = run.scene ? `Starting ${run.scene} and waking the Apple TV.` : 'Sending it to the Apple TV.';
    else if (run.paid) hint = `The Apple TV took it. Confirm ${run.kind === 'buy' ? 'the purchase' : 'the rental'}${run.price ? ` of ${money(run.price)}` : ''} on the TV, with the remote. This panel never pays for anything.`;
    else if (playing) hint = `Playing on ${run.name}.`;
    else if (paused) hint = `Paused on ${run.name}.`;
    else if (run.opened && run.refused) hint = `${run.name} was opened, but the Apple TV refused the link to the movie (it said: ${said(run.refused)}). Go to its search with the arrows, then type the title from here.`;
    else if (run.opened) hint = `${run.name} should be open now. Go to its search with the arrows, then type the title from here.`;
    else hint = `The Apple TV took it. If ${run.name} is showing the movie's page, press Play. If it shows something else, open its search with the arrows and type the title from here. This panel can only be sure once the movie is playing.`;

    if (run.sent && (run.fail || (!run.paid && (stuck || (inApp && !playing))))) {
      const free = !run.paid;
      const tryTv = free && run.where !== 'wake' && run.tv && run.how !== 'tv' && run.from !== 'apple' && !SERVICES[run.from].apart;
      actions = html`<div class="wacts">
        ${free && inApp && !run.opened && canRemote ? html`<button class="watch" @click=${() => this._remote('select')}>${icons.play(22)}Press Play</button>` : nothing}
        ${run.fail || (took && !seen) ? html`<button class="key" @click=${() => this._start(this._movieOf(run), run.opt, run.paid, run.paid ? undefined : run.how)}>${run.fail ? 'Try again' : 'Send again'}</button>` : nothing}
        ${free && took && !seen && !run.opened ? html`<button class="key" @click=${() => this._start(this._movieOf(run), run.opt, false, 'open')}>Open ${SERVICES[run.from].name}</button>` : nothing}
        ${tryTv ? html`<button class="key" @click=${() => this._start(this._movieOf(run), run.opt, false, 'tv')}>Open in the ${STORE_NAME} app</button>` : nothing}
        ${free && this._canType() && inApp ? html`<button class="key" @click=${() => this._type(run.title, true)}>Type the title into search</button>` : nothing}
      </div>`;
    }
    return html`<div class="run2">
      <div class="run-art ${run.poster && !this._broken.has(run.id) ? '' : 'bare'}">${run.poster && !this._broken.has(run.id) ? html`<img alt="" src=${run.poster} />` : html`<span>${run.title}</span>`}</div>
      <div class="run-side">
        <div>
          <h2>${run.title}</h2>
          <p class="meta">${run.name} \u00b7 ${run.paid ? `${run.kind === 'buy' ? 'Buy' : 'Rent'}${run.price ? ` ${money(run.price)}` : ''}` : run.kind === 'owned' ? 'You own this' : 'Included, no extra cost'}</p>
          <ul class="wsteps">
            ${run.scene ? step(this._sceneOn({ name: run.scene }), `${run.scene} is on`) : nothing} ${step(awake, 'Apple TV is awake')} ${step(inApp, run.opened ? `${run.name} opened` : `Sent to ${run.name}`)}
            ${run.paid || run.opened ? nothing : step(playing, 'Playing')}
          </ul>
        </div>
        <div>
          <p class="hint2" role="status">${hint}</p>
          ${actions}
          <button class="linkb" @click=${() => (this._run = null)}>Done</button>
        </div>
      </div>
    </div>`;
  }
  _movieOf(run) {
    const F = this._found || { top: [], about: [], cast: [] };
    return [...(this._movies || []), ...F.top, ...F.about, ...(F.cast || [])].find((m) => m.id === run.id) || { id: run.id, title: run.title, poster: run.poster, opts: [run.opt, ...(run.tv ? [{ service: 'apple', type: 'buy', link: run.tv }] : [])] };
  }
}

if (!customElements.get('theater-watch-card')) {
  customElements.define('theater-watch-card', TheaterWatchCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'theater-watch-card', name: 'Theater: Watch', description: 'A wall of movies from your services, and the Apple TV remote.', preview: false });
}
