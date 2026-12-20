const CACHE_NAME = "limen-gallery-v2";
const IMAGE_PATHS = [
  "/limen.log/assets/banner.png",
  "/limen.log/images/limen.log%20(1).png",
  "/limen.log/images/limen.log%20(2).png",
  "/limen.log/images/limen.log%20(3).png",
  "/limen.log/images/limen.log%20(4).png",
  "/limen.log/images/limen.log%20(5).png",
  "/limen.log/images/limen.log%20(6).png"
];

self.addEventListener("install", event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("limen-gallery-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !IMAGE_PATHS.includes(url.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
