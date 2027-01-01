/*
 * Power switches that answer the finger at once, without claiming more than the device has reported.
 * A tap moves the switch and the row says "Turning on". Only the device's own report turns that into "On".
 * If Home Assistant refuses the command, or the device never gets there, the switch goes back to what is
 * reported and the row says so. Everything else on the screen keeps reading the reported state throughout.
 */
const LIMIT = { projector: 90000, receiver: 30000 }; /* how long a device may take before it counts as not responding */
const ASK = [1500, 4000, 8000, 15000, 30000, 60000]; /* when to ask Home Assistant to read the device again, so a slow poll does not hold the answer up */
const SETTLE = 4000; /* after a change of mind, how long to let the first command play out before believing the report */
const NOTE = 8000; /* how long the row keeps saying what went wrong */
const GUARD = 700; /* a second tap sooner than this is a slip of the finger */

const jobs = (el) => el._power || (el._power = {});
const notes = (el) => el._powerNote || (el._powerNote = {});
const word = (want) => (want ? 'on' : 'off');

function fail(el, key, name, job) {
  delete jobs(el)[key];
  notes(el)[key] = { text: `Did not turn ${word(job.want)}`, until: Date.now() + NOTE };
  el._haptic('failure');
  el._say(`${name} did not turn ${word(job.want)}`, 6000);
  el.requestUpdate();
}

/* A tap on the switch. */
export function powerTap(el, key, name) {
  const id = el._config.entities[key];
  const s = el._st(id);
  if (!s || !el._hass) return;
  const now = Date.now();
  const prev = jobs(el)[key];
  if (prev && now - prev.t0 < GUARD) return;
  const want = prev ? !prev.want : !el._isOn(s);
  const send = () => el._hass.callService('media_player', want ? 'turn_on' : 'turn_off', { entity_id: id });
  delete notes(el)[key];
  if (s.state === 'unavailable') {
    /* Home Assistant cannot reach it, so nothing would come of pretending. Send it anyway in case it has just come back. */
    Promise.resolve().then(send).catch(() => {});
    el._haptic('failure');
    el._say(`${name} is offline`, 6000);
    return;
  }
  el._haptic('medium');
  const job = { want, t0: now, asked: 0, again: !!prev };
  jobs(el)[key] = job;
  Promise.resolve()
    .then(send)
    .catch(() => jobs(el)[key] === job && fail(el, key, name, job));
  el.requestUpdate();
}

/* Called before every draw: settles each waiting switch against what the device reports now. */
export function powerStep(el) {
  const all = jobs(el);
  const now = Date.now();
  Object.keys(all).forEach((key) => {
    const job = all[key];
    const id = el._config.entities[key];
    const s = el._st(id);
    const age = now - job.t0;
    if (!s) return delete all[key];
    if (el._isOn(s) === job.want && !(job.again && age < SETTLE)) return delete all[key];
    if (age > (LIMIT[key] || 30000)) return fail(el, key, key === 'projector' ? 'Projector' : 'Receiver', job);
    if (job.asked < ASK.length && age > ASK[job.asked]) {
      job.asked++;
      Promise.resolve()
        .then(() => el._hass.callService('homeassistant', 'update_entity', { entity_id: id }))
        .catch(() => {});
    }
  });
  const n = notes(el);
  Object.keys(n).forEach((key) => n[key].until < now && delete n[key]);
}

/* A scene is about to set the power itself, so a switch still waiting has nothing left to wait for. */
export function powerClear(el) {
  el._power = {};
  el._powerNote = {};
  el.requestUpdate();
}

/* What the row shows: `on` is what the device reports, `shown` is where the switch sits. */
export function powerView(el, key) {
  const s = el._st(el._config.entities[key]);
  const on = el._isOn(s);
  const job = s ? jobs(el)[key] : null;
  const note = s && !job ? notes(el)[key] : null;
  const text = !s ? 'Not chosen' : job ? `Turning ${word(job.want)}` : note ? note.text : !el._up(s) ? 'Offline' : on ? 'On' : 'Off';
  return { s, on, shown: job ? job.want : on, busy: !!job, bad: !!note, text };
}
