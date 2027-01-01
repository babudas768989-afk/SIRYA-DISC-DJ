const C = "bass-v1", FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES))));
// Network first, so updates arrive; the cache is used offline.
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).then(r => {
    if (r.ok && e.request.method === "GET") { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request))));
