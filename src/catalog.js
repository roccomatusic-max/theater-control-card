/* Where the movie wall gets its movies. One catalog service (Movie of the Night's Streaming Availability API)
   knows the posters, which services carry a movie, a link to it on each, and Apple's rent and buy prices.
   Nothing here talks to Home Assistant, so it can be tested alone. */

const DIRECT = 'https://api.movieofthenight.com/v4';
const RAPID_HOST = 'streaming-availability.p.rapidapi.com';
const HALF_DAY = 12 * 3600 * 1000;
const STORE = 'tcc:watch:';
const KEEP = 24;

/* The services the wall understands. `app` is how each shows up in the Apple TV's app list and as the running app. */
export const SERVICES = {
  apple: { name: 'Apple TV+', app: /^(apple )?tv(\+)?$/i, id: /TVWatchList|com\.apple\.tv\b/i },
  disney: { name: 'Disney+', app: /disney/i, id: /disney/i },
  hulu: { name: 'Hulu', app: /hulu/i, id: /hulu/i },
  peacock: { name: 'Peacock', app: /peacock/i, id: /peacock/i },
  /* Netflix keeps out of the Apple TV app, so a Netflix movie cannot be handed over through it. */
  netflix: { name: 'Netflix', app: /netflix/i, id: /netflix/i, apart: true },
};
export const SERVICE_IDS = Object.keys(SERVICES);
export const STORE_NAME = 'Apple TV';

export const GENRES = [
  ['', 'Popular'],
  ['new', 'New'],
  ['action', 'Action'],
  ['comedy', 'Comedy'],
  ['family', 'Family'],
  ['drama', 'Drama'],
  ['scifi', 'Sci-fi'],
  ['thriller', 'Thriller'],
  ['horror', 'Horror'],
  ['animation', 'Animation'],
  ['documentary', 'Documentary'],
];

/* How a movie is handed to each app. Apps differ, and they change, so every one can be switched in Settings. */
export const STYLES = [
  ['page', 'Movie link'],
  ['video', 'Play link'],
  ['app', 'App link'],
  ['tv', 'Apple TV app'],
  ['open', 'Just open the app'],
];
export const STYLE_HELP = {
  page: "The link to the movie's page, as the catalog lists it",
  video: 'The link that starts the movie, where the catalog has one',
  app: "The same movie, written the way the app's own links are",
  tv: 'Opens the movie in the Apple TV app, which hands it to the service',
  open: 'Opens the app and leaves finding the movie to you',
};
/* Netflix stopped opening movies from a link in 2025, so it starts out by opening the app; the other styles are there to try. */
export const DEFAULT_STYLE = { apple: 'page', disney: 'page', hulu: 'app', peacock: 'page', netflix: 'open' };

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const INCLUDED = ['subscription', 'free'];
const QUALITY = { uhd: 3, qhd: 2, hd: 1, sd: 0 };

export const money = (p) => {
  if (!p) return '';
  const n = Number(p.amount);
  if ((p.currency || 'USD') === 'USD' && Number.isFinite(n)) return `$${n.toFixed(2)}`;
  return p.formatted || (Number.isFinite(n) ? `${n.toFixed(2)} ${p.currency || ''}`.trim() : '');
};

