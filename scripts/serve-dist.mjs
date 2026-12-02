// Serves dist/ the way Netlify will: same headers and rewrites from netlify.toml, pretty URLs.
// Use it for QA instead of `astro preview`, which ignores netlify.toml (so CSP problems stay hidden).
//   node scripts/serve-dist.mjs [port] [dist]
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const port = +(process.argv[2] ?? 8800);
const root = process.argv[3] ?? 'dist';
const toml = readFileSync('netlify.toml', 'utf8');

// Minimal reader for the two kinds of blocks this site uses.
const headerRules = [], redirects = [];
let cur = null;
for (const raw of toml.split('\n')) {
  const line = raw.trim();
  if (line === '[[headers]]') { cur = { for: '', values: {} }; headerRules.push(cur); continue; }
  if (line === '[[redirects]]') { cur = { from: '', to: '', status: 301 }; redirects.push(cur); continue; }
  const kv = line.match(/^([\w-]+)\s*=\s*"((?:[^"\\]|\\.)*)"$/) ?? line.match(/^(status)\s*=\s*(\d+)$/);
  if (!kv || !cur) continue;
  if (cur.values) { if (kv[1] === 'for') cur.for = kv[2]; else cur.values[kv[1]] = kv[2]; }
  else cur[kv[1]] = kv[1] === 'status' ? +kv[2] : kv[2];
}
const matches = (pattern, path) => new RegExp('^' + pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$').test(path);

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon', '.wasm': 'application/wasm', '.swf': 'application/x-shockwave-flash',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.txt': 'text/plain', '.xml': 'application/xml' };

function resolve(urlPath) {
  const p = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  const file = join(root, p);
  if (existsSync(file) && statSync(file).isFile()) return file;
  const idx = join(file, 'index.html');
  if (existsSync(idx)) return idx;
  const html = file.replace(/\/$/, '') + '.html'; // pretty URLs
  return existsSync(html) ? html : null;
}

createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let file = resolve(url.pathname);
  if (!file) { // non-forced 200 rewrites, applied only when nothing matches
    for (const r of redirects.filter((r) => r.status === 200)) {
      const base = r.from.replace(/\*$/, '');
      if (matches(r.from, url.pathname)) { file = resolve(r.to.replace(':splat', url.pathname.slice(base.length))); if (file) break; }
    }
  }
  const headers = {};
  for (const rule of headerRules) if (matches(rule.for, url.pathname)) Object.assign(headers, rule.values);
  if (!file) { res.writeHead(404, { ...headers, 'content-type': 'text/plain' }); return res.end('Not found'); }
  const type = TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream';
  const out = { ...headers };
  if (!Object.keys(out).some((k) => k.toLowerCase() === 'content-type')) out['Content-Type'] = type;
  res.writeHead(200, out);
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`serving ${root}/ with netlify.toml rules at http://localhost:${port}`));
