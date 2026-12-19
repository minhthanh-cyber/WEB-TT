/* WEB-TT UNIFIED UI MODE (V8)
 * - Chinh nguong man hinh dien thoai tai MOBILE_BREAKPOINT (mac dinh 767px).
 * - Ca website dien thoai lan app cai dat deu dung chung class: html.is-app
 * - Rieng app da cai dat co them class: html.is-standalone (chi de an nut Tai app o day trang)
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

  function detectTouchDevice() {
    var ua = navigator.userAgent || "";
    var ipad = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return /Android|iPhone|iPad|iPod|Mobile|Tablet|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua) || ipad;
  }

  function isStandaloneApp() {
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
  function syncMode() {
    if (syncing) return Boolean(window.__WEB_TT_IS_APP__);
    syncing = true;
    try {
      var root = document.documentElement;
      var standalone = isStandaloneApp();
      var mobileViewport = mmMobile ? mmMobile.matches : window.innerWidth <= MOBILE_BREAKPOINT;
      var useAppUi = mobileViewport || detectPhoneUA() || (standalone && detectTouchDevice());
      var modeName = useAppUi ? "mobile-app" : "desktop-web";

      window.__WEB_TT_IS_STANDALONE__ = standalone;
      window.__WEB_TT_IS_APP__ = useAppUi;
      window.__WEB_TT_UI_MODE__ = modeName;

      if (root.classList.contains("is-standalone") !== standalone) {
        root.classList.toggle("is-standalone", standalone);
      }
      if (root.classList.contains("is-app") !== useAppUi) {
        root.classList.toggle("is-app", useAppUi);
      }
      if (root.classList.contains("is-web") !== !useAppUi) {
        root.classList.toggle("is-web", !useAppUi);
      }
      if (root.classList.contains("is-desktop") !== !useAppUi) {
        root.classList.toggle("is-desktop", !useAppUi);
      }
      if (root.getAttribute("data-ui-mode") !== modeName) {
        root.setAttribute("data-ui-mode", modeName);
      }
      return useAppUi;
    } finally {
      syncing = false;
    }
  }

  window.__WEB_TT_IS_STANDALONE_FN__ = isStandaloneApp;
  window.__WEB_TT_SYNC_MODE__ = syncMode;
  syncMode();

  if (mmMobile) {
    if (mmMobile.addEventListener) mmMobile.addEventListener("change", syncMode);
    else if (mmMobile.addListener) mmMobile.addListener(syncMode);
  }
  if (mmStandalone && mmStandalone.addEventListener) {
    mmStandalone.addEventListener("change", syncMode);
  }
  window.addEventListener("resize", syncMode, { passive: true });
  window.addEventListener("orientationchange", syncMode, { passive: true });
})();
