// The pinned hero: eight dishes. Scroll scrubs each dish's frames; crossing into the
// next dish swaps the copy, the big word and the accent colour.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DISHES } from './data.js';
import { seq } from './seq.js';

const $ = (s, r = document) => r.querySelector(s);
const pad2 = (n) => String(n).padStart(2, '0');

export function initHero({ lenis, reduce }) {
  const root = $('.hero');
  const canvas = $('.hero__canvas');
  const ctx = canvas.getContext('2d');
  const badge = $('.hero__badge');
  const bar = $('[data-bar]');
  const table = $('[data-table]');
  const wordEl = $('[data-word]');
  const el = {
    num: $('[data-num]'),
    tag: $('[data-tag]'),
    l1: $('[data-l1]'),
    l2: $('[data-l2]'),
    desc: $('[data-desc]'),
    price: $('[data-price]'),
  };
  const N = DISHES.length;
  root.style.setProperty('--dishes', N);

  const seqs = DISHES.map((_, i) => seq(`d${i + 1}`));
  let cur = 0;
  let frame = 0;
  let drawn = null; // last image put on the canvas
  let fade = null; // { img, t } outgoing dish during a crossfade
  let dirty = true;

  seqs.forEach((s, i) =>
    s.onFrame(() => {
      if (i === cur) dirty = true;
    }),
  );
  seqs[0].load({ urgent: true });
  seqs[1].load();

  // ----- the table list -----
  table.innerHTML = DISHES.map(
    (d, i) => `<li><button type="button" data-i="${i}"><b>${pad2(i + 1)}</b>${d.name}</button></li>`,
  ).join('');
  const rows = [...table.children];
  rows[0].classList.add('is-on');
  table.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const span = root.offsetHeight - window.innerHeight;
    lenis.scrollTo(root.offsetTop + ((+b.dataset.i + 0.04) / N) * span, { duration: 1.4 });
  });

  // ----- canvas -----
  function render() {
    const img = seqs[cur].get(frame);
    if (!img) return;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, 720, 448);
    ctx.drawImage(img, 0, 0, 720, 448);
    drawn = img;
    if (fade && fade.t < 1 && fade.img) {
      const s = 1 + 0.06 * fade.t;
      ctx.globalAlpha = 1 - fade.t;
      ctx.drawImage(fade.img, 360 - 360 * s, 224 - 224 * s, 720 * s, 448 * s);
      ctx.globalAlpha = 1;
    }
  }
  gsap.ticker.add(() => {
    if (!dirty) return;
    dirty = false;
    render();
  });

  // ----- copy that rolls behind a mask -----
  function roll(wrap, text, dir, delay = 0) {
    const kids = [...wrap.children];
    kids.slice(0, -1).forEach((k) => {
      gsap.killTweensOf(k);
      k.remove();
    });
    const old = kids[kids.length - 1];
    const neu = document.createElement('span');
    neu.className = 'roll__i';
    neu.textContent = text;
    wrap.appendChild(neu);
    if (old) {
      gsap.killTweensOf(old);
      Object.assign(old.style, { position: 'absolute', left: '0', top: '0' });
      gsap.to(old, { yPercent: -112 * dir, duration: 0.45, ease: 'power3.in', delay, onComplete: () => old.remove() });
    }
    gsap.fromTo(neu, { yPercent: 118 * dir }, { yPercent: 0, duration: 0.85, ease: 'expo.out', delay: delay + 0.14 });
  }

  function setWord(text, dir, first = false) {
    const olds = [...wordEl.children];
    olds.slice(0, -1).forEach((w) => {
      gsap.killTweensOf(w.children);
      w.remove();
    });
    const old = olds[olds.length - 1];
    if (old) {
      gsap.killTweensOf(old.children);
      gsap.to(old.children, {
        yPercent: -105 * dir,
        duration: 0.5,
        ease: 'power3.in',
        stagger: 0.022,
        onComplete: () => old.remove(),
      });
    }
    const w = document.createElement('span');
    w.className = 'hw';
    w.innerHTML = [...text].map((c) => `<span class="hl">${c}</span>`).join('');
    wordEl.appendChild(w);
    gsap.fromTo(
      w.children,
      { yPercent: 105 * dir, rotate: 4 * dir },
      { yPercent: 0, rotate: 0, duration: first ? 1.3 : 0.95, ease: 'expo.out', stagger: 0.04, delay: first ? 0.25 : 0.16 },
    );
  }

  function show(i, dir) {
    const d = DISHES[i];
    root.style.setProperty('--accent', d.accent);
    root.style.setProperty('--tint', d.tint);
    roll(el.num, pad2(i + 1), dir);
    roll(el.tag, d.tag, dir, 0.03);
    roll(el.l1, d.l1, dir, 0.06);
    roll(el.l2, d.l2, dir, 0.1);
    roll(el.price, d.price, dir, 0.14);
    gsap.killTweensOf(el.desc);
    gsap.to(el.desc, {
      opacity: 0,
      y: 8 * dir,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        el.desc.textContent = d.desc;
        gsap.fromTo(el.desc, { opacity: 0, y: 10 * dir }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
      },
    });
    setWord(d.word, dir);
    rows.forEach((r, k) => r.classList.toggle('is-on', k === i));
    // keep the neighbours warm
    [i, i + 1, i - 1, i + 2].forEach((k) => seqs[k] && seqs[k].load({ urgent: k === i }));
  }

  function setProgress(p) {
    const f = p * N;
    const i = Math.min(N - 1, Math.floor(f));
    const local = Math.min(1, f - i);
    if (i !== cur) {
      const dir = i > cur ? 1 : -1;
      if (fade) gsap.killTweensOf(fade);
      fade = { img: drawn, t: 0 };
      gsap.to(fade, { t: 1, duration: 0.55, ease: 'power2.out', onUpdate: () => (dirty = true) });
      cur = i;
      show(i, dir);
    }
    const next = Math.round(local * (seqs[i].count - 1));
    if (next !== frame) {
      frame = next;
      dirty = true;
    }
    bar.style.transform = `scaleX(${p})`;
    badge.style.transform = `rotate(${p * 900}deg)`;
  }

  ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => setProgress(self.progress),
  });

  // ----- entrance -----
  setWord(DISHES[0].word, 1, true);
  if (!reduce) {
    gsap.from('.hero__stage', { opacity: 0, scale: 1.06, duration: 1.6, ease: 'power3.out', delay: 0.1 });
    gsap.from('.hero__left > *', { opacity: 0, y: 24, duration: 1, ease: 'power3.out', stagger: 0.07, delay: 0.35 });
    gsap.from('.hero__table > *, .hero__table li', { opacity: 0, x: 18, duration: 0.9, ease: 'power3.out', stagger: 0.04, delay: 0.5 });
    gsap.from('.hero__foot', { opacity: 0, duration: 1, delay: 0.9 });
    gsap.from('.nav > *', { opacity: 0, y: -14, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.2 });
  }
}
