"""Generate the WEBZO "data dunes" illustration blocks (scape, scape_short, footer_waves, cta_waves).
Run: python3 _build/gen_scape.py   then   python3 _build/build.py
"""
import math, sys, os

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # website root
P = 1600  # period in viewBox units; each layer SVG is 2 periods wide (3200) and drifts by -50%

def wave(H, base, comps, n=28):
    """Periodic smooth path. comps: list of (k, amp, phase) with integer k cycles per period."""
    pts = []
    for i in range(2 * n + 1):
        x = i * (2 * P) / (2 * n)
        y = base + sum(a * math.sin(2 * math.pi * k * x / P + ph) for k, a, ph in comps)
        pts.append((x, y))
    # Catmull-Rom -> cubic Bezier
    d = f"M{pts[0][0]:.0f} {pts[0][1]:.1f}"
    for i in range(len(pts) - 1):
        p0 = pts[i - 1] if i > 0 else (pts[0][0] - (pts[1][0] - pts[0][0]), pts[-2][1])
        p1, p2 = pts[i], pts[i + 1]
        p3 = pts[i + 2] if i + 2 < len(pts) else (p2[0] + (p2[0] - p1[0]), pts[1][1])
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{c1[0]:.0f} {c1[1]:.1f} {c2[0]:.0f} {c2[1]:.1f} {p2[0]:.0f} {p2[1]:.1f}"
    crest = d
    fill = d + f"V{H}H0Z"
    return fill, crest

H = 300
far_fill, far_crest = wave(H, 150, [(1, 38, .4), (2, 22, 1.9), (3, 7, .7)])
mid_fill, mid_crest = wave(H, 160, [(1, 30, 2.2), (2, 20, .1), (4, 5, 2.8)])
near_fill, near_crest = wave(H, 140, [(2, 26, 1.2), (3, 10, 2.6)])

def layer(cls, depth, grad_id, stops, fill, crest, crest_style, extra=''):
    st = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    return f'''<div class="scape__layer scape__layer--{cls}" data-depth="{depth}">
          <svg class="scape__drift" viewBox="0 0 {2*P} {H}" preserveAspectRatio="none">
            <defs><linearGradient id="{grad_id}" x1="0" y1="0" x2="0" y2="1">{st}</linearGradient></defs>
            <path d="{fill}" fill="url(#{grad_id})"/>
            <path d="{crest}" fill="none" {crest_style} vector-effect="non-scaling-stroke"/>{extra}
          </svg>
        </div>'''

# A soft cloud made of overlapping circles (painted look via gradient, no blur filter).
def cloud(cid, w=260):
    return f'''<svg viewBox="0 0 260 110" width="{w}" height="{w*110//260}">
            <defs><linearGradient id="{cid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F7FBFC"/><stop offset="1" stop-color="#E8F3F6" stop-opacity="0"/></linearGradient></defs>
            <path d="M28 96a26 26 0 0 1 8-50 38 38 0 0 1 70-18 44 44 0 0 1 78 10 32 32 0 0 1 48 34 22 22 0 0 1-6 24z" fill="url(#{cid})"/>
          </svg>'''

