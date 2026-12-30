import { html, svg, css, nothing } from 'lit';
import { icons } from './icons.js';

/*
 * Movie mode: a stripped-down screen for playback. Cover art, play/pause and power, nothing else
 * unless it is switched on in Settings. It is off until you turn it on, so the Theater tab never
 * changes by itself.
 */
export const MOVIE_DEFAULTS = {
  on: false,
  start: 'auto', // auto | manual
  wait: 5, // seconds of playing before it takes over
  paused: 'stay', // stay | later (back after 2 min) | now
  endBack: true,
  bg: 'color', // black | color | art
  size: 'large', // small | medium | large
  title: false,
  progress: true,
  clock: false,
  fade: 15, // seconds idle before the buttons fade; 0 is never
  power: 'hold', // hold | tap
  powerScene: 'off',
};
export const movieOf = (display) => ({ ...MOVIE_DEFAULTS, ...((display && display.movie) || {}) });

/* Stand-in artwork for the preview in Settings when nothing is playing. */
export const SAMPLE_ART =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0d2a"/><stop offset=".42" stop-color="#2b1e5c"/><stop offset=".66" stop-color="#8f3761"/><stop offset=".8" stop-color="#ef8a4c"/><stop offset=".9" stop-color="#ffd18c"/></linearGradient></defs><rect width="400" height="470" fill="url(#s)"/><circle cx="252" cy="372" r="62" fill="#fff0c9"/><path d="M0 402C80 360 150 350 230 394 290 422 340 382 400 362V600H0Z" fill="#6a2a52"/><path d="M0 442C90 400 170 454 260 430 320 416 360 442 400 428V600H0Z" fill="#3a1a44"/><path d="M0 494C110 452 210 502 400 470V600H0Z" fill="#130a1e"/></svg>'
  );

const grid = (s) =>
  svg`<svg aria-hidden="true" width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4"/></svg>`;

/*
 * Draws the screen. The same drawing is used live on the Theater tab and, scaled down, as the
 * preview in Settings, so what you set up is exactly what you get.
 */
