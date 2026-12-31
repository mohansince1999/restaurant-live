// Everything below the hero.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DISHES, MARQUEE, DUM_TEXT, STEPS, SPICES, MENU, TANDOOR, FLOATERS, RULES, STATS, HOURS } from './data.js';
import { seq, asset, drawFit, fitCanvas, drawSeq, Eased } from './seq.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const pad2 = (n) => String(n).padStart(2, '0');
const pad3 = (n) => String(n).padStart(3, '0');
const ease = (t) => t * t * (3 - 2 * t);
// Blurring large text every frame is costly on phone GPUs; touch devices get the same reveals
// with opacity and movement only.
const CAN_BLUR = !matchMedia('(pointer: coarse)').matches;
const FW = 720; // every sequence frame is 720 x 448, except the full-screen ghee pour
const FH = 448;

// Run `render(progress, moving)` while `el` is near the screen. The scroll progress handed to
// set() is chased over a few frames rather than applied at once, so scroll-linked pictures
// glide instead of stepping. With reduced motion it is applied immediately.
function stage(el, render, reduce = false) {
  let dirty = true;
  let near = false;
  const e = new Eased(reduce ? 1 : 0.2, 0.0004);
  new IntersectionObserver(
    ([en]) => {
      near = en.isIntersecting;
      if (near) dirty = true;
    },
    { rootMargin: '25% 0px' },
  ).observe(el);
  gsap.ticker.add((_, dt) => {
    if (!near) return;
    const moved = e.step(dt);
    if (moved || dirty) {
      dirty = false;
      render(e.v, e.moving);
    }
  });
  window.addEventListener('resize', () => (dirty = true));
  return {
    touch: () => (dirty = true),
    set: (p) => {
      e.set(p);
      dirty = true;
    },
  };
}

// Re-run layout maths on resize. On touch devices a height-only resize is ignored: phones fire
// those constantly as the address bar slides in and out.
function onWidthChange(fn) {
  const touch = matchMedia('(pointer: coarse)').matches;
  let w = window.innerWidth;
  window.addEventListener('resize', () => {
    if (touch && window.innerWidth === w) return;
    w = window.innerWidth;
    fn();
  });
}

