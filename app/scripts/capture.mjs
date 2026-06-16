#!/usr/bin/env node
/**
 * Capture stills of a native presentation's held beats — the opt-in still export.
 *
 * The player stays a live scroll system; this is a separate, deliberate path for
 * getting static images (a LinkedIn carousel, a thumbnail, a slide) OUT of the
 * same scenes. It builds the app, serves the preview, and screenshots each beat at
 * 2x DPI with reduced motion emulated (so on-enter animations settle to their final
 * held frame deterministically) and a high `step` (so step-gated content is fully
 * revealed). Output: one PNG per beat, or a single multi-page PDF.
 *
 * Carousel lessons carried over: 2x deviceScaleFactor for crisp type, wait on
 * document.fonts.ready before shooting, pdf-lib to assemble pages deterministically.
 *
 * Usage:
 *   pnpm capture --slug demo-native
 *   pnpm capture --slug demo-native --format pdf --width 1080 --height 1350
 *   pnpm capture --slug demo-native --format png --out ./capture
 *
 * Defaults: format=png, 1080x1350 (LinkedIn portrait), out=./capture
 */
import {spawn} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer';
import {PDFDocument} from 'pdf-lib';

const appDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4317;

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
};

const slug = arg('slug');
const format = arg('format', 'png');
const W = parseInt(arg('width', '1080'), 10);
const H = parseInt(arg('height', '1350'), 10);
const outDir = resolve(appDir, arg('out', 'capture'));

if (!slug) {
  console.error('Missing --slug. Example: pnpm capture --slug demo-native');
  process.exit(1);
}

const run = (cmd, args) =>
  new Promise((res, rej) => {
    const p = spawn(cmd, args, {cwd: appDir, stdio: 'inherit'});
    p.on('exit', (code) => (code === 0 ? res() : rej(new Error(`${cmd} ${args.join(' ')} exited ${code}`))));
  });

const waitForServer = (proc) =>
  new Promise((res, rej) => {
    let done = false;
    const to = setTimeout(() => !done && rej(new Error('preview server timeout')), 30000);
    proc.stdout.on('data', (d) => {
      const m = d.toString().match(/https?:\/\/localhost:\d+/);
      if (m && !done) {
        done = true;
        clearTimeout(to);
        res(m[0]);
      }
    });
  });

console.log(`▶ capturing '${slug}' at ${W}x${H} (${format})`);
await run('pnpm', ['build']);

const preview = spawn('pnpm', ['preview', '--port', String(PORT), '--strictPort'], {
  cwd: appDir,
  stdio: ['ignore', 'pipe', 'inherit'],
});

try {
  const base = await waitForServer(preview);
  const browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}]);
  await page.setViewport({width: W, height: H, deviceScaleFactor: 2});

  // Discover the beat count from beat 0 (the app sets window.__sspBeatCount).
  await page.goto(`${base}/?capture=${slug}&beat=0`, {waitUntil: 'networkidle0'});
  const count = await page.evaluate(() => window.__sspBeatCount ?? 0);
  if (!count) throw new Error(`No native presentation '${slug}' found (or it has 0 beats).`);

  await mkdir(outDir, {recursive: true});
  const pngs = [];
  for (let i = 0; i < count; i++) {
    process.stdout.write(`  beat ${String(i + 1).padStart(2, '0')}/${count} … `);
    await page.goto(`${base}/?capture=${slug}&beat=${i}`, {waitUntil: 'networkidle0'});
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 350)); // let CSS fades settle
    const png = await page.screenshot({type: 'png'});
    pngs.push(png);
    if (format === 'png') {
      await writeFile(join(outDir, `${slug}-${String(i + 1).padStart(2, '0')}.png`), png);
    }
    console.log('ok');
  }

  if (format === 'pdf') {
    const pdf = await PDFDocument.create();
    for (const png of pngs) {
      const img = await pdf.embedPng(png);
      pdf.addPage([W, H]).drawImage(img, {x: 0, y: 0, width: W, height: H});
    }
    const bytes = await pdf.save();
    await writeFile(join(outDir, `${slug}.pdf`), bytes);
    console.log(`\n✓ PDF: ${join(outDir, `${slug}.pdf`)} (${count} pages, ${(bytes.length / 1e6).toFixed(1)} MB)`);
  } else {
    console.log(`\n✓ PNGs: ${outDir} (${count} files)`);
  }

  await browser.close();
} finally {
  preview.kill();
}
