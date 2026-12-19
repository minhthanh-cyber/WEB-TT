/* WEB-TT V13: RESPONSIVE VIEWPORT MODE & SW UPDATE SYNC */
(function () {
  var MOBILE_BP = 767;
  var mmMobile = window.matchMedia
    ? window.matchMedia("(max-width: " + MOBILE_BP + "px)")
    : null;

  function detectPhoneUA() {
    var ua = navigator.userAgent || "";
    return /Android.*Mobile|iPhone|iPod|Windows Phone|IEMobile|Opera Mini/i.test(
      ua,
    );
  }

  /* Tự động kiểm tra bản cập nhật Service Worker mới mỗi khi mở lại trang */
  if ("serviceWorker" in navigator && typeof navigator.serviceWorker.getRegistrations === "function") {
    navigator.serviceWorker
      .getRegistrations()
      .then(function (regs) {
        regs.forEach(function (reg) {
          reg.update().catch(function () {});
        });
      })
      .catch(function () {});
  }

  var syncing = false;
  var lastW = window.innerWidth || 0;

  function syncMode() {
    if (syncing) return;
    syncing = true;
    try {
      var root = document.documentElement;
      var isMobile =
        (mmMobile ? mmMobile.matches : (window.innerWidth || 0) <= MOBILE_BP) ||
        detectPhoneUA();
      var modeName = isMobile ? "mobile-web" : "desktop-web";

      window.__WEB_TT_IS_MOBILE__ = isMobile;
      window.__WEB_TT_UI_MODE__ = modeName;

      root.classList.toggle("is-mobile", isMobile);
      root.classList.toggle("is-desktop", !isMobile);
      root.setAttribute("data-ui-mode", modeName);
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
  syncMode();

  if (mmMobile) {
    if (mmMobile.addEventListener) mmMobile.addEventListener("change", syncMode);
    else if (mmMobile.addListener) mmMobile.addListener(syncMode);
  }
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener(
    "orientationchange",
    function () {
      lastW = window.innerWidth || 0;
      syncMode();
    },
    { passive: true },
  );
})();