// Call `fn` once, shortly before `el` scrolls into view.
function whenNear(el, fn, margin = '120% 0px') {
  const io = new IntersectionObserver(
    (es) => {
      if (es.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { rootMargin: margin },
  );
  io.observe(el);
}

/* ---------------- marquee ---------------- */

function initMarquee(lenis, reduce) {
  const rows = $$('[data-marquee]').map((track, r) => {
    const set = MARQUEE[+track.dataset.marquee]
      .map((t, i) => `<span class="${i % 2 ? 'o' : ''}">${t}</span><i>✦</i>`)
      .join('');
    track.innerHTML = set.repeat(4);
    return { track, dir: r === 0 ? -1 : 1, x: 0, w: 1 };
  });
  const measure = () => rows.forEach((r) => (r.w = r.track.scrollWidth / 4));
  measure();
  document.fonts.ready.then(measure);
  onWidthChange(measure);

  let near = false;
  new IntersectionObserver(([e]) => (near = e.isIntersecting), { rootMargin: '20% 0px' }).observe($('.marquee'));
  let vel = 0;
  gsap.ticker.add((_, dt) => {
    if (!near) return;
    // follow the scroll speed loosely, so a flick does not make the rows lurch
    vel += ((lenis.velocity || 0) - vel) * 0.12;
    const drift = reduce ? 0 : dt * 0.035; // no self-running motion when reduced motion is on
    rows.forEach((r) => {
      r.x += r.dir * (drift + vel * 0.55);
      r.x = (((r.x % r.w) + r.w) % r.w) - r.w;
      r.track.style.transform = `translate3d(${r.x}px,0,0)`;
    });
  });
}

/* ---------------- 01 the dum ---------------- */

function initDum() {
  const el = $('[data-dum]');
  const pills = ['seq/d3/012.webp', 'seq/spice/012.webp', 'seq/d1/000.webp'];
  el.innerHTML = DUM_TEXT.split(' ')
    .map((tok) => {
      const img = /^\{img:(\d)\}$/.exec(tok);
      if (img) return `<span class="dum__pill" style="background-image:url(${asset(pills[+img[1]])})"></span>`;
      const em = /^\*(.+)\*$/.exec(tok);
      return em ? `<span class="w em">${em[1]}</span>` : `<span class="w">${tok}</span>`;
    })
    .join(' ');
  const items = $$('.w, .dum__pill', el);
  const n = items.length;
  const state = new Float32Array(n).fill(-1);
  const SPREAD = 7;
  function paint(p) {
    const head = p * (n + SPREAD);
    for (let i = 0; i < n; i++) {
      const t = clamp((head - i) / SPREAD);
      if (Math.abs(t - state[i]) < 0.003) continue;
      state[i] = t;
      const s = items[i].style;
      if (items[i].classList.contains('dum__pill')) {
        // the space is always reserved; only transform and opacity change
        s.transform = `scale(${0.5 + 0.5 * t})`;
        s.opacity = t;
      } else {
        s.opacity = 0.12 + 0.88 * t;
        if (CAN_BLUR) s.filter = t > 0 && t < 1 ? `blur(${((1 - t) * 4).toFixed(2)}px)` : 'none';
      }
    }
  }
  paint(0);
  ScrollTrigger.create({ trigger: el, start: 'top 84%', end: 'bottom 52%', onUpdate: (s) => paint(s.progress) });
}

/* ---------------- 02 five steps ---------------- */

function initSteps(reduce) {
  const section = $('.steps');
  const track = $('[data-steps-track]');
  const bar = $('[data-steps-bar]');
  const cards = STEPS.map((s, i) => {
    const el = document.createElement('article');
    el.className = 'step';
    el.innerHTML = `
      <div class="step__media">${s.seq ? '<canvas></canvas>' : `<img src="${asset(s.img)}" alt="" loading="lazy" />`}</div>
      <div class="step__text">
        <span class="step__n">${pad2(i + 1)}</span>
        <h3 class="step__t">${s.title}<span lang="ta">${s.ta}</span></h3>
        <p class="step__d">${s.desc}</p>
      </div>`;
    track.appendChild(el);
    const canvas = $('canvas', el);
    return { ...s, el, canvas, ctx: canvas && canvas.getContext('2d'), media: $('.step__media > *', el), sq: s.seq && seq(s.seq) };
  });

  let travel = 0;
  let p = 0;
  function layout() {
    travel = Math.max(0, track.scrollWidth - window.innerWidth);
    section.style.height = `${window.innerHeight + travel * 1.15}px`;
  }
  function render(pe, moving) {
    // the track itself stays locked to the scroll; only the pictures inside ease
    track.style.transform = `translate3d(${-travel * p}px,0,0)`;
    bar.style.transform = `scaleX(${p})`;
    cards.forEach((c) => {
      // a little drift inside each frame as it crosses the screen
      c.media.style.transform = `translate3d(${lerp(3, -3, pe)}%,0,0) scale(1.08)`;
      if (!c.sq) return;
      fitCanvas(c.canvas);
      drawSeq(c.ctx, c.sq, lerp(c.range[0], c.range[1], pe), moving, (img) =>
        drawFit(c.ctx, img, c.canvas.width, c.canvas.height, { ax: 0.5, ay: 0.5 }),
      );
    });
  }
  const st = stage(section, render, reduce);
  const touch = st.touch;
  cards.forEach((c) => c.sq && c.sq.onFrame(touch));
  whenNear(section, () => cards.forEach((c) => c.sq && c.sq.load()));

  layout();
  document.fonts.ready.then(() => {
    layout();
    ScrollTrigger.refresh();
  });
  onWidthChange(() => {
    layout();
    ScrollTrigger.refresh();
  });
  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => {
      p = s.progress;
      st.set(p);
    },
  });
}

