/* WEB-TT UNIFIED SINGLE WEBSITE MODE (V11 LITE)
 * - Trinh duyet dien thoai va shortcut man hinh chinh (PWA) dung chung 1 che do: html.is-web html.is-mobile
 * - May tinh giu nguyen: html.is-web html.is-desktop
 */
(function () {
  var MOBILE_BREAKPOINT = 767;
  var mmMobile = window.matchMedia
    ? window.matchMedia("(max-width: " + MOBILE_BREAKPOINT + "px)")
    : null;
  var mmStandalone = window.matchMedia
    ? window.matchMedia("(display-mode: standalone)")
    : null;

  function detectPhoneUA() {
    var ua = navigator.userAgent || "";
    return /Android.*Mobile|iPhone|iPod|Windows Phone|IEMobile|Opera Mini/i.test(ua);
  }

  function isStandalone() {
    try {
      return Boolean(
        (mmStandalone && mmStandalone.matches) ||
        window.navigator.standalone === true ||
        (document.referrer && document.referrer.indexOf("android-app://") === 0)
      );
    } catch (_) {
      return false;
    }
  }

  var syncing = false;
  var lastWidth = window.innerWidth || 0;

  function syncMode() {
    if (syncing) return;
    syncing = true;
    try {
      var root = document.documentElement;
      var mobileViewport = mmMobile
        ? mmMobile.matches
        : (window.innerWidth || 0) <= MOBILE_BREAKPOINT;
      var isMobile = mobileViewport || detectPhoneUA();
      var standalone = isStandalone();
      var modeName = isMobile ? "mobile-web" : "desktop-web";

      window.__WEB_TT_IS_APP__ = false;
      window.__WEB_TT_IS_WEB__ = true;
      window.__WEB_TT_IS_MOBILE__ = isMobile;
      window.__WEB_TT_IS_STANDALONE__ = standalone;
      window.__WEB_TT_UI_MODE__ = modeName;

      if (root.classList.contains("is-app")) root.classList.remove("is-app");
      if (root.classList.contains("is-standalone")) root.classList.remove("is-standalone");
      if (!root.classList.contains("is-web")) root.classList.add("is-web");
      if (root.classList.contains("is-mobile") !== isMobile) {
        root.classList.toggle("is-mobile", isMobile);
      }
      if (root.classList.contains("is-desktop") !== !isMobile) {
        root.classList.toggle("is-desktop", !isMobile);
      }
      if (root.getAttribute("data-ui-mode") !== modeName) {
        root.setAttribute("data-ui-mode", modeName);
      }
      if (standalone) {
        if (root.getAttribute("data-standalone") !== "1") {
          root.setAttribute("data-standalone", "1");
        }
      } else if (root.hasAttribute("data-standalone")) {
        root.removeAttribute("data-standalone");
      }
    } finally {
      syncing = false;
    }
  }

  function onResize() {
    var w = window.innerWidth || 0;
    if (Math.abs(w - lastWidth) < 4) return;
    lastWidth = w;
    syncMode();
  }

  window.__WEB_TT_SYNC_MODE__ = syncMode;
  syncMode();

  if (mmMobile) {
    if (mmMobile.addEventListener) mmMobile.addEventListener("change", syncMode);
    else if (mmMobile.addListener) mmMobile.addListener(syncMode);
  }
  if (mmStandalone && mmStandalone.addEventListener) {
    mmStandalone.addEventListener("change", syncMode);
  }
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("orientationchange", function () {
    lastWidth = window.innerWidth || 0;
    syncMode();
  }, { passive: true });

  if (typeof MutationObserver === "function") {
    new MutationObserver(function () {
      var root = document.documentElement;
      if (
        !syncing &&
        (root.classList.contains("is-app") ||
          root.classList.contains("is-standalone") ||
          !root.classList.contains("is-web"))
      ) {
        syncMode();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  }
})();
