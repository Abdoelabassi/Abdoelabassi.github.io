"""Cut the photos of each Field Note to comic panels. The pictures are only cropped and resized, never redrawn.

Usage: python3 scripts/crop-comic-panels.py [slug/name ...]
Writes src/assets/field-notes-comic/<slug>/<name>.webp. Needs Pillow."""
import sys, glob, os
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIZE = 1500
# name: (photo number or video still, crop as fractions: left, top, right, bottom)
PANELS = {
    'cern': {
        'cover': ('65', (.12, 0, .88, 1)),
        'wing': ('arrival-1', None),
        'passport': ('01', (.12, .5, 1, 1)),
        'dipole-night': ('30', (0, .05, 1, 1)),
        'dipole-day': ('05', (0, .05, .95, 1)),
        'globe-me': ('34', (0, .3, 1, .92)),
        'badge': ('03', (.15, .02, .85, .72)),
        'rhone': ('40', (0, .2, 1, 1)),
        'statue': ('39', (.1, .15, .9, 1)),
        'rainbow': ('43', None),
        'sc': ('14', None),
        'wall': ('15', (0, .05, 1, .8)),
        'decay': ('synchrocyclotron-2', (0, .1, .95, 1)),
        'lavaux': ('lavaux-3', (0, .15, 1, .9)),
        'paddle': ('52', (0, .25, 1, .9)),
        'chillon': ('53', (0, .08, 1, .75)),
        'ring': ('23', None),
        'group': ('24', (0, .22, 1, .78)),
        'mural': ('64', None),
        'awake': ('63', (0, .05, 1, .72)),
        'rain': ('28', (0, .15, 1, 1)),
        'goodbye': ('29', None),
    },
    'aussois': {
        'cover': ('17', (.22, 0, .84, 1)),
        'cavern': ('01', None),
        'helmet': ('atlas-3', (0, .25, 1, 1)),
        'factory': ('antimatter-1', None),
        'magnets': ('04', (0, .2, 1, .95)),
        'aegis': ('03', (0, .15, 1, .8)),
        'alphag': ('alpha-g', (0, .1, 1, .8)),
        'village': ('06', None),
        'meadow': ('05', (0, .15, 1, .85)),
        'church': ('22', (0, .02, 1, .9)),
        'night': ('25', (0, .15, 1, .9)),
        'hike': ('10', None),
        'sign': ('26', (.05, .18, .85, .98)),
        'icefall': ('12', None),
        'icicle': ('13', None),
        'slide': ('slide-loop', None),
        'huts': ('14', None),
        'stars': ('19', None),
        'me-stars': ('20', (.12, .1, .95, 1)),
        'group': ('27', None),
        'terrace': ('21', (0, .2, 1, 1)),
        'sunset': ('flight-sunset', None),
    },
}


def make(job):
    slug, name = job; src, crop = PANELS[slug][name]
    f = (glob.glob(f'{ROOT}/src/assets/field-notes/{slug}/{src}-*') if src.isdigit() else [f'{ROOT}/public/field-notes/{slug}/{src}.jpg'])[0]
    out = f'{ROOT}/src/assets/field-notes-comic/{slug}'; os.makedirs(out, exist_ok=True)
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    if crop:
        w, h = im.size; x0, y0, x1, y1 = crop; im = im.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))
    im.thumbnail((SIZE, SIZE), Image.LANCZOS)
    im.save(f'{out}/{name}.webp', quality=86, method=4)
    return f'{slug}/{name} {im.width}x{im.height}'

if __name__ == '__main__':
    from multiprocessing import Pool
    jobs = [tuple(a.split('/')) for a in sys.argv[1:]] or [(s, n) for s in PANELS for n in PANELS[s]]
    with Pool(3) as p:
        for d in p.imap_unordered(make, jobs): print(d, flush=True)
