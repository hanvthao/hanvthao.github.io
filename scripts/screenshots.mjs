// Takes the README screenshots from a running preview server.
// Usage: npm run build && npm run preview (in another terminal), then
//   node scripts/screenshots.mjs [baseUrl] [outDir] [--full]
import puppeteer from 'puppeteer-core';
import { mkdirSync, existsSync } from 'node:fs';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const full = process.argv.includes('--full');
const base = args[0] || 'http://localhost:4321/';
const out = args[1] || 'docs/screenshots';
mkdirSync(out, { recursive: true });

const chrome = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .find((p) => p && existsSync(p));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });

const shots = [
  { name: 'desktop-vi', path: '', w: 1440, h: 900, mobile: false },
  { name: 'desktop-en', path: 'en/', w: 1440, h: 900, mobile: false },
  { name: 'desktop-1280-vi', path: '', w: 1280, h: 800, mobile: false },
  { name: 'desktop-1280-en', path: 'en/', w: 1280, h: 800, mobile: false },
  { name: 'mobile-vi', path: '', w: 390, h: 844, mobile: true },
  { name: 'mobile-en', path: 'en/', w: 390, h: 844, mobile: true },
];

for (const s of shots) {
  const page = await browser.newPage();
  await page.setViewport({ width: s.w, height: s.h, deviceScaleFactor: s.mobile && !full ? 2 : 1, isMobile: s.mobile, hasTouch: s.mobile });
  await page.goto(new URL(s.path, base).href, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  // Lazy images below the fold never load in a full-page capture: load them all first.
  await page.evaluate(async () => {
    const imgs = [...document.images];
    imgs.forEach((i) => { i.loading = 'eager'; });
    await Promise.all(imgs.map((i) => (i.complete && i.naturalWidth ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  const file = `${out}/${s.name}${full ? '-full' : ''}.png`;
  await page.screenshot({ path: file, fullPage: full });
  console.log(file);
  await page.close();
}
await browser.close();
