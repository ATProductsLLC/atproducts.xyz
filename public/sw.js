/* Offline play for games the player saved. Scope "/".
 *
 * Only requests for files of saved games are handled here. Everything else goes straight to the
 * network, so the site behaves exactly as before for anyone who never saves a game.
 *
 * Saved games are network-first: online, play always gets the current files from the server; when
 * the network fails, the saved copy is used. Each game's copy lives in a cache named with the hash of
 * its files, so an update never mixes old and new files. Engine files all games share (Ruffle,
 * EmulatorJS) live in one shared cache per version.
 *
 * __BUILD_ID__ is replaced at build time, so every build is a new worker that browsers pick up.
 */
const BUILD = '__BUILD_ID__';
const INDEX_CACHE = 'atp-offline-index';
const INDEX_KEY = new URL('/__atp_index__', self.location.origin).href;
const GAME_PREFIX = 'atp-game-';
const SHARED_PREFIX = 'atp-shared-';

const abs = (p) => new URL(p, self.location.origin).href;

async function readIndex() {
  const cache = await caches.open(INDEX_CACHE);
  const hit = await cache.match(INDEX_KEY);
  return hit ? hit.json() : { games: {} };
}

async function writeIndex(index) {
  const cache = await caches.open(INDEX_CACHE);
  await cache.put(INDEX_KEY, new Response(JSON.stringify(index), { headers: { 'content-type': 'application/json' } }));
}

async function getJson(path) {
  const res = await fetch(abs(path), { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

/** Copy every path into the cache. Already-present files are kept; any failure stops the save. */
async function fill(cacheName, paths, tick) {
  const cache = await caches.open(cacheName);
  for (const p of paths) {
    if (!(await cache.match(abs(p)))) {
      const res = await fetch(abs(p), { cache: 'no-cache' });
      if (!res.ok) throw new Error(`${p} returned ${res.status}`);
      await cache.put(abs(p), res);
    }
    tick();
  }
}

async function save(slug, progress) {
  const [meta, shared] = await Promise.all([getJson(`/offline/${slug}.json`), getJson('/offline/shared.json')]);
  const sharedName = SHARED_PREFIX + shared.version;
  const gameName = `${GAME_PREFIX}${slug.replace(/\//g, '-')}-${meta.version}`;
  const total = shared.paths.length + meta.paths.length;
  let done = 0;
  const tick = () => progress({ done: ++done, total });

  await fill(sharedName, shared.paths, tick);
  try {
    await fill(gameName, meta.paths, tick);
  } catch (err) {
    await caches.delete(gameName); // never leave a half-saved game behind
    throw err;
  }

  const index = await readIndex();
  const previous = index.games[slug];
  index.games[slug] = { version: meta.version, cache: gameName, shared: shared.version };
  await writeIndex(index);
  if (previous && previous.cache !== gameName) await caches.delete(previous.cache); // old version of this game
  await prune(index);
  return index.games[slug];
}

async function remove(slug) {
  const index = await readIndex();
  const entry = index.games[slug];
  if (!entry) return;
  delete index.games[slug];
  await writeIndex(index);
  await caches.delete(entry.cache);
  await prune(index);
}

/** Delete any game or shared cache that no saved game refers to. */
async function prune(index) {
  const keep = new Set([INDEX_CACHE]);
  for (const e of Object.values(index.games)) {
    keep.add(e.cache);
    keep.add(SHARED_PREFIX + e.shared);
  }
  for (const name of await caches.keys()) {
    if ((name.startsWith(GAME_PREFIX) || name.startsWith(SHARED_PREFIX)) && !keep.has(name)) await caches.delete(name);
  }
}

/** A saved copy of this URL, if one of the saved games has it. */
async function savedCopy(index, url) {
  for (const e of Object.values(index.games)) {
    for (const name of [e.cache, SHARED_PREFIX + e.shared]) {
      const hit = await (await caches.open(name)).match(url, { ignoreSearch: true });
      if (hit) return hit;
    }
  }
  return null;
}

async function serve(req) {
  const index = await readIndex();
  const copy = Object.keys(index.games).length ? await savedCopy(index, req.url) : null;
  if (!copy) return fetch(req); // not part of a saved game: exactly the normal network path
  try {
    return await fetch(req);
  } catch (err) {
    return copy; // offline: play the saved copy
  }
}

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) =>
  event.waitUntil((async () => {
    await prune(await readIndex());
    await self.clients.claim();
  })())
);

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(serve(req));
});

/* Messages from the game page. Replies go back on the port the page sent:
 *   {type:'status'}            -> {ok, games}
 *   {type:'save', slug}        -> {progress:{done,total}}... then {ok, entry}
 *   {type:'remove', slug}      -> {ok}
 */
self.addEventListener('message', (event) => {
  event.waitUntil(handleMessage(event));
});

async function handleMessage(event) {
  const port = event.ports && event.ports[0];
  const reply = (msg) => (port ? port.postMessage(msg) : event.source && event.source.postMessage(msg));
  const data = event.data || {};
  try {
    if (data.type === 'status') return reply({ ok: true, games: (await readIndex()).games });
    if (data.type === 'save') {
      const entry = await save(data.slug, (progress) => reply({ progress }));
      return reply({ ok: true, entry });
    }
    if (data.type === 'remove') {
      await remove(data.slug);
      return reply({ ok: true });
    }
    reply({ ok: false, error: 'unknown message' });
  } catch (err) {
    reply({ ok: false, error: (err && err.message) || String(err) });
  }
}
