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
      const publish = () => {
        job.ok(img);
        done();
      };
      // Decode before handing the frame over, so the first time it is drawn does not stall a frame.
      if (img.decode) img.decode().then(publish, publish);
      else publish();
    };
    img.onerror = done;
    img.src = job.url;
  }
}

// frame counts of every sequence in public/seq
const COUNTS = { d1: 78, d2: 70, d3: 70, d4: 71, d5: 69, d6: 70, d7: 72, d8: 69, spice: 28, ghee: 27 };

// On phones, or when the visitor asked to save data, the long dish sequences load every second
// frame. pair() cross-fades between whatever has arrived, so nothing else has to know.
const LIGHT =
  matchMedia('(max-width: 860px)').matches || (navigator.connection && navigator.connection.saveData === true);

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
    const steps = LIGHT && this.count >= 60 ? [this.count, 8, 4, 2] : [this.count, 8, 4, 2, 1];
    for (const step of steps) {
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

  // The loaded frames either side of a fractional position, and how far between them it sits.
  pair(pos) {
    pos = Math.max(0, Math.min(this.count - 1, pos));
    let lo = Math.floor(pos);
    while (lo >= 0 && !this.imgs[lo]) lo--;
    let hi = Math.ceil(pos);
    while (hi < this.count && !this.imgs[hi]) hi++;
    const a = lo >= 0 ? this.imgs[lo] : null;
    const b = hi < this.count ? this.imgs[hi] : null;
    if (!a && !b) return null;
    if (!a) return { a: b, b: null, t: 0 };
    if (!b || hi === lo) return { a, b: null, t: 0 };
    return { a, b, t: (pos - lo) / (hi - lo) };
  }
}

export const seq = (dir) => Sequence.get(dir);

// Paint position `pos` of a sequence through `draw(img)`. While the position is moving the two
// neighbouring frames are cross-faded, which turns stepped frames into continuous motion; once
// it settles a single frame is shown, so nothing rests as a double exposure.
export function drawSeq(ctx, sq, pos, moving, draw) {
  const pr = sq.pair(pos);
  if (!pr) return false;
  ctx.globalAlpha = 1;
  if (!pr.b || !moving) {
    draw(!pr.b || pr.t < 0.5 ? pr.a : pr.b);
    return true;
  }
  draw(pr.a);
  ctx.globalAlpha = pr.t;
  draw(pr.b);
  ctx.globalAlpha = 1;
  return true;
}

// A value that chases its target a little every frame, at the same pace on any refresh rate.
// Scroll positions fed through one of these stop arriving as jumps.
export class Eased {
  constructor(rate = 0.2, eps = 0.0005) {
    this.rate = rate;
    this.eps = eps;
    this.v = 0;
    this.t = 0;
  }

  set(t) {
    this.t = t;
  }

  jump(t) {
    this.t = t;
    this.v = t;
  }

  get moving() {
    return this.v !== this.t;
  }

  // Advance by dt milliseconds. Returns true when the value changed.
  step(dt) {
    if (this.v === this.t) return false;
    const d = this.t - this.v;
    if (this.rate >= 1 || Math.abs(d) < this.eps) this.v = this.t;
    else this.v += d * (1 - Math.pow(1 - this.rate, Math.min(dt, 100) / 16.667));
    return true;
  }
}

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
