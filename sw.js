/* Offline support: cache the app shell; network-first with cache fallback. */
const VERSION = "mm-v13";
const SHELL = [
  "./", "index.html", "css/styles.css", "css/neon.css", "js/audio.js", "js/ai.js", "js/app.js",
  "js/cases/pack-0.js", "js/cases/pack-a.js", "js/cases/pack-b.js", "js/cases/pack-c.js",
  "js/cases/pack-d.js", "js/cases/pack-e.js", "js/cases/pack-g.js",
  "js/games/data-cine.js", "js/games/data-more.js", "js/games/data-words.js", "js/games/arcade.js", "js/gicons.js",
  "manifest.webmanifest", "icons/icon.svg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.pathname.endsWith("/api/judge") || u.hostname === "generativelanguage.googleapis.com") return;
  // Network first (always fresh when online), cache fallback (works offline).
  e.respondWith(
    caches.open(VERSION).then((cache) =>
      fetch(e.request)
        .then((res) => {
          if (res && (res.ok || res.type === "opaque")) cache.put(e.request, res.clone());
          return res;
        })
        .catch(() => cache.match(e.request).then((hit) => hit || cache.match("index.html")))
    )
  );
});
