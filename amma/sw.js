// Offline and low data: every file is saved on the phone the first time and then
// served from the phone. Nothing is downloaded again until this file changes
// (bump CACHE when any app file changes, so phones fetch the new version once).
var CACHE = "amma-v52";
var FILES = ["./", "./index.html", "./css/styles.css", "./css/curve.css", "./css/glass.css", "./css/ask.css", "./img/welcome/bump.webp", "./js/config.js", "./js/content.js", "./js/content_si.js", "./js/content_ta.js", "./js/i18n.js", "./js/videos.js", "./js/app_text.js",
  "./js/firebase-config.js", "./js/auth.js", "./js/tools_text.js", "./js/baby_text.js", "./js/bag_text.js", "./js/fruit.js", "./js/objects.js", "./js/partner.js", "./js/cx_text.js", "./js/cx.js", "./js/card_text.js", "./js/card.js", "./js/grow_text.js", "./js/grow.js", "./js/photos.js", "./js/ask_text.js", "./js/ask_signs.js", "./js/ask.js", "./js/tools.js", "./js/app.js", "./manifest.json", "./icon.svg", "./icon-192.png"];
// Login library, kept once downloaded (only fetched by phones that need to log in)
var SDK_HOST = "www.gstatic.com";

self.addEventListener("install", function (e) {
  // cache: "reload" skips the browser's own HTTP cache, so a new version never saves old files
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); })); }));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (/\.mp4$/.test(url.pathname)) return; // the welcome clip streams straight from the network (range requests)
  var mine = url.origin === self.location.origin, sdk = url.hostname === SDK_HOST && url.pathname.indexOf("/firebasejs/") === 0;
  if (!mine && !sdk) return; // login checks and everything else go straight to the network
  e.respondWith(
    caches.match(e.request, { ignoreSearch: mine }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
        return res;
      }).catch(function () { return mine && e.request.mode === "navigate" ? caches.match("./index.html") : Response.error(); });
    })
  );
});
