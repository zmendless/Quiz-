// Keeps a copy of the quiz so the installed app opens without internet.
// The network always comes first, so a new version shows up on the next online visit.
const CACHE = "quiz-v1";
const FONTS = ["AMS-Regular", "Caligraphic-Bold", "Caligraphic-Regular", "Fraktur-Bold", "Fraktur-Regular", "Main-Bold", "Main-BoldItalic", "Main-Italic", "Main-Regular", "Math-BoldItalic", "Math-Italic", "SansSerif-Bold", "SansSerif-Italic", "SansSerif-Regular", "Script-Regular", "Size1-Regular", "Size2-Regular", "Size3-Regular", "Size4-Regular", "Typewriter-Regular"];
const FILES = ["./", "manifest.webmanifest", "icons/icon-192.png", "kartlar.json",
  "katex/katex.min.js", "katex/mhchem.min.js", "katex/katex.min.css", ...FONTS.map(f => `katex/fonts/KaTeX_${f}.woff2`)];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const { request } = e;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(request);
      if (fresh.ok) e.waitUntil(cache.put(request, fresh.clone()));
      return fresh;
    } catch (err) {
      const kept = await cache.match(request, { ignoreSearch: true })
        || (request.mode === "navigate" && await cache.match("./"));
      if (kept) return kept;
      throw err;
    }
  })());
});
