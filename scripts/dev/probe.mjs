import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(process.argv[2], { waitUntil: 'networkidle0' });
console.log(await p.evaluate(new Function(process.argv[3])));
await b.close();
