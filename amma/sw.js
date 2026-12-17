// Offline support: cache the app shell so it works with poor or no signal.
var CACHE = "amma-v5";
var FILES = ["./", "./index.html", "./css/styles.css", "./js/content.js", "./js/content_si.js", "./js/content_ta.js", "./js/i18n.js", "./js/firebase-config.js", "./js/auth.js", "./js/app.js", "./manifest.json", "./icon.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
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
  var host = new URL(e.request.url).hostname;
  if (/googleapis\.com$|firebaseapp\.com$|google\.com$|recaptcha/.test(host) && host !== "fonts.googleapis.com") return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
