// Builds each game's app icon set into <out>/media/app-icons/<slug>/.
//
// Source, in order of preference:
//   1. Override:   public/media/icons/<slug>.png (square, 512 px or larger; 1024 ideal)
//   2. Game art:   the `icon` path in src/data/games.ts (review it first)
//   3. Title card: the game's name on a color derived from its slug (stable across builds)
//
// Runs as part of the build (src/integrations/pwa.ts) and standalone:
//   node scripts/build-icons.mjs [--out dist] [--public public] [--sheet sheet.png] [--only a,b]
import sharp from 'sharp';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const FONT_FILE = join(HERE, 'fonts', 'Geist-Bold.ttf'); // bundled so every build looks the same
const FONT = 'Geist Bold';
const S = 512; // master size
const CIRCLE = 0.8; // maskable safe zone: circle diameter as a share of the width
const MIN_OVERRIDE = 512;
const MIN_ART = 192;

/** FNV-1a, so a slug always maps to the same color. */
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

function hsl([h, s, l]) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
}

/** Dark enough for white text, varied enough to tell games apart. */
export const slugColor = (slug) => hsl([hash(slug) % 360, 55, 32]);

/**
 * The art's main color. Finds the most common opaque color (4-bit buckets), then
 * returns the exact average of the pixels in that bucket, so the fill around the
 * art matches it instead of showing as a box.
 */
async function dominantColor(buf) {
  const { data, info } = await sharp(buf)
    .resize(64, 64, { fit: 'inside', kernel: 'nearest' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const buckets = new Map();
  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i + 3] < 128) continue;
    const key = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
    const b = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    b.n++;
    b.r += data[i];
    b.g += data[i + 1];
    b.b += data[i + 2];
    buckets.set(key, b);
  }
  if (!buckets.size) return { r: 32, g: 32, b: 32 };
  const [, best] = [...buckets.entries()].sort((x, y) => y[1].n - x[1].n || x[0] - y[0])[0];
  return { r: Math.round(best.r / best.n), g: Math.round(best.g / best.n), b: Math.round(best.b / best.n) };
}

/**
 * If every edge pixel is the same color (a flat background, or fully transparent),
 * returns that color and the bounding box of everything that differs from it.
 * Lets the maskable icon fit the artwork itself rather than its empty margins.
 */
async function detectFlat(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = (x, y) => (y * w + x) * 4;
  const ref = [data[0], data[1], data[2], data[3]];
  const near = (i, tol) => {
    // Fully transparent pixels all count as the same color.
    if (ref[3] < 8) return data[i + 3] < 8;
    return Math.abs(data[i] - ref[0]) <= tol && Math.abs(data[i + 1] - ref[1]) <= tol && Math.abs(data[i + 2] - ref[2]) <= tol && Math.abs(data[i + 3] - ref[3]) <= tol;
  };
  for (let x = 0; x < w; x++) if (!near(px(x, 0), 10) || !near(px(x, h - 1), 10)) return null;
  for (let y = 0; y < h; y++) if (!near(px(0, y), 10) || !near(px(w - 1, y), 10)) return null;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (near(px(x, y), 24)) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) return null;
  const m = Math.round(Math.min(w, h) * 0.03); // a little breathing room
  const left = Math.max(0, x0 - m), top = Math.max(0, y0 - m);
  const box = { left, top, width: Math.min(w, x1 + m + 1) - left, height: Math.min(h, y1 + m + 1) - top };
  return { color: ref[3] < 8 ? null : { r: ref[0], g: ref[1], b: ref[2] }, box };
}

