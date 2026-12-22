/* ==========================================================================
   WEB-TT (Thanh Wind) — Mobile-Safe Search Popup Stability
   - Khong chen animation transform, khong ep inline maxHeight gay vo layout mobile
   - Chi chong click-outside tu dong ngay khi cham mo tim kiem & ho tro phim ESC
   ========================================================================== */
(function initTwUiStability() {
  if (window.__TW_UI_STABILITY_READY) return;
  window.__TW_UI_STABILITY_READY = true;

  var lastSearchOpenAt = 0;
  var SEARCH_TRIGGER_SELECTOR = '#search-toggle, #mobile-search-toggle, .search-toggle, .search-trigger, [data-search-toggle], [aria-controls*="search"]';
  var SEARCH_CONTAINER_SELECTOR = '#search-modal, #search-overlay, #search-popup, .search-modal, .search-overlay, .search-popup, #search-results, .search-results, #search-dropdown, .search-dropdown';

  document.addEventListener('click', function (e) {
    if (!e.target || typeof e.target.closest !== 'function') return;

    if (e.target.closest(SEARCH_TRIGGER_SELECTOR)) {
      lastSearchOpenAt = Date.now();
      return;
    }

    if (Date.now() - lastSearchOpenAt < 220) {
      if (!e.target.closest(SEARCH_CONTAINER_SELECTOR) && !e.target.closest('#search-input, .search-input, input[type="search"]')) {
        e.stopPropagation();
      }
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var nodes = document.querySelectorAll(SEARCH_CONTAINER_SELECTOR);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var cs = getComputedStyle(el);
      if (!el.hidden && cs.display !== 'none' && cs.visibility !== 'hidden') {
        var closeBtn = el.querySelector('.close-btn, .modal-close, [data-close], [aria-label*="close" i], [aria-label*="đóng" i]');
        if (closeBtn && typeof closeBtn.click === 'function') {
          closeBtn.click();
        }
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        break;
      }
    }
  });
})();