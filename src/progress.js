import { html, nothing, svg } from 'lit';

/*
 * Shows a scene's steps as they really happen. Each step is checked against what Home Assistant
 * reports for the device, never against a guess of how long it should take.
 */
const WAIT = 30000; /* how long after the scene script ends a device may still be settling */

const near = (s, pct) => {
  if (!s) return false;
  if (!(pct > 0)) return s.state !== 'on';
  if (s.state !== 'on') return false;
  const b = s.attributes.brightness;
  return b == null || Math.abs((b / 255) * 100 - pct) <= 4;
};

export function startRun(el, s) {
  const v = s.vars;
  const st = (id) => el._st(id);
  const on = (id) => el._isOn(st(id));
  const steps = [];
  const power = (key, name) => {
    const id = v[`${key}_id`];
    const want = v[key];
    const src = key === 'receiver' && want !== 'off' ? v.source : '';
    if (!id || (want === 'leave' && !src)) return null;
    const was = on(id);
    const label = (src && (el._config.sources.find((x) => x.source === src) || {}).name) || src;
    return {
      name,
      ok: () => (want === 'off' ? el._up(st(id)) ? !on(id) : false : on(id) && (!src || st(id).attributes.source === src)),
      doing: () => (want === 'off' ? 'Turning off' : on(id) && src ? 'Switching input' : 'Turning on'),
      done: want === 'off' ? 'Off' : src ? `On, ${label}` : was ? 'On' : 'On, warming up',
    };
  };
  const lights = (v.lights || []).length
    ? {
        name: 'Lights',
        ok: (run) => v.lights.every((l) => {
          const live = l.entity_id.map(st).filter((x) => el._up(x));
          /* Once the script has ended the lights were told. They may already be moving on to follow the movie. */
          return live.length && (run.end || live.every((x) => near(x, l.brightness_pct)));
        }),
        doing: () => 'Setting levels',
        done: 'Set',
      }
    : null;
  const pause = v.player === 'pause' && v.player_id ? { name: 'Player', ok: () => !!st(v.player_id) && st(v.player_id).state !== 'playing', doing: () => 'Pausing', done: 'Paused' } : null;
  const P = power('projector', 'Projector');
  const R = power('receiver', 'Receiver');
  /* Same order as the script in Home Assistant: things switch on first and off last. */
  const early = [v.projector !== 'off' && P, v.receiver !== 'off' && R, pause, lights];
  const late = [v.receiver === 'off' && R, v.projector === 'off' && P];
  [...early, ...late].forEach((x) => x && steps.push(x));
  const sc = st(s.script);
  el._run = { id: s.gen.id, name: s.gen.name, off: !!s.gen.fixed, script: s.script, t0: Date.now(), since: sc && sc.last_updated, steps, line: 'Starting', pct: 4, rows: [] };
  el.requestUpdate();
}

/* Called before every draw (at least once a second): works out where the scene has got to. */
export function stepRun(el) {
  const run = el._run;
  if (!run || !el._hass) return;
  const now = Date.now();
  const sc = el._st(run.script);
  if (sc && sc.state === 'on') run.saw = true;
  else if (!run.end && (run.saw || now - run.t0 > 8000)) run.end = now;
  let busy = false;
  let settled = 0;
  run.rows = run.steps.map((x) => {
    /* The first second belongs to the old state, so nothing is ticked before the scene had a chance to act. */
    if (!x.fin && now - run.t0 > 900 && x.ok(run)) x.fin = 'ok';
    if (!x.fin && run.end && now - run.end > WAIT) x.fin = 'bad';
    if (x.fin) {
      settled++;
      return { name: x.name, kind: x.fin, text: x.fin === 'ok' ? x.done : 'Did not respond' };
    }
    if (busy) return { name: x.name, kind: 'next', text: 'Next' };
    busy = true;
    return { name: x.name, kind: 'now', text: x.doing() };
  });
  const n = run.steps.length;
  const bad = run.rows.some((x) => x.kind === 'bad');
  run.line = settled >= n ? (bad ? 'Partly done' : 'Ready') : `Step ${settled + 1} of ${n}`;
  run.pct = Math.round(((settled + (settled < n ? 0.5 : 0)) / Math.max(1, n)) * 100);
  if (settled >= n && run.end) {
    run.fin = run.fin || now;
    if (now - run.fin > (bad ? 10000 : 3000)) el._run = null;
  }
}

const MARK = {
  ok: svg`<circle cx="12" cy="12" r="11" fill="#eeeae4"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#0a0a0a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  now: svg`<circle cx="12" cy="12" r="10" stroke="rgba(255,184,102,.35)" stroke-width="2"/><path class="spin" d="M12 2a10 10 0 0 1 10 10" stroke="#ffb866" stroke-width="2.4" stroke-linecap="round"/>`,
  next: svg`<circle cx="12" cy="12" r="10" stroke="rgba(238,234,228,.4)" stroke-width="2"/>`,
  bad: svg`<circle cx="12" cy="12" r="10" stroke="#ffb866" stroke-width="2"/><path d="M12 7v6M12 16.5v.1" stroke="#ffb866" stroke-width="2.4" stroke-linecap="round"/>`,
};

export const renderRun = (run) =>
  !run.rows.length
    ? nothing
    : html`<div class="run" role="status" aria-label=${`${run.name}, ${run.line}`}>
        ${run.rows.map((x) => html`<div class=${x.kind}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">${MARK[x.kind]}</svg><span><b>${x.name}</b><small>${x.text}</small></span></div>`)}
      </div>`;
