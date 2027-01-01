/* Search by actor or director. The movie catalog cannot look a movie up by who is in it, so this asks
   TMDB (themoviedb.org) who a name belongs to and which movies they are best known for. The catalog then
   says where each of those plays. No Home Assistant code here, so it can be tested on its own. */
import { cleanKey, matchScore, shorten } from './catalog.js';

const API = 'https://api.themoviedb.org/3';
const STORE = 'tcc:people:';
const WEEK = 7 * 24 * 3600 * 1000;
const KEEP = 16;
/* How many movies to bring back for a person, and for a studio or a series. Each one is a lookup in the movie catalog. */
export const PEOPLE_MOST = 12;
export const GROUP_MOST = 20;
/* A person or a series counts only when at least two of their movies have been rated by this many people on TMDB.
   It keeps out the unknown namesake: somebody really called Harry Potter, or a series nobody has heard of. */
const KNOWN_VOTES = 300;

/* Words that mean a studio, not a person and not a title. Each is looked up at TMDB by the studio's own name. */
const STUDIOS = [
  [/^(marvel|mcu|marvel studios|marvel cinematic universe)$/, 'Marvel', ['Marvel Studios']],
  [/^(pixar|pixar animation|pixar animation studios)$/, 'Pixar', ['Pixar']],
  [/^(disney|walt disney|walt disney pictures)$/, 'Disney', ['Walt Disney Pictures', 'Walt Disney Animation Studios']],
  [/^(dc|dceu|dc comics|dc universe|dc studios)$/, 'DC', ['DC Studios', 'DC Films', 'DC Entertainment']],
  [/^(dreamworks|dreamworks animation)$/, 'DreamWorks', ['DreamWorks Animation']],
  [/^(ghibli|studio ghibli)$/, 'Studio Ghibli', ['Studio Ghibli']],
  [/^(illumination|illumination entertainment)$/, 'Illumination', ['Illumination']],
  [/^(a24)$/, 'A24', ['A24']],
  [/^(blumhouse|blumhouse productions)$/, 'Blumhouse', ['Blumhouse Productions']],
  [/^(lucasfilm)$/, 'Lucasfilm', ['Lucasfilm Ltd.']],
];
const plainWords = (query) => squash(query).replace(/\s+(movies?|films?)$/, '');
/* The studio a search means, if it is one of the well-known ones. */
export function studioFor(query) {
  const q = plainWords(query);
  const hit = STUDIOS.find(([re]) => re.test(q));
  return hit ? { label: `${hit[1]} movies`, names: hit[2] } : null;
}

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
   has to be one of the person's names. Whether one word really is a name, and not a word from a title that
   somebody also happens to be called, is judged afterwards by nameBlocked. */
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
    /* One word has to be one of the person's names, whole: "hanks", not "han". */
    const whole = squash(p.name).split(' ').includes(words[0]);
    if (words.length === 1 ? !whole || words[0].length < 4 || (fame < 2 && known < 2) : score < 0.82) return;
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
  const sorted = released(list, today).sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0) || (b.popularity || 0) - (a.popularity || 0));
  return { job, known: wellKnown(sorted), films: sorted.slice(0, most).map(film) };
}
const released = (list, today) => {
  const seen = new Set();
  return (list || []).filter((c) => c && c.id && c.title && !c.adult && !c.video && c.release_date && c.release_date <= today && !seen.has(c.id) && seen.add(c.id));
};
const film = (c) => ({ tmdb: c.id, title: c.title, year: Number(String(c.release_date).slice(0, 4)) || 0 });
const wellKnown = (list) => list.filter((c) => (c.vote_count || 0) >= KNOWN_VOTES).length >= 2;