const markup = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function renderText(text, size, width) {
  const img = sharp({
    text: {
      text: `<span foreground="#ffffff">${markup(text)}</span>`,
      font: `${FONT} ${size}`,
      fontfile: FONT_FILE,
      align: 'center',
      rgba: true,
      wrap: 'word',
      ...(width ? { width } : {}),
    },
  }).png();
  const { data, info } = await img.toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

/** Largest font size where the wrapped title fits the box and no word is clipped. */
async function fitTitle(title, boxW, boxH) {
  const words = title.split(/\s+/).filter(Boolean);
  const fits = async (size) => {
    for (const w of words) if ((await renderText(w, size)).width > boxW) return false;
    return (await renderText(title, size, boxW)).height <= boxH;
  };
  let lo = 14;
  let hi = 130;
  if (!(await fits(lo))) return renderText(title, lo, boxW); // very long name: smallest size
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (await fits(mid)) lo = mid;
    else hi = mid - 1;
  }
  return renderText(title, lo, boxW);
}

const solid = (size, c) => ({ create: { width: size, height: size, channels: 4, background: { ...c, alpha: 1 } } });
const clear = (size) => ({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } });

/** Art scaled to fit (w, h) without ever scaling up. */
async function fitArt(buf, w, h, maxW, maxH) {
  const scale = Math.min(1, maxW / w, maxH / h);
  const rw = Math.max(1, Math.round(w * scale));
  const rh = Math.max(1, Math.round(h * scale));
  const out = scale === 1 ? await sharp(buf).png().toBuffer() : await sharp(buf).resize(rw, rh, { kernel: 'lanczos3' }).png().toBuffer();
  return { buf: out, w: rw, h: rh };
}

const center = (size, w, h) => ({ left: Math.round((size - w) / 2), top: Math.round((size - h) / 2) });

