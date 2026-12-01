import { LitElement, html, css } from 'lit';

/**
 * A touch-first slider drawn as a filled bar.
 * - Default: tap or drag anywhere to set the value.
 * - relative: dragging moves the value from where it was; a tap alone does nothing.
 *   Used for volume, where jumping to the touch point would be a nasty surprise.
 * Fires `slide` while dragging and `commit` when the gesture ends.
 */
export class TheaterControlSlider extends LitElement {
  static properties = {
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    disabled: { type: Boolean, reflect: true },
    relative: { type: Boolean },
    thin: { type: Boolean, reflect: true },
    label: { type: String },
    valueText: { type: String, attribute: 'value-text' },
    _live: { state: true },
  };

  constructor() {
    super();
    this.value = 0;
    this.min = 0;
    this.max = 100;
    this.step = 1;
    this.disabled = false;
    this.relative = false;
    this.label = '';
    this.valueText = '';
    this._live = null;
    this._g = null;
  }

  static styles = css`
    :host {
      display: block;
      height: var(--tcs-height, 52px);
      border-radius: var(--tcs-radius, 12px);
      touch-action: pan-y;
      -webkit-user-select: none;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    .track {
      position: relative;
      height: 100%;
      border-radius: inherit;
      background: var(--tcs-track, rgba(238, 234, 228, 0.06));
      overflow: hidden;
      cursor: pointer;
      outline: none;
    }
    :host([disabled]) .track {
      cursor: default;
      opacity: 0.45;
    }
    .track:focus-visible {
      box-shadow: 0 0 0 2px var(--tcs-focus, #dde6fa);
    }
    .fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: var(--tcs-fill, rgba(255, 184, 102, 0.2));
      transition: width 0.22s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    .edge {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      margin-left: -2px;
      background: var(--tcs-edge, #ffb866);
      transition: left 0.22s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.2s;
    }
    .edge.zero {
      opacity: 0;
    }
    .dragging .fill,
    .dragging .edge {
      transition: none;
    }
    .ticks {
      position: absolute;
      inset: auto 0 0 0;
      height: var(--tcs-tick-height, 0px);
      background-image: repeating-linear-gradient(
        90deg,
        var(--tcs-tick, rgba(238, 234, 228, 0.22)) 0 1px,
        transparent 1px var(--tcs-tick-gap, 5%)
      );
      pointer-events: none;
    }
    :host([thin]) .track {
      background: none;
      overflow: visible;
    }
    :host([thin]) .track::before {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 3px;
      margin-top: -1.5px;
      border-radius: 2px;
      background: rgba(238, 234, 228, 0.18);
    }
    :host([thin]) .fill {
      top: 50%;
      bottom: auto;
      height: 3px;
      margin-top: -1.5px;
      border-radius: 2px;
      background: var(--tcs-edge, #dde6fa);
    }
    :host([thin]) .dragging .fill {
      height: 5px;
      margin-top: -2.5px;
    }
    :host([thin]) .edge {
      top: 50%;
      bottom: auto;
      width: 16px;
      height: 16px;
      margin: -8px 0 0 -8px;
      border-radius: 50%;
      transform: scale(0);
      transition: transform 0.15s;
    }
    :host([thin]) .dragging .edge,
    :host([thin]) .track:focus-visible .edge {
      transform: scale(1);
    }
    :host([thin]) .track:focus-visible {
      box-shadow: none;
    }
    .content {
      position: relative;
      height: 100%;
      display: flex;
      align-items: center;
      pointer-events: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .fill,
      .edge {
        transition: none;
      }
    }
  `;

  _snap(v) {
    const s = this.step || 1;
    const snapped = Math.round((v - this.min) / s) * s + this.min;
    return Math.min(this.max, Math.max(this.min, Number(snapped.toFixed(4))));
  }

  _fromX(e) {
    const r = this.getBoundingClientRect();
    const t = (e.clientX - r.left) / Math.max(1, r.width);
    return this._snap(this.min + t * (this.max - this.min));
  }

  _emit(name, value) {
    this.dispatchEvent(new CustomEvent(name, { detail: { value }, bubbles: true, composed: true }));
  }

  _down(e) {
    if (this.disabled || (e.button !== undefined && e.button !== 0)) return;
    const track = e.currentTarget;
    try {
      track.setPointerCapture(e.pointerId);
    } catch (_) {}
    this._g = { id: e.pointerId, x: e.clientX, start: this.value, moved: false };
  }

  _move(e) {
    const g = this._g;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.moved && Math.abs(dx) < 5) return;
    g.moved = true;
    let v;
    if (this.relative) {
      const w = Math.max(1, this.getBoundingClientRect().width);
      v = this._snap(g.start + (dx / w) * (this.max - this.min));
    } else {
      v = this._fromX(e);
    }
    if (v !== this._live) {
      this._live = v;
      this._emit('slide', v);
    }
  }

  _up(e) {
    const g = this._g;
    if (!g || g.id !== e.pointerId) return;
    this._g = null;
    if (g.moved) {
      const v = this._live ?? this.value;
      this.value = v;
      this._live = null;
      this._emit('commit', v);
    } else if (!this.relative && e.type === 'pointerup') {
      const v = this._fromX(e);
      this.value = v;
      this._live = null;
      this._emit('commit', v);
    } else {
      this._live = null;
    }
  }

  _key(e) {
    if (this.disabled) return;
    const big = (this.max - this.min) / 10;
    const map = {
      ArrowRight: this.step,
      ArrowUp: this.step,
      ArrowLeft: -this.step,
      ArrowDown: -this.step,
      PageUp: big,
      PageDown: -big,
    };
    let v;
    if (e.key in map) v = this._snap(this.value + map[e.key]);
    else if (e.key === 'Home') v = this.min;
    else if (e.key === 'End') v = this.max;
    else return;
    e.preventDefault();
    this.value = v;
    this._emit('commit', v);
  }

  render() {
    const v = this._live ?? this.value ?? 0;
    const pct = Math.min(100, Math.max(0, ((v - this.min) / Math.max(0.0001, this.max - this.min)) * 100));
    return html`
      <div
        class="track ${this._live !== null ? 'dragging' : ''}"
        role="slider"
        tabindex=${this.disabled ? -1 : 0}
        aria-label=${this.label}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${v}
        aria-valuetext=${this.valueText || String(v)}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        @pointerdown=${this._down}
        @pointermove=${this._move}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @keydown=${this._key}
      >
        <div class="fill" style="width:${pct}%"></div>
        <div class="edge ${pct <= 0 ? 'zero' : ''}" style="left:${pct}%"></div>
        <div class="ticks"></div>
        <div class="content"><slot></slot></div>
      </div>
    `;
  }
}

if (!customElements.get('theater-control-slider')) {
  customElements.define('theater-control-slider', TheaterControlSlider);
}
