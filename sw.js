/* Stoper Games — offline cache (network-first for pages, cache-first for assets) */
var CACHE = 'stoper-v3';
var ASSETS = [
  './', './index.html', './admin.html', './style.css', './icon.svg',
  './data.js', './core.js', './games-arcade.js', './games-puzzle.js', './games-brain.js',
  './cairo-arabic.woff2', './cairo-latin.woff2', './manifest.webmanifest',
  './tp-games.js', './credits.html'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
    })
  );
});
