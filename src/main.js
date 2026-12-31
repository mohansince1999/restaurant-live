import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/noto-serif-tamil';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHero } from './hero.js';
import { initSections } from './sections.js';

gsap.registerPlugin(ScrollTrigger);
// phones resize the window every time the address bar slides away; do not re-measure for that
ScrollTrigger.config({ ignoreMobileResize: true });

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scroll, driving ScrollTrigger from the same clock.
const lenis = new Lenis({ lerp: reduce ? 1 : 0.09, smoothWheel: !reduce });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// Small screens: the section links live in a full-screen menu.
const burger = document.querySelector('.nav__burger');
const mnav = document.getElementById('mnav');
function setMenu(open) {
  document.documentElement.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mnav.setAttribute('aria-hidden', !open);
  if (open) lenis.stop();
  else lenis.start();
}
burger.addEventListener('click', () => setMenu(!document.documentElement.classList.contains('menu-open')));
window.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
matchMedia('(min-width: 861px)').addEventListener('change', (e) => e.matches && setMenu(false));

// In-page links glide instead of jumping.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  setMenu(false);
  lenis.scrollTo(target, { duration: 1.6 });
});

// The header steps out of the way while reading down, and returns on the way up.
const nav = document.getElementById('nav');
lenis.on('scroll', ({ scroll, direction }) => {
  if (document.documentElement.classList.contains('menu-open')) return;
  if (direction === 1 && scroll > 140) nav.classList.add('is-hidden');
  else if (direction === -1 || scroll <= 140) nav.classList.remove('is-hidden');
  nav.classList.toggle('is-scrolled', scroll > window.innerHeight * 0.5);
});

const hero = initHero({ lenis, reduce });
initSections({ lenis, reduce });

// ----- loader -----
// Wait for the display faces and the opening frames of the first dish, show honest progress
// while that happens, then lift the loader and play the hero in. It stays up at least long
// enough not to flicker, and never longer than six seconds.
const root = document.documentElement;
const loader = document.getElementById('loader');
const bar = document.querySelector('[data-loader-bar]');
const wait = (ms) => new Promise((res) => setTimeout(res, ms));
const NEED = 10; // frames of the first dish
let got = 0;
let fontsIn = false;
const paintBar = () => bar && (bar.style.transform = `scaleX(${Math.max(0.04, (fontsIn ? 0.3 : 0) + 0.7 * Math.min(1, got / NEED))})`);
const frames = new Promise((res) =>
  hero.first.onFrame(() => {
    got++;
    paintBar();
    if (got >= NEED) res();
  }),
);
const faces = [
  '900 1em "Fraunces Variable"',
  '300 1em "Fraunces Variable"',
  'italic 300 1em "Fraunces Variable"',
  '500 1em "Noto Serif Tamil Variable"',
];
const fonts = Promise.all(faces.map((f) => document.fonts.load(f, 'Biriyani 01 மிஸ்டர்')))
  .catch(() => {})
  .then(() => {
    fontsIn = true;
    root.classList.add('fonts-in');
    paintBar();
  });
lenis.stop();
Promise.all([Promise.race([Promise.all([fonts, frames]), wait(6000)]), wait(reduce ? 0 : 900)]).then(() => {
  if (bar) bar.style.transform = 'scaleX(1)';
  root.classList.remove('is-loading');
  document.querySelector('main').removeAttribute('aria-busy');
  if (loader) {
    loader.classList.add('is-done');
    setTimeout(() => loader.remove(), 900);
  }
  lenis.start();
  hero.open();
});

// Show where you are: the link for the section on screen is highlighted in both menus.
const sectionLinks = [...document.querySelectorAll('.nav__links a, .mnav__links a')];
['dum', 'spices', 'menu', 'tandoor', 'visit'].forEach((id) => {
  const mine = sectionLinks.filter((a) => a.getAttribute('href') === `#${id}`);
  ScrollTrigger.create({
    trigger: `#${id}`,
    start: 'top 55%',
    end: 'bottom 55%',
    onToggle: (self) =>
      mine.forEach((a) => {
        a.classList.toggle('is-current', self.isActive);
        if (self.isActive) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }),
  });
});

document.fonts.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());

if (import.meta.env.DEV) window.__lenis = lenis;
