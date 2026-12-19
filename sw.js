/* WEB-TT V12: SELF-UNREGISTERING SERVICE WORKER
 * Thu hoi toan bo PWA / cache app cu tren dien thoai va may tinh.
 */
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
      .then(function () { return self.registration.unregister(); })
      .then(function () {
        return self.clients.matchAll({ type: "window" }).then(function (clients) {
          clients.forEach(function (client) {
            client.postMessage({ type: "WEBTT_PWA_REVOKED" });
          });
        });
      })
      .catch(function () {})
  );
});

self.addEventListener("fetch", function () {
  /* Khong cache nua - de trinh duyet tai truc tiep ban website moi nhat */
});
