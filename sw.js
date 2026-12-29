/* TW Anti-Flash Service Worker (Network-First for App Code, Safe Offline Fallback) */
var CACHE_NAME = "web-tt-v100";

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isCacheFirstAsset(pathname) {
  if (/^\/assets\/fonts\//i.test(pathname)) return true;
  if (/\.(?:woff2?|ttf|otf)$/i.test(pathname)) return true;
  if (/^\/assets\/images\/(?:phones|news)\//i.test(pathname)) return true;
  return false;
}

function isNetworkFirstAsset(req, url) {
  if (req.mode === "navigate") return true;
  var p = url.pathname;
  if (p === "/" || /\.(?:html?|css|js|mjs|json|webmanifest)$/i.test(p)) return true;
  if (/^\/assets\/images\/banner\//i.test(p)) return true;
  if (/^\/assets\/images\/(?:logo\.png|favicon\.png|apple-touch-icon\.png|Zeiss\.jpg|qr-zeiss-.*\.svg)$/i.test(p)) return true;
  if (p === "/favicon.ico") return true;
  return false;
}

function saveToCache(keyUrl, response) {
  if (!response || !response.ok || response.status !== 200 || response.type !== "basic") {
    return;
  }
  var copy = response.clone();
  caches.open(CACHE_NAME).then(function (cache) {
    return cache.put(keyUrl, copy);
  }).catch(function () {});
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (!req || req.method !== "GET") return;

  var url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  // Bỏ qua localhost, cross-origin (Supabase/GitHub), sw.js, request kiểm tra bản mới, Range & Auth
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1") return;
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js") return;
  if (url.search && url.search.indexOf("__tw_chk=") !== -1) return;
  if (req.headers) {
    if (req.headers.get("range") || req.headers.get("authorization")) return;
  }

  // Code giao diện & dữ liệu: LUÔN kiểm tra bản mới từ Vercel trước -> hết nháy giao diện cũ
  if (isNetworkFirstAsset(req, url)) {
    event.respondWith(
      fetch(req.url, { cache: "no-cache", credentials: "same-origin", redirect: "follow" })
        .then(function (res) {
          saveToCache(req.url, res);
          return res;
        })
        .catch(function () {
          return caches.match(req.url).then(function (cached) {
            if (cached) return cached;
            if (req.mode === "navigate") {
              return caches.match("/index.html").then(function (idx) {
                return idx || caches.match("/");
              });
            }
            return new Response("Offline", { status: 503, statusText: "Offline" });
          });
        })
    );
    return;
  }

  // Font & ảnh tĩnh ít đổi (phones/news): Cache-First để cuộn mượt không lag
  if (isCacheFirstAsset(url.pathname) || (url.search && url.search.indexOf("v=") !== -1)) {
    event.respondWith(
      caches.match(req.url).then(function (cached) {
        if (cached) return cached;
        return fetch(req.url, { credentials: "same-origin" }).then(function (res) {
          saveToCache(req.url, res);
          return res;
        });
      })
    );
  }
});