/** The 512 "any" master and the 512 maskable for one game. */
async function renderMasters(game, src) {
  if (src.kind === 'card') {
    const bg = slugColor(game.slug);
    const any = await fitTitle(game.title, Math.round(S * 0.8), Math.round(S * 0.62));
    const mask = await fitTitle(game.title, Math.round(S * CIRCLE * 0.7), Math.round(S * CIRCLE * 0.55));
    const anyPng = await sharp(solid(S, bg)).composite([{ input: any.data, ...center(S, any.width, any.height) }]).png().toBuffer();
    const maskPng = await sharp(solid(S, bg)).composite([{ input: mask.data, ...center(S, mask.width, mask.height) }]).png().toBuffer();
    return { any: anyPng, maskable: maskPng, bg };
  }

  const flat = await detectFlat(src.buf);
  const bg = flat?.color ?? (await dominantColor(src.buf));
  const art = await fitArt(src.buf, src.width, src.height, S, S);
  const fillsCanvas = art.w === S && art.h === S;
  const anyPng = await sharp(fillsCanvas ? clear(S) : solid(S, bg))
    .composite([{ input: art.buf, ...center(S, art.w, art.h) }])
    .png()
    .toBuffer();

  // Maskable.
  let maskPng;
  if (flat) {
    // Flat background: keep the artwork inside the centered safe circle. Only its own bounding
    // box has to fit; the rest is the same flat color as the fill, so nothing shows.
    const diameter = S * CIRCLE;
    const crop = flat.box;
    const cropBuf = await sharp(src.buf).extract(crop).png().toBuffer();
    const k = Math.min(1, diameter / Math.hypot(crop.width, crop.height));
    const mw = Math.max(1, Math.round(crop.width * k));
    const mh = Math.max(1, Math.round(crop.height * k));
    const mArt = k === 1 ? cropBuf : await sharp(cropBuf).resize(mw, mh, { kernel: 'lanczos3' }).png().toBuffer();
    maskPng = await sharp(solid(S, bg)).composite([{ input: mArt, ...center(S, mw, mh) }]).png().toBuffer();
  } else {
    // Full-bleed art (sunbursts, photos, textures) has no flat color to match, and shrinking it
    // into the circle would leave a small stamp in a frame. Scale it to 84% of the canvas and
    // extend its own edge pixels outward, so the seam is continuous and the mask only trims corners.
    const m = await fitArt(src.buf, src.width, src.height, S * 0.84, S * 0.84);
    const flatArt = await sharp(m.buf).flatten({ background: bg }).png().toBuffer();
    const left = Math.round((S - m.w) / 2), top = Math.round((S - m.h) / 2);
    const base = await sharp(flatArt)
      .extend({ top, bottom: S - m.h - top, left, right: S - m.w - left, extendWith: 'copy' })
      .blur(28)
      .png()
      .toBuffer();
    maskPng = await sharp(base).composite([{ input: m.buf, left, top }]).png().toBuffer();
  }
  return { any: anyPng, maskable: maskPng, bg };
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/**
 * @param {object} o
 * @param {Array<{slug:string,title:string,icon?:string}>} o.games
 * @param {string} o.outDir        build output (dist)
 * @param {string} [o.publicDir]   source of overrides and game art
 * @param {boolean} [o.allowMissing]  warn instead of failing when game art is absent (partial checkouts)
 * @param {string[]} [o.only]      limit to these slugs (does not skip the orphan check)
 */
export async function buildIcons({ games, outDir, publicDir = 'public', allowMissing = false, only, log = console }) {
  const errors = [];
  const warn = (m) => (allowMissing ? log.warn(m) : errors.push(m));
  const report = { overrides: [], art: [], cards: [] };
  const slugs = new Set(games.map((g) => g.slug));

  // An override for a game that doesn't exist is almost certainly a typo.
  const overrideDir = join(publicDir, 'media', 'icons');
  for (const f of walk(overrideDir)) {
    const slug = relative(overrideDir, f).split(sep).join('/').replace(/\.png$/i, '');
    if (!/\.png$/i.test(f) || !slugs.has(slug)) errors.push(`icon override matches no game: media/icons/${relative(overrideDir, f)}`);
  }

  async function one(game) {
    let src = { kind: 'card' };

    const overridePath = join(overrideDir, `${game.slug}.png`);
    if (existsSync(overridePath)) {
      const buf = await sharp(overridePath).toBuffer();
      const m = await sharp(buf).metadata();
      if (m.width !== m.height) errors.push(`${game.slug}: override is not square (${m.width}x${m.height})`);
      else if (m.width < MIN_OVERRIDE) errors.push(`${game.slug}: override is ${m.width}px, needs ${MIN_OVERRIDE}px or more`);
      else src = { kind: 'override', buf, width: m.width, height: m.height };
    } else if (game.icon) {
      const artPath = join(publicDir, decodeURIComponent(game.icon));
      if (!existsSync(artPath)) {
        warn(`${game.slug}: icon art not found: ${game.icon}`);
      } else {
        const buf = await sharp(artPath).toBuffer();
        const m = await sharp(buf).metadata();
        if (Math.min(m.width, m.height) < MIN_ART) errors.push(`${game.slug}: icon art is ${m.width}x${m.height}, needs ${MIN_ART}px or more`);
        else src = { kind: 'art', buf, width: m.width, height: m.height };
      }
    }

    const { any, maskable, bg } = await renderMasters(game, src);
    const dir = join(outDir, 'media', 'app-icons', ...game.slug.split('/'));
    mkdirSync(dir, { recursive: true });
    const png = { compressionLevel: 9 };
    await Promise.all([
      sharp(any).resize(192, 192, { kernel: 'lanczos3' }).png(png).toFile(join(dir, 'icon-192.png')),
      sharp(any).png(png).toFile(join(dir, 'icon-512.png')),
      sharp(maskable).png(png).toFile(join(dir, 'maskable-512.png')),
      // iPhone and iPad need an opaque square.
      sharp(any).flatten({ background: bg }).resize(180, 180, { kernel: 'lanczos3' }).png(png).toFile(join(dir, 'apple-touch-icon.png')),
      sharp(any).resize(32, 32, { kernel: 'lanczos3' }).png(png).toFile(join(dir, 'favicon-32.png')),
    ]);
    return src.kind;
  }

  // A few games at a time: libvips already uses several threads per image.
  const todo = games.filter((g) => !only || only.includes(g.slug));
  const kinds = new Array(todo.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (next < todo.length) {
        const i = next++;
        kinds[i] = await one(todo[i]);
      }
    })
  );
  todo.forEach((g, i) => (kinds[i] === 'override' ? report.overrides : kinds[i] === 'art' ? report.art : report.cards).push(g.slug));

  log.info(
    `icons: ${report.overrides.length} override, ${report.art.length} game art, ${report.cards.length} title card`
  );
  if (report.cards.length) log.info(`icons: still on a title card:\n  ${report.cards.join(', ')}`);
  if (errors.length) throw new Error('Icon build failed:\n  ' + errors.join('\n  '));
  return report;
}

