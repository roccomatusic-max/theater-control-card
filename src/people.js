/* Search by actor or director. The movie catalog cannot look a movie up by who is in it, so this asks
   TMDB (themoviedb.org) who a name belongs to and which movies they are best known for. The catalog then
   says where each of those plays. No Home Assistant code here, so it can be tested on its own. */
import { cleanKey, matchScore, shorten } from './catalog.js';

const API = 'https://api.themoviedb.org/3';
const STORE = 'tcc:people:';
const WEEK = 7 * 24 * 3600 * 1000;
const KEEP = 16;
/* How many movies to bring back for a person. Each one is a lookup in the movie catalog. */
export const PEOPLE_MOST = 12;

export class PeopleError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
const SAY = {
  key: 'TMDB did not accept the key. Copy it again from your TMDB account, under Settings, API.',
  limit: 'TMDB is asking for a pause. Try again in a moment.',
  net: 'TMDB could not be reached. Check the internet connection, and any content blocker in this browser.',
  api: 'TMDB answered with an error.',
};

/* TMDB hands out two things that both work: a long "API Read Access Token", sent as a header, and a short
   "API Key", which TMDB only takes in the address. Either can be pasted. */
export const cleanPeopleKey = (key) => cleanKey(String(key || '').replace(/^\s*(authorization\s*:\s*)?bearer\s+/i, ''));
const isToken = (key) => key.length > 60 || /^eyJ/.test(key);

const browserStore = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch (_) {
    return null;
  }
};
const squash = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, ' ').trim();

/* Which of TMDB's answers, if any, is the person meant. A full name has to be close. One word alone ("hanks")
   has to open one of the person's names, and the person has to be well known, so that an ordinary word such
   as "dark" does not turn into somebody's name. */
export function pickPerson(query, results) {
  const words = squash(query).split(' ').filter(Boolean);
  if (!words.length) return null;
  let best = null;
  (results || []).slice(0, 8).forEach((p, i) => {
    if (!p || p.adult || !p.name || !p.id) return;
    const job = p.known_for_department === 'Directing' ? 'director' : p.known_for_department === 'Acting' ? 'cast' : '';
    if (!job) return;
    const score = matchScore(query, p.name);
    const fame = Number(p.popularity) || 0;
    const known = Array.isArray(p.known_for) ? p.known_for.length : 0;
    if (words.length === 1 ? score < 0.9 || words[0].length < 4 || (fame < 2 && known < 2) : score < 0.82) return;
    /* TMDB lists the best known first, so an earlier place breaks a tie. */
    const order = score * 100 - i * 1.5 + Math.min(fame, 20) * 0.2;
    if (!best || order > best.order) best = { id: p.id, name: p.name, job, score, order };
  });
  return best ? { id: best.id, name: best.name, job: best.job, score: best.score } : null;
}

/* A person's movies, the ones most people have seen first. Appearances as themselves and unreleased movies are left out. */
export function pickFilms(person, credits, now = Date.now(), most = PEOPLE_MOST) {
  const today = new Date(now).toISOString().slice(0, 10);
  const cast = ((credits && credits.cast) || []).filter((c) => !/^\s*(self|himself|herself|themselves)\b|archive footage|\(voice\) \(uncredited\)|uncredited/i.test(c.character || ''));
  const directed = ((credits && credits.crew) || []).filter((c) => c.job === 'Director');
  let list = person.job === 'director' ? directed : cast;
  let job = person.job;
  if (!list.length) {
    list = person.job === 'director' ? cast : directed;
    job = person.job === 'director' ? 'cast' : 'director';
  }
  const seen = new Set();
  const films = list
    .filter((c) => c && c.id && c.title && !c.adult && !c.video && c.release_date && c.release_date <= today && !seen.has(c.id) && seen.add(c.id))
    .sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0) || (b.popularity || 0) - (a.popularity || 0))
    .slice(0, most)
    .map((c) => ({ tmdb: c.id, title: c.title, year: Number(String(c.release_date).slice(0, 4)) || 0 }));
  return { job, films };
}

