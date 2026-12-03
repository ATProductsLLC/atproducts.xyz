// Offline play, build step (runs from src/integrations/pwa.ts after the site is built).
// For each game it writes dist/offline/<slug>.json: the files that game needs and a version (a hash
// of those files), so the page and the service worker can tell when a game has changed.
// Engine files every game shares (Ruffle, EmulatorJS) go in dist/offline/shared.json, cached once.
// dist/offline/index.json says which games can be saved and why not for the others.
import { existsSync, readdirSync, statSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';

export const MAX_GAME_BYTES = 250 * 1024 * 1024;
export const EXCLUDED = { fnf: 'the folder is about 3.3 GB, too big to save to a phone' };
// A game that registers its own service worker would fight ours inside its folder: not offered yet.
const OWN_SW_FILE = /(^|\/)(sw|service[-_]?worker)[^/]*\.js$|register-sw\.js$/i;
const OWN_SW_CODE = /serviceWorker/;

const fsOf = (dist, urlPath) => join(dist, decodeURIComponent(urlPath));
const encodePath = (p) => p.split('/').map((s) => encodeURIComponent(decodeURIComponent(s))).join('/');
const withSlash = (p) => (p.startsWith('/') ? p : '/' + p);

function walk(dir, rel = '') {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const full = join(dir, f);
    const r = rel ? `${rel}/${f}` : f;
    return statSync(full).isDirectory() ? walk(full, r) : [r];
  });
}

function hashFiles(dist, urlPaths) {
  const h = createHash('sha256');
  for (const p of [...urlPaths].sort()) {
    h.update(p + '\0');
    h.update(readFileSync(fsOf(dist, p)));
  }
  return h.digest('hex').slice(0, 12);
}

function sharedPaths(dist) {
  const out = new Set();
  for (const f of walk(join(dist, 'scripts/ruffle'))) out.add(`/scripts/ruffle/${f}`);
  for (const f of ['emulator.min.js', 'emulator.min.css', 'loader.js', 'version.json']) out.add(`/scripts/emulatorjs/data/${f}`);
  for (const d of ['localization', 'compression']) for (const f of walk(join(dist, 'scripts/emulatorjs/data', d))) out.add(`/scripts/emulatorjs/data/${d}/${f}`);
  // The site's own assets every page needs (its CSS and JS bundles, the top-level scripts, icons).
  // Without these a saved page opens with no styles and no buttons.
  for (const f of walk(join(dist, '_astro'))) out.add(`/_astro/${f}`);
  for (const f of walk(join(dist, 'media/favicon'))) out.add(`/media/favicon/${f}`);
  for (const f of readdirSync(join(dist, 'scripts'))) if (statSync(join(dist, 'scripts', f)).isFile()) out.add(`/scripts/${f}`);
  out.add('/scripts/pwa.js');
  return [...out].map(encodePath).filter((p) => existsSync(fsOf(dist, p)));
}

/**
 * The core EmulatorJS will load for EJS_core=<core>: the first candidate in its own table
 * (e.g. segaMD -> genesis_plus_gx). Read from the shipped emulator code, so it can't drift.
 */
function coreFiles(dist, core) {
  const code = readFileSync(join(dist, 'scripts/emulatorjs/data/emulator.min.js'), 'utf8');
  const m = code.match(new RegExp(`[{,\\s]${core}:\\[\\s*"([^"]+)"`));
  if (!m) return null;
  const name = m[1];
  // Every variant of that core (threaded/legacy/plain), so whichever the browser picks is already saved.
  return walk(join(dist, 'scripts/emulatorjs/data/cores'))
    .filter((f) => f.startsWith(`${name}-`) || f.startsWith(`${name}.`))
    .map((f) => encodePath(`/scripts/emulatorjs/data/cores/${f}`));
}

