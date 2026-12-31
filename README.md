# Mr. Biriyani
 
###  Mr. Biriyani : [Live](https://mohansince1999.github.io/restaurant-live/)
 

A scroll-driven one-page site for a Hyderabadi dum biryani restaurant. Every animation is tied to the scroll position: dishes open, explode and change as you move down the page.

The design, copy and food imagery were rebuilt from a screen recording of the design. The dish animations are image sequences cut out of that recording.

## Run it

Needs Node 20.19 or newer (or 22.12 and up).

```bash
npm install
npm run dev
```

The dev server opens on `http://127.0.0.1:5176`.

```bash
npm run build     # production build into dist/
npm run preview   # serve the build locally
```

The build uses relative paths (`base: './'`), so `dist/` can be hosted from any folder.

## What is on the page

| Section | What happens on scroll |
| --- | --- |
| Hero | Pinned stage with eight dishes. Scroll scrubs each dish frame by frame; crossing into the next dish swaps the number, title, price, accent colour and the big word. |
| Marquee | Two rows running in opposite directions, pushed along by scroll speed. |
| 01 The Dum | A paragraph that lights up word by word, with small inline pictures. |
| 02 Five Steps | Pinned horizontal track of five cards. |
| BIRIYANI | The word works as a window onto the biryani, zooms open, then the pot seals itself again. |
| 03 In the Handi | Eleven spices beside a pinned spice picture; the row at the reading line is highlighted. |
| 04 The Menu | Eight featured rows with a picture that follows the cursor, then a tabbed full menu. |
| 05 From the Tandoor | Temperature counts up, embers drift, three cards scrub. |
| Butter. Ghee. Patience. | Pinned ghee pour with three words arriving and dish cards floating up. |
| 06 House Rules | A small quote carousel. |
| 07 Visit | Live Adelaide clock, open or closed status, hours and contact. |

## Where things live

```
index.html          page markup
src/
  main.js           fonts, smooth scroll, header behaviour
  hero.js           the pinned eight-dish hero
  sections.js       every section below the hero
  seq.js            image-sequence loader and canvas helpers
  data.js           all copy, prices, menu items and colours
  style.css         all styles
public/
  seq/d1 … d8       frames for the eight dishes
  seq/spice         spice loop
  seq/ghee          ghee pour
  img/              stills and the visit background
tools/              scripts that cut the frames out of the recording
```

### Changing content

All text, prices, menu items and per-dish colours are in `src/data.js`. Nothing else needs to change for a copy edit.

Opening hours and the time zone are in `HOURS` at the bottom of that file; the open or closed status in the header and the visit section is worked out from it.

### Changing the image sequences

Each folder in `public/seq` holds numbered frames (`000.webp`, `001.webp`, …). If you replace a sequence with a different number of frames, update its count in `COUNTS` at the top of `src/seq.js`, and the `frames` value for that dish in `src/data.js`.

Frames load coarse to fine (first frame, then every eighth, fourth, second, then the rest), so a fast scroll always has something close to draw.

## Placeholder content

These are stand-ins and should be replaced with the real details before the site goes live:

- Phone number `0400 000 000` and the Instagram handle.
- The address, which only says "Adelaide, South Australia".
- Menu items in every tab except Biryani.
- House rules 2 to 4.

## Known limits

- The source recording was 1152 × 720, so the food imagery is soft on large screens. Swapping in higher-resolution frames is a drop-in change (see above).
- The lower edge of each hero dish fades out, because the big word covered it in the recording.
- The ghee pour runs until the splash and then holds; the display text that was baked into those frames has been erased, which leaves the liquid behind the words slightly blurred.
- Image sequences total about 14 MB. They load progressively, but this is a heavy page for a slow connection.

## Regenerating the frames

Only needed if the crops themselves have to change. The scripts in `tools/` are specific to the original recording: frame ranges and crop boxes are hard-coded.

Requirements: Google Chrome, `playwright-core`, and Python 3 with Pillow and numpy. `tools/extract.mjs` has two machine-specific paths written into it, one to a `playwright-core` install (line 7) and one to Chrome (line 41); change both to match your machine.

```bash
node tools/extract.mjs recording.mp4 frames
python3 tools/hero_seq.py frames public/seq
python3 tools/assets.py frames public
```

`extract.mjs` drives headless Chrome to save every frame as a JPEG, so no ffmpeg is needed.

## Built with

[Vite](https://vite.dev), [GSAP](https://gsap.com) with ScrollTrigger, [Lenis](https://lenis.darkroom.engineering), and the Fraunces, Instrument Sans, JetBrains Mono and Noto Serif Devanagari typefaces from [Fontsource](https://fontsource.org).
