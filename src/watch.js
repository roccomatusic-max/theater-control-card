import { saveData } from './base.js';
import { settingsOf, allPlayers } from './settings-model.js';

/* The watch log is rebuilt from Home Assistant's own history, so it is right even if no screen was open.
   History only reaches back about ten days, so what is found is kept here for the long run. */
const day = (sec) => new Date(sec * 1000).toDateString();
export const SHOWN = ['playing', 'paused'];

export function sessions(list, player, now = Date.now() / 1000) {
  const out = {};
  (list || []).forEach((x, i) => {
    const a = x.a || x.attributes || {};
    const s = x.s !== undefined ? x.s : x.state;
    const at = x.lu !== undefined ? x.lu : new Date(x.last_updated).getTime() / 1000;
    const next = list[i + 1];
    const end = next ? (next.lu !== undefined ? next.lu : new Date(next.last_updated).getTime() / 1000) : now;
    const title = a.media_title;
    if (!title || !SHOWN.includes(s)) return;
    const key = `${title}|${day(at)}`;
    const e = out[key] || (out[key] = { t: String(title).slice(0, 80), app: a.app_name || '', n: Math.round(at), d: 0, len: Math.round(a.media_duration || 0), p: player });
    if (s === 'playing') e.d += Math.max(0, Math.min(end - at, 4 * 3600));
    if (a.media_duration && a.media_duration > e.len) e.len = Math.round(a.media_duration);
  });
  return Object.values(out)
    .map((e) => ({ ...e, d: Math.round(e.d) }))
    .filter((e) => e.d >= 300);
}

export async function syncWatch(host) {
  const hass = host._hass;
  if (!hass) return false;
  const st = settingsOf(host._data);
  const players = allPlayers(st).filter((p) => p.entity && hass.states[p.entity]);
  if (!players.length) return false;
  const start = new Date(Date.now() - 10 * 864e5).toISOString();
  let found = [];
  try {
    const r = await hass.callWS({ type: 'history/history_during_period', start_time: start, entity_ids: players.map((p) => p.entity), minimal_response: false, no_attributes: false, significant_changes_only: false });
    players.forEach((p) => (found = found.concat(sessions(r && r[p.entity], p.name))));
  } catch (_) {
    return false;
  }
  const old = (host._data && host._data.watchLog) || [];
  const map = new Map(old.map((e) => [`${e.t}|${day(e.n)}`, e]));
  found.forEach((e) => {
    const k = `${e.t}|${day(e.n)}`;
    const o = map.get(k);
    if (!o || e.d > o.d) map.set(k, o ? { ...o, ...e, n: Math.min(o.n, e.n) } : e);
  });
  const watchLog = [...map.values()].sort((a, b) => b.n - a.n).slice(0, 400);
  if (JSON.stringify(watchLog) === JSON.stringify(old)) return true;
  host._data = { ...(host._data || {}), watchLog };
  await saveData(hass, { watchLog }, host._data);
  return true;
}
export const hours = (sec) => (sec >= 3600 ? `${Math.floor(sec / 3600)} hr ${Math.round((sec % 3600) / 60)} min` : `${Math.round(sec / 60)} min`);