export const peopleLabel = (p) => (p.job === 'director' ? `Directed by ${p.name}` : `With ${p.name}`);

export class People {
  constructor(key, { fetcher, storage, now } = {}) {
    this.key = cleanPeopleKey(key);
    this._fetch = fetcher || ((...a) => fetch(...a));
    this._store = storage === undefined ? browserStore() : storage;
    this._now = now || (() => Date.now());
    this._mem = new Map();
  }
  get on() {
    return !!this.key;
  }

  /* The person a search means and their best-known movies, or null when the words are not a name. */
  async lookup(query) {
    const q = squash(query);
    if (!this.on || q.length < 4) return null;
    const hit = this._read(q);
    if (hit !== undefined) return hit;
    const ask = async (words) => pickPerson(query, (await this._get('/search/person', { query: words, include_adult: 'false' })).results);
    let person = await ask(q);
    if (!person && q.includes(' ')) {
      /* A slip in the name. Ask again with the words cut short, then without the longest word, which is the likeliest
         to be misspelled. Every answer is still judged against the whole name as typed. */
      const words = q.split(' ');
      const longest = [...words].sort((a, b) => b.length - a.length)[0];
      const rest = words.filter((w) => w !== longest).join(' ');
      const tries = [shorten(query)[0], rest.length >= 3 ? rest : ''].filter((v, i, all) => v && v !== q && all.indexOf(v) === i);
      for (const t of tries) {
        person = await ask(t);
        if (person) break;
      }
    }
    let out = null;
    if (person) {
      const { job, films } = pickFilms(person, await this._get(`/person/${person.id}/movie_credits`, {}), this._now());
      if (films.length) out = { person: { ...person, job }, label: peopleLabel({ ...person, job }), films };
    }
    this._write(q, out);
    return out;
  }

  /* For the Check button in Settings. */
  async check() {
    await this._get('/search/person', { query: 'tom hanks', include_adult: 'false' });
    return true;
  }

  async _get(path, query) {
    const token = isToken(this.key);
    const all = token ? query : { ...query, api_key: this.key };
    const qs = Object.keys(all).sort().map((k) => `${k}=${encodeURIComponent(all[k])}`).join('&');
    let res;
    try {
      res = await this._fetch(`${API}${path}${qs ? `?${qs}` : ''}`, token ? { headers: { Authorization: `Bearer ${this.key}`, Accept: 'application/json' } } : {});
    } catch (e) {
      const why = e && e.message ? ` The browser said: ${String(e.message).slice(0, 140)}.` : '';
      throw new PeopleError('net', `${SAY.net}${why}`);
    }
    if (res.status === 401 || res.status === 403) throw new PeopleError('key', SAY.key);
    if (res.status === 429) throw new PeopleError('limit', SAY.limit);
    if (!res.ok) throw new PeopleError('api', SAY.api);
    try {
      return (await res.json()) || {};
    } catch (_) {
      throw new PeopleError('api', SAY.api);
    }
  }

  /* undefined means not remembered; null is a remembered "nobody by that name". */
  _read(q) {
    const m = this._mem.get(q);
    if (m && this._now() - m.t < WEEK) return m.v;
    if (!this._store) return undefined;
    try {
      const s = JSON.parse(this._store.getItem(STORE + q));
      if (s && this._now() - s.t < WEEK) {
        this._mem.set(q, s);
        return s.v;
      }
    } catch (_) {}
    return undefined;
  }
  _write(q, v) {
    const entry = { t: this._now(), v };
    this._mem.set(q, entry);
    if (!this._store) return;
    try {
      const mine = [];
      for (let i = 0; i < this._store.length; i++) {
        const k = this._store.key(i);
        if (k && k.startsWith(STORE)) {
          let t = 0;
          try {
            t = JSON.parse(this._store.getItem(k)).t || 0;
          } catch (_) {}
          mine.push([k, t]);
        }
      }
      mine.sort((a, b) => b[1] - a[1]).slice(KEEP - 1).forEach(([k]) => this._store.removeItem(k));
      this._store.setItem(STORE + q, JSON.stringify(entry));
    } catch (_) {}
  }
}
