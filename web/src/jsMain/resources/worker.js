// Keeps the whole game on the machine, so a booth can lose its network and carry on.
const CACHE = "blink";
const FILES = ["./", "index.html", "style.css", "nobody-blink-web.mjs", "icon.svg", "manifest.webmanifest", "fonts/lilita-one.woff2", "fonts/figtree.woff2"];

// All files or none, so that the page and its code always fit together.
const refresh = () => caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" }))));

self.addEventListener("install", (e) => e.waitUntil(refresh().then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// The kept copy first: a network that never answers is worse than none. A new version is fetched behind it, for the next time.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") e.waitUntil(refresh().catch(() => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: true, cacheName: CACHE }).then((kept) => kept || fetch(e.request)));
});
