/* Ders Defteri: çevrimdışı çalışma. Önce ağ (güncel sürüm gelsin), ağ yoksa son kaydedilen kopya. */
const AD = "ders-defteri-v3";
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(AD).then((c) => c.addAll(["./", "./manifest.webmanifest", "./ikon-180.png", "./ikon-192.png"])));
});
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((x) => x !== AD).map((x) => caches.delete(x)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(r).then((y) => { if (y.ok) { const k = y.clone(); caches.open(AD).then((c) => c.put(r, k)); } return y; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then((x) => x || caches.match("./")))
  );
});