def scape(prefix, short=False):
    sky = f'''<div class="scape__layer scape__sky" data-depth="0.45">
          <svg class="scape__net" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice">
            <g fill="none" stroke="#0A7F8C" stroke-opacity=".16" stroke-width="1.2">
              <path d="M-40 420 C 300 250 700 170 1640 210" stroke-dasharray="3 9"/>
              <path d="M-40 330 C 420 150 980 110 1640 120" stroke-dasharray="2 10" stroke-opacity=".12"/>
            </g>
            <g fill="none" stroke="#111419" stroke-opacity=".1" stroke-width="1">
              <path d="M180 150 L300 92 L420 160 L560 104"/><path d="M1060 70 L1180 132 L1320 84 L1440 150"/>
            </g>
            <g fill="#111419" fill-opacity=".28">
              <circle class="twinkle" cx="180" cy="150" r="3"/><circle class="twinkle tw2" cx="300" cy="92" r="2.5"/>
              <circle class="twinkle tw3" cx="420" cy="160" r="3"/><circle class="twinkle" cx="560" cy="104" r="2"/>
              <circle class="twinkle tw2" cx="1060" cy="70" r="2.5"/><circle class="twinkle tw3" cx="1180" cy="132" r="3"/>
              <circle class="twinkle" cx="1320" cy="84" r="2.5"/><circle class="twinkle tw2" cx="1440" cy="150" r="3"/>
            </g>
            <g fill="#00D8E8"><circle class="twinkle tw3" cx="300" cy="92" r="6" fill-opacity=".35"/><circle class="twinkle" cx="1180" cy="132" r="7" fill-opacity=".3"/></g>
          </svg>
        </div>
        <div class="scape__cloud scape__cloud--1" data-depth="0.38"><div class="scape__float">{cloud(prefix+'c1', 240)}</div></div>
        <div class="scape__cloud scape__cloud--2" data-depth="0.3"><div class="scape__float scape__float--b">{cloud(prefix+'c2', 170)}</div></div>
        <div class="scape__cloud scape__cloud--3" data-depth="0.34"><div class="scape__float scape__float--c">{cloud(prefix+'c3', 200)}</div></div>'''
    nodes = '''
            <g class="scape__nodes" fill="#00D8E8"><circle cx="260" cy="64" r="5"/><circle cx="1120" cy="88" r="4"/><circle cx="1860" cy="64" r="5"/><circle cx="2720" cy="88" r="4"/></g>'''
    far = layer('far', 0.28, prefix + 'gf', [(0, '#CFE3EC'), (1, '#EAF2F6')], far_fill, far_crest,
                'stroke="#FFFFFF" stroke-opacity=".7" stroke-width="2"')
    mid = layer('mid', 0.16, prefix + 'gm', [(0, '#B4E6EE'), (.55, '#D9F1F5'), (1, '#EEF7F9')], mid_fill, mid_crest,
                'stroke="#00B5C4" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="1 7" stroke-linecap="round"', nodes)
    near = layer('near', 0.06, prefix + 'gn', [(0, '#DDF3F6'), (.6, '#F1F8FA'), (1, '#F6F8FB')], near_fill, near_crest,
                 'stroke="#FFFFFF" stroke-width="2.5"')
    cls = 'scape scape--short' if short else 'scape'
    return f'''<div class="{cls}" aria-hidden="true">
        {sky}
        {far}
        {mid}
        {near}
      </div>
'''

def footer_waves():
    f1, c1 = wave(120, 60, [(2, 18, .9), (3, 8, 2.1)], 32)
    f2, c2 = wave(120, 78, [(1, 14, 1.7), (4, 6, .2)], 32)
    return f'''<div class="footer__waves" aria-hidden="true">
      <svg class="scape__drift scape__drift--slow" viewBox="0 0 {2*P} 120" preserveAspectRatio="none"><path d="{f1}" fill="#DCEEF3"/></svg>
      <svg class="scape__drift scape__drift--rev" viewBox="0 0 {2*P} 120" preserveAspectRatio="none"><path d="{f2}" fill="#EAF3F6"/><path d="{c2}" fill="none" stroke="#00B5C4" stroke-opacity=".4" stroke-width="1.5" stroke-dasharray="1 7" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
    </div>
'''

def cta_waves():
    f1, c1 = wave(120, 70, [(1, 16, .5), (3, 8, 1.4)], 24)
    return f'''<svg class="cta__waves" viewBox="0 0 {2*P} 120" preserveAspectRatio="none" aria-hidden="true"><path d="{f1}" fill="#00D8E8" fill-opacity=".09"/><path d="{c1}" fill="none" stroke="#00B5C4" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="1 7" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>'''

blocks = os.path.join(OUT, '_build', 'blocks')
open(os.path.join(blocks, 'scape.html'), 'w').write(scape('h'))
open(os.path.join(blocks, 'scape_short.html'), 'w').write(scape('p', short=True))
open(os.path.join(blocks, 'footer_waves.html'), 'w').write(footer_waves())
open(os.path.join(blocks, 'cta_waves.html'), 'w').write(cta_waves())
print('ok')