/* ---------------- lid: the BIRIYANI mask ---------------- */

function initLid(reduce) {
  const section = $('.lid');
  const canvas = $('[data-lid-canvas]');
  const ctx = canvas.getContext('2d');
  const caption = $('[data-lid-caption]');
  const buf = document.createElement('canvas');
  const bctx = buf.getContext('2d');
  const sq = seq('d1');
  const WORD = 'BIRIYANI';

  function render(p, moving) {
    fitCanvas(canvas);
    const W = canvas.width;
    const H = canvas.height;
    if (buf.width !== W || buf.height !== H) {
      buf.width = W;
      buf.height = H;
    }
    const a = clamp(p / 0.5); // the word opens up
    const b = clamp((p - 0.6) / 0.3); // the pot seals itself again
    const last = sq.count - 1;
    const pos = b > 0 ? lerp(last, 0, ease(b)) : lerp(26, last, a);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    if (!sq.pair(pos)) return;

    // picture, with its edges melted into black
    // upright screens let the picture run past the sides, so the pot is not a postage stamp
    const upright = H > W;
    const base = upright
      ? Math.min((W * 1.42) / FW, (H * 0.5) / FH)
      : Math.min((W * 0.94) / FW, (H * 0.74) / FH);
    const s = base * lerp(1.1, 1, ease(a));
    const iw = FW * s;
    const ih = FH * s;
    const ix = (W - iw) / 2;
    const iy = (H - ih) * (upright ? 0.4 : 0.3);
    bctx.setTransform(1, 0, 0, 1, 0, 0);
    bctx.fillStyle = '#000';
    bctx.fillRect(0, 0, W, H);
    drawSeq(bctx, sq, pos, moving, (img) => bctx.drawImage(img, ix, iy, iw, ih));
    const edge = (x0, y0, x1, y1, rx, ry, rw, rh) => {
      const g = bctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, '#000');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      bctx.fillStyle = g;
      bctx.fillRect(rx, ry, rw, rh);
    };
    edge(ix, 0, ix + iw * 0.1, 0, ix - 1, iy, iw * 0.1 + 1, ih);
    edge(ix + iw, 0, ix + iw * 0.9, 0, ix + iw * 0.9, iy, iw * 0.1 + 1, ih);
    edge(0, iy + ih, 0, iy + ih * 0.82, ix, iy + ih * 0.82, iw, ih * 0.18 + 1);
    edge(0, iy, 0, iy + ih * 0.06, ix, iy - 1, iw, ih * 0.06 + 1);

    // the word, used as a window onto the picture
    const open = clamp((a - 0.62) / 0.38);
    if (open < 1) {
      ctx.drawImage(buf, 0, 0);
      ctx.globalCompositeOperation = 'destination-in';
      const base = 200;
      ctx.font = `900 ${base}px "Fraunces Variable", Georgia, serif`;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '-4px';
      ctx.textBaseline = 'alphabetic';
      const m = ctx.measureText(WORD);
      const fit = (W * 0.93) / m.width;
      const k = fit * Math.exp(Math.log(18) * a * a);
      // zoom towards the stem of the second I, so the letter swallows the screen
      const fx = ctx.measureText('BIR').width + ctx.measureText('I').width * 0.5;
      const capH = base * 0.7;
      const cx = W / 2 + (fx - m.width / 2) * fit * 0.0;
      const cy = iy + ih * 0.52;
      ctx.translate(lerp(W / 2, cx, 1), cy);
      ctx.scale(k, k);
      ctx.globalAlpha = clamp(p / 0.05);
      ctx.fillStyle = '#fff';
      ctx.fillText(WORD, -lerp(m.width / 2, fx, ease(a)), capH / 2);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (open > 0) {
      ctx.globalAlpha = ease(open);
      ctx.drawImage(buf, 0, 0);
      ctx.globalAlpha = 1;
    }

    const c = clamp((p - 0.6) / 0.14);
    caption.style.opacity = c;
    caption.style.transform = `translate3d(0,${(1 - ease(c)) * 40}px,0)`;
  }

  const st = stage(section, render, reduce);
  sq.onFrame(st.touch);
  document.fonts.ready.then(st.touch);
  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => st.set(s.progress),
  });
}

