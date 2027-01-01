import { css } from 'lit';

/*
 * Design tokens
 * Two kinds of light run the whole palette, the same two that exist in the room:
 *   lamp   – warm tungsten, used only for the room lights
 *   screen – cool projector white, used only for picture and sound
 * Velvet is the house colour: it marks the scene that is on and the power ring.
 * The ground is true black when the room is dark and warms as the lights come up
 * (--house, 0 to 1), so the panel never out-shines the room it controls.
 */
export const styles = css`
  :host {
    display: block;
    container-type: inline-size;
    container-name: tcc;
    --ink: #eeeae4;
    --ink-2: #c9c3b9;
    --ink-3: #aca69c;
    --rule: rgba(238, 234, 228, 0.1);
    --rule-2: rgba(238, 234, 228, 0.2);
    --key: rgba(238, 234, 228, 0.065);
    --key-2: rgba(238, 234, 228, 0.12);
    --lamp: #ffb866;
    --lamp-rgb: 255, 184, 102;
    --screen: #dde6fa;
    --screen-rgb: 221, 230, 250;
    --velvet: #b0263f;
    --velvet-line: #7c1b2e;
    --velvet-deep: #47101b;
    --display: 'TCC Display', 'Bodoni 72', Didot, 'Times New Roman', serif;
    --sans: 'TCC Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  button {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  button:disabled {
    cursor: default;
  }
  button:focus-visible,
  summary:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }

  .root {
    --house: 0;
    background: #000;
    background: color-mix(in oklab, #1d150d calc(var(--house) * 100%), #000);
    transition: background-color 0.9s ease;
    color: var(--ink);
    font-family: var(--sans);
    font-size: 15px;
    line-height: 1.35;
    -webkit-font-smoothing: antialiased;
    -webkit-user-select: none;
    user-select: none;
    padding: 18px 18px calc(22px + env(safe-area-inset-bottom, 0px));
    display: grid;
    gap: 20px;
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'top' 'stage' 'scenes' 'side' 'equip';
  }

  /* ---------- top bar ---------- */
  .top {
    grid-area: top;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px 16px;
    min-height: 48px;
    flex-wrap: wrap;
  }
  .brand {
    display: flex;
    align-items: baseline;
    gap: 16px;
    min-width: 0;
  }
  h1 {
    margin: 0;
    font-family: var(--display);
    font-weight: 500;
    font-size: 30px;
    line-height: 1;
    letter-spacing: -0.005em;
  }
  .mode {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    color: var(--ink-2);
    white-space: nowrap;
  }
  .mode i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--velvet);
    box-shadow: 0 0 0 3px rgba(176, 38, 63, 0.25);
  }
  .top-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .hint {
    font-size: 15px;
    color: var(--ink-2);
    opacity: 0;
    transition: opacity 0.2s;
    white-space: nowrap;
  }
  .hint.show {
    opacity: 1;
  }
  .clock {
    font-size: 16px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .hold {
    position: relative;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--key);
    color: var(--ink);
    touch-action: none;
  }
  .hold svg.ring {
    position: absolute;
    inset: 0;
    transform: rotate(-90deg);
    pointer-events: none;
  }
  .hold .ring circle {
    fill: none;
    stroke: var(--velvet);
    stroke-width: 3;
    stroke-dasharray: 141.4;
    stroke-dashoffset: 141.4;
    transition: stroke-dashoffset 0.18s ease-out;
  }
  .hold.holding .ring circle {
    stroke-dashoffset: 0;
    transition: stroke-dashoffset var(--hold, 0.9s) linear;
  }
  .hold.holding {
    background: var(--velvet-deep);
  }

  /* ---------- stage ---------- */
  .stage {
    grid-area: stage;
    position: relative;
    overflow: hidden;
    border-radius: 6px;
    background: #090909;
    box-shadow: inset 0 0 0 1px var(--rule);
    padding: 18px 20px 20px;
    display: flex;
    flex-direction: column;
    min-height: 470px;
    isolation: isolate;
  }
  .spill {
    position: absolute;
    inset: -14%;
    z-index: -2;
    background-size: cover;
    background-position: center;
    filter: blur(52px) saturate(1.3);
    opacity: 0;
    transition: opacity 0.8s ease;
  }
  .spill.on {
    opacity: 0.6;
  }
  .scrim {
    position: absolute;
    inset: 0;
    z-index: -1;
    background: rgba(0, 0, 0, 0.5);
  }
  .stage-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 12px;
    min-height: 46px;
  }
  .app {
    font-size: 15px;
    color: var(--ink-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .seg {
    display: inline-grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 2px;
    padding: 3px;
    border-radius: 13px;
    background: var(--key);
  }
  .seg button {
    min-height: 40px;
    padding: 0 16px;
    border-radius: 10px;
    font-size: 14.5px;
    font-weight: 550;
    color: var(--ink-2);
    white-space: nowrap;
    transition: background-color 0.16s, color 0.16s;
  }
  .seg button[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
  }
  .seg button:disabled {
    opacity: 0.45;
  }

  /* The artwork anchors the card: full height on the left, with everything else beside it. */
  .np {
    flex: 1;
    min-height: 0;
    display: flex;
    gap: 26px;
    padding: 14px 0 0;
  }
  .art {
    flex: 0 0 auto;
    align-self: stretch;
    aspect-ratio: var(--ar, 0.667);
    max-width: 48%;
    min-width: 0;
  }
  .art img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
  }
  .np-side {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 14px;
  }
  .np-side .title {
    font-size: clamp(28px, 3.6cqw, 48px);
    -webkit-line-clamp: 4;
  }
  .np-side .ends {
    font-size: 17px;
    color: var(--ink);
  }
  .left {
    margin: 4px 0 0;
    font-size: 15px;
    color: var(--ink-2);
  }
  .np-ctl {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  /* Artwork wider than it is tall sits above the words instead of beside them. */
  .np.wide {
    flex-direction: column;
    gap: 16px;
  }
  .np.wide .art {
    flex: 1 1 0;
    min-height: 0;
    max-width: 100%;
    align-self: flex-start;
  }
  .np.wide .np-side {
    flex: 0 0 auto;
  }
  .np.wide .title {
    -webkit-line-clamp: 2;
    font-size: clamp(26px, 3cqw, 40px);
  }
  .np.bare .np-side {
    justify-content: flex-end;
    gap: 22px;
  }
  .np-text {
    min-width: 0;
  }
  .title {
    margin: 0 0 10px;
    font-family: var(--display);
    font-weight: 500;
    font-size: clamp(30px, 4.3cqw, 54px);
    line-height: 1.03;
    letter-spacing: -0.012em;
    text-wrap: balance;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    padding-bottom: 0.06em;
  }
  .sub {
    margin: 0;
    font-size: 16px;
  }
  .ends {
    margin: 4px 0 0;
    font-size: 15px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }

  .progress {
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-size: 15px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .progress span:last-child {
    text-align: right;
  }
  .scrub {
    grid-column: 1 / -1;
    min-width: 0;
    margin-bottom: -10px;
    --tcs-height: 44px;
    --tcs-edge: var(--screen);
  }
  .bar {
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: rgba(238, 234, 228, 0.18);
    overflow: hidden;
  }
  .bar i {
    display: block;
    height: 100%;
    background: var(--screen);
    border-radius: 2px;
  }
  .transport {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 26px;
    padding-top: 0;
  }
  .np-ctl .transport {
    justify-content: space-between;
    gap: 10px;
    max-width: 320px;
  }
  .np.wide .np-ctl .transport,
  .np.bare .np-ctl .transport {
    max-width: none;
    justify-content: center;
    gap: 26px;
  }
  .round {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--key-2);
    transition: transform 0.12s, background-color 0.16s;
  }
  .round.primary {
    width: 76px;
    height: 76px;
    background: var(--ink);
    color: #0a0a0a;
  }
  .round:active,
  .cta:active,
  .scene:active,
  .key:active,
  .chip:active,
  .step:active {
    transform: scale(0.96);
  }

  .idle {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    padding-bottom: 6px;
  }
  .idle .title {
    margin-bottom: 8px;
  }
  .idle p {
    margin: 0;
    color: var(--ink-2);
    font-size: 16px;
    max-width: 34ch;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }
  .ctas .cta {
    margin-top: 0;
  }
  .cta.quiet {
    background: transparent;
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--rule-2);
  }
  .showline {
    margin-top: 10px !important;
    color: var(--lamp) !important;
  }
  .apps {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
    grid-template-rows: repeat(var(--rows, 3), minmax(76px, 1fr));
    gap: 10px;
    overflow-y: auto;
    padding: 14px 0 4px;
  }
  .apps button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(var(--pic, 44px) * 0.2);
    min-width: 0;
    min-height: 76px;
    height: 100%;
    max-height: 300px;
    align-self: center;
    padding: 8px 10px;
    border-radius: 16px;
    background: rgba(238, 234, 228, 0.1);
    color: var(--ink);
    font-size: var(--type, 15px);
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .apps button img {
    height: var(--pic, 44px);
    max-height: 62%;
    max-width: 78%;
    object-fit: contain;
    border-radius: calc(var(--pic, 44px) * 0.18);
  }
  .apps button svg {
    width: calc(var(--pic, 44px) * 0.7);
    height: calc(var(--pic, 44px) * 0.7);
    opacity: 0.85;
  }
  @media (max-width: 620px) {
    .apps {
      grid-template-columns: repeat(var(--cols-n, 3), minmax(0, 1fr));
      grid-template-rows: repeat(var(--rows-n, 4), minmax(76px, 1fr));
    }
    .apps button img {
      height: calc(var(--pic, 44px) * 0.8);
    }
  }
  .apps button[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
  }
  .showtime {
    display: block;
    width: 100%;
    box-sizing: border-box;
    min-height: 56px;
    margin-top: 6px;
    padding: 0 16px;
    border: 0;
    border-radius: 14px;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 22px;
    color-scheme: dark;
  }
  .cta {
    margin-top: 22px;
    min-height: 54px;
    padding: 0 24px;
    border-radius: 14px;
    background: var(--ink);
    color: #0a0a0a;
    font-size: 16px;
    font-weight: 600;
    transition: transform 0.12s;
  }

  .remote {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 22px;
    padding-top: 8px;
  }
  .pad {
    width: 264px;
    height: 264px;
    border-radius: 50%;
    background: var(--key);
    box-shadow: inset 0 0 0 1px var(--rule);
    display: grid;
    grid-template: repeat(3, 1fr) / repeat(3, 1fr);
  }
  .pad button {
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--ink);
    transition: background-color 0.12s, transform 0.12s;
  }
  .pad button:active {
    background: var(--key-2);
  }
  .pad .select {
    background: var(--ink);
    color: #0a0a0a;
    font-size: 14.5px;
    font-weight: 600;
    margin: 2px;
  }
  .pad .select:active {
    background: var(--ink);
    transform: scale(0.95);
  }
  .remote-keys {
    display: flex;
    gap: 10px;
  }
  .key {
    min-height: 52px;
    min-width: 108px;
    padding: 0 16px;
    border-radius: 14px;
    background: var(--key-2);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 14.5px;
    font-weight: 550;
    transition: transform 0.12s;
  }

  /* ---------- scenes ---------- */
  .scenes {
    grid-area: scenes;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .scene {
    position: relative;
    overflow: hidden;
    min-height: 84px;
    padding: 12px 16px 12px 14px;
    border-radius: 16px;
    background: var(--key);
    display: flex;
    align-items: center;
    gap: 14px;
    text-align: left;
    transition: background-color 0.25s, box-shadow 0.25s, transform 0.12s;
  }
  .scene .ico {
    width: 46px;
    height: 46px;
    flex-shrink: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--key-2);
    transition: background-color 0.25s;
  }
  .scene .txt {
    min-width: 0;
  }
  .scene b {
    display: block;
    font-size: 17px;
    font-weight: 620;
    font-stretch: 92%;
    letter-spacing: 0.002em;
  }
  .scene small {
    display: block;
    margin-top: 2px;
    font-size: 14px;
    line-height: 1.28;
    color: var(--ink-2);
  }
  .scene.on,
  .scene.steps {
    background: var(--key-2);
    box-shadow: inset 0 0 0 1.5px var(--ink);
  }
  .scene.steps {
    box-shadow: inset 0 0 0 1.5px rgba(238, 234, 228, 0.55);
  }
  .scene.on .ico,
  .scene.steps .ico {
    background: var(--ink);
    color: #0a0a0a;
  }
  .scene.on small,
  .scene.steps small {
    color: var(--lamp);
    font-weight: 600;
  }
  .scene.steps::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    height: 4px;
    width: var(--done, 0%);
    background: var(--lamp);
    transition: width 0.5s ease;
  }
  /* What a starting scene has done so far, device by device. */
  .run {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
    gap: 8px 16px;
    align-items: center;
    min-height: 64px;
    padding: 10px 16px;
    border-radius: 16px;
    background: var(--key);
    animation: rise 0.2s ease-out;
  }
  .run div {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .run svg {
    flex-shrink: 0;
  }
  .run b {
    display: block;
    font-size: 15px;
    font-weight: 600;
  }
  .run small {
    display: block;
    font-size: 14px;
    line-height: 1.25;
    color: var(--ink-2);
  }
  .run .now small,
  .run .bad small {
    color: var(--lamp);
  }
  .run .next b {
    color: var(--ink-2);
  }
  .run .spin {
    transform-origin: 12px 12px;
    animation: turn 1.1s linear infinite;
  }
  @keyframes turn {
    to {
      transform: rotate(360deg);
    }
  }
  .scene.running:not(.steps)::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: 36%;
    background: var(--ink);
    animation: sweep 1.15s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  @keyframes sweep {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(380%);
    }
  }

  .scenes {
    position: relative;
  }
  .veil {
    position: fixed;
    inset: 0;
    z-index: 8;
  }
  .preview {
    position: absolute;
    z-index: 9;
    left: 0;
    bottom: calc(100% + 12px);
    width: min(420px, 100%);
    padding: 18px 18px 16px;
    border-radius: 18px;
    background: #171512;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 30px 80px rgba(0, 0, 0, 0.8);
    animation: rise 0.18s ease-out;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .preview-title {
    margin: 0 0 10px;
    font-family: var(--display);
    font-size: 24px;
    font-weight: 500;
    line-height: 1.1;
  }
  .preview ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .preview li {
    padding: 9px 0;
    border-top: 1px solid var(--rule);
    font-size: 15px;
  }
  .preview-none {
    margin: 0;
    color: var(--ink-2);
  }
  .preview-actions {
    display: flex;
    gap: 8px;
    margin-top: 14px;
  }
  .preview-actions .key {
    flex: 1;
    min-width: 0;
  }
  .key.go {
    background: var(--ink);
    color: #0a0a0a;
    flex: 1.6;
  }

  /* ---------- dark-room mode ---------- */
  .dark {
    position: fixed;
    inset: 0;
    z-index: 20;
    background: #000;
    color: #b0382e;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 28px;
    padding: 40px 44px calc(36px + env(safe-area-inset-bottom, 0px));
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.3s ease, visibility 0s linear 0.3s;
  }
  .dark.on {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition: opacity 1.6s ease, visibility 0s;
  }
  .dark p {
    margin: 0;
  }
  .dark-title {
    font-family: var(--display);
    font-weight: 500;
    font-size: clamp(34px, 5.4cqw, 68px);
    line-height: 1.04;
    letter-spacing: -0.012em;
    text-wrap: balance;
    max-width: 16ch;
  }
  .dark-left {
    margin-top: 14px !important;
    font-size: clamp(20px, 2.4cqw, 28px);
    font-variant-numeric: tabular-nums;
  }
  .dark-foot {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    font-size: 18px;
    font-variant-numeric: tabular-nums;
  }

  /* ---------- side: sound + lights ---------- */
  .side {
    grid-area: side;
    display: flex;
    flex-direction: column;
    gap: 18px;
    min-height: 0;
  }
  .rule {
    height: 1px;
    background: var(--rule);
    flex-shrink: 0;
  }
  .label {
    font-size: 16px;
    font-weight: 500;
    color: var(--ink-2);
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .sound {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex-shrink: 0;
  }
  .readout {
    font-size: 15px;
    color: var(--ink);
  }
  .vol-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }
  .num {
    font-family: var(--display);
    font-weight: 500;
    font-size: 68px;
    line-height: 0.82;
    letter-spacing: -0.015em;
    font-variant-numeric: lining-nums;
    padding-bottom: 2px;
  }
  .num.quiet {
    color: var(--ink-3);
  }
  button.num {
    text-align: left;
    touch-action: none;
  }
  .badge {
    font-size: 14px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 7px;
    color: var(--ink-2);
    box-shadow: inset 0 0 0 1px var(--rule-2);
    white-space: nowrap;
    transition: background-color 0.4s, color 0.4s, box-shadow 0.4s;
  }
  .badge.lit {
    background: var(--screen);
    color: #0a0a0a;
    box-shadow: 0 0 18px rgba(var(--screen-rgb), 0.35);
  }
  .usual {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: rgba(238, 234, 228, 0.34);
  }
  .usual::before {
    content: '';
    position: absolute;
    top: 0;
    left: -5px;
    border: 5.5px solid transparent;
    border-top: 7px solid var(--ink);
    border-bottom: 0;
  }
  .toggle {
    width: 52px;
    height: 48px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: var(--key);
    color: var(--ink-2);
    flex-shrink: 0;
    transition: background-color 0.16s, color 0.16s;
  }
  .toggle:disabled {
    opacity: 0.45;
  }
  .toggle.screen[aria-pressed='true'] {
    background: var(--screen);
    color: #0a0a0a;
  }
  .toggle.lamp[aria-pressed='true'] {
    background: rgba(var(--lamp-rgb), 0.2);
    color: var(--lamp);
  }
  .ribbon {
    display: flex;
    gap: 8px;
    align-items: stretch;
  }
  .ribbon theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: 48px;
    --tcs-fill: rgba(var(--screen-rgb), 0.17);
    --tcs-edge: var(--screen);
    --tcs-tick-height: 9px;
  }
  .step {
    width: 52px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: var(--key);
    transition: transform 0.12s;
  }
  .step:disabled {
    opacity: 0.45;
  }
  .sources {
    display: grid;
  }
  .sources button {
    min-height: 42px;
  }

  .lights {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1 0 auto;
  }
  .chips {
    display: flex;
    gap: 6px;
  }
  .chip {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.16s, color 0.16s, box-shadow 0.16s, transform 0.12s;
  }
  .chip[aria-pressed='true'] {
    background: rgba(var(--lamp-rgb), 0.16);
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.7);
    color: var(--lamp);
  }
  .lights-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    min-height: 0;
    flex: 1;
  }
  .plan {
    display: none;
  }
  .bars {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
  }
  .bar-row {
    display: flex;
    gap: 8px;
    align-items: stretch;
    flex: 1;
    min-height: 50px;
    max-height: 62px;
  }
  .bar-row theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: auto;
    --tcs-fill: rgba(var(--lamp-rgb), 0.2);
    --tcs-edge: var(--lamp);
    --tcs-focus: var(--lamp);
  }
  .bar-row .toggle {
    height: auto;
  }
  .bar-label {
    width: 100%;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 0 16px;
    font-size: 15.5px;
    font-weight: 550;
  }
  .bar-label span:last-child {
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--ink-2);
  }
  .bar-label.lit span:last-child {
    color: var(--ink);
  }
  .follow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 48px;
  }
  .follow b,
  .device b {
    display: block;
    font-size: 16px;
    font-weight: 550;
  }
  .follow small,
  .device small {
    display: block;
    font-size: 15px;
    color: var(--ink-2);
  }
  .switch {
    position: relative;
    width: 54px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 16px;
    background: rgba(238, 234, 228, 0.16);
    transition: background-color 0.2s;
  }
  .switch::before {
    content: '';
    position: absolute;
    inset: -8px;
  }
  .switch::after {
    content: '';
    position: absolute;
    top: 3px;
    left: 3px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--ink);
    transition: transform 0.2s cubic-bezier(0.3, 0.7, 0.2, 1), background-color 0.2s;
  }
  .switch[aria-checked='true'] {
    background: var(--on, var(--lamp));
  }
  .switch[aria-checked='true']::after {
    transform: translateX(22px);
    background: #0a0a0a;
  }
  .switch:disabled {
    opacity: 0.4;
  }
  /* Asked for, not yet reported by the device: the knob has moved, the track is only an outline until the device confirms. */
  .switch.pending,
  .switch.pending[aria-checked='true'] {
    background: transparent;
    box-shadow: inset 0 0 0 2px rgba(238, 234, 228, 0.34);
  }
  .switch.pending[aria-checked='true'] {
    box-shadow: inset 0 0 0 2px var(--on, var(--lamp));
  }
  .switch.pending::after,
  .switch.pending[aria-checked='true']::after {
    background: var(--ink);
    animation: waiting 1.1s ease-in-out infinite;
  }
  @keyframes waiting {
    50% {
      opacity: 0.35;
    }
  }

  /* ---------- equipment ---------- */
  .equip {
    grid-area: equip;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 24px;
    border-top: 1px solid var(--rule);
  }
  .device {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 84px;
    --on: var(--screen);
  }
  .device .dico {
    color: var(--ink-2);
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .device.is-on .dico {
    color: var(--ink);
  }
  .device .txt {
    flex: 1;
    min-width: 0;
  }
  .device.busy small,
  .device.bad small {
    color: var(--lamp);
  }

  /* ---------- setup notice ---------- */
  .setup {
    position: relative;
    order: 3;
    flex-basis: 100%;
    font-size: 13.5px;
    color: var(--ink-2);
  }
  .setup summary {
    cursor: pointer;
    list-style: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    padding: 0 14px 0 12px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.5);
    color: var(--lamp);
    font-weight: 500;
  }
  .setup summary::-webkit-details-marker {
    display: none;
  }
  .setup summary::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--lamp);
    flex-shrink: 0;
  }
  .setup-panel {
    margin-top: 10px;
    padding: 14px 16px;
    border-radius: 14px;
    background: #171512;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 24px 60px rgba(0, 0, 0, 0.7);
    -webkit-user-select: text;
    user-select: text;
  }
  .setup-panel p {
    margin: 0 0 8px;
    color: var(--ink);
    line-height: 1.4;
  }
  .setup ul {
    margin: 0;
    padding: 0;
    list-style: none;
    line-height: 1.7;
  }
  .setup code {
    font-family: ui-monospace, Menlo, monospace;
    font-size: 12.5px;
    color: var(--ink-2);
  }

  /* ---------- tablet and up ---------- */
  @container tcc (min-width: 620px) {
    .scenes {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .scene {
      min-height: 92px;
    }
    .preview.at-1 {
      left: calc(50% - min(210px, 50%));
    }
    .preview.at-end {
      left: auto;
      right: 0;
    }
    .lights-body {
      grid-template-columns: 112px minmax(0, 1fr);
    }
    .plan {
      display: block;
      width: 100%;
      height: 100%;
      max-height: 200px;
      align-self: center;
    }
    .root {
      padding-left: 24px;
      padding-right: 24px;
    }
    .stage {
      padding: 20px 26px 22px;
    }
  }

  @container tcc (min-width: 900px) {
    .root {
      height: var(--tcc-h, 100dvh);
      min-height: 640px;
      gap: 18px 30px;
      padding: 18px 26px calc(20px + env(safe-area-inset-bottom, 0px));
      grid-template-columns: minmax(0, 1.32fr) minmax(380px, 1fr);
      grid-template-rows: auto minmax(0, 1fr) auto;
      grid-template-areas: 'top top' 'stage side' 'scenes equip';
    }
    .stage {
      min-height: 0;
    }
    .equip {
      border-top: 0;
      align-items: center;
    }
    .top {
      flex-wrap: nowrap;
    }
    .setup {
      order: 0;
      flex-basis: auto;
      margin-right: auto;
      margin-left: 6px;
    }
    .setup-panel {
      position: absolute;
      z-index: 5;
      top: 100%;
      left: 0;
      width: 400px;
    }
    .device {
      min-height: 92px;
    }
    .scene small {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }
  }

  @container tcc (min-width: 900px) and (max-width: 1099px) {
    .scene .ico {
      display: none;
    }
    .scene {
      padding-left: 16px;
    }
  }

  /* Height tiers, set by the card from the space it actually has. */
  :host([compact]) .root {
    gap: 14px 28px;
    padding-top: 12px;
    padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px));
    min-height: 640px;
  }
  :host([compact]) .stage {
    padding: 14px 22px 16px;
  }
  :host([compact]) .np {
    padding: 10px 0 0;
  }
  :host([compact]) .round.primary {
    width: 68px;
    height: 68px;
  }
  :host([compact]) .side {
    gap: 12px;
  }
  :host([compact]) .sound,
  :host([compact]) .lights {
    gap: 8px;
  }
  :host([compact]) .num {
    font-size: 52px;
  }
  :host([compact]) .ribbon theater-control-slider {
    --tcs-height: 44px;
  }
  :host([compact]) .toggle {
    height: 44px;
  }
  :host([compact]) .bar-row .toggle {
    height: auto;
  }
  :host([compact]) .sources button {
    min-height: 38px;
  }
  :host([compact]) .chip {
    min-height: 40px;
  }
  :host([compact]) .bar-row {
    min-height: 44px;
  }
  :host([compact]) .bars {
    gap: 6px;
  }
  :host([compact]) .follow {
    min-height: 40px;
  }
  :host([compact]) .scene,
  :host([compact]) .device {
    min-height: 78px;
  }
  :host([compact]) .scene .ico {
    width: 42px;
    height: 42px;
  }

  :host([roomy]) .side {
    justify-content: space-between;
  }
  :host([roomy]) .lights {
    flex: 0 1 auto;
    gap: 16px;
  }
  :host([roomy]) .sound {
    gap: 16px;
  }
  :host([roomy]) .num {
    font-size: 88px;
  }
  :host([roomy]) .ribbon theater-control-slider {
    --tcs-height: 58px;
  }
  :host([roomy]) .sources button {
    min-height: 48px;
  }
  :host([roomy]) .bar-row {
    min-height: 66px;
    max-height: 66px;
  }
  :host([roomy]) .bars {
    gap: 10px;
  }
  :host([roomy]) .lights-body {
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 22px;
  }
  :host([roomy]) .plan {
    max-height: 240px;
  }
  :host([roomy]) .follow {
    min-height: 60px;
  }
  :host([roomy]) .scene,
  :host([roomy]) .device {
    min-height: 104px;
  }

  /* On a phone the artwork and title share the first row and the controls take the full width below. */
  @container tcc (max-width: 619px) {
    .np:not(.wide):not(.bare) {
      display: grid;
      grid-template-columns: 46% minmax(0, 1fr);
      align-content: space-between;
      gap: 18px;
    }
    .np:not(.wide):not(.bare) .np-side {
      display: contents;
    }
    .np:not(.wide):not(.bare) .art {
      max-width: none;
      align-self: start;
    }
    .np:not(.wide):not(.bare) .np-ctl {
      grid-column: 1 / -1;
    }
    .np-ctl .transport {
      max-width: none;
      justify-content: center;
      gap: 26px;
    }
    .np.wide .art {
      flex: 0 0 auto;
      width: 100%;
    }
  }

  @container tcc (max-width: 480px) {
    .clock {
      display: none;
    }
    .hint {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::after,
    *::before {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
    }
  }
`;
