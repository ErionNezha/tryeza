/* TRYEZA — service worker: network-first for pages and data, cache fallback offline. */
"use strict";
var CACHE = "tryeza-v4";
var SHELL = ["./", "index.html", "restorante.html", "restorant.html", "rezervimet.html", "faq.html", "offline.html",
  "css/site.css", "js/core.js", "js/restaurants.js", "js/menus.js", "js/home.js", "js/list.js", "js/restaurant.js", "js/bookings.js",
  "fonts/Inter-600-latin.woff2", "fonts/CormorantGaramond-600-latin.woff2"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  var isImg = req.destination === "image" || req.destination === "font";
  if (isImg) {
    // images & fonts rarely change: cache-first
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) { if (res.ok) { var c = res.clone(); caches.open(CACHE).then(function (k) { k.put(req, c); }); } return res; });
    }));
    return;
  }
  // pages, scripts, styles: network-first so content (menus, hours) is always current
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok) { var c = res.clone(); caches.open(CACHE).then(function (k) { k.put(req, c); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(function (hit) {
      if (hit) return hit;
      if (req.mode !== "navigate") return Response.error();
      // restaurant pages are copies of one template: an unvisited one still opens offline from the cached template
      if (/\/restorant-[^/]+\.html$/.test(url.pathname)) return caches.match("restorant.html").then(function (tpl) { return tpl || caches.match("offline.html"); });
      return caches.match("offline.html");
    });
  }));
});
