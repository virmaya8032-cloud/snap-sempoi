// Snap Sempoi service worker — versi diisi oleh src/build.js
// Halaman: network-first (kemas kini terus nampak). Aset & fon (dalam app): cache, guna tanpa internet.
const VERSION = "__VERSION__";
const CACHE = "snap-sempoi-" + VERSION;
const CORE = [
  "./", "manifest.webmanifest?v=" + VERSION,
  "icons/logo-192.png?v=" + VERSION, "icons/logo-512.png?v=" + VERSION,
  "icons/favicon-32.png?v=" + VERSION, "icons/favicon-64.png?v=" + VERSION,
  "icons/apple-touch-icon.png?v=" + VERSION, "icons/icon-192.png?v=" + VERSION, "icons/icon-512.png?v=" + VERSION,
  "icons/maskable-512.png?v=" + VERSION,
  ...__FONT_FILES__,
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("snap-sempoi-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/version.json") || url.pathname.endsWith("/sw.js")) return;   // sentiasa dari rangkaian

  // Halaman: network-first, jatuh balik ke cache bila tiada internet
  if (req.mode === "navigate"){
    e.respondWith(fetch(req).then(r => {
      if (r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put("./", copy)); }
      return r;
    }).catch(async () => (await caches.match("./")) || Response.error()));
    return;
  }

  // Aset lain: cache-first
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
