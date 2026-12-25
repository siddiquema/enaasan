#!/usr/bin/env node
/*
 * contrast-audit.js — check that every visible text on enaasan pages is readable.
 *
 * Measures each visible text element against the background it actually sits on
 * (translucent layers blended) and reports anything below WCAG AA:
 * 4.5:1 for normal text, 3:1 for large text (24px, or 18.6px bold).
 *
 * Usage (from the repo root):
 *   python3 -m http.server 8765 &
 *   THEME=light node scripts/contrast-audit.js index.html careers.html
 *   THEME=dark  node scripts/contrast-audit.js $(git ls-files '*.html' | grep -v '^knowledge/\|^i18n/\|^components/')
 * THEME is dark (default), light or slate. Run all three before publishing.
 * Needs Playwright with Chromium (require('playwright')).
 *
 * Known false positive: report chart value labels (".bar i") sit outside their bar,
 * on the normal background, but are reported against the bar colour. Ignore those.
 * See knowledge/branding/kit/brand-kit.md §5.2.
 */
const { chromium } = require('playwright');

const theme = process.env.THEME || 'dark';
const base = process.env.BASE || 'http://localhost:8765/';
const pages = process.argv.slice(2);
if (!pages.length) { console.error('Give one or more page paths.'); process.exit(2); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(t => { try { localStorage.setItem('enaasan_theme', t); } catch (e) {} }, theme);
  const page = await ctx.newPage();
  let total = 0;
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(400);
    await page.evaluate(() => document.querySelectorAll('*').forEach(e => { e.style.transition = 'none'; e.style.animation = 'none'; }));
    const fails = await page.evaluate(() => {
      const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const rgba = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1);
        const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
      const lum = a => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
        return 0.2126 * f(a[0]) + 0.7152 * f(a[1]) + 0.0722 * f(a[2]); };
      const blend = (top, bot) => [0, 1, 2].map(i => top[i] * top[3] + bot[i] * (1 - top[3]));
      const name = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '');
      const out = [];
      for (const el of document.body.querySelectorAll('*')) {
        if (['SCRIPT', 'STYLE', 'svg'].includes(el.tagName)) continue;
        const text = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
        if (!text) continue;
        const s = getComputedStyle(el);
        if ((el.offsetParent === null && s.position !== 'fixed') || s.visibility === 'hidden' || +s.opacity < 0.1) continue;
        if (el.closest('[class*=cookie],#cookie-consent,[aria-hidden=true]')) continue;
        const stack = []; let e = el, image = false, bgEl = null;
        while (e) { const st = getComputedStyle(e); const c = rgba(st.backgroundColor);
          if (c[3] > 0) { stack.push(c); bgEl = bgEl || e; }
          if (st.backgroundImage !== 'none' && c[3] < 1) { image = true; break; }
          e = e.parentElement; }
        if (image) continue;
        let bg = [255, 255, 255]; for (const c of stack.reverse()) bg = blend(c, bg);
        const fg = blend(rgba(s.color), bg);
        const a = lum(fg), b = lum(bg), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        const size = parseFloat(s.fontSize), big = size >= 24 || (size >= 18.6 && +s.fontWeight >= 700);
        if (ratio < (big ? 3 : 4.5)) out.push(`${ratio.toFixed(2)}  ${name(el)} on ${bgEl ? name(bgEl) : 'page'}  "${text.slice(0, 40)}"`);
      }
      return out;
    });
    total += fails.length;
    if (fails.length) console.log(`\n${path} (${fails.length})\n  ` + fails.join('\n  '));
  }
  console.log(`\n${theme}: ${pages.length} page(s), ${total} text item(s) below WCAG AA.`);
  await browser.close();
  process.exit(total ? 1 : 0);
})();