/* One catalog entry, cut down to what the wall uses, so a day of browsing fits in the browser's storage. */
export function toMovie(show, country = 'us') {
  const raw = ((show && show.streamingOptions) || {})[country] || [];
  const best = new Map();
  raw.forEach((o) => {
    const service = o.service && o.service.id;
    if (!service || !o.type || o.type === 'addon') return;
    const opt = { service, type: o.type, link: o.link || '', video: o.videoLink || '', q: QUALITY[o.quality] || 0 };
    if (o.price) opt.price = { amount: Number(o.price.amount), currency: o.price.currency || 'USD', formatted: o.price.formatted || '' };
    if (o.expiresOn) opt.leaves = o.expiresOn;
    const key = `${service}.${o.type}`;
    const old = best.get(key);
    /* Several entries for one service differ only by picture quality. The Apple TV plays the sharpest, so that is the price shown; the cheaper of two equals wins. */
    const better = !old || opt.q > old.q || (opt.q === old.q && !!opt.price && !!old.price && opt.price.amount < old.price.amount);
    if (better) best.set(key, opt);
  });
  const img = (show.imageSet && show.imageSet.verticalPoster) || {};
  return {
    id: String(show.id || show.imdbId || show.title),
    title: show.title || show.originalTitle || 'Untitled',
    year: show.releaseYear || 0,
    runtime: show.runtime || 0,
    rating: show.rating || 0,
    overview: String(show.overview || '').slice(0, 420),
    genres: (show.genres || []).map((g) => g.name).slice(0, 3),
    poster: img.w360 || img.w240 || img.w480 || '',
    big: img.w600 || img.w480 || img.w720 || img.w360 || '',
    opts: [...best.values()].map(({ q, ...o }) => o),
  };
}

/* ---------- movies you own ---------- */
/* Two spellings of one title should meet: case, accents, punctuation, "(Extended Edition)" and a leading "The" are set aside. */
export const titleKey = (t) =>
  String(t || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^(the|a|an) (?=\S)/, '');
/* A pasted list: one title a line, with an optional year, as in "Dune (2021)". */
export function parseOwned(text) {
  const out = [];
  const seen = new Set();
  String(text || '')
    .split(/\r?\n/)
    .forEach((line) => {
      let t = line.replace(/^\s*(?:[-*\u2022]|\d+[.)])\s+/, '').trim();
      let y = 0;
      /* Only a year set apart counts, in brackets or after a comma, so "Blade Runner 2049" keeps its name. */
      const m = t.match(/^(.*?)\s*(?:[([]((?:19|20)\d{2})[)\]]|[,\t]\s*((?:19|20)\d{2}))$/);
      if (m && titleKey(m[1])) {
        t = m[1].trim();
        y = Number(m[2] || m[3]);
      }
      t = t.slice(0, 120);
      const k = titleKey(t);
      if (!k || seen.has(`${k}|${y}`)) return;
      seen.add(`${k}|${y}`);
      out.push(y ? { t, y } : { t });
    });
  return out;
}
const OWN = new WeakMap();
const ownIndex = (list) => {
  if (!Array.isArray(list) || !list.length) return null;
  let ix = OWN.get(list);
  if (!ix) {
    ix = { ids: new Set(), titles: new Map() };
    list.forEach((e) => {
      if (!e) return;
      if (e.id) ix.ids.add(String(e.id));
      const k = titleKey(e.t);
      if (k) ix.titles.set(k, [...(ix.titles.get(k) || []), e.y || 0]);
    });
    OWN.set(list, ix);
  }
  return ix;
};
const ownMatch = (e, movie) => (!!e.id && String(e.id) === movie.id) || (titleKey(e.t) === titleKey(movie.title) && (!e.y || !movie.year || Math.abs(e.y - movie.year) <= 1));
export function isOwned(movie, list) {
  const ix = ownIndex(list);
  if (!ix) return false;
  if (ix.ids.has(movie.id)) return true;
  const years = ix.titles.get(titleKey(movie.title));
  return !!years && years.some((y) => !y || !movie.year || Math.abs(y - movie.year) <= 1);
}
/* Mark or unmark one movie. Unmarking also drops a pasted line that named it. */
export const toggleOwned = (list, movie) => {
  const cur = Array.isArray(list) ? list : [];
  return isOwned(movie, cur) ? cur.filter((e) => e && !ownMatch(e, movie)) : [...cur, { id: movie.id, t: movie.title, ...(movie.year ? { y: movie.year } : {}) }];
};
/* Join a pasted list to what is already marked, without doubles. */
export const addOwned = (list, more) => {
  const cur = Array.isArray(list) ? list : [];
  const have = new Set(cur.map((e) => `${titleKey(e.t)}|${e.y || 0}`));
  return [...cur, ...more.filter((e) => !have.has(`${titleKey(e.t)}|${e.y || 0}`))].slice(0, 3000);
};

