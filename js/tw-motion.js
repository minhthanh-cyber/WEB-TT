/* ==========================================================================
   WEB-TT — LIGHTWEIGHT 60FPS MOTION ENGINE (2026-12-27)
   - Gắn .tw-card-motion lên thẻ sản phẩm và .tw-img-shine CHỈ lên khung ảnh
   - Không listener mousemove, không tính tọa độ 3D, không will-change tràn lan
   - Scroll Reveal 1 lần (1 IntersectionObserver + chốt bảo hiểm 900ms)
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
      "header, footer, #tw-auth-backdrop, #tw-banner-container, .tw-banner-section, #tw-dd-mega, [role='dialog'], .modal, #tw-scroll-progress"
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
    if (y > 24 && ratio > 0.005) bar.classList.add("is-visible");
    else bar.classList.remove("is-visible");
  }

  /* 1 IntersectionObserver duy nhất + fallback chống kẹt opacity: 0 */
  var revealQueue = [];
  var io = null;
  if (!reduced && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      function (entries) {
        var idx = 0;
        for (var i = 0; i < entries.length; i++) {
          var ent = entries[i];
          if (ent.isIntersecting || ent.intersectionRatio > 0) {
            var target = ent.target;
            var delay = Math.min(idx * 42, 240);
            target.style.setProperty("--tw-delay", delay + "ms");
            target.classList.add("tw-in");
            io.unobserve(target);
            var qi = revealQueue.indexOf(target);
            if (qi !== -1) revealQueue.splice(qi, 1);
            (function (el, d) {
              setTimeout(function () {
                el.classList.remove("tw-reveal", "tw-in");
                el.classList.add("tw-settled");
                el.style.removeProperty("--tw-delay");
              }, d + 560);
            })(target, delay);
            idx++;
          }
        }
      },
      { root: null, rootMargin: "0px 0px -16px 0px", threshold: 0.04 }
    );
  }

  function flushVisibleReveals() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    for (var i = revealQueue.length - 1; i >= 0; i--) {
      var el = revealQueue[i];
      if (!el || !el.parentNode || el.classList.contains("tw-settled") || el.classList.contains("tw-in")) {
        revealQueue.splice(i, 1);
        continue;
      }
      var r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.top <= vh + 50) {
        el.classList.remove("tw-reveal");
        el.classList.add("tw-settled");
        if (io) io.unobserve(el);
        revealQueue.splice(i, 1);
      }
    }
  }

  function requestScrollWork() {
    if (scrollTick) return;
    scrollTick = true;
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    raf(function () {
      scrollTick = false;
      updateProgress();
      flushVisibleReveals();
    });
  }

  function markReveal(el, vh) {
    if (reduced || !el || el.getAttribute("data-tw-rev") === "1") return;
    el.setAttribute("data-tw-rev", "1");
    var r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;

    if (r.top <= vh * 0.98 || !io) {
      el.classList.add("tw-settled");
      return;
    }

    el.classList.add("tw-reveal");
    revealQueue.push(el);
    io.observe(el);
  }

  function findImageWrap(card) {
    return card.querySelector(".product-card-image-wrap, .tw-dd-img-box, .phone-card-image, .card-image-wrap");
  }

  function enhanceCard(card, vh) {
    if (!card || card.getAttribute("data-tw-card") === "1" || isExcluded(card)) return;
    card.setAttribute("data-tw-card", "1");
    card.classList.add("tw-card-motion");

    /* Gắn .tw-img-shine CHỈ lên khung hình ảnh sản phẩm (không phủ toàn thẻ) */
    var imgWrap = findImageWrap(card);
    if (imgWrap && !imgWrap.classList.contains("tw-img-shine")) {
      imgWrap.classList.add("tw-img-shine");
    }

    markReveal(card, vh);
  }

  function enhanceAll() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;

    var cards = document.querySelectorAll(
      "#product-grid .product-card, .product-card, .phone-card, .tw-product-card, [data-product-card]"
    );
    for (var i = 0; i < cards.length; i++) {
      enhanceCard(cards[i], vh);
    }

    var chips = document.querySelectorAll(
      "#filter-panel button, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']"
    );
    for (var c = 0; c < chips.length; c++) {
      var ch = chips[c];
      if (ch.getAttribute("data-tw-tap") === "1" || isExcluded(ch)) continue;
      ch.setAttribute("data-tw-tap", "1");
      ch.classList.add("tw-tap-motion");
    }

    var newsCards = document.querySelectorAll("#tin-tuc article, #tin-tuc .news-card");
    for (var s = 0; s < newsCards.length; s++) {
      markReveal(newsCards[s], vh);
    }

    flushVisibleReveals();
  }

  function triggerGridPulse() {
    if (reduced) return;
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    grid.classList.remove("tw-grid-enter");
    void grid.offsetWidth;
    grid.classList.add("tw-grid-enter");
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
          enhanceAll();
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener(
      "click",
      function (ev) {
        var hit = closestEl(ev.target, "#filter-panel button, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']");
        if (hit && !isExcluded(hit)) {
          setTimeout(function () {
            triggerGridPulse();
            enhanceAll();
          }, 50);
        }
      },
      true
    );

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) document.documentElement.classList.add("tw-tab-hidden");
      else document.documentElement.classList.remove("tw-tab-hidden");
    });

    /* Chốt bảo hiểm 900ms & 1600ms: 0 thẻ bao giờ kẹt opacity: 0 */
    setTimeout(flushVisibleReveals, 900);
    setTimeout(flushVisibleReveals, 1600);
  }

  function boot() {
    setupProgressBar();
    enhanceAll();
    setupListeners();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
