#!/usr/bin/env python3
"""Build the enaasan logo SVGs with the lettering converted to outlines.

The wordmark is "en" + "aasan" set in Syne ExtraBold (800) with -0.02em letter-spacing,
exactly as the site's nav logo. Outlines mean the logo looks the same everywhere,
whether or not Syne is installed.

Usage: python3 scripts/build-brand-logos.py path/to/syne-latin-800-normal.woff2
(Syne is free under the SIL Open Font License; @fontsource/syne on npm ships the woff2.)
"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

OUT = os.path.join(os.path.dirname(__file__), '..', 'knowledge', 'assets', 'logos')
NAVY, CHALK, GOLD = '#0D1B2A', '#F2EFE9', '#F0A500'
LIGHT_INK, LIGHT_GOLD = '#2A2520', '#A86F00'   # light-background versions (see brand-kit.md)

font = TTFont(sys.argv[1])
gs = font.getGlyphSet()
cmap = font.getBestCmap()
upm = font['head'].unitsPerEm
SIZE = 100.0                      # font size in SVG units
scale = SIZE / upm
TRACK = -0.02 * SIZE              # letter-spacing -0.02em


def outline(text, x0=0.0, baseline=0.0):
    """Return (list of path 'd' per character, advance end x)."""
    paths, x = [], x0
    for ch in text:
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        # font units -> svg units, flip y
        tpen = TransformPen(pen, (scale, 0, 0, -scale, x, baseline))
        gs[g].draw(tpen)
        paths.append(pen.getCommands())
        x += gs[g].width * scale + TRACK
    return paths, x - TRACK


def bounds(text):
    bp = BoundsPen(gs)
    x = 0.0
    xmin = ymin = 1e9; xmax = ymax = -1e9
    for ch in text:
        g = cmap[ord(ch)]
        bp = BoundsPen(gs)
        gs[g].draw(bp)
        if bp.bounds:
            a, b, c, d = bp.bounds
            xmin = min(xmin, x + a * scale); xmax = max(xmax, x + c * scale)
            ymin = min(ymin, -d * scale); ymax = max(ymax, -b * scale)
        x += gs[g].width * scale + TRACK
    return xmin, ymin, xmax, ymax


def wordmark(name, c1, c2, bg=None, title='enaasan'):
    xmin, ymin, xmax, ymax = bounds('enaasan')
    pad = 0.0
    w, h = xmax - xmin, ymax - ymin
    en, xend = outline('en', -xmin, -ymin)
    aasan, _ = outline('aasan', xend + TRACK, -ymin)
    body = ''
    if bg:
        pad = h * 0.6
        body += f'<rect width="{w + 2*pad:.1f}" height="{h + 2*pad:.1f}" fill="{bg}"/>'
    g = f'<g transform="translate({pad:.1f} {pad:.1f})">'
    g += f'<path fill="{c1}" d="{" ".join(en)}"/>'
    g += f'<path fill="{c2}" d="{" ".join(aasan)}"/></g>'
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w + 2*pad:.1f} {h + 2*pad:.1f}" '
           f'role="img" aria-label="{title}"><title>{title}</title>{body}{g}</svg>\n')
    open(os.path.join(OUT, name), 'w').write(svg)


def icon(name, bg, fg, rounded=True):
    """Square app icon: the letter e, centred on its outline, ~62% of the square."""
    bx = bounds('e')
    gw, gh = bx[2] - bx[0], bx[3] - bx[1]
    S = 512.0
    k = (S * 0.62) / max(gw, gh)
    tx = (S - gw * k) / 2 - bx[0] * k
    ty = (S - gh * k) / 2 - bx[1] * k
    d, _ = outline('e')
    r = S * 0.22 if rounded else 0
    rect = f'<rect width="{S:.0f}" height="{S:.0f}" rx="{r:.0f}" fill="{bg}"/>' if bg else ''
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="enaasan">'
           f'<title>enaasan</title>{rect}'
           f'<path fill="{fg}" transform="translate({tx:.2f} {ty:.2f}) scale({k:.4f})" d="{d[0]}"/></svg>\n')
    open(os.path.join(OUT, name), 'w').write(svg)


wordmark('enaasan-wordmark-on-dark.svg', CHALK, GOLD)
wordmark('enaasan-wordmark-on-light.svg', LIGHT_INK, LIGHT_GOLD)
wordmark('enaasan-wordmark-mono-navy.svg', NAVY, NAVY)
wordmark('enaasan-wordmark-mono-white.svg', '#FFFFFF', '#FFFFFF')
wordmark('enaasan-wordmark-on-navy-tile.svg', CHALK, GOLD, bg=NAVY)
icon('enaasan-icon.svg', NAVY, GOLD)
icon('enaasan-icon-square.svg', NAVY, GOLD, rounded=False)
icon('enaasan-icon-mono-navy.svg', None, NAVY)
print('logos written to', os.path.normpath(OUT))