/* ---------------- 03 spices ---------------- */

const GLYPHS = 'கஙசஞடணதநபமயரலவழளறனஅஆஇஈஉஊஎஏஐஒஓABCDEFGHKMNPRSTXYZ✦';
function scramble(el, text, duration = 900) {
  const t0 = performance.now();
  const chars = [...text];
  function tick(now) {
    const t = clamp((now - t0) / duration);
    const shown = Math.floor(t * chars.length);
    el.textContent = chars
      .map((c, i) => (i < shown || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join('');
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = text;
  }
  requestAnimationFrame(tick);
}

function initSpices(reduce) {
  const list = $('[data-spices]');
  const canvas = $('[data-spice-canvas]');
  const ctx = canvas.getContext('2d');
  const count = $('[data-spice-n]');
  const sq = seq('spice');
  list.innerHTML = SPICES.map(
    (s, i) => `
    <li class="spice">
      <span class="spice__no">${pad2(i + 1)}</span>
      <div>
        <h3 class="spice__name" aria-label="${s.name}">${s.name}</h3>
        <span class="spice__sub"><span class="ta" lang="ta">${s.ta}</span> · ${s.tr}</span>
      </div>
      <p class="spice__desc">${s.desc}</p>
    </li>`,
  ).join('');
  const rows = [...list.children];

  if (!reduce) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const i = rows.indexOf(e.target);
          scramble($('.spice__name', e.target), SPICES[i].name);
        }),
      { rootMargin: '0px 0px -12% 0px', threshold: 0.5 },
    );
    rows.forEach((r) => io.observe(r));
  }

  let active = -1;
  function render(p, moving) {
    drawSeq(ctx, sq, p * (sq.count - 1), moving, (img) => ctx.drawImage(img, 0, 0, canvas.width, canvas.height));
    // the row nearest the reading line is the active one
    const line = window.innerHeight * 0.46;
    let best = 0;
    let dist = Infinity;
    rows.forEach((r, i) => {
      const b = r.getBoundingClientRect();
      const d = Math.abs((b.top + b.bottom) / 2 - line);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    if (best !== active) {
      active = best;
      rows.forEach((r, i) => r.classList.toggle('is-on', i === best));
      count.textContent = pad2(best + 1);
    }
  }
  const st = stage($('.spices'), render, reduce);
  sq.onFrame(st.touch);
  whenNear($('.spices'), () => sq.load());
  ScrollTrigger.create({
    trigger: list,
    start: 'top 75%',
    end: 'bottom 35%',
    onUpdate: (s) => st.set(s.progress),
  });
}

/* ---------------- 04 menu ---------------- */

function initMenu(reduce) {
  const rowsEl = $('[data-rows]');
  rowsEl.innerHTML = DISHES.map(
    (d, i) => `
    <li class="mrow" data-i="${i}">
      <span class="mrow__no">${pad2(i + 1)}</span>
      <h3 class="mrow__name" aria-label="${d.name}">${d.name}</h3>
      <p class="mrow__desc">${d.short}</p>
      <span class="mrow__pill">${d.pill}</span>
      <span class="mrow__price">${d.price}</span>
    </li>`,
  ).join('');
  const rows = [...rowsEl.children];

  // names type themselves in as each row arrives
  if (!reduce) {
    rows.forEach((r) => ($('.mrow__name', r).textContent = ''));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const name = $('.mrow__name', e.target);
          const text = DISHES[+e.target.dataset.i].name;
          const o = { n: 0 };
          gsap.to(o, {
            n: text.length,
            duration: 0.5 + text.length * 0.022,
            ease: 'none',
            onUpdate: () => (name.textContent = text.slice(0, Math.round(o.n))),
          });
          gsap.from($$('.mrow__desc, .mrow__pill, .mrow__price', e.target), {
            opacity: 0,
            y: 10,
            duration: 0.7,
            stagger: 0.06,
            ease: 'power3.out',
          });
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.4 },
    );
    rows.forEach((r) => io.observe(r));
  }

  // hover: a picture of the dish follows the cursor
  const peek = $('[data-peek]');
  const peekImg = $('img', peek);
  if (matchMedia('(hover: hover)').matches) {
    gsap.set(peek, { xPercent: -50, yPercent: -50 });
    const qx = gsap.quickTo(peek, 'x', { duration: 0.5, ease: 'power3.out' });
    const qy = gsap.quickTo(peek, 'y', { duration: 0.5, ease: 'power3.out' });
    rowsEl.addEventListener('mousemove', (e) => {
      qx(clamp(e.clientX + window.innerWidth * 0.17, 0, window.innerWidth - peek.offsetWidth * 0.55));
      qy(e.clientY);
    });
    rows.forEach((r) =>
      r.addEventListener('mouseenter', () => {
        const i = +r.dataset.i;
        peekImg.src = asset(`seq/d${i + 1}/${pad3(DISHES[i].frames - 12)}.webp`);
        gsap.to(peek, { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' });
      }),
    );
    const hide = () => gsap.to(peek, { opacity: 0, scale: 0.86, duration: 0.3 });
    rowsEl.addEventListener('mouseleave', hide);
    // scrolling can carry the rows out from under a still cursor without any mouse event
    let mx = -1;
    let my = -1;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    });
    window.addEventListener(
      'scroll',
      () => {
        const under = mx < 0 ? null : document.elementFromPoint(mx, my);
        if (!under || !under.closest('.mrow')) hide();
      },
      { passive: true },
    );
  }

  // full menu tabs
  const tabs = $('[data-tabs]');
  const panel = $('[data-panel]');
  tabs.innerHTML = MENU.map(
    (m, i) =>
      `<button class="tab" type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">${m.tab} <b>${pad2(m.items.length)}</b></button>`,
  ).join('');
  function open(i, animate = true) {
    $$('.tab', tabs).forEach((t, k) => t.setAttribute('aria-selected', k === i));
    panel.innerHTML = MENU[i].items
      .map(
        (it) => `
      <article class="item">
        <div class="item__top">
          <h4 class="item__name"><i class="item__mark${it.v ? ' is-veg' : ''}" title="${it.v ? 'Vegetarian' : 'Non-vegetarian'}"></i>${it.n}</h4>
          <span class="item__price">${it.p}</span>
        </div>
        <p class="item__desc">${it.d}</p>
      </article>`,
      )
      .join('');
    if (animate && !reduce)
      gsap.from(panel.children, { opacity: 0, y: 14, duration: 0.55, ease: 'power3.out', stagger: 0.035 });
    ScrollTrigger.refresh();
  }
  tabs.addEventListener('click', (e) => {
    const t = e.target.closest('.tab');
    if (t) open(+t.dataset.i);
  });
  open(0, false);
}

