// Sorts every game's icon by where it came from and writes sheets, folders and a CSV.
//   node scripts/icon-sources.mjs --built <dir containing media/app-icons> --out <output dir>
//
//   A. real art supplied to the project   (art/supplied/)
//   B. real art found in the game's files (the `icon` path in games.ts)
//   C. drawn here: original art of a generic subject
//   D. drawn here: symbolic stand-in for a branded or specific game
import sharp from 'sharp';
import { readdirSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { join, parse } from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
const BUILT = arg('built', 'dist/media/app-icons').replace(/\/media\/app-icons\/?$/, '') + '/media/app-icons';
const OUT = arg('out', 'icons-by-source');
const { games } = await import('../src/data/games.ts');
const all = (await import('./draw-icons.mjs')).designs;
const extra = (await import('./icon-designs.mjs')).designs;
const supplied = Object.fromEntries(readdirSync('art/supplied', { recursive: true }).filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f)).map((f) => [join(parse(f).dir, parse(f).name), f]));
const gameArt = Object.fromEntries(games.filter((g) => g.icon).map((g) => [g.slug, g.icon]));

const catOf = (g) => (supplied[g.slug] ? 'A' : gameArt[g.slug] ? 'B' : all[g.slug] ? (extra[g.slug] ? 'D' : 'C') : '?');
const NAMES = { A: 'A. Real art supplied to the project', B: "B. Real art from the game's own files", C: 'C. Drawn here: original art of a generic subject', D: 'D. Drawn here: symbolic stand-in for a branded or specific game' };
const FOLDERS = { A: 'A-real-art-supplied', B: 'B-real-art-from-game-files', C: 'C-drawn-here-generic-subject', D: 'D-drawn-here-symbolic-stand-ins' };
const rows = games.map((g) => ({ slug: g.slug, title: g.title, c: catOf(g), src: supplied[g.slug] ? `art/supplied/${supplied[g.slug]}` : gameArt[g.slug] ?? (all[g.slug] ? `art/icons/${g.slug}.svg` : '') }));
const bad = rows.filter((r) => r.c === '?');
if (bad.length) throw new Error('icons with no source: ' + bad.map((r) => r.slug).join(', '));
const count = (c) => rows.filter((r) => r.c === c).length;
console.log(['A', 'B', 'C', 'D'].map((c) => `${c}: ${count(c)}`).join(' | '), `| total ${rows.length}`);

for (const r of rows) { const d = join(OUT, 'png-512', FOLDERS[r.c]); mkdirSync(d, { recursive: true }); copyFileSync(join(BUILT, r.slug, 'icon-512.png'), join(d, r.slug.replace(/\//g, '-') + '.png')); }
const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
writeFileSync(join(OUT, 'icon-sources.csv'), [['slug', 'title', 'source', 'source file'], ...rows.map((r) => [r.slug, r.title, NAMES[r.c], r.src])].map((r) => r.map(q).join(',')).join('\n') + '\n');

const T = 170, G = 16, LAB = 38, COLS = 6;
async function sheet(list, title, file) {
  const comps = [];
  for (let i = 0; i < list.length; i++) {
    const x = G + (i % COLS) * (T + G), y = 64 + Math.floor(i / COLS) * (T + LAB + G);
    comps.push({ input: await sharp(join(BUILT, list[i].slug, 'icon-512.png')).flatten({ background: '#2a2a2e' }).resize(T, T).composite([{ input: Buffer.from(`<svg width="${T}" height="${T}"><rect width="${T}" height="${T}" rx="${T * 0.2}"/></svg>`), blend: 'dest-in' }]).png().toBuffer(), left: x, top: y });
    comps.push({ input: await sharp({ text: { text: `<span foreground="#e6e6e6">${list[i].title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`, font: 'Geist Bold 11', fontfile: 'scripts/fonts/Geist-Bold.ttf', rgba: true, width: T } }).png().toBuffer(), left: x, top: y + T + 6 });
  }
  comps.push({ input: await sharp({ text: { text: `<span foreground="#ffffff">${title.replace(/&/g, '&amp;').replace(/'/g, '&#39;')}</span>`, font: 'Geist Bold 20', fontfile: 'scripts/fonts/Geist-Bold.ttf', rgba: true, width: 1000 } }).png().toBuffer(), left: G, top: 20 });
  await sharp({ create: { width: G + COLS * (T + G), height: 64 + Math.ceil(list.length / COLS) * (T + LAB + G), channels: 4, background: '#1b1b1d' } }).composite(comps).png().toFile(file);
}
const by = (c) => rows.filter((r) => r.c === c).sort((a, b) => a.title.localeCompare(b.title));
const real = [...by('A'), ...by('B')];
const rp = 66; // real art: up to 11 rows per page
for (let p = 0; p * rp < real.length; p++) await sheet(real.slice(p * rp, (p + 1) * rp), `REAL ART: ${count('A')} supplied + ${count('B')} from the game files = ${real.length}${real.length > rp ? `  (page ${p + 1} of ${Math.ceil(real.length / rp)})` : ''}`, join(OUT, `1-real-art-page-${p + 1}.png`));
await sheet(by('C'), `DRAWN HERE, original art of a generic subject (${count('C')})`, join(OUT, '2-drawn-here-generic-subject.png'));
const D = by('D'), pp = 60;
for (let p = 0; p * pp < D.length; p++) await sheet(D.slice(p * pp, (p + 1) * pp), `DRAWN HERE, symbolic stand-ins for branded or specific games (${D.length})${D.length > pp ? `  (page ${p + 1} of ${Math.ceil(D.length / pp)})` : ''}`, join(OUT, `3-drawn-here-stand-ins-page-${p + 1}.png`));
