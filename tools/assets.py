"""Cut the remaining assets out of the reference frames: spice loop, ghee pour, card stills.
usage: python3 -I assets.py <framesDir> <publicDir> [spice,ghee,stills,visit]
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

D, PUB = sys.argv[1], sys.argv[2]
what = sys.argv[3].split(',') if len(sys.argv) > 3 else ['spice', 'ghee', 'stills', 'visit']


def F(n):
    return Image.open(f'{D}/f_{n:04d}.jpg').convert('RGB')


def fill_masked(im, mask, radii=(6, 14, 34)):
    """Fill masked pixels from their surroundings (normalised blur at growing radii)."""
    a = np.asarray(im, dtype=np.float32)
    m = np.asarray(mask, dtype=np.float32) / 255.0
    keep = 1.0 - m
    out = a.copy()
    todo = m > 0.02
    filled = np.zeros(m.shape, dtype=bool)
    for r in radii:
        num = np.asarray(Image.fromarray((a * keep[..., None]).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), dtype=np.float32)
        den = np.asarray(Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), dtype=np.float32) / 255.0
        ok = todo & ~filled & (den > 0.12)
        est = num / np.maximum(den, 1e-3)[..., None]
        out[ok] = est[ok]
        filled |= ok
    rest = todo & ~filled
    out[rest] = 0
    soft = np.asarray(mask.filter(ImageFilter.GaussianBlur(1.5)), dtype=np.float32)[..., None] / 255.0
    soft = np.maximum(soft, m[..., None])
    res = a * (1 - soft) + out * soft
    return Image.fromarray(np.clip(res, 0, 255).astype(np.uint8))


def crush_blacks(im, lo=5.0, hi=24.0):
    """Fade the faint blocky noise of the recording's near-black background to true black."""
    a = np.asarray(im, dtype=np.float32)
    t = np.clip((a.max(axis=2) - lo) / (hi - lo), 0, 1)
    t = (t * t * (3 - 2 * t))[..., None]
    return Image.fromarray(np.clip(a * t, 0, 255).astype(np.uint8))


def thin_bright_mask(im, box, size, thr):
    x0, y0, x1, y1 = box
    reg = im.crop(box)
    opened = reg.filter(ImageFilter.MinFilter(size)).filter(ImageFilter.MaxFilter(size))
    a = np.asarray(reg, dtype=np.float32)
    o = np.asarray(opened, dtype=np.float32)
    m = ((a.max(axis=2) - o.max(axis=2)) > thr).astype(np.uint8) * 255
    full = Image.new('L', im.size, 0)
    full.paste(Image.fromarray(m), (x0, y0))
    return full


if 'spice' in what:
    od = os.path.join(PUB, 'seq', 'spice'); os.makedirs(od, exist_ok=True)
    # the left column is pinned for frames 909-931; either side of that it is still moving
    offs = {908: 32, 932: -7, 933: -38, 934: -69, 935: -100}
    X0, Y0, W, H = 40, 318, 448, 286
    for k, n in enumerate(range(908, 936)):
        o = offs.get(n, 0)
        im = F(n).crop((X0, Y0 + o, X0 + W, Y0 + o + H))
        # erase the "04/11" counter in the corner
        m = thin_bright_mask(im, (384, 244, 448, 276), 7, 12).filter(ImageFilter.MaxFilter(7))
        im = crush_blacks(fill_masked(im, m, radii=(5, 12)))
        im.save(os.path.join(od, f'{k:03d}.webp'), quality=82, method=5)
    print('spice', 28)

