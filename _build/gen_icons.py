#!/usr/bin/env python3
"""Generate the WEBZO favicon / app-icon set from the ring-and-dot mark.

Geometry is taken from the logo (Webzo_Banner): cyan ring with a dot up and
to the left of centre, on dark navy. Small sizes use a thicker ring and a
larger dot so the mark still reads at 16 px.
Run:  python3 _build/gen_icons.py   (needs Pillow)
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'assets', 'img')
NAVY = (17, 20, 25, 255)      # #111419
CYAN = (10, 202, 219, 255)    # #0ACADB, sampled from the logo
SS = 8                        # supersampling factor

# Ring centre is the icon centre; dot offset and size relative to ring radius (from the logo).
DOT_DX, DOT_DY, DOT_R = -0.30, -0.15, 0.20

def mark(size, ring_r, stroke, dot_r=None, bg='round', radius=0.22):
    """ring_r and stroke are fractions of the icon size. bg: 'round' | 'square' | None."""
    S = size * SS
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if bg == 'round':
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius), fill=NAVY)
    elif bg == 'square':
        d.rectangle([0, 0, S, S], fill=NAVY)
    c, R, w = S / 2, ring_r * S, stroke * S
    d.ellipse([c - R - w / 2, c - R - w / 2, c + R + w / 2, c + R + w / 2], fill=CYAN)
    d.ellipse([c - R + w / 2, c - R + w / 2, c + R - w / 2, c + R - w / 2],
              fill=NAVY if bg else (0, 0, 0, 0))
    dr = (dot_r or DOT_R) * R
    dx, dy = c + DOT_DX * R, c + DOT_DY * R
    d.ellipse([dx - dr, dy - dr, dx + dr, dy + dr], fill=CYAN)
    return im.resize((size, size), Image.LANCZOS)

# Tuned per size: small icons get a bolder ring and bigger dot.
small = lambda s: mark(s, 0.315, 0.13, dot_r=0.30, radius=0.2)
std = lambda s: mark(s, 0.31, 0.085, dot_r=0.24)

out = {
    'favicon-16.png': small(16),
    'favicon-32.png': small(32),
    'favicon-48.png': mark(48, 0.31, 0.1, dot_r=0.26),
    'apple-touch-icon.png': mark(180, 0.29, 0.07, dot_r=0.22, bg='square'),
    'icon-192.png': std(192),
    'icon-512.png': std(512),
    # Maskable: full-bleed background, mark inside the 80 % safe zone.
    'icon-maskable-512.png': mark(512, 0.24, 0.055, dot_r=0.22, bg='square'),
}
for name, im in out.items():
    im.save(os.path.join(IMG, name), optimize=True)
out['favicon-48.png'].save(os.path.join(ROOT, 'favicon.ico'),
                           sizes=[(16, 16), (32, 32), (48, 48)],
                           append_images=[out['favicon-16.png'], out['favicon-32.png']])

# Vector favicon for modern browsers (same proportions as the 32 px PNG).
R, w = 0.315 * 64, 0.13 * 64
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
       f'<rect width="64" height="64" rx="12.8" fill="#111419"/>'
       f'<circle cx="32" cy="32" r="{R:.2f}" fill="none" stroke="#0ACADB" stroke-width="{w:.2f}"/>'
       f'<circle cx="{32 + DOT_DX * R:.2f}" cy="{32 + DOT_DY * R:.2f}" r="{0.30 * R:.2f}" fill="#0ACADB"/></svg>\n')
with open(os.path.join(IMG, 'favicon.svg'), 'w') as f:
    f.write(svg)
print('icons written:', ', '.join(out), 'favicon.ico, favicon.svg')
