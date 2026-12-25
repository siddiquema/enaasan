#!/usr/bin/env python3
"""Build knowledge/branding/kit/brand-kit.html (then PDF) from brand-kit.md, tokens.json and the logo SVGs.

Usage: python3 scripts/build-brand-kit-pdf.py FONT_DIR OUT_HTML
FONT_DIR holds syne-latin-{700,800}, dm-sans-latin-{400,600}, dm-mono-latin-400 .woff2 (from @fontsource on npm).
Then print OUT_HTML to knowledge/branding/kit/brand-kit.pdf with a headless browser (A4, print backgrounds).
"""
import sys, os, json, markdown
ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
KIT = os.path.join(ROOT, 'knowledge', 'branding', 'kit')
LOGOS = os.path.join(ROOT, 'knowledge', 'assets', 'logos')
fonts, out = sys.argv[1], sys.argv[2]
tok = json.load(open(os.path.join(KIT, 'tokens.json')))
svg = lambda f: open(os.path.join(LOGOS, f)).read()

ff = lambda fam, w, f: f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('file://{fonts}/{f}') format('woff2')}}"
face = '\n'.join([ff('Syne', 700, 'syne-latin-700-normal.woff2'), ff('Syne', 800, 'syne-latin-800-normal.woff2'),
                  ff('DM Sans', 400, 'dm-sans-latin-400-normal.woff2'), ff('DM Sans', 600, 'dm-sans-latin-600-normal.woff2'),
                  ff('DM Mono', 400, 'dm-mono-latin-400-normal.woff2')])

md = open(os.path.join(KIT, 'brand-kit.md')).read()
body = markdown.markdown(md.split('\n---\n', 1)[1], extensions=['tables', 'fenced_code'])
intro = markdown.markdown(md.split('\n---\n', 1)[0].split('\n', 2)[2], extensions=['tables'])

roles = ['night', 'ink', 'card', 'border', 'gold', 'glow', 'chalk', 'mist', 'faint', 'on-gold']
def swatches(name):
    t = tok['themes'][name]
    cells = ''.join(f'<div class="sw"><div class="chip" style="background:{t[r]}"></div>'
                    f'<b>--{r}</b><span>{t[r]}</span></div>' for r in roles)
    return f'<h3>{name.title()}{" (default)" if name == "dark" else ""}</h3><div class="swgrid">{cells}</div>'

logo_rows = [
    ('enaasan-wordmark-on-dark.svg', '#0D1B2A', 'Wordmark on dark (default)'),
    ('enaasan-wordmark-on-light.svg', '#F5F0E8', 'Wordmark on light'),
    ('enaasan-wordmark-mono-navy.svg', '#FFFFFF', 'Mono navy (one-colour print)'),
    ('enaasan-wordmark-mono-white.svg', '#2D3748', 'Mono white (photos, busy dark)'),
]
logos = ''.join(f'<div class="lg" style="background:{bg}"><div class="lw">{svg(f)}</div></div>'
                f'<p class="cap">{label} · <code>{f}</code></p>' for f, bg, label in logo_rows)
icons = ''.join(f'<div class="ic" style="width:{s}px;height:{s}px">{svg("enaasan-icon.svg")}</div>' for s in (128, 64, 32, 16))

html = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>enaasan Brand Kit</title><style>
{face}
@page {{ size: A4; margin: 16mm 16mm 18mm; }}
body {{ font-family:'DM Sans',sans-serif; color:#2A2520; font-size:10pt; line-height:1.5; margin:0; }}
h1,h2,h3 {{ font-family:'Syne',sans-serif; color:#0D1B2A; letter-spacing:-0.02em; }}
h2 {{ font-size:16pt; margin:22px 0 8px; padding-top:10px; border-top:2px solid #F0A500; break-after:avoid; }}
h3 {{ font-size:12pt; margin:16px 0 6px; break-after:avoid; }}
code {{ font-family:'DM Mono',monospace; font-size:8.5pt; background:#F5F0E8; padding:1px 4px; border-radius:3px; }}
table {{ border-collapse:collapse; width:100%; margin:8px 0 12px; font-size:8.8pt; break-inside:auto; }}
th,td {{ border:1px solid #D4CCBF; padding:5px 7px; text-align:left; vertical-align:top; }}
th {{ background:#EBE5DC; font-weight:600; }}
tr {{ break-inside:avoid; }}
a {{ color:#855700; }}
.cover {{ height:250mm; display:flex; flex-direction:column; justify-content:space-between; break-after:page; }}
.band {{ height:10mm; background:#0D1B2A; border-bottom:3mm solid #F0A500; }}
.cover .wm {{ width:120mm; margin-top:30mm; }}
.cover h1 {{ font-size:34pt; margin:14mm 0 4mm; }}
.eyebrow {{ font-family:'DM Mono',monospace; text-transform:uppercase; letter-spacing:.1em; font-size:8pt; color:#665D55; }}
.lg {{ border:1px solid #D4CCBF; border-radius:10px; padding:10mm; display:flex; justify-content:center; }}
.lw {{ width:90mm; }} .lw svg, .ic svg, .wm svg {{ width:100%; height:auto; display:block; }}
.cap {{ font-size:8.5pt; color:#5A5047; margin:3px 0 10px; }}
.icons {{ display:flex; gap:10mm; align-items:flex-end; margin:6px 0 4px; }}
.swgrid {{ display:grid; grid-template-columns:repeat(10,1fr); gap:3mm; }}
.sw {{ font-size:7pt; }} .sw b {{ display:block; font-family:'DM Mono',monospace; font-weight:400; }} .sw span {{ font-family:'DM Mono',monospace; color:#5A5047; }}
.chip {{ height:14mm; border-radius:6px; border:1px solid #D4CCBF; margin-bottom:2px; }}
.type p {{ margin:2px 0; }}
.visual {{ break-after:page; }}
</style></head><body>
<section class="cover"><div><div class="band"></div><div class="wm">{svg('enaasan-wordmark-on-light.svg')}</div>
<h1>Brand Kit</h1><p class="eyebrow">Version {tok["version"]} · December 2026 · enaasan.online</p>
<p style="max-width:140mm">Logo, colour, type and components for enaasan.online and every product under the enaasan name.</p></div>
<p class="eyebrow">Free career guidance for Indian students · Owner: Siddique Ahamed</p></section>
<section class="visual"><h2 style="border:0;margin-top:0">Logo</h2>{logos}
<h3>Icon</h3><div class="icons">{icons}</div><p class="cap">128, 64, 32 and 16 px · <code>enaasan-icon.svg</code></p>
<h2>Colour</h2>{swatches('dark')}{swatches('light')}{swatches('slate')}
<h2>Type</h2><div class="type">
<p style="font-family:Syne;font-weight:800;font-size:26pt;letter-spacing:-0.02em;color:#0D1B2A">What comes next?</p><p class="cap">Syne 800 · headlines and wordmark</p>
<p style="font-family:Syne;font-weight:700;font-size:16pt;color:#0D1B2A">Which field are you aiming for?</p><p class="cap">Syne 700 · section headings</p>
<p style="font-size:11pt">Select a category to see the roles within it. Every number has a source.</p><p class="cap">DM Sans 400 · body</p>
<p style="font-family:'DM Mono';font-size:8pt;letter-spacing:.1em;text-transform:uppercase">Step 1 — Pick a career field</p><p class="cap">DM Mono 400 · eyebrows and tags</p></div></section>
<section>{intro}{body}</section></body></html>"""
open(out, 'w').write(html)
print('wrote', out)
