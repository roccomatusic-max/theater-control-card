import { html, css, nothing } from 'lit';
import { settingsOf } from './settings-model.js';
import { devicesAt, callFor, canPower, setPower } from './devices.js';

/* Controls for added devices. Each kind of device gets the tile that suits it. */
const up = (s) => !!s && s.state !== 'unavailable' && s.state !== 'unknown';
const onStates = ['on', 'playing', 'paused', 'idle', 'open', 'opening', 'heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only', 'cleaning', 'home', 'unlocked'];
const isOn = (s) => !!s && onStates.includes(s.state);
const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(Number(v).toFixed(d)) : null);
const BIN = { door: ['Open', 'Closed'], window: ['Open', 'Closed'], garage_door: ['Open', 'Closed'], opening: ['Open', 'Closed'], motion: ['Motion', 'Clear'], occupancy: ['Occupied', 'Empty'], presence: ['Home', 'Away'], moisture: ['Wet', 'Dry'], smoke: ['Smoke', 'Clear'], lock: ['Unlocked', 'Locked'], plug: ['Plugged in', 'Unplugged'], power: ['On', 'Off'] };

function run(host, dev, key) {
  const c = callFor(dev, key);
  if (!c) return;
  host._haptic && host._haptic('light');
  host._hass.callService(c.domain, c.service, c.data).catch(() => host._say && host._say(`${dev.name} did not respond`));
}
/* Press and hold for things that should not happen by accident. */
function holdTo(host, fn, hint) {
  let t;
  let done = false;
  return {
    down: () => {
      done = false;
      t = setTimeout(() => {
        done = true;
        fn();
      }, 700);
    },
    up: () => {
      clearTimeout(t);
      if (!done && host._say) host._say(hint);
    },
    cancel: () => clearTimeout(t),
  };
}
const sw = (host, dev, on, label) => {
  if (dev.guard && on) {
    const h = holdTo(host, () => run(host, dev, 'off'), `Hold to turn ${dev.name} off`);
    return html`<button class="xt-sw" role="switch" aria-checked="true" aria-label=${`${label}. Hold to turn off`} @pointerdown=${h.down} @pointerup=${h.up} @pointerleave=${h.cancel} @pointercancel=${h.cancel}></button>`;
  }
  return html`<button class="xt-sw" role="switch" aria-checked=${on} aria-label=${label} @click=${() => run(host, dev, on ? 'off' : 'on')}></button>`;
};
const btn = (label, fn, on) => html`<button class="xt-b ${on ? 'on' : ''}" @click=${fn}>${label}</button>`;
const slider = (label, value, commit, max = 100) => html`<theater-control-slider class="xt-sl" label=${label} .min=${0} .max=${max} .step=${1} .value=${value} @commit=${(e) => commit(e.detail.value)}></theater-control-slider>`;