function gameEntry(g, dist) {
  const no = (reason) => ({ eligible: false, reason });
  if (EXCLUDED[g.slug]) return no(EXCLUDED[g.slug]);

  const paths = new Set();
  const page = `/${g.slug}/index.html`;
  if (!existsSync(fsOf(dist, page))) return no('no built page');
  paths.add(encodePath(`/${g.slug}/`));
  paths.add(encodePath(page));
  paths.add(encodePath(`/manifests/${g.slug}.webmanifest`));
  for (const f of walk(join(dist, 'media/app-icons', ...g.slug.split('/')))) paths.add(encodePath(`/media/app-icons/${g.slug}/${f}`));

  if (g.type === 'html') {
    const parts = g.path.split('/');
    if (parts.length > 3) {
      // A game in its own folder: everything in that folder.
      const folder = parts.slice(0, -1).join('/');
      const files = walk(fsOf(dist, folder));
      if (files.some((f) => OWN_SW_FILE.test(f))) return no('game ships its own service worker (test separately)');
      for (const f of files) paths.add(encodePath(`${folder}/${f}`));
    } else {
      paths.add(encodePath(g.path));
    }
    const entry = fsOf(dist, g.path);
    if (existsSync(entry) && OWN_SW_CODE.test(readFileSync(entry, 'latin1'))) return no('game registers its own service worker (test separately)');
  } else {
    paths.add(encodePath(`/play/${g.slug}/`));
    paths.add(encodePath(`/play/${g.slug}/index.html`));
    paths.add(encodePath(g.path));
    if (g.type === 'rom') {
      const cores = coreFiles(dist, g.core ?? '');
      if (!cores || !cores.length) return no(`EmulatorJS core "${g.core}" not found in the shipped emulator`);
      cores.forEach((c) => paths.add(c));
    }
  }

  const shared = new Set(sharedPaths(dist));
  const own = [...paths].filter((p) => !shared.has(p) && !p.endsWith('/'));
  const missing = [...paths].filter((p) => !p.endsWith('/') && !existsSync(fsOf(dist, p)));
  if (missing.length) return no(`missing built file: ${missing[0]}`);
  const bytes = own.reduce((n, p) => n + statSync(fsOf(dist, p)).size, 0);
  if (bytes > MAX_GAME_BYTES) return no(`too large (${(bytes / 1048576).toFixed(0)} MB, limit ${MAX_GAME_BYTES / 1048576} MB)`);
  const all = [...paths].filter((p) => !p.endsWith('/'));
  return { eligible: true, version: hashFiles(dist, all), bytes, files: all.length, paths: [...paths] };
}

export function buildOffline({ games, outDir, log = console }) {
  const dir = join(outDir, 'offline');
  mkdirSync(dir, { recursive: true });

  const shared = sharedPaths(outDir);
  const sharedVersion = hashFiles(outDir, shared);
  const sharedBytes = shared.reduce((n, p) => n + statSync(fsOf(outDir, p)).size, 0);
  writeFileSync(join(dir, 'shared.json'), JSON.stringify({ version: sharedVersion, paths: shared }));

  const index = { shared: { version: sharedVersion, files: shared.length, bytes: sharedBytes }, games: {} };
  for (const g of games) {
    const e = gameEntry(g, outDir);
    if (e.eligible) {
      const file = join(dir, `${g.slug}.json`);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, JSON.stringify({ slug: g.slug, version: e.version, paths: e.paths }));
      index.games[g.slug] = { eligible: true, version: e.version, bytes: e.bytes, files: e.files };
    } else {
      index.games[g.slug] = { eligible: false, reason: e.reason };
    }
  }
  const text = JSON.stringify(index);
  writeFileSync(join(dir, 'index.json'), text);

  // Stamp the service worker with a build id, so every build is a new worker and browsers pick it up.
  const build = createHash('sha256').update(text).digest('hex').slice(0, 12);
  const sw = join(outDir, 'sw.js');
  if (existsSync(sw)) writeFileSync(sw, readFileSync(sw, 'utf8').split('__BUILD_ID__').join(build));

  const ok = Object.entries(index.games).filter(([, v]) => v.eligible).map(([k]) => k);
  const no = Object.entries(index.games).filter(([, v]) => !v.eligible);
  log.info?.(`offline: ${ok.length} games can be saved, ${no.length} cannot (shared engine files ${(sharedBytes / 1048576).toFixed(1)} MB, build ${build})`);
  return { ok, no: no.map(([slug, v]) => ({ slug, reason: v.reason })), build };
}
