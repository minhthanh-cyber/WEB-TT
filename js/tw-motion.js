/* ==========================================================================
   WEB-TT — LIGHTWEIGHT 60FPS MOTION ENGINE (ES5 / SAFARI iOS 12 SAFE)
   - Tách riêng bước đọc DOM (getBoundingClientRect) trước bước ghi
   - MutationObserver debounce 180ms, bỏ qua vùng transient
   - Mobile: bỏ .tw-img-shine, tối đa 6 thẻ stagger/đợt, fallback 700ms
   - Không forced reflow (offsetWidth), không will-change tràn lan
   ========================================================================== */
(function () {
  "use strict";
  if (window.__TW_MOTION_INIT__) return;
  window.__TW_MOTION_INIT__ = true;

  var reduced = false;
  var finePointer = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    finePointer = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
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

  function isScrollLocked() {
    var doc = document.documentElement;
    var b = document.body;
    if (doc && doc.classList.contains("tw-mi-drawer-open")) return true;
    if (b && b.classList.contains("tw-mi-drawer-open")) return true;
    if (document.querySelector("#tw-cc-sheet.is-open, #tw-cmp-sheet.is-open, #tw-mi-drawer.is-open")) return true;
    return false;
  }

  /* Thanh tiến trình đọc 2px (1 rAF, { passive: true }, bỏ qua khi khóa cuộn) */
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
    if (!bar || isScrollLocked()) return;
    var doc = document.documentElement;
    var max = Math.max(0, (doc.scrollHeight || 0) - (window.innerHeight || doc.clientHeight || 0));
    var y = window.pageYOffset || doc.scrollTop || 0;
    var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    if (y > 24 && ratio > 0.005) bar.classList.add("is-visible");
    else bar.classList.remove("is-visible");
  }

  /* 1 IntersectionObserver duy nhất + tách pha đọc/ghi + tối đa 6 thẻ stagger */
  var revealQueue = [];
  var io = null;
  if (!reduced && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      function (entries) {
        var toShow = [];
        for (var i = 0; i < entries.length; i++) {
          var ent = entries[i];
          if (ent.isIntersecting || ent.intersectionRatio > 0) {
            toShow.push(ent.target);
            io.unobserve(ent.target);
            var qi = revealQueue.indexOf(ent.target);
            if (qi !== -1) revealQueue.splice(qi, 1);
          }
        }
        var maxStagger = finePointer ? 8 : 6;
        for (var j = 0; j < toShow.length; j++) {
          var el = toShow[j];
          var delay = j < maxStagger ? j * 38 : 0;
          if (delay > 0) el.style.setProperty("--tw-delay", delay + "ms");
          el.classList.add("tw-in");
          (function (node, d) {
            setTimeout(function () {
              node.classList.remove("tw-reveal", "tw-in");
              node.classList.add("tw-settled");
              node.style.removeProperty("--tw-delay");
            }, d + 380);
          })(el, delay);
        }
      },
      { root: null, rootMargin: "0px 0px -12px 0px", threshold: 0.04 }
    );
  }

  function flushVisibleReveals() {
    if (!revealQueue.length) return;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    /* Pha đọc trước */
    var tops = [];
    var i;
    for (i = 0; i < revealQueue.length; i++) {
      var node = revealQueue[i];
      if (!node || !node.parentNode || node.classList.contains("tw-settled") || node.classList.contains("tw-in")) {
        tops.push({ remove: true });
        continue;
      }
      var r = node.getBoundingClientRect();
      tops.push({ remove: false, el: node, top: r.top, visible: r.width > 0 && r.height > 0 && r.top <= vh + 60 });
    }
    /* Pha ghi sau */
    for (i = tops.length - 1; i >= 0; i--) {
      var item = tops[i];
      if (item.remove) {
        revealQueue.splice(i, 1);
      } else if (item.visible) {
        item.el.classList.remove("tw-reveal", "tw-in");
        item.el.classList.add("tw-settled");
        if (io) io.unobserve(item.el);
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

  function enhanceAll() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var cardList = document.querySelectorAll(
      "#product-grid .product-card, .product-card, .phone-card, .tw-product-card, [data-product-card]"
    );

    /* Pha 1: ĐỌC vị trí & lọc thẻ mới */
    var newCards = [];
    var i;
    for (i = 0; i < cardList.length; i++) {
      var card = cardList[i];
      if (card.getAttribute("data-tw-card") === "1" || isExcluded(card)) continue;
      var rect = card.getBoundingClientRect();
      newCards.push({ el: card, rect: rect });
    }

    var newNews = [];
    var newsCards = document.querySelectorAll("#tin-tuc article, #tin-tuc .news-card");
    for (i = 0; i < newsCards.length; i++) {
      var nc = newsCards[i];
      if (nc.getAttribute("data-tw-rev") === "1") continue;
      newNews.push({ el: nc, rect: nc.getBoundingClientRect() });
    }

    /* Pha 2: GHI class hàng loạt (không xen kẽ read/write) */
    for (i = 0; i < newCards.length; i++) {
      var cObj = newCards[i];
      var cEl = cObj.el;
      cEl.setAttribute("data-tw-card", "1");
      cEl.classList.add("tw-card-motion");

      /* Chỉ gắn gương lướt .tw-img-shine trên PC có chuột chuẩn */
      if (finePointer) {
        var imgWrap = cEl.querySelector(".product-card-image-wrap, .tw-dd-img-box, .phone-card-image, .card-image-wrap");
        if (imgWrap && !imgWrap.classList.contains("tw-img-shine")) {
          imgWrap.classList.add("tw-img-shine");
        }
      }

      if (!reduced && cEl.getAttribute("data-tw-rev") !== "1") {
        cEl.setAttribute("data-tw-rev", "1");
        if (cObj.rect.width === 0 && cObj.rect.height === 0) continue;
        if (cObj.rect.top <= vh * 0.98 || !io) {
          cEl.classList.add("tw-settled");
        } else {
          cEl.classList.add("tw-reveal");
          revealQueue.push(cEl);
          io.observe(cEl);
        }
      }
    }

    for (i = 0; i < newNews.length; i++) {
      var nObj = newNews[i];
      var nEl = nObj.el;
      nEl.setAttribute("data-tw-rev", "1");
      if (reduced || !io || nObj.rect.top <= vh * 0.98 || nObj.rect.height === 0) {
        nEl.classList.add("tw-settled");
      } else {
        nEl.classList.add("tw-reveal");
        revealQueue.push(nEl);
        io.observe(nEl);
      }
    }

    var chips = document.querySelectorAll(
      "#filter-panel button, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']"
    );
    for (i = 0; i < chips.length; i++) {
      var ch = chips[i];
      if (ch.getAttribute("data-tw-tap") === "1" || isExcluded(ch)) continue;
      ch.setAttribute("data-tw-tap", "1");
      ch.classList.add("tw-tap-motion");
    }

    /* Fallback sau khi mutation DOM mới xuất hiện: đảm bảo 0 thẻ kẹt opacity: 0 khi đổi hãng */
    if (newCards.length > 0 && revealQueue.length > 0) {
      setTimeout(flushVisibleReveals, 700);
    }

    flushVisibleReveals();
  }

  function triggerGridPulse() {
    if (reduced) return;
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    grid.classList.remove("tw-grid-enter");
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    raf(function () {
      grid.classList.add("tw-grid-enter");
    });
  }

  function isTransientMutation(mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var t = mutations[i].target;
      if (!t) continue;
      if (closestEl(t, "#tw-v2-ripple-layer, #tw-v2-route-beam, #tw-scroll-progress, #tw-banner-container, .tw-hero-kb-host, #tw-dd-mega")) {
        continue;
      }
      return false;
    }
    return true;
  }

  function setupListeners() {
    var mutTimer = null;

    if ("MutationObserver" in window && document.body) {
      var mo = new MutationObserver(function (mutations) {
        if (isTransientMutation(mutations)) return;
        if (mutTimer) clearTimeout(mutTimer);
        mutTimer = setTimeout(function () {
          mutTimer = null;
          enhanceAll();
        }, 180);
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
          }, 60);
        }
      },
      { capture: true, passive: true }
    );

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) document.documentElement.classList.add("tw-tab-hidden");
      else document.documentElement.classList.remove("tw-tab-hidden");
    });

    /* Fallback 700ms & 1400ms bảo đảm 0 thẻ kẹt mờ */
    setTimeout(flushVisibleReveals, 700);
    setTimeout(flushVisibleReveals, 1400);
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
