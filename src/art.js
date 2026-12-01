/*
 * Loads artwork in the background and only hands it to the screen once it has really arrived.
 * Home Assistant sometimes answers "not ready" for a second or two after a title changes;
 * a plain image tag gives up at that point and stays blank until the page is reloaded.
 * This keeps trying, a little slower each time, until the picture loads or the title changes.
 */
const DELAYS = [600, 1500, 3000, 6000, 12000, 20000, 30000];

export class ArtLoader {
  constructor(host) {
    this.host = host;
    this.want = '';
    this.url = '';
    this.timer = null;
  }
  /* Call on every render with the address the player reports. Returns the address to show, or ''. */
  get(want) {
    want = want || '';
    if (want !== this.want) {
      this.want = want;
      this.url = '';
      clearTimeout(this.timer);
      if (want) this._load(want, 0);
    }
    return this.url;
  }
  _load(want, n) {
    const img = new Image();
    const src = n && !want.startsWith('data:') ? `${want}${want.includes('?') ? '&' : '?'}_retry=${n}` : want;
    img.onload = () => {
      if (this.want !== want) return;
      if (!img.naturalWidth) return img.onerror();
      this.url = src;
      this.host.requestUpdate();
    };
    img.onerror = () => {
      if (this.want !== want) return;
      this.timer = setTimeout(() => this._load(want, n + 1), DELAYS[Math.min(n, DELAYS.length - 1)]);
    };
    img.src = src;
  }
  stop() {
    clearTimeout(this.timer);
    this.want = '';
  }
}
