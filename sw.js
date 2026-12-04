const cacheName = "NJK-shell-3";
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) =>
        c.addAll(
          [
            "./",
            "index.html",
            "app.js?v=3",
            "style.css?v=3",
            "portrait.jpg",
            "alpha.svg",
            "london.jpg",
            "courses.jpg",
            "dmsans.woff2",
            "fa.woff2",
            "192.png",
            "512.png",
            "180.png",
            "manifest.webmanifest",
          ].map((path) => new Request(path, { cache: "reload" })),
        ),
      )
      .then(() => self.skipWaiting()),
  ),
);
let migrating = false;
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) => {
        migrating =
          keys.includes("NJK-shell-1") || keys.includes("NJK-shell-2");
        return keys;
      })
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("NJK-shell-") && k !== cacheName)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim())
      .then(async () => {
        if (migrating)
          for (const client of await self.clients.matchAll({ type: "window" }))
            if (client.url.startsWith(self.registration.scope))
              client.navigate(client.url).catch(() => {});
      }),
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
