import { svg } from 'lit';

const wrap = (body, size = 24) => svg`<svg aria-hidden="true" width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const icons = {
  power: (s) => wrap(svg`<path d="M12 3.5v7.5"/><path d="M6.6 6.9a7.6 7.6 0 1 0 10.8 0"/>`, s),
  play: (s) => wrap(svg`<path d="M8.5 5.6v12.8a.6.6 0 0 0 .9.5l10.3-6.4a.6.6 0 0 0 0-1L9.4 5.1a.6.6 0 0 0-.9.5z" fill="currentColor" stroke="none"/>`, s),
  pause: (s) => wrap(svg`<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>`, s),
  back10: (s) => wrap(svg`<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.2 3.8v3.4h3.4"/><text x="12.2" y="15.2" text-anchor="middle" font-size="7.4" font-weight="600" fill="currentColor" stroke="none" font-family="inherit">10</text>`, s),
  fwd10: (s) => wrap(svg`<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5"/><path d="M19.8 3.8v3.4h-3.4"/><text x="11.8" y="15.2" text-anchor="middle" font-size="7.4" font-weight="600" fill="currentColor" stroke="none" font-family="inherit">10</text>`, s),
  minus: (s) => wrap(svg`<path d="M6 12h12"/>`, s),
  plus: (s) => wrap(svg`<path d="M6 12h12"/><path d="M12 6v12"/>`, s),
  volume: (s) => wrap(svg`<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>`, s),
  mute: (s) => wrap(svg`<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5z"/><path d="M15.5 9.5l5 5"/><path d="M20.5 9.5l-5 5"/>`, s),
  film: (s) => wrap(svg`<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7.5 5v14"/><path d="M16.5 5v14"/><path d="M3.5 9.7h4"/><path d="M3.5 14.3h4"/><path d="M16.5 9.7h4"/><path d="M16.5 14.3h4"/>`, s),
  game: (s) => wrap(svg`<path d="M7.6 7.5h8.8a4.6 4.6 0 0 1 4.5 3.7l.6 3.3a2.5 2.5 0 0 1-4.3 2.1l-1.5-1.6H8.3l-1.5 1.6a2.5 2.5 0 0 1-4.3-2.1l.6-3.3a4.6 4.6 0 0 1 4.5-3.7z"/><path d="M8 10.3v2.8"/><path d="M6.6 11.7h2.8"/><path d="M15.2 12.6h.01"/><path d="M17.2 10.8h.01"/>`, s),
  cup: (s) => wrap(svg`<path d="M5 9h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 13.5z"/><path d="M16 10.2h1.3a2.2 2.2 0 0 1 0 4.4H16"/><path d="M8.5 3.8v2"/><path d="M12 3.8v2"/><path d="M4.5 20.5h12"/>`, s),
  projector: (s) => wrap(svg`<rect x="2.8" y="7.5" width="18.4" height="9" rx="2"/><circle cx="15.4" cy="12" r="2.6"/><path d="M6 11h3.4"/><path d="M6.2 16.5v1.8"/><path d="M17.8 16.5v1.8"/>`, s),
  receiver: (s) => wrap(svg`<rect x="2.8" y="6.5" width="18.4" height="11" rx="2"/><circle cx="16" cy="12" r="2.4"/><path d="M6 10.4h5"/><path d="M6 13.6h3.2"/>`, s),
  bulb: (s) => wrap(svg`<path d="M9.2 17.5h5.6"/><path d="M10.2 20.5h3.6"/><path d="M12 3.5a5.6 5.6 0 0 0-3.3 10.1c.6.5 1 1.2 1 1.9h4.6c0-.7.4-1.4 1-1.9A5.6 5.6 0 0 0 12 3.5z"/>`, s),
  up: (s) => wrap(svg`<path d="M6 14.5l6-6 6 6"/>`, s),
  down: (s) => wrap(svg`<path d="M6 9.5l6 6 6-6"/>`, s),
  left: (s) => wrap(svg`<path d="M14.5 6l-6 6 6 6"/>`, s),
  right: (s) => wrap(svg`<path d="M9.5 6l6 6-6 6"/>`, s),
  back: (s) => wrap(svg`<path d="M9 7l-4.5 4.5L9 16"/><path d="M4.5 11.5h9a5 5 0 0 1 0 10H12"/>`, s),
  chat: (s) => wrap(svg`<path d="M4 6.5h16v10H9.5L4 20.5z"/>`, s),
  search: (s) => wrap(svg`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>`, s),
  tv: (s) => wrap(svg`<rect x="3" y="5" width="18" height="11.5" rx="2"/><path d="M8.5 20h7"/>`, s),
};