/* Which of TMDB's movie series a search names: "star wars" is the Star Wars Collection. The name has to be the search, or start with it. */
export function pickSeries(query, results) {
  const q = plainWords(query);
  if (q.length < 4) return null;
  let best = null;
  (results || []).slice(0, 10).forEach((c, i) => {
    if (!c || !c.id || !c.name || c.adult) return;
    const score = matchScore(q, String(c.name).replace(/\s+collection$/i, ''));
    if (score < 0.95) return;
    const order = score * 100 - i;
    if (!best || order > best.order) best = { id: c.id, name: c.name, order };
  });
  return best ? { id: best.id, name: best.name } : null;
}
/* A series in the order it came out. */
export function seriesFilms(collection, now = Date.now(), most = GROUP_MOST) {
  const list = released(collection && collection.parts, new Date(now).toISOString().slice(0, 10)).sort((a, b) => (a.release_date < b.release_date ? -1 : 1));
  return { known: wellKnown(list), films: list.slice(0, most).map(film) };
}

const isDoc = (m) => (m.genres || []).some((g) => /documentary/i.test(g));
/* One word that is also somebody's name: "marvel" is Elizabeth Marvel's surname, but nobody typing it means her.
   It counts as a name only when no movie has the word in its title, apart from documentaries and titles that
   spell out the person's whole name. So "hanks" still finds Tom Hanks, and "marvel", "stone" or "king" do not
   turn into a person; those take the full name. */
export function nameBlocked(query, person, ranked) {
  const words = squash(query).split(' ').filter(Boolean);
  if (words.length !== 1) return false;
  const full = squash(person.name);
  return (ranked || []).some(({ m }) => {
    const t = squash(m.title);
    return !isDoc(m) && !t.includes(full) && t.split(' ').some((w) => w.startsWith(words[0]));
  });
}
/* A name typed in full puts the person first, unless a movie is called that too. */
export const nameLeads = (person, ranked) => person.score >= 0.95 && !(ranked || []).some(({ m, score }) => score >= 0.95 && !isDoc(m));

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

  /* What a search names, if anything: a studio, a series of movies, or a person, with the movies that go with it.
     null when the words are none of these. */
  async lookup(query) {
    const q = squash(query);
    const studio = studioFor(query);
    if (!this.on || (!studio && q.length < 4)) return null;
    const hit = this._read(q);
    if (hit !== undefined) return hit;
    let out = null;
    if (studio) out = await this._studio(studio);
    else {
      const [series, person] = await Promise.all([this._series(query), this._person(query, q)]);
      out = series || person;
    }
    this._write(q, out);
    return out;
  }

  async _studio(studio) {
    const ids = [];
    for (const name of studio.names) {
      const list = (await this._get('/search/company', { query: name })).results || [];
      const want = squash(name);
      const hit = list.find((c) => squash(c.name) === want) || list.find((c) => squash(c.name).startsWith(want));
      if (hit) ids.push(hit.id);
    }
    if (!ids.length) return null;
    const today = new Date(this._now()).toISOString().slice(0, 10);
    const r = await this._get('/discover/movie', { with_companies: ids.join('|'), sort_by: 'vote_count.desc', include_adult: 'false', include_video: 'false', 'primary_release_date.lte': today });
    const films = released(r.results, today).slice(0, GROUP_MOST).map(film);
    return films.length ? { kind: 'studio', label: studio.label, films } : null;
  }

  async _series(query) {
    const pick = pickSeries(query, (await this._get('/search/collection', { query: squash(query).replace(/\s+(movies?|films?)$/, ''), include_adult: 'false' })).results);
    if (!pick) return null;
    const { known, films } = seriesFilms(await this._get(`/collection/${pick.id}`, {}), this._now());
    return known && films.length ? { kind: 'series', label: /collection$/i.test(pick.name) ? `The ${pick.name.replace(/^the\s+/i, '')}` : pick.name, films } : null;
  }

  async _person(query, q) {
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
    if (!person) return null;
    const { job, known, films } = pickFilms(person, await this._get(`/person/${person.id}/movie_credits`, {}), this._now());
    return known && films.length ? { kind: 'person', person: { ...person, job }, label: peopleLabel({ ...person, job }), films } : null;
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