/* What Watch should do for one movie: the included service to use, and what it costs on Apple TV if none has it. */
export function plan(movie, watch) {
  const mine = (watch && watch.services) || [];
  const included = [];
  mine.forEach((id) => {
    const o = INCLUDED.map((t) => movie.opts.find((x) => x.service === id && x.type === t)).find(Boolean);
    if (o) included.push(o);
  });
  const store = (type) => movie.opts.find((x) => x.service === 'apple' && x.type === type && x.price) || null;
  /* Apple's own page for the movie. The one it is sold from comes first, since that is the copy a buyer owns. */
  const apple = ['buy', 'rent', 'subscription', 'free'].map((t) => movie.opts.find((x) => x.service === 'apple' && x.type === t && /tv\.apple\.com/i.test(x.link))).find(Boolean);
  const tv = (apple || {}).link || '';
  const own = isOwned(movie, watch && watch.owned) ? { service: 'apple', type: 'owned', link: tv, video: '' } : null;
  return { pick: included[0] || null, included, rent: store('rent'), buy: store('buy'), tv, own };
}

/* The small label on a poster. Owned wins, then included; a price only shows when nothing you have carries the movie. */
export function tagOf(p, showPrices = true) {
  if (p.own) return { kind: 'own', text: 'Owned', say: `You own this on ${STORE_NAME}` };
  if (p.pick) return { kind: 'inc', text: SERVICES[p.pick.service].name, say: `Included with ${SERVICES[p.pick.service].name}` };
  if (showPrices && p.rent) return { kind: 'pay', text: `Rent ${money(p.rent.price)}`, say: `Rent for ${money(p.rent.price)} on ${STORE_NAME}` };
  if (showPrices && p.buy) return { kind: 'pay', text: `Buy ${money(p.buy.price)}`, say: `Buy for ${money(p.buy.price)} on ${STORE_NAME}` };
  if (p.rent || p.buy) return { kind: 'pay', text: 'Costs extra', say: `Costs extra on ${STORE_NAME}` };
  return { kind: 'none', text: 'Not on yours', say: 'Not on your services' };
}

/* The address sent to the Apple TV for one way of watching. An empty answer means: just open the app. */
export function linkFor(opt, style, tvLink = '') {
  if (!opt || style === 'open') return '';
  if (style === 'tv') return tvLink || '';
  const page = opt.link || opt.video || '';
  if (style === 'video') return opt.video || page;
  if (style === 'app' && opt.service === 'netflix') {
    const n = (`${opt.video || ''} ${page}`.match(/netflix\.com\/(?:title|watch)\/(\d+)/) || [])[1];
    return n ? `nflx://www.netflix.com/title/${n}` : page;
  }
  if (style === 'app') {
    const id = ((opt.video || '').match(UUID) || page.match(UUID) || [])[0];
    if (!id) return page;
    if (opt.service === 'hulu') return `hulu://watch/${id}`;
    if (opt.service === 'peacock') return `https://www.peacocktv.com/deeplink?deeplinkData=${encodeURIComponent(JSON.stringify({ pvid: id, type: 'PROGRAMME', action: 'PLAY' }))}`;
    if (opt.service === 'disney') return `https://www.disneyplus.com/browse/entity-${id}`;
  }
  return page;
}

/* Find an app by service in the Apple TV's own list of apps. */
export const appFor = (service, list) => {
  const s = SERVICES[service];
  return (s && (list || []).find((a) => s.app.test(String(a).trim()))) || '';
};
/* Is this service the app that is on screen right now? */
export const isApp = (service, attrs) => {
  const s = SERVICES[service];
  if (!s || !attrs) return false;
  return (!!attrs.app_id && s.id.test(attrs.app_id)) || (!!attrs.app_name && s.app.test(String(attrs.app_name).trim()));
};

export class CatalogError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
const SAY = {
  key: 'The catalog did not accept the key. Copy the whole key and paste it again.',
  limit: "The catalog says this key's lookups are used up for now. Movies already loaded still work.",
  net: 'The movie catalog could not be reached. Check the internet connection, and any content blocker in this browser, then try again.',
  api: 'The movie catalog answered with an error.',
};

