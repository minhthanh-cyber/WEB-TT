/* WEB-TT V12: UNIFIED WEBSITE MODE & PWA REVOCATION */
(function () {
  var MOBILE_BP = 767;
  var REVOKE_FLAG = "webtt_pwa_revoked_v12";
  var mmMobile = window.matchMedia ? window.matchMedia("(max-width: " + MOBILE_BP + "px)") : null;

  function detectPhoneUA() {
    var ua = navigator.userAgent || "";
    return /Android.*Mobile|iPhone|iPod|Windows Phone|IEMobile|Opera Mini/i.test(ua);
  }

  function revokeOldAppCaches() {
    var already = false;
    try { already = localStorage.getItem(REVOKE_FLAG) === "1"; } catch (_) {}

    function clearCaches() {
      if ("caches" in window && typeof caches.keys === "function") {
        caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return caches.delete(k); }));
        }).catch(function () {});
      }
    }

    if ("serviceWorker" in navigator) {
      try {
        Object.defineProperty(navigator.serviceWorker, "register", {
          configurable: true,
          value: function () { return Promise.resolve(null); }
        });
      } catch (_) {}

      if (typeof navigator.serviceWorker.getRegistrations === "function") {
        navigator.serviceWorker.getRegistrations().then(function (regs) {
          if (regs && regs.length > 0) {
            regs.forEach(function (r) { r.unregister().catch(function () {}); });
            clearCaches();
          } else if (!already) {
            clearCaches();
          }
          try { localStorage.setItem(REVOKE_FLAG, "1"); } catch (_) {}
        }).catch(function () {});
      } else if (!already) {
        clearCaches();
      }
    } else if (!already) {
      clearCaches();
      try { localStorage.setItem(REVOKE_FLAG, "1"); } catch (_) {}
    }
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    return false;
  });

  var syncing = false;
  var lastW = window.innerWidth || 0;

  function syncMode() {
    if (syncing) return;
    syncing = true;
    try {
      var root = document.documentElement;
      var isMobile = (mmMobile ? mmMobile.matches : (window.innerWidth || 0) <= MOBILE_BP) || detectPhoneUA();
      var modeName = isMobile ? "mobile-web" : "desktop-web";

      window.__WEB_TT_IS_APP__ = false;
      window.__WEB_TT_IS_WEB__ = true;
      window.__WEB_TT_IS_MOBILE__ = isMobile;
      window.__WEB_TT_IS_STANDALONE__ = false;
      window.__WEB_TT_UI_MODE__ = modeName;

      root.classList.remove("is-app", "is-standalone");
      if (!root.classList.contains("is-web")) root.classList.add("is-web");
      root.classList.toggle("is-mobile", isMobile);
      root.classList.toggle("is-desktop", !isMobile);
      root.setAttribute("data-ui-mode", modeName);
      if (root.hasAttribute("data-standalone")) root.removeAttribute("data-standalone");
    } finally {
      syncing = false;
    }
  }

  function onResize() {
    var w = window.innerWidth || 0;
    if (Math.abs(w - lastW) < 4) return;
    lastW = w;
    syncMode();
  }

  window.__WEB_TT_SYNC_MODE__ = syncMode;
  revokeOldAppCaches();
  syncMode();

  if (mmMobile) {
    if (mmMobile.addEventListener) mmMobile.addEventListener("change", syncMode);
    else if (mmMobile.addListener) mmMobile.addListener(syncMode);
  }
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("orientationchange", function () {
    lastW = window.innerWidth || 0;
    syncMode();
  }, { passive: true });
})();
