import puppeteer from 'puppeteer-core';
const [url, w, sel, out, dpr] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const p = await b.newPage(); await p.setViewport({ width: +w, height: 900, deviceScaleFactor: +dpr, isMobile: +w < 500, hasTouch: +w < 500 });
await p.goto(url, { waitUntil: 'networkidle0' }); await p.evaluate(() => document.fonts.ready);
await p.addStyleTag({ content: '.dock{display:none!important}' }); const el = await p.$(sel); await el.scrollIntoView(); await new Promise(r=>setTimeout(r,300));
await el.screenshot({ path: out }); await b.close(); console.log(out);
