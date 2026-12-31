"""Cut the eight hero dish animations out of the reference frames.

Each frame is cropped to the dish area, then the UI that sat on top of it in the
recording (left text column, rotating badge) is erased so the site can draw its own.
usage: python3 -I hero_seq.py <framesDir> <outDir> [dish,dish,...]
"""
import sys, os, json
import numpy as np
from PIL import Image, ImageFilter

D, OUT = sys.argv[1], sys.argv[2]
only = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
X0, Y0, W, H = 216, 56, 720, 448
RANGES = [(33, 110), (115, 184), (188, 257), (261, 331), (335, 403), (407, 476), (480, 551), (555, 623)]
BCX, BCY = 839.5 - X0, 148.5 - Y0


def crush_blacks(im, lo=5.0, hi=24.0):
    """The recording leaves faint blocky noise in the near-black background; fade it to true black."""
    a = np.asarray(im, dtype=np.float32)
    t = np.clip((a.max(axis=2) - lo) / (hi - lo), 0, 1)
    t = (t * t * (3 - 2 * t))[..., None]
    return Image.fromarray(np.clip(a * t, 0, 255).astype(np.uint8))


def tophat_replace(im, box, size, thr=10, blur=0.7):
    """Remove thin bright strokes (overlaid text) inside box with a morphological opening."""
    x0, y0, x1, y1 = box
    pad = size
    bx = (max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad))
    reg = im.crop(bx)
    opened = reg.filter(ImageFilter.MinFilter(size)).filter(ImageFilter.MaxFilter(size))
    a = np.asarray(reg, dtype=np.float32)
    o = np.asarray(opened, dtype=np.float32)
    m = ((a.max(axis=2) - o.max(axis=2)) > thr).astype(np.uint8) * 255
    mask = Image.fromarray(m).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(blur))
    inner = Image.new('L', reg.size, 0)
    inner.paste(255, (x0 - bx[0], y0 - bx[1], x1 - bx[0], y1 - bx[1]))
    mask = Image.fromarray(np.minimum(np.asarray(mask), np.asarray(inner)))
    fill = opened.filter(ImageFilter.GaussianBlur(1.2))
    im.paste(Image.composite(fill, reg, mask), bx[:2])
    return im


def clean_badge(im):
    cx, cy = BCX, BCY
    R = 58
    box = (int(cx - R), int(cy - R), int(cx + R), int(cy + R))
    reg = im.crop(box)
    opened = reg.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7))
    a = np.asarray(reg, dtype=np.float32)
    o = np.asarray(opened, dtype=np.float32)
    yy, xx = np.mgrid[0:reg.height, 0:reg.width]
    rr = np.hypot(xx + box[0] - cx, yy + box[1] - cy)
    m = (((a.max(axis=2) - o.max(axis=2)) > 8) & (rr > 27) & (rr < 55)).astype(np.uint8) * 255
    mask = Image.fromarray(m).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
    reg = Image.composite(opened.filter(ImageFilter.GaussianBlur(1.5)), reg, mask)
    # centre icon: fill the disc from the clean circle around it
    a = np.asarray(reg, dtype=np.float32).copy()
    rb = 20.0
    lx, ly = cx - box[0], cy - box[1]
    dx, dy = xx - lx, yy - ly
    r = np.hypot(dx, dy)
    th = np.arctan2(dy, dx)

    def samp(ang):
        px = np.clip(np.round(lx + rb * np.cos(ang)).astype(int), 0, reg.width - 1)
        py = np.clip(np.round(ly + rb * np.sin(ang)).astype(int), 0, reg.height - 1)
        return a[py, px]

    w = (0.5 * (1 - r / rb))[..., None]
    filled = (1 - w) * samp(th) + w * samp(th + np.pi)
    b = a.copy()
    b[r < rb] = filled[r < rb]
    blurred = np.asarray(Image.fromarray(b.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2)), dtype=np.float32)
    soft = np.clip((rb + 2 - r) / 4, 0, 1)[..., None]
    b = b * (1 - soft) + blurred * soft
    im.paste(Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)), box[:2])
    return im


counts = []
for di, (a0, a1) in enumerate(RANGES, start=1):
    frames = list(range(a0, a1 + 1))
    counts.append(len(frames))
    if only and di not in only:
        continue
    od = os.path.join(OUT, f'd{di}')
    os.makedirs(od, exist_ok=True)
    for k, n in enumerate(frames):
        im = Image.open(f'{D}/f_{n:04d}.jpg').convert('RGB').crop((X0, Y0, X0 + W, Y0 + H))
        im = tophat_replace(im, (0, 168, 92, 228), 9)   # title line
        im = tophat_replace(im, (0, 228, 60, 276), 9)   # tail of the italic line
        im = tophat_replace(im, (0, 276, 92, 396), 5)   # description and price row
        im = clean_badge(im)
        im = crush_blacks(im)
        im.save(os.path.join(od, f'{k:03d}.webp'), quality=80, method=5)
    print('dish', di, len(frames), 'frames', flush=True)
print(json.dumps(counts))
