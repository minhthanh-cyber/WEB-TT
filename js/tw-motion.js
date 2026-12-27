/* ==========================================================================
   WEB-TT — UNIFIED "WAVE FROM LEFT EDGE DOWN" MOTION ENGINE (2026-12-27)
   - 1 IntersectionObserver duy nhất + 2 mốc safety timeout (900ms / 1600ms)
   - Tính delay sóng chéo theo cột/hàng thực tế: min(col*55 + row*75, 420)ms
   - Chạy 1-shot light wave sweep khi reveal và tự dọn class sau ~850ms
   - Đảm bảo 0 thẻ sản phẩm bao giờ kẹt opacity: 0
   ========================================================================== */
(function () {
  "use strict";
  if (window.__TW_MOTION_INIT__) return;
  window.__TW_MOTION_INIT__ = true;

  var reduced = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {}

  function matchesSel(el, sel) {
    if (!el || el.nodeType !== 1) return false;
    var fn = el.matches || el.webkitMatchesSelector || el.msMatchesSelector;
    if (!fn) return false;
    try { return fn.call(el, sel); } catch (e) { return false; }
  }

  function closestEl(el, sel) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (matchesSel(cur, sel)) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function isExcluded(el) {
    return !!closestEl(
      el,
      "header, footer, #tw-auth-backdrop, #tw-banner-container, .tw-banner-section, [role='dialog'], .modal, #tw-scroll-progress"
    );
  }

  /* Thanh tiến trình đọc 2px trên đỉnh viewport */
  var bar = null;
  var scrollTick = false;

  function setupProgressBar() {
    if (reduced || document.getElementById("tw-scroll-progress")) return;
    bar = document.createElement("div");
    bar.id = "tw-scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    updateProgress();
    window.addEventListener("scroll", requestScrollWork, { passive: true });
    window.addEventListener("resize", requestScrollWork, { passive: true });
  }

  function updateProgress() {
    if (!bar) return;
    var doc = document.documentElement;
    var max = Math.max(0, (doc.scrollHeight || 0) - (window.innerHeight || doc.clientHeight || 0));
    var y = window.pageYOffset || doc.scrollTop || 0;
    var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    if (y > 24 && ratio > 0.005) {
      bar.classList.add("is-visible");
    } else {
      bar.classList.remove("is-visible");
    }
  }

  /* Tính delay lượn sóng chéo dựa trên vị trí cột & hàng thực tế */
  function assignWaveDelays(els) {
    if (!els.length) return [];
    var items = [];
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var r = el.getBoundingClientRect();
      items.push({ el: el, top: r.top, left: r.left });
    }
    items.sort(function (a, b) {
      if (Math.abs(a.top - b.top) > 42) return a.top - b.top;
      return a.left - b.left;
    });

    var rowTop = null;
    var row = -1;
    var col = 0;
    var out = [];
    for (var j = 0; j < items.length; j++) {
      var it = items[j];
      if (rowTop === null || Math.abs(it.top - rowTop) > 42) {
        rowTop = it.top;
        row++;
        col = 0;
      } else {
        col++;
      }
      var delay = Math.min(col * 55 + row * 75, 420);
      out.push({ el: it.el, delay: delay });
    }
    return out;
  }

  function revealBatch(els, withSweep) {
    if (!els.length) return;
    var planned = assignWaveDelays(els);
    for (var i = 0; i < planned.length; i++) {
      (function (item) {
        var el = item.el;
        var delay = item.delay;
        el.style.setProperty("--tw-wave-delay", delay + "ms");
        el.classList.remove("tw-wave-pending", "tw-reveal");
        el.classList.add("tw-wave-in", "tw-in");
        if (withSweep && el.classList.contains("tw-card-wave-fx")) {
          el.classList.remove("tw-wave-sweep");
          void el.offsetWidth;
          el.classList.add("tw-wave-sweep");
        }
        setTimeout(function () {
          el.classList.remove("tw-wave-sweep", "tw-wave-in");
          el.classList.add("tw-wave-settled");
          el.style.removeProperty("--tw-wave-delay");
        }, delay + 860);
      })(planned[i]);
    }
  }

  /* 1 IntersectionObserver duy nhất + safety queue chống kẹt opacity: 0 */
  var revealQueue = [];
  var io = null;
  if (!reduced && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      function (entries) {
        var batch = [];
        for (var i = 0; i < entries.length; i++) {
          var ent = entries[i];
          if (ent.isIntersecting || ent.intersectionRatio > 0) {
            batch.push(ent.target);
            io.unobserve(ent.target);
            var qi = revealQueue.indexOf(ent.target);
            if (qi !== -1) revealQueue.splice(qi, 1);
          }
        }
        if (batch.length) revealBatch(batch, true);
      },
      { root: null, rootMargin: "0px 0px -20px 0px", threshold: 0.04 }
    );
  }

  function flushVisibleReveals(forceAllInView) {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var batch = [];
    for (var i = revealQueue.length - 1; i >= 0; i--) {
      var el = revealQueue[i];
      if (!el || !el.parentNode || el.classList.contains("tw-wave-settled") || el.classList.contains("tw-wave-in")) {
        revealQueue.splice(i, 1);
        continue;
      }
      var r = el.getBoundingClientRect();
      if (forceAllInView && r.height === 0 && r.width === 0) continue;
      if (r.top <= vh + 60) {
        batch.push(el);
        if (io) io.unobserve(el);
        revealQueue.splice(i, 1);
      }
    }
    if (batch.length) revealBatch(batch, true);
  }

  function requestScrollWork() {
    if (scrollTick) return;
    scrollTick = true;
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    raf(function () {
      scrollTick = false;
      updateProgress();
      flushVisibleReveals(false);
    });
  }

  function markReveal(el, vh) {
    if (reduced || !el || el.getAttribute("data-tw-rev") === "1") return;
    el.setAttribute("data-tw-rev", "1");
    var r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;

    if (r.top <= vh * 0.98) {
      /* Phần tử nằm ngay trong khung nhìn: không giấu đi quá lâu */
      el.classList.add("tw-wave-settled", "tw-in");
      return;
    }

    if (io) {
      el.classList.add("tw-wave-pending");
      revealQueue.push(el);
      io.observe(el);
    } else {
      el.classList.add("tw-wave-settled", "tw-in");
    }
  }

  function hasConflictingPseudo(el) {
    if (!window.getComputedStyle) return false;
    try {
      var cA = window.getComputedStyle(el, "::after").content;
      var cB = window.getComputedStyle(el, "::before").content;
      var hasA = cA && cA !== "none" && cA !== "normal" && cA !== '""' && cA !== "''";
      var hasB = cB && cB !== "none" && cB !== "normal" && cB !== '""' && cB !== "''";
      return hasA || hasB;
    } catch (e) {
      return false;
    }
  }

  function enhanceCard(card, vh) {
    if (!card || card.getAttribute("data-tw-card") === "1" || isExcluded(card)) return;
    card.setAttribute("data-tw-card", "1");
    card.classList.add("tw-card-motion");
    if (!hasConflictingPseudo(card)) {
      card.classList.add("tw-card-wave-fx");
    }
    var mainImg = card.querySelector(".product-card-image") || null;
    if (!mainImg) {
      var imgs = card.querySelectorAll("img");
      var bestArea = 0;
      for (var i = 0; i < imgs.length; i++) {
        var im = imgs[i];
        var rect = im.getBoundingClientRect();
        var area = rect.width * rect.height;
        if (area > bestArea) {
          bestArea = area;
          mainImg = im;
        }
      }
    }
    if (mainImg && !mainImg.classList.contains("tw-card-img")) {
      mainImg.classList.add("tw-card-img");
    }
    markReveal(card, vh);
  }

  function enhanceCardsAndSections() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;

    var explicit = document.querySelectorAll(
      "#product-grid .product-card, .product-card, .phone-card, .tw-product-card, [data-product-card], article.product, .catalog-card"
    );
    for (var i = 0; i < explicit.length; i++) {
      enhanceCard(explicit[i], vh);
    }

    /* Lazy-load tối ưu cho ảnh bên dưới màn hình đầu (bỏ qua banner/logo) */
    var allImgs = document.querySelectorAll("img");
    for (var k = 0; k < allImgs.length; k++) {
      var img = allImgs[k];
      if (img.getAttribute("loading")) continue;
      if (closestEl(img, "header, #tw-banner-container, .tw-banner-section")) continue;
      var meta = ((img.getAttribute("src") || "") + " " + (img.getAttribute("alt") || "")).toLowerCase();
      if (/logo|qr-|favicon/.test(meta)) continue;
      var ir = img.getBoundingClientRect();
      if (ir.top > vh * 0.9) {
        img.setAttribute("loading", "lazy");
        img.setAttribute("decoding", "async");
      } else if (!img.getAttribute("decoding")) {
        img.setAttribute("decoding", "async");
      }
    }

    /* Cảm giác nhấn đàn hồi nhẹ cho nút lọc hãng & sub-tab */
    var chips = document.querySelectorAll(
      "#filter-panel button, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']"
    );
    for (var c = 0; c < chips.length; c++) {
      var ch = chips[c];
      if (ch.getAttribute("data-tw-tap") === "1" || isExcluded(ch)) continue;
      if (window.getComputedStyle) {
        var tr = window.getComputedStyle(ch).transform;
        if (tr && tr !== "none") continue;
      }
      ch.setAttribute("data-tw-tap", "1");
      ch.classList.add("tw-tap-motion");
    }

    /* Reveal nhẹ cho card tin tức */
    var newsCards = document.querySelectorAll("#tin-tuc article, #tin-tuc .news-card");
    for (var s = 0; s < newsCards.length; s++) {
      markReveal(newsCards[s], vh);
    }

    flushVisibleReveals(false);
  }

  /* Sóng chéo lượn từ trái xuống khi lọc hãng / đổi sub-tab trong #dien-thoai */
  function replayGridWave() {
    if (reduced) return;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var grid = document.getElementById("product-grid");
    if (grid) {
      grid.classList.remove("tw-grid-enter");
      void grid.offsetWidth;
      grid.classList.add("tw-grid-enter");
    }

    var cards = document.querySelectorAll("#product-grid .product-card, #product-grid [data-product-id]");
    var visible = [];
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (isExcluded(c)) continue;
      if (c.getAttribute("data-tw-card") !== "1") enhanceCard(c, vh);
      var r = c.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh + 40) {
        c.classList.remove("tw-wave-settled", "tw-wave-in", "tw-wave-sweep");
        c.classList.add("tw-wave-pending");
        visible.push(c);
      }
    }
    if (visible.length) {
      var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
      raf(function () {
        revealBatch(visible, true);
      });
    }
  }

  function setupListeners() {
    var mutPending = false;
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };

    if ("MutationObserver" in window && document.body) {
      var mo = new MutationObserver(function () {
        if (mutPending) return;
        mutPending = true;
        raf(function () {
          mutPending = false;
          enhanceCardsAndSections();
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener(
      "click",
      function (ev) {
        var hit = closestEl(
          ev.target,
          "#filter-panel button, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']"
        );
        if (hit && !isExcluded(hit)) {
          setTimeout(function () {
            enhanceCardsAndSections();
            replayGridWave();
          }, 55);
        }
      },
      true
    );

    window.addEventListener("hashchange", function () {
      var h = (window.location.hash || "").toLowerCase();
      if (h.indexOf("#dien-thoai") === 0) {
        setTimeout(function () {
          enhanceCardsAndSections();
          replayGridWave();
        }, 120);
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        document.documentElement.classList.add("tw-tab-hidden");
      } else {
        document.documentElement.classList.remove("tw-tab-hidden");
      }
    });

    /* Hai chốt bảo hiểm chống kẹt opacity: 0 */
    setTimeout(function () { flushVisibleReveals(true); }, 900);
    setTimeout(function () { flushVisibleReveals(true); }, 1600);
  }

  function boot() {
    setupProgressBar();
    enhanceCardsAndSections();
    setupListeners();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
