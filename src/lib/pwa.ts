// Shared PWA helpers: used by the build integration and the /play launcher.
import type { Game } from '../data/games';

export const BLACK = '#000000';
export const FALLBACK_ICONS = {
  any192: '/media/favicon/web-app-manifest-192x192.png',
  any512: '/media/favicon/web-app-manifest-512x512.png',
  apple: '/media/favicon/apple-touch-icon.png',
};

const encodePath = (p: string) => p.split('/').map(encodeURIComponent).join('/');

/** Permanent app identity. Never change a slug's id once released. */
export const appId = (g: Game) => `/?app=${g.slug}`;

export const manifestUrl = (g: Game) => `/manifests/${g.slug}.webmanifest`;

export const iconDir = (g: Game) => `/media/app-icons/${g.slug}`;

/** The built HTML file that must carry this app's PWA tags, relative to dist. */
export const pageFile = (g: Game) =>
  g.type === 'html' ? g.path : `/play/${g.slug}/index.html`;

export function startUrl(g: Game): string {
  return g.type === 'html' ? encodePath(g.path) : `/play/${g.slug}/`;
}

export function scopeUrl(g: Game): string {
  if (g.type !== 'html') return `/play/${g.slug}/`;
  const parts = g.path.split('/'); // ['', 'games', ...]
  // Folder games: the folder. Single files in /games/: the file itself.
  return parts.length > 3 ? encodePath(parts.slice(0, -1).join('/')) + '/' : encodePath(g.path);
}

export function buildManifest(g: Game, hasIcons: boolean) {
  const icons = hasIcons
    ? [
        { src: `${iconDir(g)}/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: `${iconDir(g)}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: `${iconDir(g)}/maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ]
    : [
        { src: FALLBACK_ICONS.any192, sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: FALLBACK_ICONS.any512, sizes: '512x512', type: 'image/png', purpose: 'any' },
      ];
  return {
    id: appId(g),
    name: g.title,
    description: `Play ${g.title} fullscreen.`,
    lang: 'en',
    start_url: startUrl(g),
    scope: scopeUrl(g),
    display: 'fullscreen',
    display_override: ['fullscreen', 'standalone'],
    orientation: g.orientation ?? 'any',
    background_color: BLACK,
    theme_color: BLACK,
    categories: ['games'],
    prefer_related_applications: false,
    icons,
  };
}

/** Escape for an HTML attribute. Output is pure ASCII so files can round-trip as latin1. */
export const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/[^\x00-\x7f]/g, (c) => `&#${c.codePointAt(0)};`);

export const MARK_START = '<!-- pwa:start -->';
export const MARK_END = '<!-- pwa:end -->';

export function pwaTags(g: Game, hasIcons: boolean): string {
  const apple = hasIcons ? `${iconDir(g)}/apple-touch-icon.png` : FALLBACK_ICONS.apple;
  const scale = g.scale ? ` data-scale="${g.scale.width}x${g.scale.height}"` : '';
  return [
    MARK_START,
    `<link rel="manifest" href="${manifestUrl(g)}">`,
    `<meta name="mobile-web-app-capable" content="yes">`,
    `<meta name="apple-mobile-web-app-capable" content="yes">`,
    `<meta name="apple-mobile-web-app-title" content="${esc(g.title)}">`,
    `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">`,
    `<link rel="apple-touch-icon" href="${apple}">`,
    // Launcher pages have no favicon of their own; HTML games keep theirs.
    ...(hasIcons && g.type !== 'html'
      ? [`<link rel="icon" type="image/png" sizes="32x32" href="${iconDir(g)}/favicon-32.png">`]
      : []),
    `<script src="/scripts/pwa.js" defer${scale}></script>`,
    MARK_END,
  ].join('\n');
}

export const REMOVE = [
  /<link\b[^>]*\brel\s*=\s*["']?manifest["']?[^>]*>\s*/gi,
  /<link\b[^>]*\brel\s*=\s*["']?apple-touch-icon(?:-precomposed)?["']?[^>]*>\s*/gi,
  /<meta\b[^>]*\bname\s*=\s*["']?(?:mobile-web-app-capable|apple-mobile-web-app-(?:capable|title|status-bar-style))["']?[^>]*>\s*/gi,
];

/**
 * Add the PWA tags to a built page. Works on latin1-decoded text so game files
 * in any 8-bit encoding keep their exact bytes. Replaces an existing manifest
 * link (and other tags that would clash) and any earlier injection.
 */
export function injectTags(html: string, g: Game, hasIcons: boolean): string {
  let out = html.replace(new RegExp(`${MARK_START}[\\s\\S]*?${MARK_END}\\s*`, 'g'), '');
  for (const re of REMOVE) out = out.replace(re, '');
  const tags = pwaTags(g, hasIcons) + '\n';
  if (/<\/head\s*>/i.test(out)) return out.replace(/<\/head\s*>/i, (m) => tags + m);
  if (/<head\b[^>]*>/i.test(out)) return out.replace(/<head\b[^>]*>/i, (m) => m + '\n' + tags);
  if (/<html\b[^>]*>/i.test(out)) return out.replace(/<html\b[^>]*>/i, (m) => `${m}\n<head>\n${tags}</head>`);
  const doctype = out.match(/^\s*<!doctype[^>]*>/i);
  const block = `<head>\n${tags}</head>\n`;
  return doctype ? doctype[0] + '\n' + block + out.slice(doctype[0].length) : block + out;
}
