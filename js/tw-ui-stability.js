/* ==========================================================================
   WEB-TT (Thanh Wind) — Search Popup Stability & Mobile Smoothness
   ========================================================================== */
(function initTwUiStability() {
  if (window.__TW_UI_STABILITY_READY) return;
  window.__TW_UI_STABILITY_READY = true;

  var lastSearchOpenAt = 0;
  var SEARCH_TRIGGER_SELECTOR = '#search-toggle, #mobile-search-toggle, .search-toggle, .search-trigger, [data-search-toggle], [aria-controls*="search"], #search-input, .search-input, input[type="search"]';
  var SEARCH_CONTAINER_SELECTOR = '#search-modal, #search-overlay, #search-popup, .search-modal, .search-overlay, .search-popup, #search-results, .search-results, #search-dropdown, .search-dropdown';

  function findActiveSearchContainer() {
    var nodes = document.querySelectorAll(SEARCH_CONTAINER_SELECTOR);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var cs = getComputedStyle(el);
      if (!el.hidden && cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05) {
        return el;
      }
    }
    return null;
  }

  function animateAndStabilizeSearch(container) {
    if (!container) return;
    container.classList.remove('tw-search-opening');
    void container.offsetWidth;
    container.classList.add('tw-search-opening');

    var input = container.querySelector('input[type="search"], input[type="text"], #search-input, .search-input');
    if (input && document.activeElement !== input) {
      requestAnimationFrame(function () {
        try {
          input.focus({ preventScroll: true });
        } catch (_) {
          try { input.focus(); } catch (__) {}
        }
      });
    }
  }

  function syncViewportHeightForSearch() {
    var active = findActiveSearchContainer();
    if (!active || !window.visualViewport) return;
    var vh = Math.floor(window.visualViewport.height);
    if (vh > 220) {
      var scrollArea = active.querySelector('.search-results, #search-results, .search-list, .modal-body') || active;
      scrollArea.style.maxHeight = Math.max(180, vh - 120) + 'px';
    }
  }

  // Ghi nhan thoi diem mo tim kiem de chong su kien click-outside tu dong ngay lap tuc
  document.addEventListener('click', function (e) {
    if (!e.target || typeof e.target.closest !== 'function') return;

    var trigger = e.target.closest(SEARCH_TRIGGER_SELECTOR);
    if (trigger) {
      lastSearchOpenAt = Date.now();
      requestAnimationFrame(function () {
        var container = findActiveSearchContainer();
        if (container) {
          animateAndStabilizeSearch(container);
          syncViewportHeightForSearch();
        }
      });
      return;
    }

    // Chan click-outside nham trong 260ms dau sau khi mo popup tim kiem (hay xay ra tren mobile touch)
    if (Date.now() - lastSearchOpenAt < 260) {
      var insideSearch = e.target.closest(SEARCH_CONTAINER_SELECTOR);
      if (!insideSearch) {
        e.stopPropagation();
      }
    }
  }, true);

  // Lam muot khi focus truc tiep vao o input tim kiem
  document.addEventListener('focusin', function (e) {
    if (!e.target || !e.target.matches) return;
    if (e.target.matches('#search-input, .search-input, input[type="search"]')) {
      lastSearchOpenAt = Date.now();
      requestAnimationFrame(function () {
        var container = findActiveSearchContainer();
        if (container) {
          animateAndStabilizeSearch(container);
          syncViewportHeightForSearch();
        }
      });
    }
  });

  // Cap nhat chieu cao popup khi ban phim ao mobile bat/tat
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewportHeightForSearch, { passive: true });
  }

  // Nhan ESC dong sach popup tim kiem va khoi phuc cuon
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var active = findActiveSearchContainer();
    if (!active) return;
    var closeBtn = active.querySelector('.close-btn, .modal-close, [data-close], [aria-label*="close" i], [aria-label*="đóng" i]');
    if (closeBtn && typeof closeBtn.click === 'function') {
      closeBtn.click();
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  });
})();