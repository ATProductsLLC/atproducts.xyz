// Verifies the installable-games build. Run after `astro build`:
//   node scripts/check-pwa.mjs [--dist dist] [--strict]
//
// Exits 1 on any ERROR (or on warnings with --strict). Game files are checked against
// git (HEAD) when public/games isn't fully checked out, so partial checkouts still get a real check;
// HTML pages are additionally dry-run through the tag injector from their git contents.
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
const dist = arg('dist', 'dist');
const strict = process.argv.includes('--strict');
const csvPath = arg('csv');
const { games } = await import('../src/data/games.ts');
const lib = await import('../src/lib/pwa.ts');

const errors = [], warns = [];
const err = (slug, m) => errors.push(`${slug}: ${m}`);
const warn = (slug, m) => warns.push(`${slug}: ${m}`);
const decode = (p) => decodeURIComponent(p);
/** True when no pixel is transparent (a PNG with no alpha channel is opaque by definition). */
const isOpaque = async (fp) => { const m = await sharp(fp).metadata(); if (!m.hasAlpha) return true; return (await sharp(fp).stats()).channels[3].min === 255; };

// ---- file list from git, so a partial checkout is still checked against the real repo ----
let tree = new Set();
try {
  tree = new Set(execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', 'HEAD', 'public/games'], { maxBuffer: 1 << 28 }).toString().split('\0').filter(Boolean).map((p) => p.replace(/^public/, '')));
} catch { /* not a git checkout: fall back to dist */ }
const inGit = (p) => tree.has(decode(p));
const inDist = (p) => existsSync(join(dist, decode(p)));
const gitBlob = (p) => execFileSync('git', ['show', `HEAD:public${decode(p)}`], { maxBuffer: 1 << 28 });

// ---- 1. identities ----
const bySlug = new Map(), byId = new Map();
for (const g of games) {
  if (bySlug.has(g.slug)) err(g.slug, 'duplicate slug');
  bySlug.set(g.slug, g);
  const id = lib.appId(g);
  if (byId.has(id)) err(g.slug, `duplicate app id ${id} (also ${byId.get(id)})`);
  byId.set(id, g.slug);
}

// ---- every game page has an entry in games.ts, and the other way round ----
// The sidebar, the manifests and the launcher pages are all generated from games.ts, so a page that
// is missing from it would silently get no sidebar link, no manifest and no icon.
{
  const { readdirSync } = await import('node:fs');
  const pages = new Set(readdirSync('src/pages', { recursive: true }).filter((f) => f.endsWith('.astro')).map((f) => f.split(sep).join('/').replace(/\.astro$/, '')).filter((f) => !['index', '404'].includes(f) && !f.startsWith('play/') && readFileSync(join('src/pages', f + '.astro'), 'utf8').includes('<GamePage')));
  for (const p of pages) if (!bySlug.has(p)) err(p, 'has a game page but no entry in src/data/games.ts (no sidebar link, manifest or icon)');
  for (const g of games) if (!pages.has(g.slug)) err(g.slug, 'is in games.ts but has no game page in src/pages');
}

// ---- 2-4. per game ----
let manifests = 0, icons = 0, launchers = 0, htmlDist = 0, htmlSim = 0;
const sw = [], ownManifest = [], ownAppleIcon = [], noHead = [], swEntry = [];
for (const g of games) {
  const s = g.slug;
  if (!(inGit(g.path) || inDist(g.path))) err(s, `game file missing: ${g.path}`);

  // manifest
  const mPath = join(dist, lib.manifestUrl(g));
  if (!existsSync(mPath)) { err(s, `manifest missing: ${lib.manifestUrl(g)}`); continue; }
  let m;
  try { m = JSON.parse(readFileSync(mPath, 'utf8')); manifests++; } catch (e) { err(s, `manifest is not valid JSON: ${e.message}`); continue; }
  for (const k of ['id', 'name', 'start_url', 'scope', 'display', 'display_override', 'icons', 'background_color']) if (m[k] == null) err(s, `manifest lacks ${k}`);
  if (m.display !== 'fullscreen') err(s, `display is ${m.display}, expected fullscreen`);
  if (!m.start_url?.startsWith(m.scope)) err(s, `start_url ${m.start_url} is outside scope ${m.scope}`);
  if (m.name !== g.title) err(s, `name "${m.name}" differs from title "${g.title}"`);
  if (g.type !== 'html' && (m.start_url !== `/play/${s}/` || m.scope !== `/play/${s}/`)) err(s, 'launcher app start_url/scope should be /play/<slug>/');

  // icons
  const need = [['icon-192.png', 192, 'any'], ['icon-512.png', 512, 'any'], ['maskable-512.png', 512, 'maskable']];
  for (const [f, size, purpose] of need) {
    const ref = m.icons?.find((i) => i.src.endsWith('/' + f));
    if (!ref) { err(s, `manifest has no ${f} (${purpose})`); continue; }
    if (ref.purpose !== purpose) err(s, `${f} purpose is ${ref.purpose}, expected ${purpose}`);
    const fp = join(dist, decode(ref.src));
    if (!existsSync(fp)) { err(s, `icon file missing: ${ref.src}`); continue; }
    const meta = await sharp(fp).metadata();
    if (meta.width !== size || meta.height !== size) err(s, `${f} is ${meta.width}x${meta.height}, expected ${size}`);
    if (purpose === 'maskable' && !(await isOpaque(fp))) err(s, 'maskable icon is not fully opaque');
    icons++;
  }
  for (const [f, size, opaque] of [['apple-touch-icon.png', 180, true], ['favicon-32.png', 32, false]]) {
    const fp = join(dist, lib.iconDir(g), f);
    if (!existsSync(fp)) { err(s, `${f} missing`); continue; }
    const meta = await sharp(fp).metadata();
    if (meta.width !== size || meta.height !== size) err(s, `${f} is ${meta.width}x${meta.height}, expected ${size}`);
    if (opaque && !(await isOpaque(fp))) err(s, `${f} is not opaque (iOS needs that)`);
  }

  // page that carries the PWA tags
  const page = lib.pageFile(g);
  const checkTags = (html, where) => {
    const manifestLinks = html.match(/<link\b[^>]*rel\s*=\s*["']?manifest["']?[^>]*>/gi) ?? [];
    if (manifestLinks.length !== 1 || !manifestLinks[0].includes(lib.manifestUrl(g))) err(s, `${where}: expected exactly one manifest link to ${lib.manifestUrl(g)}, found ${manifestLinks.length}`);
    if ((html.match(/<link\b[^>]*rel\s*=\s*["']?apple-touch-icon/gi) ?? []).length !== 1) err(s, `${where}: expected exactly one apple-touch-icon`);
    if ((html.match(/\/scripts\/pwa\.js/g) ?? []).length !== 1) err(s, `${where}: expected exactly one pwa.js`);
  };
  if (g.type !== 'html') {
    const fp = join(dist, page);
    if (!existsSync(fp)) err(s, `launcher page missing: ${page}`);
    else { launchers++; const html = readFileSync(fp, 'latin1'); checkTags(html, 'launcher'); if (!/noindex/.test(html)) warn(s, 'launcher lacks noindex'); if (!/rel="icon"/.test(html)) warn(s, 'launcher lacks favicon'); }
  } else {
    if (inDist(page)) { htmlDist++; checkTags(readFileSync(join(dist, decode(page)), 'latin1'), 'built page'); }
    if (inGit(page)) {
      // Dry-run the injector on the page as it is in git: must be correct, byte-preserving and idempotent.
      const orig = gitBlob(page).toString('latin1');
      const once = lib.injectTags(orig, g, true), twice = lib.injectTags(once, g, true);
      checkTags(once, 'injected');
      if (once !== twice) err(s, 'injection is not idempotent');
      // Nothing but the PWA block may change. Compared without whitespace, because the injector adds a
      // newline next to the block; any altered character (including non-ASCII bytes) still fails this.
      let stripped = orig; for (const re of lib.REMOVE) stripped = stripped.replace(re, '');
      const block = new RegExp(`${lib.MARK_START}[\\s\\S]*?${lib.MARK_END}`);
      const squash = (t) => t.replace(/\s+/g, '');
      if (squash(once.replace(block, '')) !== squash(stripped.replace(/^\s*<!doctype[^>]*>/i, (m) => m).replace(/^(?![\s\S]*<head)(?![\s\S]*<html)/i, ''))) {
        // A page with no <head> gets one synthesised; account for that before calling it a change.
        const synth = squash(once.replace(block, '').replace(/<head>\s*<\/head>/i, ''));
        if (synth !== squash(stripped)) err(s, 'injection changed content outside the PWA block');
      }
      htmlSim++;
      const mm = orig.match(/<link\b[^>]*rel\s*=\s*["']?manifest["']?[^>]*>/i); if (mm) ownManifest.push(`${s} (${(mm[0].match(/href\s*=\s*["']?([^"' >]+)/i) ?? [])[1]})`);
      if (/<link\b[^>]*rel\s*=\s*["']?apple-touch-icon/i.test(orig)) ownAppleIcon.push(s);
      if (!/<\/head\s*>/i.test(orig)) noHead.push(s);
      if (/serviceWorker\s*\.\s*register|navigator\.serviceWorker/.test(orig)) swEntry.push(s);
    }
  }
}

// ---- service workers shipped inside HTML game folders (they win over a root worker) ----
for (const g of games.filter((x) => x.type === 'html' && x.path.split('/').length > 3)) {
  const folder = g.path.split('/').slice(0, 3).join('/') + '/';
  for (const f of tree) if (f.startsWith(folder) && /(^|\/)(sw|service[-_]?worker|[\w-]+-sw)(\.[\w-]+)*\.js$/i.test(f)) { sw.push(`${g.slug} -> ${f.slice(folder.length)}`); break; }
}

// ---- scope overlaps between apps (the main site app covering / is expected) ----
const scopes = games.map((g) => [g.slug, lib.scopeUrl(g)]);
for (const [a, sa] of scopes) for (const [b, sb] of scopes) if (a !== b && sb.startsWith(sa)) warn(a, `scope ${sa} contains the scope of ${b} (${sb})`);

// ---- hosting config ----
const toml = readFileSync('netlify.toml', 'utf8');
if (!/for = "\/manifests\/\*"[\s\S]{0,120}application\/manifest\+json/.test(toml)) err('netlify.toml', 'no application/manifest+json header for /manifests/*');
if (!/from = "\/play\/pvz\/\*"/.test(toml)) warn('netlify.toml', 'no /play/pvz/* rewrite (PvZ launcher may not find its assets)');
const csp = (toml.match(/Content-Security-Policy\s*=\s*"([^"]+)"/) ?? [])[1] ?? '';
if (!csp) warn('netlify.toml', 'no Content-Security-Policy found to check');
else {
  const scriptSrc = (csp.match(/script-src([^;]*)/) ?? [])[1] ?? '';
  if (!/manifest-src[^;]*'self'/.test(csp) && !/default-src[^;]*'self'/.test(csp)) warn('netlify.toml', "CSP does not allow manifest-src 'self'");
  if (!/wasm-unsafe-eval|unsafe-eval/.test(scriptSrc)) warn('netlify.toml', 'CSP script-src allows neither wasm-unsafe-eval nor unsafe-eval (Ruffle and EmulatorJS need WebAssembly)');
  if (!/blob:/.test(scriptSrc)) warn('netlify.toml', 'CSP script-src lacks blob: (emulator workers)');
}

// ---- offline play (Phase 4) ----
{
  const idxPath = join(dist, 'offline/index.json');
  if (!existsSync(idxPath)) err('offline', 'dist/offline/index.json missing (offline step did not run)');
  else {
    const idx = JSON.parse(readFileSync(idxPath, 'utf8'));
    const swPath = join(dist, 'sw.js');
    if (!existsSync(swPath)) err('offline', 'sw.js missing from the build');
    else if (readFileSync(swPath, 'utf8').includes('__BUILD_ID__')) err('offline', 'sw.js build id was not stamped');
    let saveable = 0;
    for (const g of games) {
      const e = idx.games[g.slug];
      if (!e) { err(g.slug, 'no entry in offline/index.json'); continue; }
      if (!e.eligible) { if (!e.reason) err(g.slug, 'not saveable offline and no reason given'); continue; }
      saveable++;
      const mp = join(dist, 'offline', `${g.slug}.json`);
      if (!existsSync(mp)) { err(g.slug, 'offline file list missing'); continue; }
      const m = JSON.parse(readFileSync(mp, 'utf8'));
      const gone = m.paths.filter((p) => !p.endsWith('/') && !existsSync(join(dist, decodeURIComponent(p))));
      if (gone.length) err(g.slug, `saved-offline file missing from build: ${gone[0]}${gone.length > 1 ? ` (+${gone.length - 1} more)` : ''}`);
    }
    console.log(`offline: ${saveable} of ${games.length} games can be saved; shared engine version ${idx.shared.version}`);
  }
}

// ---- report ----
const list = (title, a) => a.length && console.log(`\n${title} (${a.length}):\n  ` + a.join('\n  '));
console.log(`games ${games.length} | manifests ${manifests} | icon files ${icons} + apple/favicon | launcher pages ${launchers}/${games.filter((g) => g.type !== 'html').length} | html pages checked in dist ${htmlDist}, from git ${htmlSim}/${games.filter((g) => g.type === 'html').length}`);
list('FYI: HTML games that already ship a manifest link (replaced by ours)', ownManifest);
list('FYI: HTML games that already ship an apple-touch-icon (replaced)', ownAppleIcon);
list('FYI: HTML pages with no </head> (tags inserted another way)', noHead);
list('FYI: HTML games that ship a service worker file (Phase 4: test these separately)', sw);
list('FYI: HTML entry pages that register a service worker', swEntry);
list('WARNINGS', warns);
list('ERRORS', errors);
console.log(errors.length ? `\nFAILED: ${errors.length} error(s)` : warns.length && strict ? `\nFAILED (strict): ${warns.length} warning(s)` : '\nOK');
// ---- optional: a per-game checklist for the manual device tests (the PDF's rollout steps) ----
if (csvPath) {
  const { writeFileSync } = await import('node:fs');
  const slugOf = (t) => t.split(/ [(-]/)[0];
  const ownM = new Set(ownManifest.map(slugOf)), ownSw = new Set([...sw.map(slugOf), ...swEntry]);
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = ['slug', 'title', 'type', 'app start page', 'manifest', 'had its own manifest', 'has its own service worker', 'automated: manifest + installable (desktop Chromium)', 'automated: loads and runs', 'Android Chrome: installs under own name+icon', 'opens fullscreen', 'controls work', 'saves survive restart', 'desktop Chrome', 'Edge', 'iPhone Safari (Add to Home Screen)', 'tested with main site app installed', 'notes'];
  const rows = games.map((g) => [g.slug, g.title, g.type, lib.startUrl(g), lib.manifestUrl(g), ownM.has(g.slug) ? 'yes (replaced)' : '', ownSw.has(g.slug) ? 'yes' : '', '', '', '', '', '', '', '', '', '', '', g.notes ?? '']);
  writeFileSync(csvPath, [head, ...rows].map((r) => r.map(q).join(',')).join('\n') + '\n');
  console.log(`checklist -> ${csvPath}`);
}
process.exit(errors.length || (strict && warns.length) ? 1 : 0);