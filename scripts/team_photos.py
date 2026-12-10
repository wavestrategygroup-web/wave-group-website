"""Swap the initials circles on team.html for real photos.

Put photos in assets/team/ named connor, hattan, kion and xavier (.jpg, .jpeg, .png or .webp),
then run:  python3 scripts/team_photos.py
Each photo is center-cropped to 4:5 (face toward the top third), resized to 480x600 and saved as
assets/team/<name>.jpg. People without a photo keep their initials, so you can add them one at a time.
"""
import os, re, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PEOPLE = {'connor': ('CB', 'Connor Bradley'), 'hattan': ('HA', 'Hattan'), 'kion': ('KI', 'Kion'), 'xavier': ('XA', 'Xavier')}
W, H = 480, 600

def prepare(name):
    for ext in ('jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'):
        src = os.path.join(ROOT, 'assets', 'team', f'{name}.{ext}')
        if os.path.exists(src):
            im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
            im = ImageOps.fit(im, (W, H), Image.LANCZOS, centering=(0.5, 0.35))
            out = os.path.join(ROOT, 'assets', 'team', f'{name}.jpg')
            im.save(out, quality=82, optimize=True, progressive=True)
            if src != out: os.remove(src)
            return f'assets/team/{name}.jpg'
    return None

page = os.path.join(ROOT, 'team.html')
html = open(page, encoding='utf-8').read()
done = []
for key, (initials, full) in PEOPLE.items():
    path = prepare(key)
    if not path: continue
    img = f'<img class="photo" src="{path}" alt="{full}" width="{W}" height="{H}" loading="lazy" decoding="async">'
    html, n = re.subn(rf'<div class="avatar" aria-hidden="true">{initials}</div>|<img class="photo" src="assets/team/{key}\.jpg"[^>]*>', img, html, count=1)
    if n: done.append(full)
open(page, 'w', encoding='utf-8').write(html)
print('Photos added for:', ', '.join(done) if done else 'nobody (no photos found in assets/team/)')
