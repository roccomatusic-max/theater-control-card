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
export const DEFAULT_STYLE = { apple: 'page', disney: 'page', hulu: 'app', peacock: 'page' };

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

/* What Watch should do for one movie: the included service to use, and what it costs on Apple TV if none has it. */
export function plan(movie, watch) {
  const mine = (watch && watch.services) || [];
  const included = [];
  mine.forEach((id) => {
    const o = INCLUDED.map((t) => movie.opts.find((x) => x.service === id && x.type === t)).find(Boolean);
    if (o) included.push(o);
  });
  const store = (type) => movie.opts.find((x) => x.service === 'apple' && x.type === type && x.price) || null;
  const tv = (movie.opts.find((x) => x.service === 'apple' && /tv\.apple\.com/i.test(x.link)) || {}).link || '';
  return { pick: included[0] || null, included, rent: store('rent'), buy: store('buy'), tv };
}

/* The small label on a poster. Included always wins; a price only shows when nothing you have carries the movie. */
export function tagOf(p, showPrices = true) {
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
  limit: "Today's free lookups are used up. Movies already loaded still work, and the rest come back tomorrow.",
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

  async search(title) {
    const r = await this._get('/shows/search/title', { title, country: this.country, show_type: 'movie', series_granularity: 'show' });
    return { movies: (Array.isArray(r) ? r : r.shows || []).map((s) => toMovie(s, this.country)), next: '' };
  }

  async _get(path, query) {
    const qs = Object.keys(query).sort().map((k) => `${k}=${encodeURIComponent(query[k])}`).join('&');
    const id = hash(`${path}?${qs}`);
    const hit = this._read(id);
    if (hit) return hit;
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
    let data;
    try {
      data = await res.json();
    } catch (_) {
      throw new CatalogError('api', SAY.api);
    }
    /* Only what the wall needs is kept, already cut down. */
    const slim = Array.isArray(data) ? data.map((s) => slimShow(s, this.country)) : { ...data, shows: (data.shows || []).map((s) => slimShow(s, this.country)) };
    this._write(id, slim);
    return slim;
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