export function renderMovie(v) {
  const M = v.M;
  const frac = Math.max(0, Math.min(1, v.frac || 0));
  const hold = M.power === 'hold';
  const h = v.handlers || {};
  return html`
    <div
      class="mm ${v.on ? 'on' : ''} ${v.preview ? 'preview' : ''} ${v.faded ? 'faded' : ''}"
      data-bg=${M.bg}
      data-size=${M.size}
      aria-hidden=${v.on ? 'false' : 'true'}
      ?inert=${!v.on}
      role=${v.preview ? nothing : 'dialog'}
      aria-label=${v.preview ? nothing : 'Movie mode'}
      @pointerdown=${h.touch}
      @keydown=${h.touch}
    >
      ${M.bg !== 'black' && v.art ? html`<div class="mm-bg" style=${`background-image:url("${v.art}")`}></div><div class="mm-veil"></div>` : nothing}
      ${M.clock && v.clock ? html`<span class="mm-clock">${v.clock}</span>` : nothing}
      <button class="mm-x" aria-label="Back to the full dashboard" @click=${h.exit}>${grid(24)}</button>
      <div class="mm-body">
        <div class="mm-art">
          ${v.art ? html`<img src=${v.art} alt=${v.title ? `Cover art for ${v.title}` : 'Cover art'} />` : html`<div class="mm-noart"><span>${v.title || 'Nothing playing'}</span></div>`}
        </div>
        <div class="mm-ctl">
          ${M.title && v.title
            ? html`<div>
                <p class="mm-title">${v.title}</p>
                ${v.left ? html`<p class="mm-left">${v.left}</p>` : nothing}
              </div>`
            : nothing}
          <div class="mm-btns">
            <div class="mm-play">
              ${M.progress && v.hasLength
                ? svg`<svg class="mm-ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="tr" cx="50" cy="50" r="48.5"/><circle class="pr" cx="50" cy="50" r="48.5" pathLength="100" stroke-dasharray="100" stroke-dashoffset=${(100 - frac * 100).toFixed(2)}/></svg>`
                : nothing}
              <button aria-label=${v.playing ? 'Pause' : 'Play'} @click=${h.toggle}>${v.playing ? icons.pause(36) : icons.play(36)}</button>
            </div>
            <button
              class="mm-pow ${v.holding ? 'holding' : ''}"
              aria-label=${hold ? `${v.powerName}. Press and hold.` : v.powerName}
              @click=${hold ? null : h.power}
              @pointerdown=${hold ? h.holdStart : null}
              @pointerup=${hold ? h.holdEnd : null}
              @pointerleave=${hold ? h.holdEnd : null}
              @pointercancel=${hold ? h.holdEnd : null}
              @keydown=${hold ? h.holdKey : null}
              @keyup=${hold ? h.holdEnd : null}
              @contextmenu=${(e) => e.preventDefault()}
            >
              ${hold ? svg`<svg class="mm-hold" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48.5" pathLength="100"/></svg>` : nothing}
              ${icons.power(28)}
            </button>
          </div>
        </div>
      </div>
      <span class="mm-hint ${v.hint ? 'show' : ''}" role="status">${v.hint || ''}</span>
    </div>
  `;
}

export const movieCss = css`
  .mm {
    position: fixed;
    inset: 0;
    z-index: 20;
    overflow: hidden;
    background: #000;
    color: var(--ink);
    font-family: var(--sans);
    container-type: size;
    container-name: mm;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.3s ease, visibility 0s linear 0.3s;
    --ah: 77cqh;
    --play: max(84px, 12.2cqh);
    --pow: max(60px, 9.2cqh);
    --t1: max(24px, 3.9cqh);
    --t2: max(16px, 2.1cqh);
    --ck: max(18px, 2.7cqh);
    --x: max(46px, 5.8cqh);
    --blur-c: max(70px, 15cqh);
    --blur-a: max(26px, 5cqh);
  }
  .mm.on {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition: opacity 0.9s ease, visibility 0s;
  }
  .mm.preview {
    position: relative;
    inset: auto;
    z-index: 0;
    width: 100%;
    aspect-ratio: 1180 / 820;
    border-radius: 12px;
    opacity: 1;
    visibility: visible;
    transition: none;
    --play: 12.2cqh;
    --pow: 9.2cqh;
    --t1: 3.9cqh;
    --t2: 2.4cqh;
    --ck: 2.7cqh;
    --x: 5.8cqh;
    --blur-c: 15cqh;
    --blur-a: 5cqh;
  }
  .mm[data-size='medium'] {
    --ah: 66cqh;
  }
  .mm[data-size='small'] {
    --ah: 55cqh;
  }
  .mm-bg {
    position: absolute;
    inset: -14%;
    background-size: cover;
    background-position: center;
  }
  .mm[data-bg='color'] .mm-bg {
    filter: blur(var(--blur-c)) saturate(1.5);
    opacity: 0.42;
  }
  .mm[data-bg='art'] .mm-bg {
    filter: blur(var(--blur-a)) saturate(1.15);
    opacity: 0.6;
  }
  .mm-veil {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.62) 100%);
  }
  .mm-body {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8.8cqw;
    padding: 6cqh 6cqw;
  }
  .mm-art {
    flex: none;
    display: flex;
  }
  .mm-art img {
    display: block;
    max-height: var(--ah);
    max-width: 50cqw;
    border-radius: 2.2cqh;
    box-shadow: 0 6cqh 13cqh rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255, 255, 255, 0.1);
  }
  .mm-noart {
    height: var(--ah);
    aspect-ratio: 2 / 3;
    max-width: 50cqw;
    border-radius: 2.2cqh;
    border: 1px solid var(--rule-2);
    display: flex;
    align-items: flex-end;
    padding: 4cqh 3cqw;
    font-family: var(--display);
    font-size: var(--t1);
    line-height: 1.08;
  }
  .mm-ctl {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5.4cqh;
    transition: opacity 0.8s ease;
  }
  .mm p {
    margin: 0;
  }
  .mm-title {
    font-family: var(--display);
    font-weight: 500;
    font-size: var(--t1);
    line-height: 1.08;
    max-width: 30cqw;
    text-wrap: balance;
  }
  .mm-left {
    margin-top: 1.2cqh !important;
    font-size: var(--t2);
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .mm-btns {
    display: flex;
    align-items: center;
    gap: 3.6cqh;
  }
  .mm-play {
    position: relative;
    flex: none;
    width: calc(var(--play) * 1.3);
    height: calc(var(--play) * 1.3);
    display: grid;
    place-items: center;
  }
  .mm-ring,
  .mm-hold {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    pointer-events: none;
  }
  .mm-ring circle,
  .mm-hold circle {
    fill: none;
    stroke-width: 2.2;
  }
  .mm-ring .tr {
    stroke: rgba(238, 234, 228, 0.16);
  }
  .mm-ring .pr {
    stroke: var(--ink);
    stroke-linecap: round;
    transition: stroke-dashoffset 1s linear;
  }
  .mm-play button {
    width: var(--play);
    height: var(--play);
    border-radius: 50%;
    background: var(--ink);
    color: #0a0a0a;
    display: grid;
    place-items: center;
    box-shadow: 0 2cqh 5cqh rgba(0, 0, 0, 0.5);
    position: relative;
    z-index: 1;
  }
  .mm-play button svg {
    width: 36%;
    height: 36%;
  }
  .mm-pow {
    position: relative;
    flex: none;
    width: var(--pow);
    height: var(--pow);
    border-radius: 50%;
    border: 1px solid rgba(238, 234, 228, 0.22);
    background: rgba(238, 234, 228, 0.08);
    display: grid;
    place-items: center;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
  }
  .mm-pow > svg:not(.mm-hold) {
    width: 38%;
    height: 38%;
  }
  .mm-hold circle {
    stroke: var(--velvet);
    stroke-width: 3;
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
  }
  .mm-pow.holding .mm-hold circle {
    stroke-dashoffset: 0;
    transition: stroke-dashoffset var(--hold, 0.9s) linear;
  }
  .mm-x {
    position: absolute;
    z-index: 1;
    top: max(14px, 2.6cqh);
    right: max(14px, 2.2cqw);
    width: var(--x);
    height: var(--x);
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: var(--ink-2);
    transition: opacity 0.8s ease;
  }
  .mm.preview .mm-x {
    top: 2.6cqh;
    right: 2.2cqw;
  }
  .mm-x svg {
    width: 46%;
    height: 46%;
  }
  .mm-clock {
    position: absolute;
    top: 4cqh;
    left: 3.4cqw;
    font-size: var(--ck);
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .mm.faded .mm-ctl,
  .mm.faded .mm-x {
    opacity: 0.2;
    pointer-events: none;
  }
  .mm-hint {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 4cqh;
    text-align: center;
    font-size: var(--t2);
    color: var(--ink-2);
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  .mm-hint.show {
    opacity: 1;
  }
  @container mm (max-aspect-ratio: 1/1) {
    .mm-body {
      flex-direction: column;
      gap: 5cqh;
    }
    .mm-art img {
      max-width: 78cqw;
      max-height: calc(var(--ah) * 0.72);
    }
    .mm-noart {
      height: calc(var(--ah) * 0.72);
      max-width: 78cqw;
    }
    .mm-ctl {
      align-items: center;
    }
    .mm-title {
      max-width: 82cqw;
      text-align: center;
    }
    .mm-left {
      text-align: center;
    }
  }
  .mm-prev {
    padding: 12px 0 14px;
  }
  .mm-off {
    opacity: 0.45;
  }
  @media (prefers-reduced-motion: reduce) {
    .mm,
    .mm.on,
    .mm-ctl,
    .mm-x,
    .mm-ring .pr {
      transition: none;
    }
  }
`;
