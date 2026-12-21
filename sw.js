// ============================================================================
<<<<<<< HEAD
// THANH WIND — SERVICE WORKER PWA (CACHE VERSION: web-tt-v26)
// Network-First cho HTML/CSS/JS/JSON (nhận giao diện mới ngay sau khi deploy)
// ============================================================================

const CACHE_NAME = "web-tt-v27";
const ASSETS_CACHE = "web-tt-assets-v26";
=======
// THANH WIND — SERVICE WORKER PWA (CACHE VERSION: web-tt-v22)
// Network-First cho HTML/CSS/JS/JSON (nhận giao diện mới ngay sau khi deploy)
// ============================================================================

const CACHE_NAME = "web-tt-v24";
const ASSETS_CACHE = "web-tt-assets-v24";
>>>>>>> parent of 79fa795 (feat(mobile-ui): add iOS 27 liquid glass morphing, gliding capsule nav and desktop-safe scoping)
const ACTIVE_CACHES = [CACHE_NAME, ASSETS_CACHE];
const MAX_ASSET_ENTRIES = 140;

const CRITICAL_PRECACHE_URLS = [
  "/",
  "/index.html",
  "/brand.html",
  "/offline.html",
  "/manifest.webmanifest",
  "/assets/icons/icon-192.png",
  "/assets/icons/icon-512.png",
  "/assets/icons/apple-touch-icon.png",
  "/assets/images/logo.png",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        await Promise.allSettled(
          CRITICAL_PRECACHE_URLS.map((url) =>
            cache.add(new Request(url, { cache: "reload" })),
          ),
        );
      } catch (_) {}
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => {
          if (!ACTIVE_CACHES.includes(key)) {
            return caches.delete(key);
          }
          return Promise.resolve();
        }),
      );
      await self.clients.claim();
    })(),
  );
});

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      await Promise.all(
        keys.slice(0, keys.length - maxItems).map((req) => cache.delete(req)),
      );
    }
  } catch (_) {}
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js") return;

  const isAssetFile =
    url.pathname.startsWith("/assets/") ||
    /\.(?:png|jpe?g|webp|gif|svg|ico|otf|ttf|woff2?)$/i.test(url.pathname);

  /* Ảnh & Font trong /assets/: Stale-While-Revalidate giới hạn dung lượng */
  if (isAssetFile) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(ASSETS_CACHE);
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
              trimCache(ASSETS_CACHE, MAX_ASSET_ENTRIES);
            }
            return response;
          })
          .catch(() => null);

        return cached || (await networkPromise) || Response.error();
      })(),
    );
    return;
  }

  /* HTML, CSS, JS, JSON: Network-First (luôn lấy bản mới nhất từ Vercel khi có mạng) */
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const freshResponse = await fetch(
          new Request(request, { cache: "no-cache" }),
        );
        if (freshResponse && freshResponse.ok) {
          cache.put(request, freshResponse.clone());
        }
        return freshResponse;
      } catch (_) {
        const cached =
          (await cache.match(request, { ignoreSearch: true })) ||
          (await caches.match(request, { ignoreSearch: true }));
        if (cached) return cached;

        if (request.mode === "navigate") {
          const offlineFallback = await cache.match("/offline.html");
          if (offlineFallback) return offlineFallback;
        }
        return Response.error();
      }
    })(),
  );
});