export function renderTile(host, dev) {
  const H = host._hass;
  const ids = dev.ids || [];
  const s = H.states[ids[0]];
  const a = (s && s.attributes) || {};
  const call = (domain, service, data = {}) => {
    host._haptic && host._haptic('light');
    H.callService(domain, service, { entity_id: ids, ...data }).catch(() => host._say && host._say(`${dev.name} did not respond`));
  };
  const head = (right) => html`<div class="xt-h"><b>${dev.name}</b>${right}</div>`;
  const note = (t) => html`<small class="xt-n">${t}</small>`;
  if (!s) return html`<div class="xt-t">${head(nothing)}${note('Home Assistant no longer has this device. Edit it in Settings, Devices.')}</div>`;
  if (!up(s)) return html`<div class="xt-t">${head(nothing)}${note('Not answering')}</div>`;
  const anyOn = ids.some((id) => isOn(H.states[id]));
  let wide = false;
  let body;
  switch (dev.kind) {
    case 'light': {
      const pct = anyOn ? Math.round(((a.brightness || 255) / 255) * 100) : 0;
      body = html`${head(sw(host, dev, anyOn, dev.name))}${a.supported_color_modes && !a.supported_color_modes.every((m) => m === 'onoff') ? slider(`${dev.name} brightness`, pct, (v) => (v ? call('light', 'turn_on', { brightness_pct: v }) : call('light', 'turn_off'))) : nothing}${note(anyOn ? `${pct}%` : 'Off')}`;
      break;
    }
    case 'tv':
    case 'media': {
      wide = true;
      const src = a.source_list || [];
      const title = a.media_title || a.app_name || a.source || '';
      const pw = html`<button class="xt-sw" role="switch" aria-checked=${anyOn} aria-label=${dev.name} @click=${() => { if (!setPower(H, ids[0], !anyOn, dev.onWith) && host._say) host._say(anyOn ? `${dev.name} does not accept a power-off command from Home Assistant.` : `${dev.name} cannot be switched on from Home Assistant yet. Edit it in Settings, Devices, and set Turn on with.`); }}></button>`;
      body = html`${head(pw)}${note(anyOn ? title || (s.state === 'playing' ? 'Playing' : 'On') : 'Off')}
        <div class="xt-r">
          ${btn('Vol -', () => call('media_player', 'volume_down'))} ${btn('Vol +', () => call('media_player', 'volume_up'))}
          ${btn(a.is_volume_muted ? 'Unmute' : 'Mute', () => call('media_player', 'volume_mute', { is_volume_muted: !a.is_volume_muted }), a.is_volume_muted)}
          ${s.state === 'playing' || s.state === 'paused' ? btn(s.state === 'playing' ? 'Pause' : 'Play', () => call('media_player', 'media_play_pause')) : nothing}
        </div>
        ${src.length ? html`<div class="xt-r xt-src">${src.slice(0, 8).map((x) => btn(x, () => call('media_player', 'select_source', { source: x }), a.source === x))}</div>` : nothing}`;
      break;
    }
    case 'cover': {
      wide = true;
      const pos = a.current_position;
      body = html`${head(html`<small>${pos != null ? `${pos}% open` : s.state === 'open' ? 'Open' : s.state === 'closed' ? 'Closed' : s.state}</small>`)}
        ${pos != null ? slider(`${dev.name} position`, pos, (v) => run(host, dev, `pos:${v}`)) : nothing}
        <div class="xt-r">${btn('Open', () => run(host, dev, 'open'))} ${btn('Stop', () => run(host, dev, 'stop'))} ${btn('Close', () => run(host, dev, 'close'))}</div>`;
      break;
    }
    case 'fan': {
      const p = a.percentage || 0;
      const sp = [['Low', 33], ['Med', 66], ['High', 100]];
      body = html`${head(sw(host, dev, anyOn, dev.name))}${a.percentage != null || a.percentage_step ? html`<div class="xt-r">${sp.map(([n, v], i) => btn(n, () => run(host, dev, `pct:${v}`), anyOn && p > (i ? sp[i - 1][1] : 0) && p <= v))}</div>` : note(anyOn ? 'On' : 'Off')}`;
      break;
    }
    case 'climate': {
      const t = a.temperature;
      const step = a.target_temp_step || 1;
      const modes = a.hvac_modes || [];
      const next = modes[(modes.indexOf(s.state) + 1) % (modes.length || 1)];
      body = html`${head(modes.length > 1 ? html`<button class="xt-m" @click=${() => call('climate', 'set_hvac_mode', { hvac_mode: next })}>${s.state.replace(/_/g, ' ')}</button>` : html`<small>${s.state}</small>`)}
        <div class="xt-big">${t != null ? html`${num(t, 1)}°` : '--'}<small>${a.current_temperature != null ? `now ${num(a.current_temperature, 1)}°` : ''}</small></div>
        ${t != null ? html`<div class="xt-r">${btn('-', () => call('climate', 'set_temperature', { temperature: t - step }))} ${btn('+', () => call('climate', 'set_temperature', { temperature: t + step }))}</div>` : nothing}`;
      break;
    }
    case 'sensor': {
      const v = num(s.state, 1);
      const hot = dev.warn != null && dev.warn !== '' && v != null && v >= Number(dev.warn);
      body = html`${head(dev.warn != null && dev.warn !== '' ? html`<small>Warns at ${dev.warn}</small>` : nothing)}
        <div class="xt-big ${hot ? 'hot' : ''}">${v != null ? v : s.state}<small>${a.unit_of_measurement || ''}${hot ? ' high' : ''}</small></div>`;
      break;
    }
    case 'binary': {
      const w = BIN[a.device_class] || ['On', 'Off'];
      body = html`${head(dev.pause ? html`<small>Pauses the movie</small>` : nothing)}<div class="xt-big sm">${s.state === 'on' ? w[0] : w[1]}</div>`;
      break;
    }
    case 'lock': {
      const locked = s.state === 'locked';
      const h = holdTo(host, () => run(host, dev, 'unlock'), `Hold to unlock ${dev.name}`);
      body = html`${head(html`<small>${locked ? 'Hold to unlock' : ''}</small>`)}<div class="xt-big sm">${locked ? 'Locked' : s.state === 'unlocked' ? 'Unlocked' : s.state}</div>
        <div class="xt-r">${locked ? html`<button class="xt-b" @pointerdown=${h.down} @pointerup=${h.up} @pointerleave=${h.cancel} @pointercancel=${h.cancel}>Unlock</button>` : btn('Lock', () => run(host, dev, 'lock'), true)}</div>`;
      break;
    }
    case 'camera': {
      wide = true;
      const pic = a.entity_picture ? `${H.hassUrl ? H.hassUrl(a.entity_picture) : a.entity_picture}${a.entity_picture.includes('?') ? '&' : '?'}t=${Math.floor(Date.now() / 5000)}` : '';
      body = html`${head(html`<small>Refreshes every 5 seconds</small>`)}${pic ? html`<img class="xt-cam" alt=${`${dev.name} camera`} src=${pic} />` : html`<div class="xt-cam">No picture</div>`}`;
      break;
    }
    case 'run':
      body = html`${head(nothing)}<div class="xt-r" style="margin-top:auto">${btn('Run', () => { run(host, dev, 'run'); host._say && host._say(`${dev.name} started`); }, true)}</div>`;
      break;
    case 'vacuum':
      body = html`${head(html`<small>${s.state}</small>`)}<div class="xt-r" style="margin-top:auto">${btn('Start', () => run(host, dev, 'start'))} ${btn('Dock', () => run(host, dev, 'dock'))}</div>`;
      break;
    case 'switch':
      body = html`${head(sw(host, dev, anyOn, dev.name))}${note(dev.guard && anyOn ? 'On. Hold the switch to turn off.' : anyOn ? 'On' : 'Off')}`;
      break;
    default:
      body = html`${head(s.state === 'on' || s.state === 'off' ? sw(host, dev, anyOn, dev.name) : nothing)}${note(s.state)}`;
  }
  return html`<div class="xt-t ${wide ? 'wide' : ''}">${body}</div>`;
}

