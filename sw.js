"use strict";
const VERSION = "16";
const ROOT = new URL("./", self.registration.scope);
const PREFIX = "ac-theory:" + ROOT.href + ":";
const CACHE = PREFIX + "v" + VERSION;
const assets = ["./index.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
const urls = assets.map(path => new URL(path, ROOT).href);
const entry = urls[0];

// Download a complete release before switching. Never replace a working
// release with a partially downloaded one.
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(urls.map(url => new Request(url, {cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  const isEntry = request.mode === "navigate" &&
    (url.pathname === ROOT.pathname || url.pathname === new URL(entry).pathname);
  if (!isEntry && !urls.includes(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(isEntry ? entry : url.href);
    if (cached) return cached;
    // Defensive fallback if the browser has removed part of the cache.
    const response = await fetch(request);
    if (response.ok) await cache.put(isEntry ? entry : url.href, response.clone());
    return response;
  })());
});
self.addEventListener("message", event => {
  if (event.data?.type !== "OFFLINE_STATUS" || !event.ports[0]) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const missing = (await Promise.all(urls.map(async url => (await cache.match(url)) ? null : url))).filter(Boolean);
    if (missing.length) {
      try { await cache.addAll(missing.map(url => new Request(url, {cache:"reload"}))); } catch {}
    }
    const complete = (await Promise.all(urls.map(url => cache.match(url)))).every(Boolean);
    event.ports[0].postMessage({version: VERSION, complete});
  })());
});
