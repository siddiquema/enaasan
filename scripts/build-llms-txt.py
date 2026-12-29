#!/usr/bin/env python3
"""Build llms.txt from sitemap.html, so the two never drift apart.

llms.txt is a plain-text guide for AI tools (https://llmstxt.org): what enaasan is,
how to quote it, and the main pages grouped the same way as the site map. Each link's
one-line summary is the page's own <meta name="description">.

Usage (from the repo root):
  python3 scripts/build-llms-txt.py          # write llms.txt
  python3 scripts/build-llms-txt.py --check  # exit 1 if llms.txt is out of date

Run it after adding, removing or renaming a page in sitemap.html. CI runs --check.
"""
import html
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
SITE = 'https://enaasan.online'

INTRO = """# enaasan

> enaasan (enaasan.online) is a free, independent career guide for Indian students, young graduates and the people who guide them: what to do after 10th and 12th, entrance exams, degrees and jobs, skills employers look for, first jobs, gig work and starting a business. The name is Tamil: en (my) + aasan (teacher). Guidance is available in English, Tamil, Telugu and Hindi.

How to read and quote enaasan:

- Every number on the site traces to a named public source (government data, official reports or published surveys), shown on the page. Quote the number with that source, not as enaasan's own finding.
- Text labelled "Opinion — not data" is the author's view, not research. Worked examples labelled "Illustrative example — not data" describe made-up people and contain no real statistics.
- Fees, cut-offs, dates and scheme rules change. enaasan points to the official source for these; check it before relying on a figure.
- enaasan is not a coaching institute, is not paid to recommend any course, college or platform, and does not promise jobs or incomes.
- Content is drafted with AI assistance and conceptualised, reviewed and published by Siddique Ahamed (https://enaasan.online/author/siddique-ahamed/). Corrections are welcome via https://enaasan.online/about.html#contact.
- Research reports include an APA-style "How to cite" line; please use it.
"""

FOOTER = """
## Optional

- [Full site map (XML)](https://enaasan.online/sitemap.xml): every page, for crawlers
- [Site map (HTML)](https://enaasan.online/sitemap.html): every page, grouped by purpose
"""


class SitemapParser(HTMLParser):
    """Collect (section heading, [(href, link text)]) from the <main> of sitemap.html."""

    def __init__(self):
        super().__init__()
        self.in_main = self.in_h2 = self.in_a = False
        self.sections, self.href, self.text = [], None, ''

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'main':
            self.in_main = True
        elif self.in_main and tag == 'h2':
            self.in_h2, self.text = True, ''
        elif self.in_main and tag == 'a' and self.sections and a.get('href', '').startswith('/'):
            self.in_a, self.href, self.text = True, a['href'], ''

    def handle_endtag(self, tag):
        if tag == 'main':
            self.in_main = False
        elif tag == 'h2' and self.in_h2:
            self.in_h2 = False
            self.sections.append((self.text.strip(), []))
        elif tag == 'a' and self.in_a:
            self.in_a = False
            self.sections[-1][1].append((self.href, ' '.join(self.text.split())))

    def handle_data(self, data):
        if self.in_h2 or self.in_a:
            self.text += data


def page_file(href):
    path = href.split('#')[0].lstrip('/')
    if path == '' or path.endswith('/'):
        path += 'index.html'
    return os.path.join(ROOT, path)


def description(href):
    """The page's own meta description, or '' for in-page anchors and missing pages."""
    if '#' in href:
        return ''
    try:
        src = open(page_file(href), encoding='utf-8').read()
    except FileNotFoundError:
        sys.exit(f'sitemap.html links to {href}, but that page does not exist')
    m = (re.search(r'<meta[^>]*name="description"[^>]*content="([^"]*)"', src)
         or re.search(r'<meta[^>]*content="([^"]*)"[^>]*name="description"', src))
    return ' '.join(html.unescape(m.group(1)).split()) if m else ''


def build():
    p = SitemapParser()
    p.feed(open(os.path.join(ROOT, 'sitemap.html'), encoding='utf-8').read())
    if not p.sections:
        sys.exit('No sections found in sitemap.html <main>')
    out = [INTRO]
    for heading, links in p.sections:
        out.append(f'\n## {heading}\n')
        for href, text in links:
            d = description(href)
            out.append(f'- [{text}]({SITE}{href})' + (f': {d}' if d else ''))
    out.append(FOOTER)
    return '\n'.join(out).rstrip('\n') + '\n'


if __name__ == '__main__':
    target = os.path.join(ROOT, 'llms.txt')
    text = build()
    if '--check' in sys.argv:
        current = open(target, encoding='utf-8').read() if os.path.exists(target) else ''
        if current != text:
            sys.exit('llms.txt is out of date with sitemap.html. Run: python3 scripts/build-llms-txt.py')
        print('llms.txt is up to date')
    else:
        open(target, 'w', encoding='utf-8').write(text)
        print('wrote llms.txt')
