import { css } from 'lit';

/* Shared pieces for the Lighting and Basement tabs, on top of the home screen's tokens. */
export const extra = css`
  .root.tab {
    grid-template-areas: 'top' 'a' 'b';
    position: relative;
  }
  .sub {
    font-size: 15px;
    color: var(--ink-2);
    margin: 0;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 15px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 15px;
    font-weight: 500;
    white-space: nowrap;
    transition: transform 0.12s, background-color 0.16s;
  }
  .pill:active,
  .look:active,
  .swatch:active,
  .act:active {
    transform: scale(0.97);
  }
  .pill.solid {
    box-shadow: none;
    background: var(--key);
    font-weight: 550;
    min-height: 48px;
    padding: 0 18px;
  }
  .pill.solid[aria-pressed='true'] {
    background: var(--screen);
    color: #0a0a0a;
  }
  .hintline {
    color: var(--ink-3);
    font-weight: 400;
    margin-left: 8px;
  }
  .panel {
    position: relative;
    border-radius: 6px;
    background: #090909;
    box-shadow: inset 0 0 0 1px var(--rule);
    overflow: hidden;
  }
  .col {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
  }
  .sheet {
    position: absolute;
    z-index: 12;
    padding: 18px;
    border-radius: 18px;
    background: #171512;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 30px 80px rgba(0, 0, 0, 0.85);
    animation: rise 0.18s ease-out;
  }
  .sheet-title {
    margin: 0 0 12px;
    font-family: var(--display);
    font-size: 24px;
    font-weight: 500;
    line-height: 1.1;
  }
  .veil2 {
    position: fixed;
    inset: 0;
    z-index: 11;
    background: rgba(0, 0, 0, 0.45);
  }
  .field {
    width: 100%;
    min-height: 48px;
    padding: 0 14px;
    border-radius: 12px;
    border: 0;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    -webkit-user-select: text;
    user-select: text;
  }
  .field:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  .btnrow {
    display: flex;
    gap: 8px;
    margin-top: 14px;
  }
  .btnrow .key {
    flex: 1;
    min-width: 0;
  }
  .key.danger {
    color: #ff8f86;
    background: none;
    box-shadow: inset 0 0 0 1px rgba(255, 143, 134, 0.45);
  }
  .toast {
    position: fixed;
    left: 50%;
    bottom: calc(22px + env(safe-area-inset-bottom, 0px));
    z-index: 30;
    transform: translate(-50%, 16px);
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: min(560px, calc(100% - 32px));
    padding: 12px 14px 12px 18px;
    border-radius: 14px;
    background: #24211e;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 20px 60px rgba(0, 0, 0, 0.8);
    font-size: 14.5px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
  }
  .toast.show {
    opacity: 1;
    transform: translate(-50%, 0);
    pointer-events: auto;
  }
  .toast button {
    min-height: 36px;
    padding: 0 14px;
    border-radius: 10px;
    background: var(--ink);
    color: #0a0a0a;
    font-weight: 600;
    white-space: nowrap;
  }
  .stepper {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .stepper button {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: var(--key-2);
    display: grid;
    place-items: center;
  }
  .stepper b {
    min-width: 64px;
    text-align: center;
    font-size: 16px;
    font-weight: 550;
    font-variant-numeric: tabular-nums;
  }
  .setrow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 56px;
    border-top: 1px solid var(--rule);
  }
  .setrow:first-of-type {
    border-top: 0;
  }

  /* ---------- lighting ---------- */
  .plan-wrap {
    grid-area: a;
    padding: 12px;
    min-height: 480px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-radius: 18px;
  }
  .plan-wrap svg {
    flex: 1;
    min-height: 0;
    width: 100%;
    max-height: 640px;
    margin: auto;
    cursor: pointer;
    touch-action: pan-y;
  }
  .selbar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    height: 60px;
    box-sizing: border-box;
    padding: 0 8px 0 16px;
    border-radius: 14px;
    background: var(--key-2);
  }
  .selbar.tip {
    background: none;
    justify-content: center;
    text-align: center;
    color: var(--ink-2);
    font-size: 15px;
    line-height: 1.25;
    padding: 0 12px;
  }
  .selbar b {
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
  }
  .selbar theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: 44px;
    --tcs-radius: 11px;
    --tcs-track: rgba(0, 0, 0, 0.45);
    --tcs-fill: rgba(var(--lamp-rgb), 0.24);
    --tcs-edge: var(--lamp);
    --tcs-focus: var(--lamp);
  }
  .selbar .pill {
    min-height: 44px;
  }
  .plan-strip {
    display: none;
  }
  .lt-tabs {
    display: none;
    flex-shrink: 0;
    padding: 4px;
    border-radius: 14px;
  }
  .lt-side .lt-tabs button {
    min-height: 46px;
    border-radius: 11px;
    font-size: 16px;
  }
  .sec {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 0;
  }
  .sec + .sec {
    margin-top: 8px;
  }
  .sec .head {
    min-height: 42px;
    flex-wrap: wrap;
  }
  .lt-side {
    grid-area: b;
  }
  .looks {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .look {
    position: relative;
    text-align: left;
    border-radius: 14px;
    background: var(--key);
    padding: 9px 16px;
    min-height: 64px;
    touch-action: manipulation;
    transition: transform 0.12s, background-color 0.2s, box-shadow 0.2s;
  }
  .look b {
    display: block;
    font-size: 17px;
    font-weight: 620;
    font-stretch: 92%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .look small {
    display: block;
    font-size: 14px;
    color: var(--ink-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .look[aria-pressed='true'] {
    background: rgba(var(--lamp-rgb), 0.16);
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.7);
  }
  .look[aria-pressed='true'] b {
    color: var(--lamp);
  }
  .lrow {
    display: flex;
    gap: 8px;
    align-items: stretch;
    height: 56px;
    flex-shrink: 0;
  }
  .lrow .bar-label {
    font-size: 17px;
  }
  .lrow .toggle {
    width: 56px;
  }
  .lrow theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: 100%;
    --tcs-fill: rgba(var(--lamp-rgb), 0.2);
    --tcs-edge: var(--lamp);
    --tcs-focus: var(--lamp);
  }
  .lrow .toggle {
    height: auto;
  }
  .lt-side .seg button {
    min-height: 40px;
  }
  .lt-side .seg.mini button {
    min-height: 36px;
    font-size: 14px;
    padding: 0 12px;
  }
  .swatches {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .swatch {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 0 14px;
    border-radius: 14px;
    background: var(--key);
    font-size: 15.5px;
    font-weight: 550;
    text-align: left;
    transition: transform 0.12s, box-shadow 0.16s;
  }
  .swatch i {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    flex-shrink: 0;
  }
  .swatch span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .swatch[aria-pressed='true'] {
    box-shadow: inset 0 0 0 1.5px var(--ink);
  }
  .cp {
    left: 0;
    right: 0;
    bottom: 150px;
    display: flex;
    gap: 22px;
  }
  .wheel {
    position: relative;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    flex-shrink: 0;
    touch-action: none;
    cursor: crosshair;
    background: radial-gradient(circle, #fff 0, rgba(255, 255, 255, 0) 55%),
      conic-gradient(from 90deg, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%));
  }
  .wheel i {
    position: absolute;
    width: 26px;
    height: 26px;
    margin: -13px 0 0 -13px;
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
    pointer-events: none;
  }
  .deep {
    display: flex;
    gap: 8px;
  }
  .deep button {
    flex: 1;
    height: 38px;
    min-width: 0;
    border: 0;
    border-radius: 10px;
    cursor: pointer;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
  }
  .deep button[aria-pressed='true'] {
    box-shadow: inset 0 0 0 2px #fff;
  }
  .deep button:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  .cpr {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
  }
  .cpr small {
    display: block;
    font-size: 12.5px;
    color: var(--ink-2);
    margin-bottom: 5px;
  }
  .grad theater-control-slider {
    --tcs-height: 28px;
    --tcs-radius: 14px;
    --tcs-fill: transparent;
    --tcs-edge: #fff;
  }

  /* ---------- basement ---------- */
  .bs-left {
    grid-area: a;
  }
  .music {
    flex: 1;
    min-height: 340px;
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 16px;
    isolation: isolate;
  }
  /* The artwork takes whatever height the card has left. */
  .music .art-box {
    flex: 1 1 150px;
    min-height: 120px;
    max-height: 420px;
    display: flex;
  }
  .music .art-sq {
    height: 100%;
    max-width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 8px;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5);
  }
  .music .from {
    font-size: 15px;
  }
  .music .from:only-of-type,
  .music:not(:has(.art-box)) .from {
    margin-bottom: auto;
  }
  .music .ends {
    font-size: 15px;
  }
  .music .title {
    font-size: clamp(28px, 3.4cqw, 42px);
    margin-bottom: 6px;
  }
  .acts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .act {
    text-align: left;
    border-radius: 16px;
    background: var(--key);
    padding: 12px 16px;
    min-height: 76px;
    transition: transform 0.12s;
  }
  .act b {
    display: block;
    font-size: 16.5px;
    font-weight: 620;
    font-stretch: 92%;
  }
  .act small {
    display: block;
    font-size: 14px;
    color: var(--ink-2);
    line-height: 1.3;
  }
  .act:disabled {
    opacity: 0.5;
  }
  .zones {
    grid-area: b;
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .zone {
    border-radius: 16px;
    background: var(--key);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    flex: 1 0 auto;
    justify-content: center;
    --on: var(--screen);
    position: relative;
  }
  .zone.off {
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    flex: 0 0 auto;
    min-height: 60px;
    padding-top: 8px;
    padding-bottom: 8px;
  }
  .zone.off .zn {
    color: var(--ink-2);
  }
  .zr {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
  }
  .tv.mini {
    width: 48px;
    height: 44px;
    padding: 0;
    justify-content: center;
  }
  .zone.off .tvsheet {
    position: fixed;
    inset: 0;
    margin: auto;
    height: fit-content;
  }
  .zone .bar-label {
    font-size: 17px;
    font-weight: 600;
  }
  .zone .bar-label .vico {
    display: flex;
    color: var(--ink);
  }
  .zl {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .zn {
    font-size: 18px;
    font-weight: 620;
    font-stretch: 92%;
    margin-right: 10px;
  }
  .zl small {
    font-size: 15px;
    color: var(--ink-2);
  }
  .zone theater-control-slider {
    --tcs-height: 46px;
    --tcs-track: rgba(0, 0, 0, 0.4);
    --tcs-fill: rgba(var(--screen-rgb), 0.17);
    --tcs-edge: var(--screen);
  }
  .zb {
    display: flex;
    gap: 10px;
    align-items: stretch;
  }
  .zb .seg {
    flex: 1;
  }
  .zb .seg button {
    min-height: 36px;
    padding: 0 8px;
  }
  .tv {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 12px;
    border-radius: 13px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
    width: 44%;
    max-width: 240px;
    flex-shrink: 0;
    text-align: left;
  }
  .tv b {
    display: block;
    font-size: 14px;
    font-weight: 550;
    color: var(--ink);
  }
  .tv small {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font-size: 13px;
    line-height: 1.25;
  }
  .tv .tvt {
    min-width: 0;
  }
  .tv.on {
    box-shadow: inset 0 0 0 1px rgba(var(--screen-rgb), 0.6);
    color: var(--screen);
  }
  .tvsheet {
    right: 14px;
    bottom: 60px;
    width: min(320px, calc(100% - 28px));
  }
  /* A room with more inputs than fit side by side shows the one it is on, and opens a list. */
  .tv.inp {
    flex: 1;
    width: auto;
    max-width: none;
    min-height: 44px;
    justify-content: space-between;
    color: var(--ink-2);
  }
  .tv.inp b {
    font-size: 15.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .zone .insheet {
    position: fixed;
    inset: 0;
    margin: auto;
    height: fit-content;
    max-height: calc(100% - 48px);
    width: min(360px, calc(100% - 28px));
    display: flex;
    flex-direction: column;
  }
  .inlist {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .inrow {
    flex: 0 0 auto;
    min-height: 46px;
    padding: 0 14px;
    border-radius: 12px;
    background: var(--key);
    text-align: left;
    font-size: 16px;
    font-weight: 550;
    color: var(--ink);
  }
  .inrow[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
  }
  .noin {
    flex: 1;
    align-self: center;
  }

  @container tcc (min-width: 900px) {
    .root.tab {
      grid-template-columns: minmax(0, 0.86fr) minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr);
      grid-template-areas: 'top top' 'a b';
    }
    .plan-wrap,
    .music {
      min-height: 0;
    }
    .lt-side {
      position: relative;
    }
    /* One section at a time, so nothing scrolls and every control has room. */
    .lt-tabs {
      display: grid;
    }
    .sec {
      display: none;
      flex: 1;
      overflow-y: auto;
      scrollbar-width: none;
    }
    .sec.cur {
      display: flex;
    }
    .sec-name {
      display: none;
    }
    .sec .hintline {
      margin-left: 0;
    }
    .plan-wrap svg {
      touch-action: none;
    }
    .zones {
      gap: 8px;
    }
  }
  @container tcc (max-width: 899px) {
    .cp {
      position: fixed;
      left: 12px;
      right: 12px;
      bottom: 12px;
      flex-direction: column;
      align-items: center;
    }
    .cpr {
      width: 100%;
    }
    .zones {
      overflow: visible;
    }
  }
  /* Phones: the plan is a slim strip, so looks, levels and color all start on the first screen. */
  @container tcc (max-width: 619px) {
    .plan-strip {
      grid-area: a;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-height: 92px;
      padding: 0 14px 0 8px;
      border-radius: 16px;
      background: #0a0a0a;
      box-shadow: inset 0 0 0 1px var(--rule-2);
    }
    .plan-strip svg {
      flex: 1;
      min-width: 0;
      height: 76px;
    }
    .plan-strip span {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      font-size: 14px;
      font-weight: 500;
    }
    .plan-wrap {
      display: none;
    }
    .plan-wrap.open {
      display: flex;
      position: fixed;
      inset: 0;
      z-index: 15;
      min-height: 0;
      border-radius: 0;
      padding: 14px 14px calc(14px + env(safe-area-inset-bottom, 0px));
      background: #000;
    }
    .plan-wrap.open svg {
      max-height: none;
      touch-action: none;
    }
    .selbar {
      flex-wrap: wrap;
      height: 112px;
      padding: 8px 8px 8px 14px;
    }
    .selbar.tip {
      padding: 8px 12px;
      justify-content: space-between;
      text-align: left;
    }
    .selbar b {
      flex-basis: 100%;
    }
    .looks {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .look {
      min-height: 58px;
      padding: 6px 8px;
      text-align: center;
    }
    .look b {
      font-size: 15px;
    }
    .look small {
      display: none;
    }
    .lrow {
      height: 54px;
    }
    .swatches {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
    .swatch {
      min-height: 48px;
      padding: 0;
      border-radius: 13px;
      overflow: hidden;
    }
    .swatch i {
      width: 100%;
      height: 48px;
      border-radius: 0;
    }
    .swatch span {
      display: none;
    }
    .swatch[aria-pressed='true'] {
      box-shadow: 0 0 0 2px #000, 0 0 0 4px var(--ink);
      overflow: visible;
    }
    .swatch[aria-pressed='true'] i {
      border-radius: 13px;
    }
    .sec .hintline {
      display: none;
    }
    .sec .pill {
      min-height: 38px;
      padding: 0 12px;
    }
    .lt-side .follow small {
      display: none;
    }
  }
  @container tcc (max-width: 520px) {
    .zb {
      flex-direction: column;
    }
    .tv {
      width: 100%;
      max-width: none;
      min-height: 48px;
    }
    .hintline {
      display: none;
    }
    .seg button {
      padding: 0 8px;
      font-size: 13.5px;
    }
    .seg.mini button {
      padding: 0 8px;
      font-size: 12.5px;
    }
    .zl small {
      display: block;
    }
  }
  :host([compact]) .zl .switch {
    transform: scale(0.88);
  }
  :host([compact]) .zones {
    gap: 6px;
  }
  :host([compact]) .zone {
    padding: 7px 14px;
    gap: 5px;
  }
  :host([compact]) .zone theater-control-slider {
    --tcs-height: 34px;
  }
  :host([compact]) .zb .seg button {
    min-height: 30px;
  }
  :host([compact]) .tv {
    padding: 1px 12px;
  }
  :host([roomy]) .lt-side .lrow {
    height: 56px;
  }
  :host([roomy]) .lt-side .look {
    min-height: 64px;
    padding: 12px 16px;
  }
  :host([roomy]) .lt-side .swatch {
    min-height: 68px;
  }
  :host([roomy]) .lt-side .seg button {
    min-height: 42px;
  }
  :host([compact]) .col {
    gap: 9px;
  }
  :host([compact]) .zone {
    padding: 9px 14px;
    gap: 7px;
  }
  :host([compact]) .zone theater-control-slider {
    --tcs-height: 38px;
  }
  .chipset {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .chip2 {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 15px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 500;
  }
  .chip2[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
  }
  .sheet.glow {
    right: 0;
    bottom: 0;
    width: min(560px, 100%);
    max-height: 86%;
    display: flex;
    flex-direction: column;
    padding: 22px;
  }
  .fxgrid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
    gap: 8px;
    margin: 14px 0;
    overflow-y: auto;
    min-height: 0;
  }
  .fxgrid .key {
    min-height: 48px;
    padding: 0 10px;
    font-size: 14px;
    overflow-wrap: anywhere;
  }
  .pill.duo {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .pill.duo i {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
  }
  .pill.duo i + i {
    margin-left: -10px;
    margin-right: 2px;
  }
  .duo-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 14px 0 4px;
  }
  .duo-row button {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 0 14px;
    border-radius: 14px;
    border: 1.5px solid transparent;
    background: rgba(255, 255, 255, 0.06);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .duo-row button[aria-pressed='true'] {
    border-color: var(--tc-text, #eeeae4);
  }
  .duo-row i {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
  }
  .sheet.glow .grad {
    margin-top: 14px;
  }
  .sheet.glow .grad small {
    display: block;
    margin-bottom: 6px;
    opacity: 0.7;
  }
  .sheet.house {
    right: 0;
    top: 64px;
    width: min(520px, 100%);
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 22px;
  }
  .qm {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .qm .key {
    min-height: 54px;
    justify-content: flex-start;
    text-align: left;
    padding: 0 16px;
  }
  @media (max-width: 760px) {
    .pill-t {
      display: none;
    }
    .qm {
      grid-template-columns: 1fr;
    }
  }
`;

