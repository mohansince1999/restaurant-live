import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/noto-serif-devanagari';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHero } from './hero.js';
import { initSections } from './sections.js';

gsap.registerPlugin(ScrollTrigger);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scroll, driving ScrollTrigger from the same clock.
const lenis = new Lenis({ lerp: reduce ? 1 : 0.1, smoothWheel: !reduce });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// In-page links glide instead of jumping.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  lenis.scrollTo(target, { duration: 1.6 });
});

// The header steps out of the way while reading down, and returns on the way up.
const nav = document.getElementById('nav');
lenis.on('scroll', ({ scroll, direction }) => {
  if (direction === 1 && scroll > 140) nav.classList.add('is-hidden');
  else if (direction === -1 || scroll <= 140) nav.classList.remove('is-hidden');
  nav.classList.toggle('is-scrolled', scroll > window.innerHeight * 0.5);
});

initHero({ lenis, reduce });
initSections({ lenis, reduce });

document.fonts.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());

if (import.meta.env.DEV) window.__lenis = lenis;