/* ---------------- 05 tandoor ---------------- */

function initTandoor(reduce) {
  const section = $('.tandoor');
  const wrap = $('[data-tandoor]');
  const cards = TANDOOR.map((t, i) => {
    const el = document.createElement('article');
    el.className = 'tcard';
    el.innerHTML = `<canvas></canvas>
      <div class="tcard__text"><span class="tcard__no">${pad2(i + 1)}</span><h3 class="tcard__t">${t.title}</h3><p class="tcard__d">${t.desc}</p></div>`;
    wrap.appendChild(el);
    const canvas = $('canvas', el);
    return { ...t, canvas, ctx: canvas.getContext('2d'), sq: seq(t.seq) };
  });
  function render(p, moving) {
    cards.forEach((c) => {
      fitCanvas(c.canvas);
      drawSeq(c.ctx, c.sq, lerp(c.range[0], c.range[1], p), moving, (img) =>
        drawFit(c.ctx, img, c.canvas.width, c.canvas.height, { ax: c.ax, ay: c.ay, zoom: 1.12 }),
      );
    });
  }
  const st = stage(wrap, render, reduce);
  cards.forEach((c) => c.sq.onFrame(st.touch));
  whenNear(section, () => cards.forEach((c) => c.sq.load()));
  ScrollTrigger.create({
    trigger: wrap,
    start: 'top 92%',
    end: 'bottom 8%',
    onUpdate: (s) => st.set(s.progress),
  });

  // temperature counts up once
  const temp = $('[data-temp]');
  if (!reduce) {
    const o = { v: 0 };
    temp.textContent = '0';
    ScrollTrigger.create({
      trigger: temp,
      start: 'top 85%',
      once: true,
      onEnter: () =>
        gsap.to(o, { v: 480, duration: 2, ease: 'power3.out', onUpdate: () => (temp.textContent = Math.round(o.v)) }),
    });
  }

  // embers drifting up
  const sparks = $('[data-sparks]');
  const sx = sparks.getContext('2d');
  let on = false;
  new IntersectionObserver(([e]) => (on = e.isIntersecting)).observe(section);
  const P = Array.from({ length: reduce ? 0 : 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 2.2,
    v: 0.015 + Math.random() * 0.05,
    w: Math.random() * 6.28,
    a: 0.25 + Math.random() * 0.75,
  }));
  gsap.ticker.add((time, dt) => {
    if (!on || !P.length) return;
    fitCanvas(sparks, 1);
    const W = sparks.width;
    const H = sparks.height;
    sx.clearRect(0, 0, W, H);
    sx.globalCompositeOperation = 'lighter';
    for (const s of P) {
      s.y -= (s.v * dt) / 1000;
      if (s.y < -0.02) {
        s.y = 1.02;
        s.x = Math.random();
      }
      const x = (s.x + Math.sin(time * 0.6 + s.w) * 0.012) * W;
      const y = s.y * H;
      const tw = 0.55 + 0.45 * Math.sin(time * 3 + s.w * 7);
      const g = sx.createRadialGradient(x, y, 0, x, y, s.r * 4);
      g.addColorStop(0, `rgba(255,190,90,${0.85 * s.a * tw})`);
      g.addColorStop(0.35, `rgba(246,120,30,${0.35 * s.a * tw})`);
      g.addColorStop(1, 'rgba(246,120,30,0)');
      sx.fillStyle = g;
      sx.beginPath();
      sx.arc(x, y, s.r * 4, 0, 6.2832);
      sx.fill();
    }
  });
}