const maskSvg = (shape, T) =>
  Buffer.from(
    shape === 'circle'
      ? `<svg width="${T}" height="${T}"><circle cx="${T / 2}" cy="${T / 2}" r="${T / 2}"/></svg>`
      : `<svg width="${T}" height="${T}"><rect width="${T}" height="${T}" rx="${T * 0.26}"/></svg>`
  );
const iconDirOf = (outDir, slug) => join(outDir, 'media', 'app-icons', ...slug.split('/'));
const textImg = (text, size, color, width, bold = true) =>
  sharp({
    text: { text: `<span foreground="${color}">${markup(text)}</span>`, font: `${FONT} ${size}`, fontfile: FONT_FILE, rgba: true, width, height: undefined, align: 'left' },
  })
    .png()
    .toBuffer();
const dot = (color, d = 9) =>
  Buffer.from(`<svg width="${d}" height="${d}"><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2}" fill="${color}"/></svg>`);

const ART_COLOR = '#3ddc84'; // real art or override
const CARD_COLOR = '#6b6b70'; // generated title card

/**
 * Contact sheet. Each game shows its icon, then its maskable under a circle mask
 * and a rounded-square mask (how Android crops it). A dot marks the source:
 * green = real art or override, gray = generated title card.
 */
export async function buildSheet({ games, outDir, file, report, cols = 6 }) {
  const T = 84;
  const GAP = 14;
  const LAB = 34;
  const HEAD = 78;
  const cellW = T * 3 + GAP * 2;
  const colGap = GAP * 2;
  const rows = Math.ceil(games.length / cols);
  const real = new Set([...(report?.overrides ?? []), ...(report?.art ?? [])]);
  const width = GAP + cols * (cellW + colGap);
  const comps = [];

  const head = report
    ? `${games.length} icons: ${real.size} real art or override, ${games.length - real.size} title cards`
    : `${games.length} icons`;
  comps.push({ input: await textImg(head, 20, '#ffffff', width - GAP * 2), left: GAP, top: 16 });
  comps.push({ input: dot(ART_COLOR), left: GAP, top: 52 });
  comps.push({ input: await textImg('real art', 11, '#cccccc', 90), left: GAP + 14, top: 50 });
  comps.push({ input: dot(CARD_COLOR), left: GAP + 90, top: 52 });
  comps.push({ input: await textImg('title card', 11, '#cccccc', 90), left: GAP + 104, top: 50 });
  comps.push({ input: await textImg('left: icon   middle: circle mask   right: rounded-square mask', 11, '#999999', 520), left: GAP + 200, top: 50 });

  for (let i = 0; i < games.length; i++) {
    const g = games[i];
    const dir = iconDirOf(outDir, g.slug);
    const x = GAP + (i % cols) * (cellW + colGap);
    const y = HEAD + Math.floor(i / cols) * (T + LAB + GAP);
    const mk = (shape) =>
      sharp(join(dir, 'maskable-512.png')).resize(T, T).composite([{ input: maskSvg(shape, T), blend: 'dest-in' }]).png().toBuffer();
    comps.push({ input: await sharp(join(dir, 'icon-512.png')).resize(T, T).png().toBuffer(), left: x, top: y });
    comps.push({ input: await mk('circle'), left: x + T + GAP, top: y });
    comps.push({ input: await mk('round'), left: x + (T + GAP) * 2, top: y });
    comps.push({ input: dot(real.has(g.slug) ? ART_COLOR : CARD_COLOR), left: x, top: y + T + 8 });
    comps.push({ input: await textImg(g.title, 10, '#dddddd', cellW - 14), left: x + 14, top: y + T + 5 });
  }
  await sharp({ create: { width, height: HEAD + rows * (T + LAB + GAP), channels: 4, background: '#1b1b1d' } })
    .composite(comps)
    .png()
    .toFile(file);
}

