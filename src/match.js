/*
 * Colors taken from a movie's artwork.
 * artPalette finds the few strongest colors and returns them in the order they sit in the picture, left to right.
 * spread lays those colors along any number of lights, blending between neighbours.
 */
const BINS = 12;

export function artPalette(url, max) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const N = 32;
        const c = document.createElement('canvas');
        c.width = c.height = N;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, N, N);
        resolve(paletteOf(ctx.getImageData(0, 0, N, N).data, N, max));
      } catch (_) {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export function paletteOf(d, N, max) {
  const bins = Array.from({ length: BINS }, () => ({ w: 0, r: 0, g: 0, b: 0, x: 0 }));
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    const sat = mx ? (mx - mn) / mx : 0;
    if (sat < 0.25 || mx < 50) continue;
    let h = mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4;
    h = (h * 60 + 360) % 360;
    const k = sat * sat * (mx / 255);
    const bin = bins[Math.floor(h / (360 / BINS)) % BINS];
    bin.w += k;
    bin.r += r * k;
    bin.g += g * k;
    bin.b += b * k;
    bin.x += (((i / 4) % N) / (N - 1)) * k;
  }
  const order = bins.map((b, i) => ({ ...b, i })).filter((b) => b.w > 0).sort((a, b) => b.w - a.w);
  if (!order.length) return null;
  const far = (a, b) => Math.min(Math.abs(a - b), BINS - Math.abs(a - b)) >= 2;
  const picked = [];
  for (const b of order) {
    if (picked.length >= max) break;
    if (b.w < order[0].w * 0.12) break;
    if (picked.every((p) => far(p.i, b.i))) picked.push(b);
  }
  return picked.map((b) => ({ rgb: [b.r / b.w, b.g / b.w, b.b / b.w], x: b.x / b.w })).sort((a, b) => a.x - b.x).map((b) => b.rgb);
}

export function spread(colors, n) {
  if (!colors.length) return [];
  if (colors.length === 1) return Array.from({ length: n }, () => colors[0]);
  return Array.from({ length: n }, (_, j) => {
    /* Each color owns an equal stretch; lights between two centres get a mix of both. */
    const t = ((j + 0.5) / n) * colors.length - 0.5;
    const a = Math.max(0, Math.min(colors.length - 1, Math.floor(t)));
    const b = Math.min(colors.length - 1, a + 1);
    const f = Math.max(0, Math.min(1, t - a));
    return colors[a].map((v, k) => v + (colors[b][k] - v) * f);
  });
}

export function hsToRgb([h, s]) {
  const c = s / 100;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = 1 - c;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
