// Renders the YouTube thumbnails: node thumb.mjs  ->  out/youtube/thumbnail_{a,b,c}.png (1280x720)
import puppeteer from 'puppeteer-core';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
page.on('pageerror', e => console.error('PAGE ERROR:', e.message));
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 / 3 });
await page.goto(pathToFileURL(path.join(dir, 'thumb.html')).href);
await page.evaluate(() => document.fonts.ready);
for (const k of ['a', 'b', 'c']) {
  await page.evaluate(x => window.drawThumb(x), k);
  await page.screenshot({ path: path.join(dir, 'out/youtube', `thumbnail_${k}.png`), type: 'png' });
}
await browser.close();
