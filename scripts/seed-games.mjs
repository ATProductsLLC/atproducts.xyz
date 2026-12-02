// Seeds src/data/games.ts by reading every game page in src/pages.
// Usage: node scripts/seed-games.mjs
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

if (existsSync('src/data/games.ts') && !process.argv.includes('--force')) {
  console.error('src/data/games.ts already exists and is now hand-edited. Pass --force to overwrite it.');
  process.exit(1);
}
const PAGES = 'src/pages';
const SKIP = new Set(['index.astro', '404.astro']);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const attr = (src, name) => {
  const m = src.match(new RegExp(`<GamePage[^>]*?\\b${name}="([^"]*)"`, 's'));
  return m ? m[1] : undefined;
};

const games = [];
const problems = [];

for (const file of walk(PAGES).filter((f) => f.endsWith('.astro')).sort()) {
  const rel = relative(PAGES, file).split(sep).join('/');
  if (SKIP.has(rel)) continue;
  const src = readFileSync(file, 'utf8');
  const slug = rel.replace(/\.astro$/, '');
  const title = attr(src, 'title');
  const link = attr(src, 'link');
  const isRuffle = attr(src, 'ruffle') === 'true';
  const isEmu = attr(src, 'emulator') === 'true';
  const core = src.match(/EJS_core\s*=\s*'([^']+)'/)?.[1];
  const romUrl = src.match(/EJS_gameUrl\s*=\s*'([^']+)'/)?.[1] ?? attr(src, 'emulatorsource');

  let type, path;
  if (isEmu) {
    type = 'rom';
    path = romUrl;
    if (!core) problems.push(`${slug}: emulator page without EJS_core`);
  } else if (isRuffle) {
    type = 'flash';
    path = link;
  } else {
    type = 'html';
    path = link;
  }
  if (!title) problems.push(`${slug}: missing title`);
  if (!path) problems.push(`${slug}: missing game file path`);

  const g = { slug, title, type, path };
  if (type === 'rom') g.core = core;
  if (src.match(/<GamePage[^>]*\bscrolling="true"/s)) g.scrolling = true;
  games.push(g);
}

const counts = games.reduce((a, g) => ((a[g.type] = (a[g.type] || 0) + 1), a), {});
console.log(`${games.length} games`, counts);
if (problems.length) console.warn('Problems:\n  ' + problems.join('\n  '));

const body = games
  .map((g) => '  ' + JSON.stringify(g).replace(/"(\w+)":/g, '$1: ').replace(/,(?=\w)/g, ', ').replace(/^\{/, '{ ').replace(/\}$/, ' }'))
  .join(',\n');

writeFileSync(
  'src/data/games.ts',
  `// Single source of truth for every game. Seeded by scripts/seed-games.mjs, then edited by hand.
export type GameType = 'flash' | 'html' | 'rom';

export interface Game {
  /** Page path without leading slash, e.g. "papa/sushiria". */
  slug: string;
  title: string;
  type: GameType;
  /** Game file the page loads: .swf, ROM, or HTML entry. */
  path: string;
  /** EmulatorJS core, ROM games only. */
  core?: string;
  orientation?: 'landscape' | 'portrait' | 'any';
  /** Optional art inside the game's folder, used as an icon source. */
  icon?: string;
  scrolling?: boolean;
}

export const games: Game[] = [
${body},
];
`
);
