// Usage:
//   node render.mjs sheet <scene> <name> t1 [t2 t3 t4]   -> frames/<name>.jpg, a contact sheet of stills (scene-local seconds)
//   node render.mjs video                                -> out/jony_full.mp4 (all scenes + out/full_audio.wav)
//   node render.mjs video <scene>                        -> out/<scene>.mp4 (one scene + out/audio/<scene>.wav)
import puppeteer from 'puppeteer-core';
import ffmpegPath from 'ffmpeg-static';
import { spawn, execFileSync } from 'child_process';
import { once } from 'events';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const [mode, ...rest] = process.argv.slice(2);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const scene = mode === 'sheet' ? rest[0] : (rest[0] || '');

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars', '--allow-file-access-from-files'] });
const page = await browser.newPage();
page.on('pageerror', e => console.error('PAGE ERROR:', e.message));
page.on('console', m => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) console.error('CONSOLE:', m.text()); });
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: mode === 'sheet' ? 0.5 : 1 });
await page.goto(pathToFileURL(path.join(dir, 'player.html')).href + '?headless=1' + (scene ? '&scene=' + scene : ''));
await page.evaluate(() => document.fonts.ready);

if (mode === 'sheet') {
  const name = rest[1], times = rest.slice(2).map(Number), files = [];
  fs.mkdirSync(path.join(dir, 'frames'), { recursive: true });
  for (const t of times) {
    await page.evaluate((id, x) => window.renderScene(id, x), scene, t);
    const f = path.join(dir, 'frames', `_tmp_${name}_${files.length}.jpg`);
    await page.screenshot({ path: f, type: 'jpeg', quality: 82 });
    files.push(f);
  }
  const outFile = path.join(dir, 'frames', `${name}.jpg`);
  if (files.length === 1) fs.copyFileSync(files[0], outFile);
  else {
    const layout = times.length <= 2 ? 'hstack=inputs=2' : times.length === 3 ? 'hstack=inputs=3' : 'xstack=inputs=4:layout=0_0|w0_0|0_h0|w0_h0';
    execFileSync(ffmpegPath, ['-y', '-loglevel', 'error', ...files.slice(0, 4).flatMap(f => ['-i', f]), '-filter_complex', layout, '-q:v', '4', outFile]);
  }
  files.forEach(f => fs.unlinkSync(f));
  console.log('sheet', outFile, times.join(' '));
} else {
  const total = await page.evaluate(() => totalTime());
  const fps = 30, n = Math.ceil(total * fps);
  const audio = path.join(dir, 'out', scene ? `audio/${scene}.wav` : 'full_audio.wav');
  const outFile = path.join(dir, 'out', `${scene || 'jony_full'}.mp4`);
  const ff = spawn(ffmpegPath, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-i', audio, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await page.evaluate(x => window.renderAt(x), i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain');
    if (i % 600 === 0) console.log(`frame ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  ff.stdin.end();
  await once(ff, 'close');
  console.log('video', outFile, `${n} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close();