const isRapid = (key) => /msh[0-9a-z]+jsn/i.test(key);
/* A pasted key often carries things that are not part of it: a label in front, quotes, a line break, or a character
   that cannot be seen. A browser refuses to send any of those, so they are taken off before the key is kept or used. */
export const cleanKey = (key) =>
  String(key || '')
    .replace(/^[\s"'`\u2018-\u201f]*(x-(rapid)?api-key|api[ _-]?key|key)\s*[:=]\s*/i, '')
    .replace(/[^\x21-\x7e]/g, '')
    .replace(/^["'`]+|["'`]+$/g, '');
const hash = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};

/* Some browsers refuse storage outright, in private tabs or inside a frame. The wall then simply remembers less. */
const browserStore = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch (_) {
    return null;
  }
};

export class Catalog {
  constructor(key, { country = 'us', fetcher, storage, now } = {}) {
    this.key = cleanKey(key);
    this.country = country;
    this._fetch = fetcher || ((...a) => fetch(...a));
    this._store = storage === undefined ? browserStore() : storage;
    this._now = now || (() => Date.now());
    this._mem = new Map();
  }

  /* The services to ask for. Yours, and Apple's rent and buy shelves unless only free movies are wanted. */
  catalogs({ services, only, free }) {
    const mine = (only ? [only] : services || []).filter((s) => SERVICES[s]);
    const out = mine.flatMap((s) => (s === 'peacock' ? ['peacock.subscription', 'peacock.free'] : [`${s}.subscription`]));
    if (!only && !free) out.push('apple.rent', 'apple.buy');
    return out;
  }

  async browse({ services, only = '', free = false, genre = '', cursor = '' } = {}) {
    const q = { country: this.country, show_type: 'movie', series_granularity: 'show', catalogs: this.catalogs({ services, only, free }).join(','), order_by: 'popularity_1month', order_direction: 'desc' };
    if (!q.catalogs) return { movies: [], next: '' };
    if (genre === 'new') q.year_min = new Date(this._now()).getFullYear() - 1;
    else if (genre) q.genres = genre;
    if (cursor) q.cursor = cursor;
    const r = await this._get('/shows/search/filters', q);
    return { movies: (r.shows || []).map((s) => toMovie(s, this.country)), next: r.hasMore && r.nextCursor ? r.nextCursor : '' };
  }

  /* Movies matching a kind, a span of years and words from the story, best known first. */
  async about({ services, genres = [], keyword = '', from = 0, to = 0 } = {}) {
    const q = { country: this.country, show_type: 'movie', series_granularity: 'show', catalogs: this.catalogs({ services }).join(','), order_by: 'popularity_alltime', order_direction: 'desc' };
    if (!q.catalogs) return { movies: [], next: '' };
    if (genres.length) {
      q.genres = genres.join(',');
      q.genres_relation = 'and';
    }
    if (keyword) q.keyword = keyword;
    if (from) q.year_min = from;
    if (to) q.year_max = to;
    const r = await this._get('/shows/search/filters', q);
    return { movies: (r.shows || []).map((s) => toMovie(s, this.country)), next: '' };
  }

  /* Every movie this device has already loaded, for answers that show before the catalog replies. */
  known() {
    if (!this._warm && this._store) {
      this._warm = true;
      try {
        for (let i = 0; i < this._store.length; i++) {
          const k = this._store.key(i);
          if (k && k.startsWith(STORE) && !this._mem.has(k.slice(STORE.length))) {
            const e = JSON.parse(this._store.getItem(k));
            if (e && e.v) this._mem.set(k.slice(STORE.length), e);
          }
        }
      } catch (_) {}
    }
    const seen = new Map();
    this._mem.forEach((e) => {
      const list = Array.isArray(e.v) ? e.v : (e.v && e.v.shows) || [];
      list.forEach((s) => {
        if (s && s.id != null && !seen.has(String(s.id))) seen.set(String(s.id), toMovie(s, this.country));
      });
    });
    return [...seen.values()];
  }

  async search(title) {
    const r = await this._get('/shows/search/title', { title, country: this.country, show_type: 'movie', series_granularity: 'show' });
    return { movies: (Array.isArray(r) ? r : r.shows || []).map((s) => toMovie(s, this.country)), next: '' };
  }

  /* Where each of a list of movies plays, given their TMDB numbers, in the same order. A movie the catalog does not
     have is left out. They are asked for a few at a time and handed to onPart as they arrive. */
  async byTmdb(ids, onPart) {
    const want = (ids || []).map(String).filter(Boolean);
    if (!want.length) return [];
    const id = hash(`tmdb:${this.country}:${want.join(',')}`);
    const hit = this._read(id);
    if (hit) return hit.map((s) => toMovie(s, this.country));
    const got = [];
    let failed = null;
    for (let i = 0; i < want.length; i += 4) {
      const part = await Promise.all(
        want.slice(i, i + 4).map((n) =>
          this._ask(`/shows/movie/${encodeURIComponent(n)}`, `country=${encodeURIComponent(this.country)}&series_granularity=show`).then(
            (s) => (s && s.id != null && s.title ? slimShow(s, this.country) : null),
            (e) => {
              if (e.code !== 'api') failed = e;
              return null;
            }
          )
        )
      );
      got.push(...part.filter(Boolean));
      if (failed) break;
      if (onPart) onPart(got.map((s) => toMovie(s, this.country)));
    }
    /* A list cut short by trouble is not remembered, so the next try asks again. */
    if (failed && !got.length) throw failed;
    if (!failed) this._write(id, got);
    return got.map((s) => toMovie(s, this.country));
  }

  async _get(path, query) {
    const qs = Object.keys(query).sort().map((k) => `${k}=${encodeURIComponent(query[k])}`).join('&');
    const id = hash(`${path}?${qs}`);
    const hit = this._read(id);
    if (hit) return hit;
    const data = await this._ask(path, qs);
    /* Only what the wall needs is kept, already cut down. */
    const slim = Array.isArray(data) ? data.map((s) => slimShow(s, this.country)) : { ...data, shows: (data.shows || []).map((s) => slimShow(s, this.country)) };
    this._write(id, slim);
    return slim;
  }

  /* One request to the catalog, with its troubles put into plain words. Nothing is remembered here. */
  async _ask(path, qs) {
    if (!this.key) throw new CatalogError('key', SAY.key);
    const rapid = isRapid(this.key);
    const url = `${rapid ? `https://${RAPID_HOST}` : DIRECT}${path}?${qs}`;
    const headers = rapid ? { 'X-RapidAPI-Key': this.key, 'X-RapidAPI-Host': RAPID_HOST } : { 'X-API-Key': this.key };
    let res;
    try {
      res = await this._fetch(url, { headers });
    } catch (e) {
      /* The browser's own words go along, so a report of this message says what really stopped it. */
      const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
      const why = offline ? 'This device is offline.' : e && e.message ? `The browser said: ${String(e.message).slice(0, 140)}.` : '';
      throw new CatalogError('net', `${SAY.net}${why ? ` ${why}` : ''}`);
    }
    if (res.status === 401 || res.status === 403) throw new CatalogError('key', SAY.key);
    if (res.status === 429) throw new CatalogError('limit', SAY.limit);
    if (!res.ok) {
      let more = '';
      try {
        more = ((await res.json()) || {}).message || '';
      } catch (_) {}
      throw new CatalogError('api', more ? `${SAY.api} It said: ${String(more).slice(0, 120)}` : SAY.api);
    }
    try {
      return await res.json();
    } catch (_) {
      throw new CatalogError('api', SAY.api);
    }
  }

  _read(id) {
    const m = this._mem.get(id);
    if (m && this._now() - m.t < HALF_DAY) return m.v;
    if (!this._store) return null;
    try {
      const s = JSON.parse(this._store.getItem(STORE + id));
      if (s && this._now() - s.t < HALF_DAY) {
        this._mem.set(id, s);
        return s.v;
      }
    } catch (_) {}
    return null;
  }
  _write(id, v) {
    const entry = { t: this._now(), v };
    this._mem.set(id, entry);
    if (!this._store) return;
    const put = () => this._store.setItem(STORE + id, JSON.stringify(entry));
    try {
      this._prune(KEEP);
      put();
    } catch (_) {
      /* Storage is full: drop the old pages and try once more. */
      try {
        this._prune(4);
        put();
      } catch (__) {}
    }
  }
  _prune(keep) {
    const s = this._store;
    const mine = [];
    for (let i = 0; i < s.length; i++) {
      const k = s.key(i);
      if (k && k.startsWith(STORE)) {
        let t = 0;
        try {
          t = JSON.parse(s.getItem(k)).t || 0;
        } catch (_) {}
        mine.push([k, t]);
      }
    }
    mine.sort((a, b) => b[1] - a[1]).slice(keep - 1).forEach(([k]) => s.removeItem(k));
  }
  /* Forget everything loaded, for the Refresh button. */
  clear() {
    this._mem.clear();
    if (this._store) {
      try {
        this._prune(1);
        for (let i = this._store.length - 1; i >= 0; i--) {
          const k = this._store.key(i);
          if (k && k.startsWith(STORE)) this._store.removeItem(k);
        }
      } catch (_) {}
    }
  }
}

/* A show as stored: the same shape the service sends, minus everything the wall never reads. */
function slimShow(s, country) {
  const opts = ((s.streamingOptions || {})[country] || []).map((o) => ({ service: { id: o.service && o.service.id }, type: o.type, link: o.link, videoLink: o.videoLink, quality: o.quality, price: o.price, expiresOn: o.expiresOn }));
  const p = (s.imageSet && s.imageSet.verticalPoster) || {};
  return { id: s.id, imdbId: s.imdbId, title: s.title, releaseYear: s.releaseYear, runtime: s.runtime, rating: s.rating, overview: String(s.overview || '').slice(0, 420), genres: (s.genres || []).slice(0, 3), imageSet: { verticalPoster: { w360: p.w360, w600: p.w600 || p.w480 } }, streamingOptions: { [country]: opts } };
}

/* ---------- search that copes with how people really type ---------- */
/* How far apart two words are: each wrong, missing, extra or swapped letter counts one. */
function distance(a, b) {
  a = a.slice(0, 40);
  b = b.slice(0, 40);
  if (a === b) return 0;
  if (!a.length || !b.length) return a.length + b.length;
  let prev2 = null;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      row.push(v);
    }
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}
const alike = (a, b) => 1 - distance(a, b) / Math.max(a.length, b.length);

/* How well a title answers what was typed, from 0 to 1. Whole titles, beginnings, "spiderman" for "Spider-Man"
   and a letter or two wrong all count, in that order. */
export function matchScore(query, title) {
  const q = titleKey(query);
  const t = titleKey(title);
  if (!q || !t) return 0;
  if (q === t) return 1;
  const qs = q.replace(/ /g, '');
  const ts = t.replace(/ /g, '');
  if (qs === ts) return 0.98;
  if (t.startsWith(q)) return 0.95;
  if (` ${t}`.includes(` ${q}`)) return 0.9;
  if (ts.startsWith(qs) && qs.length >= 3) return 0.88;
  const qw = q.split(' ');
  const left = t.split(' ');
  const words = left.length;
  let sum = 0;
  let weak = false;
  qw.forEach((a, i) => {
    let best = 0;
    let at = -1;
    left.forEach((b, j) => {
      let s = alike(a, b);
      if (a.length >= 2 && b.startsWith(a)) s = Math.max(s, 0.96);
      /* The last word may still be half typed. */
      else if (i === qw.length - 1 && a.length >= 3 && b.length > a.length) s = Math.max(s, alike(a, b.slice(0, a.length)) * 0.9);
      if (s > best) {
        best = s;
        at = j;
      }
    });
    if (at >= 0) left.splice(at, 1);
    if (best < 0.55) weak = true;
    sum += best;
  });
  let score = (sum / qw.length) * (0.8 + 0.2 * Math.min(1, qw.length / words));
  if (weak) score *= 0.5;
  if (qs.length >= 4) score = Math.max(score, alike(qs, ts) * 0.97, ts.length > qs.length ? alike(qs, ts.slice(0, qs.length)) * 0.86 : 0);
  return Math.min(0.94, score);
}

/* The best answers first: the closest title, then the better-liked movie, then what you can watch without paying.
   Many movies share a title, and the one people mean is nearly always the best liked. */
export function rankTitles(query, movies, watch, floor = 0.5) {
  const seen = new Set();
  const out = [];
  (movies || []).forEach((m) => {
    if (!m || seen.has(m.id)) return;
    seen.add(m.id);
    const score = matchScore(query, m.title);
    if (score < floor) return;
    const p = plan(m, watch);
    const reach = p.own || p.pick ? 2 : p.rent || p.buy ? 1 : 0;
    out.push({ m, score, reach, literal: literal(query, m.title), order: score * 1000 + (m.rating || 0) * 1.2 + reach * 10 + (m.poster ? 6 : 0) });
  });
  return out.sort((a, b) => b.order - a.order);
}

/* Does the title really have the words in it, each at the start of one of its words? "marvel" is in Captain Marvel
   and The Marvels, and only resembles Marley & Me. */
function literal(query, title) {
  const q = titleKey(query).split(' ').filter(Boolean);
  const t = titleKey(title).split(' ').filter(Boolean);
  if (!q.length || !t.length) return false;
  return q.every((w) => t.some((x) => x.startsWith(w))) || t.join('').startsWith(q.join(''));
}

/* What is worth showing from a ranked list. Once some title really has the words in it, look-alikes that only
   resemble them are dropped: "marvel" shows Captain Marvel, not Marley & Me. (A misspelling has no such title, so
   its best guesses all stay.) A movie that cannot be watched on anything you have is shown only when it is the very
   title that was typed, and then after the ones you can watch unless it is a well-liked movie; at most four of them. */
export function tidy(ranked) {
  const list = ranked || [];
  if (!list.length) return list;
  const best = Math.max(...list.map((r) => r.score));
  /* Among guesses, the ones far behind the best guess are not worth showing either. */
  const close = list.some((r) => r.literal) ? list.filter((r) => r.literal || r.score >= 0.95) : list.filter((r) => r.score >= best - 0.2);
  const can = close.filter((r) => r.reach > 0 || (r.score >= 0.98 && (r.m.rating || 0) >= 70));
  const cannot = close.filter((r) => r.reach === 0 && r.score >= 0.98 && (r.m.rating || 0) < 70).slice(0, 4);
  return can.length || cannot.length ? [...can, ...cannot] : close;
}

/* How close a title has to be before it is shown. When the words plainly describe a kind of movie ("scary 80s"),
   only a near-exact title counts, so loose look-alikes do not sit above the movies that were asked for. */
export const titleFloor = (intent) => (intent && !intent.plain ? 0.85 : 0.5);
/* Whether a thin title search is worth asking again with shorter words: not when the words describe a kind of movie. */
export const worthRetry = (intent) => !(intent && !intent.plain);

/* When a search comes back thin, the same words cut short. The start of a word is usually typed right,
   and the catalog finds titles from their beginnings. */
export function shorten(query) {
  const words = titleKey(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  const cut = (w) => (w.length >= 5 ? w.slice(0, Math.max(4, Math.ceil(w.length * 0.55))) : w);
  const longest = [...words].sort((a, b) => b.length - a.length)[0];
  /* The last try is three letters, for a slip near the start of the word. */
  const out = [words.map(cut).join(' '), cut(longest), longest.length >= 6 ? longest.slice(0, 3) : '', words.length > 1 ? cut(words[0]) : ''];
  const same = titleKey(query);
  return [...new Set(out)].filter((v) => v && v.length >= 3 && v !== same).slice(0, 3);
}

const KINDS = [
  ['comedy', 'Comedy', /^(funny|comedy|comedies|comedic|hilarious|laugh|laughs|silly)$/],
  ['horror', 'Horror', /^(scary|horror|spooky|creepy|frightening|slasher)$/],
  ['family', 'Family', /^(family|kids|kid|children|childrens|child)$/],
  ['animation', 'Animation', /^(animated|animation|cartoon|cartoons|anime|pixar)$/],
  ['romance', 'Romance', /^(romance|romantic|romcom|love)$/],
  ['action', 'Action', /^(action|fights|fighting|explosions)$/],
  ['thriller', 'Thriller', /^(thriller|thrillers|suspense|suspenseful|tense)$/],
  ['scifi', 'Sci-fi', /^(scifi|sci|futuristic)$/],
  ['documentary', 'Documentary', /^(documentary|documentaries|doc|docs)$/],
  ['western', 'Western', /^(western|westerns|cowboy|cowboys)$/],
  ['war', 'War', /^(war|wartime)$/],
  ['crime', 'Crime', /^(crime|mob|mafia|gangster|gangsters)$/],
  ['fantasy', 'Fantasy', /^(fantasy|magical)$/],
  ['mystery', 'Mystery', /^(mystery|whodunit|whodunnit|detective)$/],
  ['music', 'Music', /^(musical|musicals|concert)$/],
  ['history', 'History', /^(history|historical)$/],
  ['drama', 'Drama', /^(drama|dramas|dramatic|emotional|sad)$/],
  ['adventure', 'Adventure', /^(adventure|adventures)$/],
];
const FILLER = /^(a|an|the|movie|movies|film|films|flick|flicks|about|with|that|where|one|ones|some|something|anything|like|for|and|or|of|in|on|to|from|is|are|it|its|has|have|good|great|best|really|very|show|me|find|watch|want|we|i|us|need|kind|type|sort|old|older)$/;

/* What someone may mean when they do not know the title: a kind of movie, a decade, and words from the story. */
export function readIntent(query, now = Date.now()) {
  const raw = String(query || '').toLowerCase().replace(/sci[\s-]?fi|science fiction/g, 'scifi').replace(/rom[\s-]?com/g, 'romcom');
  const year = new Date(now).getFullYear();
  const kinds = [];
  const keep = [];
  let from = 0;
  let to = 0;
  raw.split(/[^a-z0-9']+/).filter(Boolean).forEach((w) => {
    const decade = w.match(/^(?:(19|20)(\d)0|(\d)0)'?s$/);
    const kind = KINDS.find(([, , re]) => re.test(w));
    if (decade) {
      const start = decade[1] ? Number(`${decade[1]}${decade[2]}0`) : Number(decade[3]) * 10 + (Number(decade[3]) <= 2 ? 2000 : 1900);
      from = start;
      to = start + 9;
    } else if (/^(19[3-9]\d|20[0-4]\d)$/.test(w) && Number(w) <= year + 1) {
      from = Number(w);
      to = Number(w);
    } else if (/^(new|newest|recent|latest)$/.test(w)) {
      from = year - 1;
      to = 0;
    } else if (/^(classic|classics)$/.test(w)) {
      to = 1985;
    } else if (kind) {
      if (!kinds.includes(kind)) kinds.push(kind);
    } else if (!FILLER.test(w)) keep.push(w);
  });
  const keyword = keep.join(' ').replace(/'/g, '').trim();
  if (!kinds.length && !from && !to && keyword.length < 3) return null;
  const when = from && to && from === to ? `from ${from}` : from && to ? `from the ${from}s` : from ? 'new' : to ? 'classics' : '';
  const label = [kinds.map((k) => k[1]).join(' and '), when, keyword ? `about "${keyword}"` : ''].filter(Boolean).join(', ');
  return { genres: kinds.map((k) => k[0]), keyword, from, to, label: label[0].toUpperCase() + label.slice(1), plain: !kinds.length && !from && !to };
}
