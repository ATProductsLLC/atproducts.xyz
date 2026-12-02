// Turns art you were given (art/supplied/<slug>.<ext>) into 1024 px square overrides at
// public/media/icons/<slug>.png, which build-icons.mjs then uses for every icon size.
//
// Only fits and cleans the file: it never redraws, recolors or removes a mark.
//   - almost-square art is cropped to square; other shapes are fitted (never stretched)
//     inside a margin on a flat background taken from the image's own edge color
//   - small art is enlarged (pixel art with nearest-neighbour so it stays crisp)
//   - white corners baked into a rounded icon can be made transparent (cleanCorners)
//   - transparent art can be put on a solid background (background), optionally inset so it
//     doesn't touch the edge (inset: share of the canvas, e.g. 0.8)
//   - small pixel art can be scaled by a whole number and centered (intScale)
//
//   node scripts/supplied-icons.mjs [--only slug,slug]
import sharp from 'sharp';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, parse } from 'node:path';

export const SUPPLIED_DIR = 'art/supplied';
const OUT = 1024;
const FIT_MARGIN = 0.88; // non-square art fills this share of the canvas

/** Per-slug tweaks. Anything not listed uses the defaults. */
export const OPTIONS = {
  minecraft: { kernel: 'nearest' }, // 16x16 pixel art
  flappybirdhtml: { kernel: 'nearest' }, // crisp pixel art
  baldi: { background: '#2f6b4f' }, // cut-out on transparency: give it a solid chalkboard-green card
  templerun2: { cleanCorners: true }, // icon was saved with white corners
  retrobowl: { kernel: 'nearest' }, // pixel art, exactly 2x
  retrobowlcollege: { kernel: 'nearest' },
  'sonic/genesis': { cleanCorners: true, background: '#ffffff' }, // saved with a fake-transparency checkerboard baked in
  idontevenknow: { background: '#ffffff', inset: 0.88 }, // line drawing that runs off the edge: white card, inset
  hextris: { background: '#ffffff', inset: 0.9 }, // hexagon cut-out on transparency
  gopherkart: { kernel: 'nearest', intScale: true }, // 160 px pixel art: whole-number scale keeps pixels even
  // Sprites / cut-outs on transparency: a solid card, inset so nothing touches the edge.
  mario: { kernel: 'nearest', background: '#6ec6ff', inset: 0.8 },
  supersizedmariobros: { background: '#9bd3f5', inset: 0.94 },
  sm64: { background: '#ffffff', inset: 0.94 },
  sm64html: { background: '#ffffff', inset: 0.94 },
};

export const suppliedSlugs = () =>
  existsSync(SUPPLIED_DIR)
    ? readdirSync(SUPPLIED_DIR, { recursive: true }).filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f)).map((f) => parse(f).dir ? `${parse(f).dir}/${parse(f).name}` : parse(f).name)
    : [];

/** The most common color along the border (ignores line art that touches the edge). */
async function edgeMode(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const counts = new Map();
  const add = (x, y) => {
    const i = (y * w + x) * 4;
    if (data[i + 3] < 128) return;
    const k = ((data[i] >> 3) << 10) | ((data[i + 1] >> 3) << 5) | (data[i + 2] >> 3);
    const b = counts.get(k) ?? { n: 0, r: 0, g: 0, b: 0 };
    b.n++; b.r += data[i]; b.g += data[i + 1]; b.b += data[i + 2];
    counts.set(k, b);
  };
  for (let x = 0; x < w; x++) { add(x, 0); add(x, h - 1); }
  for (let y = 0; y < h; y++) { add(0, y); add(w - 1, y); }
  if (!counts.size) return { r: 255, g: 255, b: 255 };
  const [, b] = [...counts.entries()].sort((a, c) => c[1].n - a[1].n || a[0] - c[0])[0];
  return { r: Math.round(b.r / b.n), g: Math.round(b.g / b.n), b: Math.round(b.b / b.n) };
}