/* ---------------- butter. ghee. patience. ---------------- */

function initGhee(reduce) {
  const section = $('.ghee');
  const canvas = $('[data-ghee-canvas]');
  const ctx = canvas.getContext('2d');
  const words = $$('.ghee__w', section);
  const wrap = $('[data-floaters]');
  const sq = seq('ghee');
  const floats = FLOATERS.map((f) => {
    const el = document.createElement('figure');
    el.className = `floater${f.tall ? ' is-tall' : ''}`;
    el.style.margin = '0';
    el.innerHTML = `<div class="floater__img"><img src="${asset(f.src)}" alt="" loading="lazy" style="object-position:${f.pos}" /></div><span>${f.label}</span>`;
    wrap.appendChild(el);
    return { ...f, el };
  });
  // when each line arrives, and from which side
  const LINES = [
    { at: 0.05, from: -1 },
    { at: 0.2, from: 1 },
    { at: 0.34, from: -1 },
  ];
  function render(p, moving) {
    fitCanvas(canvas);
    const W = canvas.width;
    const H = canvas.height;
    const pos = clamp(p / 0.6) * (sq.count - 1);
    ctx.clearRect(0, 0, W, H);
    const zoom = 1 + 0.07 * clamp((p - 0.55) / 0.45);
    if (H > W) {
      // Upright screens: filling the height would zoom far into the middle of the pour. Keep the
      // pour as a band behind the words instead, and melt its top and bottom into the black.
      const s = ((W * 1.75) / 1152) * zoom;
      const iw = 1152 * s;
      const ih = 720 * s;
      const iy = (H - ih) / 2 - H * 0.01;
      drawSeq(ctx, sq, pos, moving, (img) => ctx.drawImage(img, (W - iw) / 2, iy, iw, ih));
      const melt = (y0, y1) => {
        const g = ctx.createLinearGradient(0, y0, 0, y1);
        g.addColorStop(0, '#000');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, Math.min(y0, y1) - 1, W, Math.abs(y1 - y0) + 2);
      };
      melt(iy, iy + ih * 0.22);
      melt(iy + ih, iy + ih * 0.8);
    } else {
      drawSeq(ctx, sq, pos, moving, (img) => drawFit(ctx, img, W, H, { ax: 0.5, ay: 0.5, zoom }));
    }

    const dim = 1 - 0.68 * clamp((p - 0.66) / 0.2);
    words.forEach((w, i) => {
      const t = ease(clamp((p - LINES[i].at) / 0.13));
      w.style.opacity = t * dim;
      w.style.transform = `translate3d(${(1 - t) * LINES[i].from * 9}vw,0,0)`;
      if (CAN_BLUR) w.style.filter = t < 1 ? `blur(${((1 - t) * 16).toFixed(1)}px)` : 'none';
    });
    const vh = window.innerHeight / 100;
    const vw = window.innerWidth / 100;
    const narrow = window.innerWidth <= 860 && window.innerHeight > window.innerWidth;
    floats.forEach((f, i) => {
      // narrow screens: two columns hugging the edges, with larger cards
      const w = narrow ? (f.tall ? 27 : 36) : f.w;
      const x = narrow ? (i % 2 ? 100 - w - 5 : 5) : f.x;
      const y = 104 - f.rate * Math.max(0, p - f.from);
      f.el.style.width = `${w}vw`;
      f.el.style.transform = `translate3d(${x * vw}px,${y * vh}px,0)`;
    });
  }
  const st = stage(section, render, reduce);
  sq.onFrame(st.touch);
  whenNear(section, () => sq.load());
  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => st.set(s.progress),
  });
}

