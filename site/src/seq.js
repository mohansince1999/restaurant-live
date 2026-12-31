// Image sequences: numbered webp frames drawn to a canvas and scrubbed by scroll.

const BASE = import.meta.env.BASE_URL;
export const asset = (p) => BASE + p;

// One shared download queue so eight dishes do not open 500 requests at once.
const queue = [];
let active = 0;
const MAX = 8;

function pump() {
  while (active < MAX && queue.length) {
    const job = queue.shift();
    active++;
    const img = new Image();
    img.decoding = 'async';
    const done = () => {
      active--;
      pump();
    };
    img.onload = () => {
      job.ok(img);
      done();
    };
    img.onerror = done;
    img.src = job.url;
  }
}

// frame counts of every sequence in public/seq
const COUNTS = { d1: 78, d2: 70, d3: 70, d4: 71, d5: 69, d6: 70, d7: 72, d8: 69, spice: 28, ghee: 27 };

const registry = new Map();

export class Sequence {
  static get(dir) {
    if (!registry.has(dir)) registry.set(dir, new Sequence(dir, COUNTS[dir]));
    return registry.get(dir);
  }

  constructor(dir, count) {
    this.dir = dir;
    this.count = count;
    this.imgs = new Array(count).fill(null);
    this.requested = false;
    this.listeners = new Set();
  }

  url(i) {
    return asset(`seq/${this.dir}/${String(i).padStart(3, '0')}.webp`);
  }

  onFrame(fn) {
    this.listeners.add(fn);
  }

  // Coarse to fine: first frame, then every 8th, 4th, 2nd, then the rest,
  // so a fast scroll always has something close to draw.
  load({ urgent = false } = {}) {
    if (this.requested) return this;
    this.requested = true;
    const seen = new Set();
    const order = [];
    for (const step of [this.count, 8, 4, 2, 1]) {
      for (let i = 0; i < this.count; i += step) {
        if (!seen.has(i)) {
          seen.add(i);
          order.push(i);
        }
      }
    }
    const jobs = order.map((i) => ({
      url: this.url(i),
      ok: (img) => {
        this.imgs[i] = img;
        this.listeners.forEach((fn) => fn(i));
      },
    }));
    if (urgent) queue.unshift(...jobs);
    else queue.push(...jobs);
    pump();
    return this;
  }

  // The requested frame, or the nearest one that has arrived.
  get(i) {
    i = Math.max(0, Math.min(this.count - 1, i | 0));
    if (this.imgs[i]) return this.imgs[i];
    for (let d = 1; d < this.count; d++) {
      if (i - d >= 0 && this.imgs[i - d]) return this.imgs[i - d];
      if (i + d < this.count && this.imgs[i + d]) return this.imgs[i + d];
    }
    return null;
  }
}

export const seq = (dir) => Sequence.get(dir);

// Draw an image into a w x h box, covering or containing it.
export function drawFit(ctx, img, w, h, { fit = 'cover', ax = 0.5, ay = 0.5, zoom = 1 } = {}) {
  const s = (fit === 'cover' ? Math.max : Math.min)(w / img.width, h / img.height) * zoom;
  const dw = img.width * s;
  const dh = img.height * s;
  ctx.drawImage(img, (w - dw) * ax, (h - dh) * ay, dw, dh);
}

// Size a canvas backing store to its CSS box. Returns true when it changed.
export function fitCanvas(canvas, maxDpr = 1.5) {
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
    return true;
  }
  return false;
}
