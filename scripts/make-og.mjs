// Renders public/og-image.png, public/og-image-en.png, favicon PNGs from HTML with the site's fonts.
// Usage: node scripts/make-og.mjs   (needs Google Chrome; set CHROME_PATH otherwise)
import puppeteer from 'puppeteer-core';
import { writeFileSync, existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const font = (w) => 'file://' + join(root, `node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-${w}-normal.woff2`);
const fontL = (w) => 'file://' + join(root, `node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-${w}-normal.woff2`);
// Pull the colour tokens from the site so the image matches.
const tokens = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8').match(/:root\s*{[\s\S]*?}/)[0];

const card = (lang) => {
  const t = lang === 'vi'
    ? { h: 'App, chatbot và tự động hoá cho cửa hàng nhỏ', p: 'Nhanh, gọn, giá hợp lý nhờ làm cùng AI.', f: '8+ năm', fl: 'làm app Android, Flutter, React Native', lh: 1.2 }
    : { h: 'Apps, chatbots and automation for small businesses', p: 'Built fast and priced fairly with AI coding agents.', f: '8+ years', fl: 'building Android, Flutter and React Native apps', lh: 1.04 };
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face { font-family: "Be Vietnam Pro"; font-weight: 400; src: url(${font(400)}) format("woff2"); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
  @font-face { font-family: "Be Vietnam Pro"; font-weight: 400; src: url(${fontL(400)}) format("woff2"); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F; }
  @font-face { font-family: "Be Vietnam Pro"; font-weight: 700; src: url(${font(700)}) format("woff2"); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
  @font-face { font-family: "Be Vietnam Pro"; font-weight: 700; src: url(${fontL(700)}) format("woff2"); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F; }
  ${tokens}
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); display: grid; grid-template-columns: 1fr 360px; gap: 56px; padding: 72px; align-items: center; }
  h1 { font: 700 60px/${t.lh} var(--font-display); letter-spacing: -0.03em; text-wrap: balance; }
  p { font-size: 26px; color: var(--color-ink-2); margin-top: 24px; }
  .name { font-weight: 700; font-size: 24px; margin-bottom: 28px; color: var(--color-accent-deep); }
  .tray { height: 486px; border-radius: 18px; background: color-mix(in oklab, var(--p-thu) 62%, var(--color-paper)); box-shadow: inset 0 2px 0 var(--glint); display: grid; place-items: center; }
  .label { width: 280px; background: var(--color-paper); border-radius: 12px; padding: 24px; box-shadow: var(--shadow-lift); }
  .label b { display: block; font: 700 64px/1 var(--font-display); letter-spacing: -0.03em; }
  .label span { display: block; margin-top: 10px; font-size: 20px; color: var(--color-ink-2); }
  </style></head><body><div><p class="name">Hàn Văn Thạo</p><h1>${t.h}</h1><p>${t.p}</p></div>
  <div class="tray"><div class="label"><b>${t.f}</b><span>${t.fl}</span></div></div></body></html>`;
};

const icon = (size) => `<!doctype html><html><head><style>*{margin:0} body{width:${size}px;height:${size}px;overflow:hidden}</style></head><body>${readFileSync(join(root, 'public/favicon.svg'), 'utf8').replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`;

const chrome = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
const b = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--allow-file-access-from-files'] });
const dir = mkdtempSync(join(tmpdir(), 'og-'));
const shoot = async (html, w, h, out) => {
  const f = join(dir, 'x.html'); writeFileSync(f, html);
  const p = await b.newPage(); await p.setViewport({ width: w, height: h });
  await p.goto('file://' + f, { waitUntil: 'networkidle0' }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(root, 'public', out), omitBackground: true }); await p.close(); console.log('public/' + out);
};
await shoot(card('vi'), 1200, 630, 'og-image.png');
await shoot(card('en'), 1200, 630, 'og-image-en.png');
await shoot(icon(32), 32, 32, 'favicon-32.png');
await shoot(icon(180), 180, 180, 'apple-touch-icon.png');
await b.close();