/* ---------------- 06 house rules ---------------- */

function initRules(reduce) {
  const quote = $('[data-rule]');
  const no = $('[data-rule-no]');
  const dashes = $('[data-rule-dashes]');
  dashes.innerHTML = RULES.map((_, i) => `<button type="button" aria-label="Rule ${i + 1}" data-i="${i}"></button>`).join('');
  let cur = -1;
  function show(i, animate = true) {
    cur = (i + RULES.length) % RULES.length;
    quote.innerHTML = RULES[cur]
      .split(' ')
      .map((w) => `<span class="w">${w}</span>`)
      .join(' ');
    no.textContent = pad2(cur + 1);
    $$('button', dashes).forEach((d, k) => d.classList.toggle('is-on', k === cur));
    if (animate && !reduce)
      gsap.from(quote.children, {
        opacity: 0,
        y: 14,
        ...(CAN_BLUR ? { filter: 'blur(10px)', clearProps: 'filter' } : {}),
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.035,
      });
  }
  show(0, false);
  $('[data-rule-prev]').addEventListener('click', () => show(cur - 1));
  $('[data-rule-next]').addEventListener('click', () => show(cur + 1));
  dashes.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) show(+b.dataset.i);
  });
  if (!reduce) ScrollTrigger.create({ trigger: quote, start: 'top 82%', once: true, onEnter: () => show(0) });
}

/* ---------------- 07 visit + footer ---------------- */