export const settingsCss = css`
  .root.tab.set {
    grid-template-areas: 'top' 'a' 'b';
  }
  .nav {
    grid-area: a;
    display: flex;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .nav button {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 12px;
    font-size: 15.5px;
    font-weight: 550;
    color: var(--ink-2);
    text-align: left;
    white-space: nowrap;
  }
  .nav button[aria-current='true'] {
    background: var(--key-2);
    color: var(--ink);
  }
  .content {
    grid-area: b;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .crumb {
    font-size: 14.5px;
    color: var(--ink-2);
  }
  h2.pt {
    margin: 2px 0 0;
    font-family: var(--display);
    font-weight: 500;
    font-size: 26px;
    line-height: 1.1;
  }
  .cols {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    align-items: start;
  }
  .stack {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
  }
  .cardx {
    border-radius: 16px;
    background: var(--key);
    padding: 4px 16px;
  }
  .cardx > .ct {
    display: block;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--ink-2);
    padding: 12px 0 6px;
  }
  .sr {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 52px;
    border-top: 1px solid var(--rule);
    padding: 6px 0;
  }
  .cardx > .sr:first-child,
  .ct + .sr {
    border-top: 0;
  }
  .sr .t {
    flex: 1;
    min-width: 0;
  }
  .sr .t b {
    display: block;
    font-size: 15px;
    font-weight: 550;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sr .t small {
    display: block;
    font-size: 12.5px;
    color: var(--ink-2);
    line-height: 1.3;
  }
  .ctl {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .val {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 38px;
    min-width: 44px;
    padding: 0 14px;
    border-radius: 10px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 550;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    max-width: 240px;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: transform 0.12s;
  }
  .val:active {
    transform: scale(0.96);
  }
  .val.go {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
  }
  .val.red {
    color: #ff8f86;
    box-shadow: inset 0 0 0 1px rgba(255, 143, 134, 0.45);
  }
  .val.sq {
    padding: 0;
    width: 38px;
  }
  .val:disabled {
    opacity: 0.4;
  }
  .num2 {
    min-width: 76px;
    text-align: center;
    font-size: 15px;
    font-weight: 550;
    font-variant-numeric: tabular-nums;
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
    background: #5b5750;
  }
  .dot.g {
    background: #7fd1a6;
  }
  .dot.o {
    background: var(--lamp);
  }
  .dot.r {
    background: #ff8f86;
  }
  mark {
    background: rgba(255, 184, 102, 0.28);
    color: inherit;
    border-radius: 3px;
  }
  .foot {
    position: sticky;
    bottom: 0;
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    align-items: center;
    padding: 12px 0 2px;
    margin-top: auto;
    background: #000;
  }
  .foot .key {
    min-width: 130px;
  }
  .sl2 {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .slist {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .slist button {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0 14px;
    border-radius: 12px;
    background: var(--key);
    font-size: 15.5px;
    font-weight: 550;
    text-align: left;
  }
  .slist button[aria-current='true'] {
    background: var(--velvet-deep);
    box-shadow: inset 0 0 0 1px var(--velvet-line);
  }
  .slist button.add {
    background: none;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
  }
  .mini-sl {
    width: 170px;
    --tcs-height: 36px;
    --tcs-radius: 9px;
    --tcs-track: var(--key-2);
    --tcs-fill: rgba(var(--lamp-rgb), 0.22);
    --tcs-edge: var(--lamp);
  }
  .mini-sl .bar-label {
    justify-content: flex-end;
    padding: 0 12px;
    font-size: 13.5px;
  }
  .sws {
    display: flex;
    gap: 6px;
  }
  .sws button {
    width: 30px;
    height: 30px;
    border-radius: 50%;
  }
  .sws button[aria-pressed='true'] {
    box-shadow: 0 0 0 2px #171512, 0 0 0 4px var(--ink);
  }
  .chipset {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .big-sheet {
    position: absolute;
    inset: 0;
    z-index: 12;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #000;
    animation: rise 0.16s ease-out;
  }
  .rowf {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
  }
  .chip2 {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 15px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 500;
  }
  .chip2[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
  }
  .chip2 i {
    font-style: normal;
    opacity: 0.6;
  }
  .rowf .field {
    flex: 1;
    min-width: 160px;
    min-height: 40px;
    border-radius: 999px;
    font-size: 14px;
  }
  .list {
    flex: 1;
    min-height: 120px;
    overflow-y: auto;
    border-radius: 16px;
    background: var(--key);
    scrollbar-width: thin;
  }
  .li {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 52px;
    padding: 0 16px;
    border-top: 1px solid var(--rule);
    text-align: left;
  }
  .li:first-child {
    border-top: 0;
  }
  .li.hd {
    position: sticky;
    top: 0;
    z-index: 1;
    background: #1d1b18;
  }
  .li .nm {
    flex: 1;
    min-width: 0;
    font-size: 15.5px;
    font-weight: 550;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .li small {
    font-size: 13px;
    color: var(--ink-2);
    white-space: nowrap;
  }
  .cb {
    width: 24px;
    height: 24px;
    border-radius: 7px;
    box-shadow: inset 0 0 0 1.6px var(--rule-2);
    flex-shrink: 0;
    display: grid;
    place-items: center;
    color: transparent;
  }
  .cb.on {
    background: var(--lamp);
    box-shadow: none;
    color: #0a0a0a;
  }
  .flash {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    padding: 0 14px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 13.5px;
    font-weight: 550;
    white-space: nowrap;
  }
  .flash.on {
    background: var(--lamp);
    color: #0a0a0a;
    box-shadow: none;
  }
  .two {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    flex: 1;
    min-height: 0;
  }
  .two .panel {
    min-height: 320px;
    padding: 10px;
    display: flex;
  }
  .two .panel svg {
    width: 100%;
    height: 100%;
    max-height: 520px;
    margin: auto;
  }
  .two .spot {
    cursor: pointer;
  }
  .bigname {
    font-family: var(--display);
    font-size: 28px;
    font-weight: 500;
    line-height: 1.1;
    margin: 4px 0 14px;
  }
  .prog2 {
    height: 6px;
    border-radius: 3px;
    background: var(--key-2);
    overflow: hidden;
  }
  .prog2 i {
    display: block;
    height: 100%;
    background: var(--lamp);
    transition: width 0.3s;
  }
  .un {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .un span {
    font-size: 13px;
    padding: 6px 11px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
  }
  .un span.fl {
    box-shadow: inset 0 0 0 1.5px var(--lamp);
    color: var(--lamp);
  }
  textarea.field {
    min-height: 180px;
    padding: 12px 14px;
    font-family: ui-monospace, Menlo, monospace;
    font-size: 12.5px;
    line-height: 1.45;
    resize: none;
  }
  .lockscreen {
    grid-area: b;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 14px;
  }
  @container tcc (min-width: 620px) {
    .cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .two {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
    }
    .sl2 {
      grid-template-columns: 220px minmax(0, 1fr);
    }
  }
  @container tcc (min-width: 900px) {
    .root.tab.set {
      grid-template-columns: 208px minmax(0, 1fr);
      grid-template-areas: 'top top' 'a b';
    }
    .nav {
      flex-direction: column;
      gap: 4px;
      overflow: visible;
    }
    .lockscreen {
      grid-column: 1 / -1;
    }
  }
  .tag {
    font-size: 12px;
    font-weight: 600;
    padding: 3px 9px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
    white-space: nowrap;
  }
  .find {
    flex: 0 0 170px;
    width: 170px;
    min-height: 44px;
    font-size: 15px;
  }
  .sr {
    flex-wrap: wrap;
  }
  .sr .t {
    flex: 1 1 150px;
  }
  .sr .ctl {
    flex-wrap: wrap;
    justify-content: flex-end;
    margin-left: auto;
    flex-shrink: 1;
  }
  @container tcc (min-width: 900px) {
    .find {
      flex: none;
      width: 100%;
      margin-bottom: 8px;
    }
  }
  .hit {
    animation: hit 1.8s ease-out;
    border-radius: 10px;
  }
  @keyframes hit {
    0%,
    40% {
      background: rgba(255, 184, 102, 0.22);
    }
  }
  .where {
    font-size: 12.5px;
    color: var(--ink-2);
    white-space: nowrap;
  }
  .steps {
    margin: 0;
    padding-left: 22px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 15px;
    line-height: 1.4;
  }
  .steps b {
    font-weight: 600;
  }
  .listed {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }
  .sheet .scroll {
    max-height: min(52vh, 460px);
    overflow-y: auto;
  }
`;