if 'ghee' in what:
    od = os.path.join(PUB, 'seq', 'ghee'); os.makedirs(od, exist_ok=True)
    for f in os.listdir(od):
        os.remove(os.path.join(od, f))
    first, last = 1050, 1076
    # final boxes of the three display lines, and the frames during which each one slides/fades in
    LINES = [
        dict(box=(0, 140, 830, 294), enter=(1050, 1057)),     # Butter.   (comes in from the left)
        dict(box=(420, 282, 930, 446), enter=(1056, 1062)),   # Ghee.     (comes in from the right)
        dict(box=(0, 430, 900, 590), enter=(1061, 1067)),     # Patience. (comes in from the left)
    ]
    prev = None
    for k, n in enumerate(range(first, last + 1)):
        im = F(n)
        if n == 1050:  # last sparks of the section above, top-left corner
            veil = Image.new('L', im.size, 0)
            dr0 = ImageDraw.Draw(veil); dr0.rectangle([0, 0, 370, 40], fill=255); dr0.rectangle([820, 0, 1152, 40], fill=255)
            im = Image.composite(Image.new('RGB', im.size, 0), im, veil.filter(ImageFilter.GaussianBlur(5)))
        # while a line is animating in it is blurred and half transparent: freeze its band from the last clean frame
        if prev is not None:
            band = Image.new('L', im.size, 0)
            hit = False
            for ln in LINES:
                if ln['enter'][0] <= n <= ln['enter'][1]:
                    ImageDraw.Draw(band).rectangle(ln['box'], fill=255); hit = True
            if hit:
                im = Image.composite(prev, im, band.filter(ImageFilter.GaussianBlur(10)))
        a = np.asarray(im, dtype=np.float32)
        mx, mn = a.max(axis=2), a.min(axis=2)
        sat = (mx - mn) / np.maximum(mx, 1)
        mask = np.zeros(mx.shape, dtype=bool)
        zone = np.zeros_like(mask); zone[120:600, 0:960] = True
        mask |= zone & (sat < 0.30) & (mx > 26)       # cream display text: bright enough and nearly grey
        m = Image.fromarray(mask.astype(np.uint8) * 255)
        m = m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(13))
        if n > 1062:  # thin outlined "Ghee." once it has settled
            g = thin_bright_mask(im, (425, 284, 745, 446), 9, 12).filter(ImageFilter.MaxFilter(7))
            m = Image.fromarray(np.maximum(np.asarray(m), np.asarray(g)))
        im = fill_masked(im, m, radii=(6, 14, 34, 70, 140))
        if n >= 1069:  # floating cards rising from the bottom corners
            top = {1069: 690, 1070: 655, 1071: 625, 1072: 582, 1073: 556, 1074: 526, 1075: 500, 1076: 462}[n]
            veil = Image.new('L', im.size, 0)
            dr = ImageDraw.Draw(veil)
            dr.rectangle([36, top, 296, 720], fill=255)
            dr.rectangle([846, top, 1104, 720], fill=255)
            im = Image.composite(Image.new('RGB', im.size, 0), im, veil.filter(ImageFilter.GaussianBlur(14)))
        prev = im
        crush_blacks(im).save(os.path.join(od, f'{k:03d}.webp'), quality=80, method=5)
    print('ghee', last - first + 1)

if 'stills' in what:
    od = os.path.join(PUB, 'img'); os.makedirs(od, exist_ok=True)
    F(776).crop((523, 162, 911, 608)).save(os.path.join(od, 'parboil.webp'), quality=86, method=6)
    F(812).crop((730, 20, 1118, 466)).save(os.path.join(od, 'lift.webp'), quality=86, method=6)
    print('stills')

if 'visit' in what:
    od = os.path.join(PUB, 'img'); os.makedirs(od, exist_ok=True)
    # blurred shopfront behind the visit section: lift the text off one frame and soften what is left
    im = F(1146)
    a = np.asarray(im, dtype=np.float32)
    mx, mn = a.max(axis=2), a.min(axis=2)
    text = (mx > 105) | ((mx > 70) & ((mx - mn) / np.maximum(mx, 1) < 0.25))
    m = Image.fromarray(text.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(17))
    im = fill_masked(im, m, radii=(10, 24, 60, 140)).filter(ImageFilter.GaussianBlur(7))
    im.save(os.path.join(od, 'visit-bg.webp'), quality=72, method=6)
    print('visit')
