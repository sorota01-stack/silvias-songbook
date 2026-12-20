/* Content-indexed offline shell. Regenerate after changes: npm run offline:version. */
const VERSION = "52ae31a2f3247f3952ab";
const PREFIX = "silvias-songbook-shell:" + self.registration.scope + ":";
const CACHE = PREFIX + VERSION;
const ASSETS = ["index.html", "styles.css", "repertoire.js", "data.js", "personal.js",
  "app.js", "songs.json", "manifest.webmanifest", "apple-touch-icon.png"];
const absolute = file => new URL(file, self.registration.scope).href;
const assets = new Set(ASSETS.map(absolute));
const entry = absolute("index.html");
const home = absolute("./");

// The whole release must be present before it can replace the previous one.
// No external sites, Google data, or personal information enter this cache.
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE);
      await cache.addAll(ASSETS.map(file => new Request(absolute(file), {cache:"reload"})));
    } catch (error) {
      await caches.delete(CACHE);
      throw error;
    }
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("message", event => {
  if (event.data?.type === "ACTIVATE_SONGBOOK_UPDATE") event.waitUntil(self.skipWaiting());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const key = request.mode === "navigate" && (url.pathname === new URL(home).pathname ||
    url.pathname === new URL(entry).pathname) ? entry : url.href;
  if (!assets.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(key) || fetch(request);
  })());
});
