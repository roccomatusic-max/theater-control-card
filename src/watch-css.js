import { css } from 'lit';

/* The Watch tab. Everything sits inside .wt so nothing here leaks into the other tabs' shared pieces. */
export const watchCss = css`
  .wt {
    position: relative;
    box-sizing: border-box;
    height: var(--tcc-h, 100vh);
    min-height: 520px;
    padding: 18px 22px calc(16px + env(safe-area-inset-bottom, 0px));
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #000;
    color: var(--ink);
    font-family: var(--sans);
    font-size: 15px;
    line-height: 1.35;
    -webkit-font-smoothing: antialiased;
    -webkit-user-select: none;
    user-select: none;
    overflow: hidden;
  }
  .wt h2 {
    margin: 0;
    font-family: var(--display);
    font-weight: 500;
    font-size: 34px;
    line-height: 1.08;
    letter-spacing: -0.005em;
  }
  .wt p {
    margin: 0;
  }
  .wt .top {
    flex: none;
  }
  .wt .cta {
    margin-top: 0;
  }
  .wt .cta:disabled {
    opacity: 0.4;
  }
  .wt .quiet {
    color: var(--ink-3);
    font-size: 14px;
  }
  .wt .meta {
    color: var(--ink-2);
    font-size: 15.5px;
  }

  /* ---------- filters ---------- */
  .bar1,
  .bar2 {
    flex: none;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .bar1 {
    flex-wrap: wrap;
  }
  .bar2 {
    overflow-x: auto;
    scrollbar-width: none;
    margin: 0 -22px;
    padding: 2px 22px;
  }
  .bar2::-webkit-scrollbar {
    display: none;
  }
  .wt .pill {
    flex: none;
    color: var(--ink-2);
  }
  .wt .pill.on {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
    font-weight: 600;
  }
  .wt .pill:disabled {
    opacity: 0.4;
  }
  .finder {
    flex: 1 1 200px;
    min-width: 160px;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 0 14px;
    border-radius: 13px;
    background: var(--key);
    color: var(--ink-2);
  }
  .finder:focus-within,
  .typebox:focus-within {
    box-shadow: inset 0 0 0 2px var(--screen);
  }
  .finder input,
  .typebox input {
    flex: 1;
    min-width: 0;
    height: 44px;
    border: 0;
    outline: 0;
    background: none;
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    -webkit-user-select: text;
    user-select: text;
    -webkit-appearance: none;
    appearance: none;
  }
  .finder input::placeholder,
  .typebox input::placeholder {
    color: var(--ink-3);
  }
  .finder input::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }
  .wt .note {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 14px 12px 16px;
    border-radius: 14px;
    background: rgba(var(--lamp-rgb), 0.1);
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.35);
    color: var(--ink);
  }

  /* ---------- the wall ---------- */
  .wall {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(138px, 1fr));
    align-content: start;
    gap: 14px;
    margin: 0 -6px;
    padding: 4px 6px 18px;
    scrollbar-width: none;
  }
  .wall::-webkit-scrollbar {
    display: none;
  }
  .pc {
    position: relative;
    display: block;
    width: 100%;
    /* Two wide by three tall. Set with padding, because a grid does not always size its rows from aspect-ratio. */
    height: 0;
    padding: 0 0 150%;
    border-radius: 12px;
    overflow: hidden;
    background: #14120f;
    box-shadow: inset 0 0 0 1px var(--rule);
    text-align: left;
    transition: transform 0.14s;
  }
  .pc:active {
    transform: scale(0.97);
  }
  .pc img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .pc::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 46%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0));
    pointer-events: none;
  }
  .pc.ghost {
    box-shadow: none;
    background: var(--key);
    animation: wt-breathe 1.4s ease-in-out infinite alternate;
  }
  .pc.ghost::after {
    display: none;
  }
  @keyframes wt-breathe {
    from {
      opacity: 0.45;
    }
    to {
      opacity: 1;
    }
  }
  .wpt {
    position: absolute;
    inset: 14px 12px auto 12px;
    font-family: var(--display);
    font-size: 21px;
    line-height: 1.1;
    color: var(--ink);
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
  }
  .wt .tag {
    position: absolute;
    left: 8px;
    bottom: 8px;
    z-index: 1;
    max-width: calc(100% - 16px);
    display: inline-block;
    padding: 4px 9px;
    border-radius: 8px;
    font-size: 12.5px;
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: 0;
    text-transform: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    box-shadow: none;
  }
  .wt .tag.inc {
    background: rgba(12, 12, 12, 0.86);
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--rule-2);
  }
  .wt .tag.pay {
    background: var(--lamp);
    color: #1c1206;
  }
  .wt .tag.own {
    background: var(--screen);
    color: #0a0a0a;
  }
  .wt .tag.none {
    background: rgba(12, 12, 12, 0.86);
    color: var(--ink-3);
    box-shadow: inset 0 0 0 1px var(--rule);
  }
  .wall .grp {
    grid-column: 1 / -1;
    margin: 10px 0 -4px;
    padding-top: 12px;
    border-top: 1px solid var(--rule);
    color: var(--ink-2);
    font-size: 15.5px;
    font-weight: 550;
  }
  .wall .grp:first-child {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }
  .wall .grp.note-line {
    color: var(--ink-3, var(--ink-2));
    font-weight: 400;
    font-size: 14.5px;
  }
  .finder .clr {
    flex: none;
    width: 36px;
    height: 36px;
    margin-right: -8px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--ink-2);
  }
  .finder .clr:active {
    background: var(--key-2);
  }
  .wall .more {
    grid-column: 1 / -1;
    justify-self: center;
    min-height: 48px;
    padding: 0 26px;
    margin-top: 4px;
    border-radius: 14px;
    background: var(--key-2);
    font-weight: 600;
  }
  .wall .more:disabled {
    opacity: 0.5;
  }
  .wall .empty {
    grid-column: 1 / -1;
    padding: 40px 0;
    text-align: center;
    color: var(--ink-2);
    font-size: 17px;
  }
  .legend {
    flex: none;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 8px;
    color: var(--ink-3);
    font-size: 13.5px;
  }
  .legend .tag {
    position: static;
    margin-left: 10px;
  }
  .legend .tag:first-child {
    margin-left: 0;
  }

  /* ---------- first-time setup ---------- */
  .need {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    align-self: center;
    width: 100%;
    max-width: 640px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 14px;
    font-size: 16px;
    color: var(--ink-2);
  }
  .need h2 {
    color: var(--ink);
  }
  .need ol {
    margin: 0;
    padding-left: 22px;
    display: grid;
    gap: 6px;
  }
  .need b {
    color: var(--ink);
    font-weight: 600;
    -webkit-user-select: text;
    user-select: text;
  }
  .keyrow {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .keyrow.again {
    flex: none;
    max-width: 640px;
  }
  .keyrow .field {
    flex: 1;
    min-height: 54px;
  }

  /* ---------- one movie ---------- */
  .dt {
    position: absolute;
    inset: 0;
    z-index: 5;
    background: #000;
    padding: 14px 22px calc(16px + env(safe-area-inset-bottom, 0px));
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: wt-in 0.18s ease-out;
  }
  @keyframes wt-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .dt-top {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .own-btn {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--ink-2);
    transition: transform 0.12s, background-color 0.16s;
  }
  .own-btn:active {
    transform: scale(0.92);
    background: var(--key);
  }
  .own-btn[aria-pressed='true'] {
    color: var(--screen);
  }
  .backb {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    padding: 0 14px 0 8px;
    margin-left: -8px;
    border-radius: 12px;
    color: var(--ink-2);
    font-size: 15.5px;
    font-weight: 550;
  }
  .backb:active {
    background: var(--key);
  }
  .dt-body {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 32px;
  }
  .dt-art,
  .run-art {
    position: relative;
    height: 100%;
    max-height: 560px;
    aspect-ratio: 2 / 3;
    border-radius: 14px;
    overflow: hidden;
    background: #14120f;
    box-shadow: inset 0 0 0 1px var(--rule);
  }
  .dt-art img,
  .run-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .dt-art span,
  .run-art span {
    position: absolute;
    inset: 18px 16px auto;
    font-family: var(--display);
    font-size: 28px;
    line-height: 1.1;
  }
  .dt-side {
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding-bottom: 4px;
  }
  .dt-side::-webkit-scrollbar {
    display: none;
  }
  .dt-side h2 {
    font-size: 44px;
  }
  .wchip {
    display: inline-block;
    padding: 5px 11px;
    border-radius: 9px;
    font-size: 13.5px;
    font-weight: 650;
  }
  .wchip.inc {
    background: var(--key-2);
    color: var(--ink);
  }
  .wchip.pay {
    background: var(--lamp);
    color: #1c1206;
  }
  .wchip.own {
    background: var(--screen);
    color: #0a0a0a;
  }
  .wchip.none {
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
  }
  .over {
    max-width: 62ch;
    color: var(--ink-2);
    font-size: 16px;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .wgo {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 18px;
    margin-top: 6px;
  }
  .watch {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 62px;
    padding: 0 30px 0 24px;
    border-radius: 16px;
    background: var(--ink);
    color: #0a0a0a;
    font-size: 18.5px;
    font-weight: 650;
    transition: transform 0.12s;
  }
  .watch:active,
  .rent:active,
  .buy:active,
  .way:active,
  .wapps button:active,
  .wsq:active {
    transform: scale(0.97);
  }
  .why {
    display: grid;
    gap: 1px;
    font-size: 14px;
    color: var(--ink-3);
  }
  .why b {
    color: var(--ink);
    font-size: 15.5px;
    font-weight: 600;
  }
  .ways {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    color: var(--ink-2);
    font-size: 15px;
    font-weight: 550;
    text-decoration: underline;
    text-decoration-color: var(--rule-2);
    text-underline-offset: 4px;
  }
  .waylist {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .way,
  .rent,
  .buy {
    display: grid;
    gap: 1px;
    text-align: left;
    min-height: 56px;
    padding: 8px 18px;
    border-radius: 14px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    transition: transform 0.12s;
  }
  .way b,
  .rent b,
  .buy b {
    font-size: 15.5px;
    font-weight: 600;
  }
  .way span,
  .rent span,
  .buy span {
    font-size: 13.5px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .wpay {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .rent,
  .buy {
    min-height: 66px;
    min-width: 170px;
    padding: 10px 22px;
  }
  .rent {
    background: var(--lamp);
    color: #1c1206;
    box-shadow: none;
  }
  .rent b,
  .buy b {
    font-size: 19px;
    font-weight: 650;
  }
  .rent span {
    color: rgba(28, 18, 6, 0.78);
  }
  .dt-foot {
    margin-top: auto;
    align-self: stretch;
    display: grid;
    gap: 8px;
    padding-top: 12px;
  }
  .dt-foot .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    max-width: 520px;
    padding: 12px 14px 12px 16px;
    border-radius: 14px;
    background: var(--key);
  }
  .dt-foot .row span {
    display: grid;
    gap: 1px;
  }
  .dt-foot .row b {
    font-weight: 600;
  }
  .dt-foot .row small {
    font-size: 13.5px;
    color: var(--ink-2);
  }

  /* ---------- remote ---------- */
  .rm {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 340px;
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: 'now ctl' 'apps ctl';
    gap: 14px 26px;
  }
  .wnow {
    grid-area: now;
    min-height: 0;
    border-radius: 18px;
    background: #0b0a09;
    box-shadow: inset 0 0 0 1px var(--rule);
    padding: 18px;
    overflow: hidden;
  }
  .idle2 {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 12px;
    padding: 0 10px;
    color: var(--ink-2);
    font-size: 16px;
  }
  .idle2 h2 {
    color: var(--ink);
  }
  .run2 {
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 22px;
  }
  .run-art {
    max-height: 380px;
  }
  .run-side {
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 14px;
  }
  .run-side::-webkit-scrollbar {
    display: none;
  }
  .wsteps {
    list-style: none;
    margin: 14px 0 0;
    padding: 0;
    display: grid;
    gap: 7px;
    color: var(--ink-3);
    font-size: 15.5px;
  }
  .wsteps li {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .wsteps li.ok {
    color: var(--ink);
  }
  .hint2 {
    font-size: 16px;
    color: var(--ink);
    max-width: 52ch;
  }
  .wacts {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
  }
  .wacts .watch {
    min-height: 52px;
    padding: 0 22px 0 18px;
    font-size: 16px;
    border-radius: 14px;
  }
  .wacts .key {
    min-width: 0;
  }
  .linkb {
    min-height: 44px;
    margin-top: 6px;
    color: var(--ink-2);
    font-size: 15px;
    font-weight: 550;
    text-decoration: underline;
    text-decoration-color: var(--rule-2);
    text-underline-offset: 4px;
  }
  .wapps {
    grid-area: apps;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  .wapps button {
    display: grid;
    gap: 1px;
    text-align: left;
    min-height: 60px;
    padding: 9px 16px;
    border-radius: 14px;
    background: var(--key);
    transition: transform 0.12s;
  }
  .wapps button b {
    font-size: 15.5px;
    font-weight: 600;
  }
  .wapps button span {
    font-size: 13px;
    color: var(--ink-3);
  }
  .wapps button[aria-pressed='true'] {
    box-shadow: inset 0 0 0 1.5px var(--screen);
  }
  .wapps button[aria-pressed='true'] span {
    color: var(--screen);
  }
  .wctl {
    grid-area: ctl;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }
  .wctl::-webkit-scrollbar {
    display: none;
  }
  .wctl .pad {
    flex: none;
    width: 252px;
    height: 252px;
  }
  .keys3 {
    align-self: stretch;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .keys3 .key {
    min-width: 0;
    padding: 0 8px;
  }
  .pad-none {
    text-align: center;
    padding: 30px 10px;
  }
  .type {
    align-self: stretch;
    display: grid;
    gap: 6px;
    font-size: 13.5px;
    color: var(--ink-2);
  }
  .typebox {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 14px;
    border-radius: 13px;
    background: var(--key);
  }
  .wvol {
    align-self: stretch;
    display: grid;
    gap: 6px;
  }
  .wvol-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 13.5px;
    color: var(--ink-2);
  }
  .wvol-head b {
    color: var(--ink);
    font-size: 16px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .wvol-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .wsq {
    flex: none;
    width: 52px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    background: var(--key-2);
    transition: transform 0.12s;
  }
  .vbar {
    flex: 1;
    height: 8px;
    border-radius: 4px;
    background: var(--key-2);
    overflow: hidden;
  }
  .vbar i {
    display: block;
    height: 100%;
    border-radius: 4px;
    background: var(--screen);
    transition: width 0.18s;
  }

  /* ---------- short iPads and phones ---------- */
  :host([compact]) .wctl .pad {
    width: 216px;
    height: 216px;
  }
  :host([compact]) .wctl {
    gap: 10px;
    justify-content: flex-start;
  }
  :host([compact]) .dt-side h2 {
    font-size: 36px;
  }
  @container tcc (max-width: 860px) {
    .wt {
      height: auto;
      min-height: var(--tcc-h, 100vh);
      overflow: visible;
      padding: 16px 14px 24px;
    }
    .bar2 {
      margin: 0 -14px;
      padding: 2px 14px;
    }
    .wall {
      overflow: visible;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      gap: 10px;
    }
    .bar1 .seg {
      width: 100%;
      display: flex;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .bar1 .seg::-webkit-scrollbar {
      display: none;
    }
    .bar1 .seg button {
      flex: 1 0 auto;
      padding: 0 11px;
      font-size: 13px;
      white-space: nowrap;
    }
    .rm {
      display: flex;
      flex-direction: column;
    }
    .wctl {
      overflow: visible;
    }
    .run-art {
      height: 210px;
    }
    .dt {
      position: fixed;
      overflow-y: auto;
      padding: 12px 14px 24px;
    }
    .dt-body {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .dt-art {
      flex: none;
      height: 260px;
      align-self: flex-start;
    }
    .dt-side {
      overflow: visible;
    }
    .dt-side h2 {
      font-size: 32px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pc.ghost,
    .dt {
      animation: none;
    }
  }
`;
