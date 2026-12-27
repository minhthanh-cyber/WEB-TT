/* ==========================================================================
   WEB-TT — HERO BANNER MOTION GUARD (2026-12-27)
   Đã hợp nhất chu kỳ autoplay 5s + hiệu ứng zoom/blur trực tiếp vào
   js/tw-apple-xiaomi.js & css/hero-banner.css để tránh trùng timer và ẩn
   hoàn toàn thẻ thông tin nổi / thanh tiến trình / nút pause.
   Chỉ giữ đồng bộ đo chiều cao <header> -> --tw-header-h.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__TW_HERO_MOTION_INIT__) return;
  window.__TW_HERO_MOTION_INIT__ = true;

  function syncHeaderHeight() {
    var header = document.querySelector("header");
    var h = header ? Math.round(header.getBoundingClientRect().height) : 64;
    if (!h || h < 32 || h > 160) h = window.innerWidth < 768 ? 52 : 64;
    document.documentElement.style.setProperty("--tw-header-h", h + "px");
  }

  function removeLegacyOverlays() {
    var els = document.querySelectorAll(".tw-hero-info-card, .tw-hero-progress-track, #tw-banner-pause-btn");
    for (var i = 0; i < els.length; i++) {
      if (els[i].parentNode) els[i].parentNode.removeChild(els[i]);
    }
    var hiddenControls = document.querySelectorAll("#tw-banner-dots, #tw-banner-prev, #tw-banner-next, .tw-banner-nav-btn");
    for (var j = 0; j < hiddenControls.length; j++) {
      hiddenControls[j].setAttribute("aria-hidden", "true");
      hiddenControls[j].setAttribute("tabindex", "-1");
    }
  }

  function init() {
    syncHeaderHeight();
    removeLegacyOverlays();
    window.addEventListener("resize", syncHeaderHeight, { passive: true });
    window.addEventListener("load", function () {
      syncHeaderHeight();
      removeLegacyOverlays();
    }, { passive: true });
    if ("ResizeObserver" in window) {
      var header = document.querySelector("header");
      if (header) {
        try {
          new ResizeObserver(syncHeaderHeight).observe(header);
        } catch (_) {}
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
