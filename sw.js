const cacheName = "NJK-shell-1";
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) =>
        c.addAll([
          "./",
          "index.html",
          "app.js",
          "style.css",
          "mic.svg",
          "portrait.jpg",
          "dmsans.woff2",
          "fraunces.woff2",
          "192.png",
          "512.png",
          "180.png",
          "manifest.webmanifest",
        ]),
      ),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("NJK-shell-") && k !== cacheName)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (e) => {
  if (
    e.request.method === "GET" &&
    e.request.url.startsWith(self.registration.scope)
  )
    e.respondWith(
      caches
        .open(cacheName)
        .then((c) => c.match(e.request, { ignoreSearch: true }))
        .then((r) => r || fetch(e.request)),
    );
});
