// Build-time PWA step: writes one manifest per game and injects PWA tags into
// the built copy of each game page. Source files are never touched.
import type { AstroIntegration } from 'astro';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { games } from '../data/games';
// @ts-expect-error plain JS module
import { buildOffline } from '../../scripts/offline-build.mjs';
// Static on purpose: this file is loaded by Vite's module runner, which is already
// closed by the time build hooks run, so a dynamic import() inside a hook fails.
// @ts-expect-error plain JS module
import { buildIcons } from '../../scripts/build-icons.mjs';
import { buildManifest, iconDir, injectTags, manifestUrl, pageFile } from '../lib/pwa';

// Sparse or partial checkouts lack game files. Set PWA_ALLOW_MISSING=1 to
// warn instead of failing the build.
const allowMissing = process.env.PWA_ALLOW_MISSING === '1';

export default function pwa(): AstroIntegration {
  return {
    name: 'game-pwa',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const errors: string[] = [];
        const problem = (msg: string) => (allowMissing ? logger.warn(msg) : errors.push(msg));

        // Duplicate slugs would make two apps share one id.
        const seen = new Set<string>();
        for (const g of games) {
          if (seen.has(g.slug)) errors.push(`duplicate slug: ${g.slug}`);
          seen.add(g.slug);
        }

        // Icons first, so manifests and pages can point at them.
        try {
          await buildIcons({ games, outDir: out, publicDir: 'public', allowMissing, log: logger });
        } catch (e) {
          errors.push(String((e as Error).message ?? e));
        }

        let injected = 0;
        for (const g of games) {
          const decoded = (p: string) => join(out, decodeURIComponent(p));
          const hasIcons = existsSync(join(out, iconDir(g), 'icon-512.png'));

          // Manifest
          const mPath = join(out, manifestUrl(g));
          mkdirSync(dirname(mPath), { recursive: true });
          writeFileSync(mPath, JSON.stringify(buildManifest(g, hasIcons), null, 2) + '\n');

          // The game's own file must exist in the build.
          if (!existsSync(decoded(g.path))) problem(`${g.slug}: game file missing from build: ${g.path}`);

          // PWA tags into the page that runs the game.
          const page = decoded(pageFile(g));
          if (!existsSync(page)) {
            problem(`${g.slug}: page to inject is missing: ${pageFile(g)}`);
            continue;
          }
          const buf = readFileSync(page);
          if ((buf[0] === 0xff && buf[1] === 0xfe) || (buf[0] === 0xfe && buf[1] === 0xff)) {
            errors.push(`${g.slug}: UTF-16 page, cannot inject safely: ${pageFile(g)}`);
            continue;
          }
          writeFileSync(page, injectTags(buf.toString('latin1'), g, hasIcons), 'latin1');
          injected++;
        }

        const offline = buildOffline({ games, outDir: out, log: logger });

        logger.info(`wrote ${games.length} manifests, injected PWA tags into ${injected} pages`);
        if (errors.length) throw new Error('PWA build check failed:\n  ' + errors.join('\n  '));
      },
    },
  };
}