/**
 * Close-up sheet for icons that aren't title cards. `kind` picks which: real art
 * from game folders ('art') or hand-made overrides ('override', compact, 2 per row).
 * Per game: icon, circle mask, rounded-square mask, iOS (opaque).
 */
export async function buildArtSheet({ games, outDir, file, report, kind = 'art' }) {
  const slugs = kind === 'art' ? (report?.art ?? []) : (report?.overrides ?? []);
  const list = games.filter((g) => slugs.includes(g.slug));
  if (!list.length) return false;
  const T = kind === 'art' ? 168 : 112;
  const per = kind === 'art' ? 1 : 2;
  const GAP = 14;
  const LAB = 34;
  const cellW = T * 4 + GAP * 3;
  const colGap = GAP * 2;
  const width = GAP * 2 + per * cellW + (per - 1) * colGap;
  const rows = Math.ceil(list.length / per);
  const HEAD = 44;
  const comps = [];
  comps.push({ input: await textImg('left to right: icon   circle mask   rounded-square mask   iOS (opaque)', 12, '#aaaaaa', width - GAP * 2), left: GAP, top: 14 });
  for (let i = 0; i < list.length; i++) {
    const g = list[i];
    const dir = iconDirOf(outDir, g.slug);
    const x0 = GAP + (i % per) * (cellW + colGap);
    const y = HEAD + Math.floor(i / per) * (T + LAB);
    const mk = (shape) =>
      sharp(join(dir, 'maskable-512.png')).resize(T, T).composite([{ input: maskSvg(shape, T), blend: 'dest-in' }]).png().toBuffer();
    const tiles = [
      await sharp(join(dir, 'icon-512.png')).resize(T, T).png().toBuffer(),
      await mk('circle'),
      await mk('round'),
      await sharp(join(dir, 'apple-touch-icon.png')).resize(T, T).composite([{ input: maskSvg('round', T), blend: 'dest-in' }]).png().toBuffer(),
    ];
    tiles.forEach((input, c) => comps.push({ input, left: x0 + c * (T + GAP), top: y }));
    comps.push({ input: await textImg(g.title, 11, '#dddddd', cellW), left: x0, top: y + T + 8 });
  }
  await sharp({ create: { width, height: HEAD + rows * (T + LAB), channels: 4, background: '#1b1b1d' } })
    .composite(comps)
    .png()
    .toFile(file);
  return true;
}

// ---- CLI ----
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = (n) => {
    const i = process.argv.indexOf(`--${n}`);
    return i > -1 ? process.argv[i + 1] : undefined;
  };
  const { games } = await import('../src/data/games.ts');
  const outDir = arg('out') ?? 'dist';
  const opts = {
    games,
    outDir,
    publicDir: arg('public') ?? 'public',
    allowMissing: process.env.PWA_ALLOW_MISSING === '1',
    only: arg('only')?.split(','),
  };
  const report = await buildIcons(opts);
  if (arg('sheet')) {
    const list = opts.only ? games.filter((g) => opts.only.includes(g.slug)) : games;
    await buildSheet({ games: list, outDir, file: arg('sheet'), report });
    console.log(`icons: contact sheet -> ${arg('sheet')}`);
    for (const [kind, suffix] of [['art', '-art'], ['override', '-designed']]) {
      const f = arg('sheet').replace(/\.png$/i, `${suffix}.png`);
      if (await buildArtSheet({ games: list, outDir, file: f, report, kind })) console.log(`icons: ${kind} sheet -> ${f}`);
    }
  }
}
