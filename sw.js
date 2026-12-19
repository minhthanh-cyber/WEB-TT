// ============================================================
// THANH WIND - SERVICE WORKER PWA (ANDROID & iOS)
// ============================================================

const CORE_CACHE = "web-tt-v10";
const ASSETS_CACHE = "web-tt-assets-v3";
const ACTIVE_CACHES = [CORE_CACHE, ASSETS_CACHE];
const MAX_ASSET_ENTRIES = 140;

const CRITICAL_PRECACHE_URLS = [
  "/offline.html",
  "/manifest.webmanifest",
  "/css/liquid-glass.css",
  "/css/app-shell.css",
  "/js/security.js",
  "/assets/icons/icon-192.png",
  "/assets/icons/icon-512.png",
  "/assets/icons/icon-maskable-512.png",
  "/assets/icons/apple-touch-icon.png",
  "/assets/images/logo.png",
];

const OPTIONAL_PRECACHE_URLS = [
  "/",
  "/index.html",
  "/css/style.css",
  "/css/liquid-glass.css",
  "/css/app-shell.css",
  "/css/theme-effects.css",
  "/js/security.js",
  "/js/app.js",
  "/js/liquid-glass.js",
  "/js/theme-effects.js",
  "/js/legal-pages.js",
  "/data/products.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const coreCache = await caches.open(CORE_CACHE);
      await coreCache.addAll(CRITICAL_PRECACHE_URLS);
      await Promise.allSettled(
        OPTIONAL_PRECACHE_URLS.map(async (url) => {
          const response = await fetch(url, { cache: "no-cache" });
          if (response && response.ok) {
            await coreCache.put(url, response.clone());
          }
        }),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !ACTIVE_CACHES.includes(key))
          .map((oldKey) => caches.delete(oldKey)),
      );
      await self.clients.claim();
    })(),
  );
});

async function trimCache(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxItems) return;
  const deleteCount = keys.length - maxItems;
  await Promise.all(
    keys.slice(0, deleteCount).map((request) => cache.delete(request)),
  );
}

function getCanonicalCoreCacheKey(url) {
  if (url.pathname === "/data/products.json") {
    return new URL("/data/products.json", self.location.origin).href;
  }
  if (url.pathname === "/" || url.pathname === "/index.html") {
    return new URL("/index.html", self.location.origin).href;
  }
  return new URL(url.pathname, self.location.origin).href;
}

function isNetworkFirstPath(pathname) {
  return (
    pathname === "/" ||
    pathname.endsWith(".html") ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/css/style.css" ||
    pathname.startsWith("/css/") ||
    pathname === "/js/app.js" ||
    pathname.startsWith("/js/") ||
    pathname === "/data/products.json" ||
    pathname.startsWith("/data/")
  );
}

async function handleNavigationRequest(request) {
  const url = new URL(request.url);
  const coreCache = await caches.open(CORE_CACHE);
  const cacheKey = getCanonicalCoreCacheKey(url);

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      await coreCache.put(cacheKey, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    const cachedPage =
      (await coreCache.match(cacheKey)) ||
      (url.pathname === "/" ? await coreCache.match("/index.html") : null) ||
      (await coreCache.match("/offline.html"));
    if (cachedPage) return cachedPage;
    return new Response("Thiết bị đang ngoại tuyến.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function handleNetworkFirstRequest(request, url) {
  const coreCache = await caches.open(CORE_CACHE);
  const cacheKey = getCanonicalCoreCacheKey(url);

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      await coreCache.put(cacheKey, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    const cached =
      (await coreCache.match(cacheKey)) || (await coreCache.match(request));
    if (cached) return cached;
    throw error;
  }
}

async function handleStaleWhileRevalidateAsset(request, event) {
  const assetCache = await caches.open(ASSETS_CACHE);
  const coreCache = await caches.open(CORE_CACHE);
  const cached =
    (await assetCache.match(request)) || (await coreCache.match(request));

  const networkPromise = fetch(request)
    .then(async (networkResponse) => {
      if (networkResponse && networkResponse.ok) {
        await assetCache.put(request, networkResponse.clone());
        await trimCache(ASSETS_CACHE, MAX_ASSET_ENTRIES);
      }
      return networkResponse;
    })
    .catch(() => null);

  if (cached) {
    event.waitUntil(networkPromise);
    return cached;
  }

  const fresh = await networkPromise;
  if (fresh) return fresh;

  return new Response("", { status: 504, statusText: "Offline" });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js") return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  if (isNetworkFirstPath(url.pathname)) {
    event.respondWith(handleNetworkFirstRequest(request, url));
    return;
  }

  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(handleStaleWhileRevalidateAsset(request, event));
  }
});
