/* The inputs on the back of the basement audio controller. Every room can listen to any one of them. */
const uniq = (a) => [...new Set(a)];
const listOf = (states, id) => {
  const s = states && states[id];
  const l = s && s.attributes && s.attributes.source_list;
  return Array.isArray(l) ? l.filter((x) => typeof x === 'string' && x) : null;
};

/* What the controller itself calls its inputs, gathered from every room's zone. Empty when it does not say. */
export const reportedInputs = (B, states) => uniq(((B && B.rooms) || []).flatMap((r) => listOf(states, r.zone) || []));

/* The inputs you have named in Settings, in your order. */
export const namedInputs = (B) => ((B && B.inputs) || []).filter((x) => x && x.source);

export const inputName = (B, source) => {
  const hit = namedInputs(B).find((x) => x.source === source);
  return (hit && hit.name) || source || '';
};

/* The inputs one room offers. Named ones if there are any; otherwise everything the zone reports, so it works before any setup. */
export function roomInputs(r, B, states) {
  const named = namedInputs(B);
  const own = listOf(states, r.zone);
  const all = named.length
    ? named.map((x) => ({ source: x.source, name: x.name || x.source }))
    : own
      ? own.map((s) => ({ source: s, name: s }))
      : Object.entries(r.sources || {}).map(([name, source]) => ({ source, name }));
  const skip = r.skip || [];
  return all.filter((x) => !skip.includes(x.source));
}

/* The input the music player is plugged into. Chosen in Settings, or guessed from its name. */
export function musicInput(B, states) {
  if (B && B.musicInput) return B.musicInput;
  const named = namedInputs(B);
  const pool = named.length ? named : reportedInputs(B, states).map((s) => ({ source: s, name: s }));
  const hit = pool.find((x) => /music|sonos/i.test(`${x.name} ${x.source}`));
  if (hit) return hit.source;
  const old = pool.length ? null : ((B && B.rooms) || []).find((r) => r.sources && r.sources.Music);
  return old ? old.sources.Music : '';
}
