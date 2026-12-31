"""Redraw a photo as inked, halftoned comic art. Usage: python3 scripts/ink-comic-panels.py [slug/name ...]

Reads the photos and video stills of each Field Note and writes the comic panels to
src/assets/field-notes-comic/<slug>/<name>.webp. Needs numpy, scipy and Pillow."""
import sys, glob, os, numpy as np
from PIL import Image, ImageOps
from scipy.ndimage import gaussian_filter as G, uniform_filter as U, sobel, map_coordinates

def kuwahara(a, r):
    # eight round brush dabs around each pixel; the flattest ones win
    sg = r * .5; L = a.mean(2); m = G(L, sg); sd = np.sqrt(np.maximum(G(L * L, sg) - m * m, 1e-7))
    C = np.stack([G(a[..., i], sg) for i in range(3)], 2)
    num = np.zeros_like(a); den = np.zeros_like(L)
    for t in range(8):
        dy, dx = round(r * .85 * np.sin(t * np.pi / 4)), round(r * .85 * np.cos(t * np.pi / 4))
        w = 1 / (np.roll(sd, (dy, dx), (0, 1)) + .004) ** 6 
        num += np.roll(C, (dy, dx), (0, 1)) * w[..., None]; den += w
    return num / den[..., None]

def ink(im, size=1500, crop=None, gamma=1.0, sat=1.35, line=1.0, black=0.1, lift=0.0, dots=0.5, tint=None, tintk=0.0, levels=7, r=5, stretch=(0.6, 99.6)):
    im = ImageOps.exif_transpose(im).convert('RGB')
    if crop:
        w, h = im.size; x0, y0, x1, y1 = crop; im = im.crop((int(x0*w), int(y0*h), int(x1*w), int(y1*h)))
    k = size / max(im.size); im = im.resize((round(im.width*k), round(im.height*k)), Image.LANCZOS)
    a = np.asarray(im, np.float32) / 255
    a = np.pad(a, ((16, 16), (16, 16), (0, 0)), 'reflect')
    L = a @ np.float32([.299, .587, .114])
    lo, hi = np.percentile(L, stretch); hi = max(hi, .35); a = np.clip((a - lo) / max(hi - lo, .05), 0, 1) ** gamma
    a = a + lift * (1 - a) * np.exp(-((a @ np.float32([.299, .587, .114]) - .18) / .18) ** 2)[..., None]
    # local contrast, then two flattening passes
    L = a @ np.float32([.299, .587, .114]); a = np.clip(a + 0.45 * (L - G(L, 40))[..., None], 0, 1)
    src = a
    for q in (r, r, max(3, r - 2)): a = kuwahara(a, q)
    L = a @ np.float32([.299, .587, .114])
    # soft tone steps
    q = L * levels; f = np.floor(q); t = q - f; Lq = (f + 1 / (1 + np.exp(-14 * (t - .5)))) / levels
    c = a - L[..., None]
    if tint is not None: 
        tc = np.float32(tint) / 255; tc = tc - tc @ np.float32([.299, .587, .114]); c = c * (1 - tintk) + tc * tintk * (4 * L * (1 - L))[..., None]
    col = np.clip(Lq[..., None] * 0.94 + 0.05 + c * sat, 0, 1)
    # ink lines (extended difference of gaussians) and solid blacks
    S = src @ np.float32([.299, .587, .114]); S = G(S, .8) * .6 + L * .4
    e = np.zeros_like(S)
    for sg, w in ((1.3, 1.0), (2.6, .8)):
        d = G(S, sg) - G(S, sg * 1.6); e = np.maximum(e, w * np.clip(-d * 38 * line - .28, 0, 1))
    blk = np.clip((black - G(L, 1.5)) * 14, 0, 1)
    # rim light inside the blacks so shapes stay readable
    inkm = np.clip(np.maximum(e, blk * .92), 0, 1)
    # 45 degree halftone in the shadows and mid tones
    H, W = L.shape; y, x = np.mgrid[0:H, 0:W].astype(np.float32); p = 7.5; u, v = (x + y) / p, (x - y) / p
    cell = (np.cos(np.pi * u) * np.cos(np.pi * v)) ** 2
    tone = np.clip((.62 - G(L, 3)) / .62, 0, 1) * .75
    dot = 1 / (1 + np.exp(-12 * (cell - (1 - tone)))) * dots
    col = col * (1 - .55 * dot[..., None])
    ic = np.float32([18, 16, 28]) / 255
    out = col * (1 - inkm[..., None]) + ic * inkm[..., None]
    # warm newsprint
    out = out * np.float32([1.0, .985, .945]) + np.float32([.012, .008, .0])
    out += (np.random.default_rng(1).normal(0, .012, L.shape))[..., None]
    return Image.fromarray((np.clip(out[16:-16, 16:-16], 0, 1) * 255).astype('uint8'))

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BLUE = dict(tint=(60, 90, 230), tintk=.7)
# name: (photo number or video still, options)
PANELS = {
    'cern': {
        'cover': ('65', dict(crop=(.12, 0, .88, 1), lift=.2, black=.07)),
        'wing': ('arrival-1', dict(sat=1.6)),
        'passport': ('01', dict(crop=(.12, .5, 1, 1), lift=.12)),
        'dipole-night': ('30', dict(crop=(0, .05, 1, 1), lift=.12, gamma=.85)),
        'dipole-day': ('05', dict(crop=(0, .05, .95, 1), lift=.15)),
        'globe-me': ('34', dict(crop=(0, .3, 1, .92), lift=.15)),
        'badge': ('03', dict(crop=(.15, .02, .85, .72), lift=.2, r=4)),
        'rhone': ('40', dict(crop=(0, .2, 1, 1), lift=.25, sat=1.6)),
        'statue': ('39', dict(crop=(.1, .15, .9, 1), lift=.15, sat=1.6)),
        'rainbow': ('43', dict(sat=2.0)),
        'sc': ('14', dict(lift=.1)),
        'wall': ('15', dict(crop=(0, .05, 1, .8), lift=.12)),
        'decay': ('synchrocyclotron-2', dict(crop=(0, .1, .95, 1), lift=.05)),
        'lavaux': ('lavaux-3', dict(crop=(0, .15, 1, .9))),
        'paddle': ('52', dict(crop=(0, .25, 1, .9))),
        'chillon': ('53', dict(crop=(0, .08, 1, .75))),
        'ring': ('23', dict(lift=.22, r=4)),
        'group': ('24', dict(crop=(0, .22, 1, .78), lift=.1, r=3)),
        'mural': ('64', dict(lift=.15, r=4)),
        'awake': ('63', dict(crop=(0, .05, 1, .72), lift=.12)),
        'rain': ('28', dict(crop=(0, .15, 1, 1), lift=.05)),
        'goodbye': ('29', dict(lift=.2, r=4)),
    },
    'aussois': {
        'cover': ('17', dict(crop=(.22, 0, .84, 1), gamma=1.7, sat=1.1, stretch=(.6, 99.95), r=3, **BLUE)),
        'cavern': ('01', dict(lift=.15, sat=1.7)),
        'helmet': ('atlas-3', dict(crop=(0, .25, 1, 1), lift=.12)),
        'factory': ('antimatter-1', dict(lift=.1)),
        'magnets': ('04', dict(crop=(0, .2, 1, .95), lift=.12)),
        'aegis': ('03', dict(crop=(0, .15, 1, .8), lift=.12)),
        'alphag': ('alpha-g', dict(crop=(0, .1, 1, .8), lift=.1)),
        'village': ('06', dict(lift=.2)),
        'meadow': ('05', dict(crop=(0, .15, 1, .85), lift=.1)),
        'church': ('22', dict(crop=(0, .02, 1, .9), lift=.15, gamma=.8)),
        'night': ('25', dict(crop=(0, .15, 1, .9), gamma=.8, lift=.12, **BLUE)),
        'hike': ('10', dict(lift=.12)),
        'sign': ('26', dict(crop=(.05, .18, .85, .98), lift=.12)),
        'icefall': ('12', {}),
        'icicle': ('13', {}),
        'slide': ('slide-loop', dict(lift=.05)),
        'huts': ('14', dict(lift=.15)),
        'stars': ('19', dict(gamma=1.6, r=3, stretch=(.6, 99.95))),
        'me-stars': ('20', dict(crop=(.12, .1, .95, 1), gamma=.75, lift=.12, r=4)),
        'group': ('27', dict(lift=.12, r=3)),
        'terrace': ('21', dict(crop=(0, .2, 1, 1), lift=.25, r=4)),
        'sunset': ('flight-sunset', dict(lift=.05)),
    },
}

def make(job):
    slug, name = job; src, opt = PANELS[slug][name]
    f = (glob.glob(f'{ROOT}/src/assets/field-notes/{slug}/{src}-*') if src.isdigit() else [f'{ROOT}/public/field-notes/{slug}/{src}.jpg'])[0]
    out = f'{ROOT}/src/assets/field-notes-comic/{slug}'; os.makedirs(out, exist_ok=True)
    ink(Image.open(f), **{'size': 1300, **opt}).save(f'{out}/{name}.webp', quality=80, method=4)
    return f'{slug}/{name}'

if __name__ == '__main__':
    from multiprocessing import Pool
    jobs = [tuple(a.split('/')) for a in sys.argv[1:]] or [(s, n) for s in PANELS for n in PANELS[s]]
    with Pool(3) as p:
        for d in p.imap_unordered(make, jobs): print(d, flush=True)