export const renderTiles = (host, list) => html`<div class="xt-g">${list.map((d) => renderTile(host, d))}</div>`;

/* On the built-in tabs, added devices sit behind one button so the screens you already know do not move. */
export function extrasPill(host, place) {
  const list = devicesAt(settingsOf(host._data), place);
  if (!list.length) return nothing;
  return html`<button class="xt-pill" aria-haspopup="dialog" @click=${() => { host._xtOpen = true; host.requestUpdate(); }}>Devices<span>${list.length}</span></button>`;
}
export function extrasSheet(host, place) {
  if (!host._xtOpen) return nothing;
  const list = devicesAt(settingsOf(host._data), place);
  const close = () => { host._xtOpen = false; host.requestUpdate(); };
  return html`<div class="xt-veil" @click=${close}></div>
    <div class="xt-sheet" role="dialog" aria-label="Added devices">
      <div class="xt-h" style="margin-bottom:14px"><b class="xt-title">Devices</b><button class="xt-b" style="flex:0 0 auto;padding:0 18px" @click=${close}>Done</button></div>
      ${renderTiles(host, list)}
    </div>`;
}

export const tileCss = css`
  .xt-g {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 12px;
  }
  .xt-t {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 124px;
    padding: 16px;
    border-radius: 18px;
    background: var(--key);
    color: var(--ink);
    min-width: 0;
  }
  .xt-t.wide {
    grid-column: span 2;
  }
  .xt-h {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .xt-h b {
    font-size: 15.5px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .xt-h small,
  .xt-n {
    font-size: 12.5px;
    color: var(--ink-2);
    text-transform: none;
  }
  .xt-title {
    font-family: var(--display);
    font-weight: 500 !important;
    font-size: 28px !important;
  }
  .xt-big {
    font-family: var(--display);
    font-weight: 500;
    font-size: 40px;
    line-height: 1;
  }
  .xt-big.sm {
    font-size: 30px;
  }
  .xt-big.hot {
    color: var(--lamp);
  }
  .xt-big small {
    font-family: var(--sans);
    font-size: 14px;
    color: var(--ink-2);
    margin-left: 6px;
  }
  .xt-r {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .xt-b,
  .xt-m {
    flex: 1 1 64px;
    min-height: 40px;
    padding: 0 10px;
    border: 0;
    border-radius: 10px;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    touch-action: manipulation;
  }
  .xt-m {
    flex: 0 0 auto;
    min-height: 30px;
    text-transform: capitalize;
  }
  .xt-b.on {
    background: var(--ink);
    color: #0a0a0a;
  }
  .xt-src .xt-b {
    flex: 0 1 auto;
    padding: 0 14px;
  }
  .xt-sw {
    position: relative;
    flex-shrink: 0;
    width: 54px;
    height: 32px;
    border: 0;
    border-radius: 999px;
    background: var(--key-2);
    cursor: pointer;
    touch-action: manipulation;
  }
  .xt-sw::after {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--ink);
    transition: transform 0.16s ease;
  }
  .xt-sw[aria-checked='true'] {
    background: var(--lamp);
  }
  .xt-sw[aria-checked='true']::after {
    transform: translateX(22px);
    background: #0a0a0a;
  }
  .xt-sl {
    display: block;
    height: 36px;
    --tcs-radius: 10px;
  }
  .xt-cam {
    display: grid;
    place-items: center;
    width: 100%;
    min-height: 150px;
    max-height: 260px;
    object-fit: cover;
    border-radius: 12px;
    background: #15171a;
    color: var(--ink-2);
    font-size: 13px;
  }
  .xt-b:focus-visible,
  .xt-sw:focus-visible,
  .xt-m:focus-visible,
  .xt-pill:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  .xt-pill {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    min-height: 44px;
    padding: 0 16px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink);
    font: inherit;
    font-size: 14.5px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }
  .xt-pill span {
    display: grid;
    place-items: center;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    border-radius: 999px;
    background: var(--key-2);
    font-size: 12.5px;
  }
  .xt-veil {
    position: fixed;
    inset: 0;
    z-index: 30;
    background: rgba(0, 0, 0, 0.6);
  }
  .xt-sheet {
    position: fixed;
    left: 50%;
    top: 50%;
    z-index: 31;
    transform: translate(-50%, -50%);
    width: min(820px, calc(100% - 28px));
    max-height: min(82vh, 720px);
    overflow-y: auto;
    padding: 22px;
    border-radius: 22px;
    background: #171512;
    color: var(--ink);
    font-family: var(--sans);
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 40px 120px rgba(0, 0, 0, 0.9);
  }
  @media (max-width: 560px) {
    .xt-t.wide {
      grid-column: auto;
    }
  }
`;