/** Make near-white pixels connected to the corners transparent (baked-in rounded-corner backdrop). */
async function cleanCorners(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const white = (i) => data[i + 3] > 0 && Math.min(data[i], data[i + 1], data[i + 2]) >= 232;
  const seen = new Uint8Array(w * h);
  const stack = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]];
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h || seen[y * w + x]) continue;
    const i = (y * w + x) * 4;
    if (!white(i)) continue;
    seen[y * w + x] = 1;
    data[i + 3] = 0;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  // Soften the fringe: pale pixels touching the cleared area become partly transparent.
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      if (data[i + 3] === 0 || Math.min(data[i], data[i + 1], data[i + 2]) < 200) continue;
      if (seen[(y - 1) * w + x] || seen[(y + 1) * w + x] || seen[y * w + x - 1] || seen[y * w + x + 1]) data[i + 3] = 110;
    }
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

export async function prepare(file, slug, opt = {}) {
  let buf = await sharp(file).ensureAlpha().png().toBuffer();
  if (opt.cleanCorners) buf = await cleanCorners(buf);
  let { width: w, height: h } = await sharp(buf).metadata();
  const kernel = opt.kernel ?? 'lanczos3';

  let out;
  if (Math.abs(w - h) / Math.max(w, h) <= 0.01) {
    const s = Math.min(w, h); // within 1%: crop to square instead of padding
    const sq = await sharp(buf).extract({ left: Math.floor((w - s) / 2), top: Math.floor((h - s) / 2), width: s, height: s }).png().toBuffer();
    if (opt.intScale) {
      const side = s * Math.max(1, Math.floor(OUT / s));
      const big = await sharp(sq).resize(side, side, { kernel: 'nearest' }).png().toBuffer();
      const bg = await edgeMode(sq);
      out = await sharp({ create: { width: OUT, height: OUT, channels: 4, background: { ...bg, alpha: 1 } } })
        .composite([{ input: big, left: Math.round((OUT - side) / 2), top: Math.round((OUT - side) / 2) }]).png().toBuffer();
    } else {
      out = await sharp(sq).resize(OUT, OUT, { kernel }).png().toBuffer();
    }
  } else {
    const bg = await edgeMode(buf);
    const box = Math.round(OUT * FIT_MARGIN);
    const fitted = await sharp(buf).resize(box, box, { fit: 'inside', kernel }).png().toBuffer();
    const m = await sharp(fitted).metadata();
    out = await sharp({ create: { width: OUT, height: OUT, channels: 4, background: { ...bg, alpha: 1 } } })
      .composite([{ input: fitted, left: Math.round((OUT - m.width) / 2), top: Math.round((OUT - m.height) / 2) }])
      .png()
      .toBuffer();
  }
  if (opt.background) out = await sharp(out).flatten({ background: opt.background }).png().toBuffer();
  if (opt.inset) {
    const side = Math.round(OUT * opt.inset);
    const small = await sharp(out).resize(side, side, { kernel }).png().toBuffer();
    const bg = opt.background ? await edgeMode(await sharp({ create: { width: 4, height: 4, channels: 4, background: opt.background } }).png().toBuffer()) : await edgeMode(out);
    out = await sharp({ create: { width: OUT, height: OUT, channels: 4, background: { ...bg, alpha: 1 } } })
      .composite([{ input: small, left: Math.round((OUT - side) / 2), top: Math.round((OUT - side) / 2) }]).png().toBuffer();
  }
  return { buf: out, from: `${w}x${h}` };
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;
  for (const slug of suppliedSlugs().filter((s) => !only || only.includes(s))) {
    const file = readdirSync(SUPPLIED_DIR, { recursive: true }).find((f) => join(parse(f).dir, parse(f).name) === slug && /\.(png|jpe?g|webp|svg)$/i.test(f));
    const { buf, from } = await prepare(join(SUPPLIED_DIR, file), slug, OPTIONS[slug]);
    const out = join('public', 'media', 'icons', `${slug}.png`);
    mkdirSync(dirname(out), { recursive: true });
    await sharp(buf).png({ compressionLevel: 9 }).toFile(out);
    console.log(`${slug.padEnd(22)} ${from.padEnd(10)} -> ${OUT}x${OUT}${OPTIONS[slug] ? '  ' + JSON.stringify(OPTIONS[slug]) : ''}`);
  }
}