function initVisit(reduce) {
  $('[data-stats]').innerHTML = STATS.map(
    (s) => `<div class="stat"><dd>${s.n}${s.u ? `<small>${s.u}</small>` : ''}</dd><dt>${s.l}</dt></div>`,
  ).join('');

  // live clock and open / closed state, in the restaurant's own time zone
  const fmt = new Intl.DateTimeFormat('en-AU', { timeZone: HOURS.tz, hour: 'numeric', minute: '2-digit', hour12: true });
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: HOURS.tz, hour: '2-digit', minute: '2-digit', hour12: false });
  const clock = $('[data-clock]');
  const openText = $('[data-open-text]');
  const openDot = $('[data-open-dot]');
  const navStatus = $$('[data-status]'); // header and the small-screen menu
  const navText = $$('[data-status-text]');
  function tick() {
    const now = new Date();
    clock.textContent = fmt.format(now).replace(/\s?([ap])\.?m\.?/i, (_, c) => ` ${c.toLowerCase()}m`);
    const [h, m] = parts.format(now).split(':').map(Number);
    const mins = (h % 24) * 60 + m;
    const isOpen = mins >= HOURS.open[0] * 60 + HOURS.open[1] && mins < HOURS.close[0] * 60 + HOURS.close[1];
    const text = isOpen ? 'Open · closes 11:00' : 'Closed · opens 11:30';
    openText.textContent = text;
    navText.forEach((n) => (n.textContent = text));
    openDot.classList.toggle('is-open', isOpen);
    navStatus.forEach((n) => n.classList.toggle('is-open', isOpen));
  }
  tick();
  setInterval(tick, 15000);

  // the footer wordmark always spans the full width
  const mark = $('[data-mark]');
  const fitMark = () => {
    mark.style.fontSize = '';
    const box = mark.parentElement.clientWidth;
    const w = mark.offsetWidth;
    if (w) mark.style.fontSize = `${(parseFloat(getComputedStyle(mark).fontSize) * box * 0.992) / w}px`;
  };
  fitMark();
  document.fonts.ready.then(fitMark);
  onWidthChange(fitMark);

  if (reduce) return;
  gsap.to('.visit__bg', {
    yPercent: 14,
    ease: 'none',
    scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'bottom top', scrub: true },
  });
  gsap.from('.stat', {
    opacity: 0,
    y: 16,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.07,
    scrollTrigger: { trigger: '.visit__stats', start: 'top 90%', once: true },
  });
  gsap.from('[data-mark]', {
    yPercent: 100,
    ease: 'none',
    scrollTrigger: { trigger: '.foot__mark', start: 'top bottom', end: 'bottom bottom', scrub: true },
  });
}

/* ---------------- things that arrive as you reach them ---------------- */

// Short rises and fades: a small offset reads as a fade rather than a slide, deceleration on
// arrival, and each thing plays once.
function initReveals(reduce) {
  if (reduce) return;
  $$('.menu .h1, .tandoor .h1, .spices .h2, .steps .h2, .visit__h').forEach((h) => {
    gsap.from(h, {
      opacity: 0,
      y: 22,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: h, start: 'top 90%', once: true },
    });
  });
  $$('.label').forEach((l) => {
    gsap.from(l, {
      opacity: 0,
      x: -10,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: l, start: 'top 92%', once: true },
    });
  });
  // lists and cards come in as small staggered groups
  ['.spice', '.tcard', '.visit__card, .visit__info > div', '.visit__cta .btn', '.foot__cols > div', '.menu__head .body, .tandoor__head .body'].forEach(
    (sel) => {
      const els = $$(sel);
      if (!els.length) return;
      gsap.set(els, { opacity: 0, y: 14 });
      ScrollTrigger.batch(els, {
        start: 'top 93%',
        once: true,
        onEnter: (batch) =>
          // clear the inline transform afterwards so hover and pressed styles still apply
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power1.out',
            stagger: 0.07,
            overwrite: true,
            clearProps: 'transform',
          }),
      });
    },
  );
}

export function initSections({ lenis, reduce }) {
  initMarquee(lenis, reduce);
  initDum();
  initSteps(reduce);
  initLid(reduce);
  initSpices(reduce);
  initMenu(reduce);
  initTandoor(reduce);
  initGhee(reduce);
  initRules(reduce);
  initVisit(reduce);
  initReveals(reduce);
}
