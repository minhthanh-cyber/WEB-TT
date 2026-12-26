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
      "header, footer, #tw-auth-backdrop, .tw-hero-kb-host, [data-tw-hero-motion], [role='dialog'], .modal, #tw-scroll-progress"
    );
  }

  /* Thanh tien trinh doc 2px tren dinh viewport */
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

  /* IntersectionObserver duy nhat + fallback chong ket opacity:0 */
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
            var delay = Math.min(idx * 50, 300);
            target.style.setProperty("--tw-delay", delay + "ms");
            target.classList.add("tw-in");
            idx++;
            io.unobserve(target);
          }
        }
      },
      { root: null, rootMargin: "0px 0px -24px 0px", threshold: 0.04 }
    );
  }

  function flushVisibleReveals() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    for (var i = revealQueue.length - 1; i >= 0; i--) {
      var el = revealQueue[i];
      if (!el || !el.parentNode || el.classList.contains("tw-in")) {
        revealQueue.splice(i, 1);
        continue;
      }
      var r = el.getBoundingClientRect();
      if (r.top <= vh + 40) {
        el.classList.add("tw-in");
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
    /* Chi an de reveal nhung phan tu thuc su nam DUOI khung nhin dau */
    if (r.top > vh * 0.96 && r.height > 0 && io) {
      el.classList.add("tw-reveal");
      revealQueue.push(el);
      io.observe(el);
    }
  }

  function hasPseudoAfter(el) {
    if (!window.getComputedStyle) return false;
    try {
      var c = window.getComputedStyle(el, "::after").content;
      return c && c !== "none" && c !== "normal" && c !== '""' && c !== "''";
    } catch (e) {
      return true;
    }
  }

  function findCardFromNode(node) {
    var cur = node;
    for (var step = 0; step < 3 && cur && cur.nodeType === 1; step++) {
      if (cur === document.body || isExcluded(cur)) return null;
      var txt = (cur.textContent || "").toLowerCase();
      var hasPrice = /\u20ab|\b\d{1,3}\.\d{3}\.\d{3}\b|dang cap nhat|\u0111ang c\u1eadp nh\u1eadt|li\u00ean h\u1ec7/.test(txt);
      var img = cur.querySelector("img");
      if (img && hasPrice) {
        var r = cur.getBoundingClientRect();
        if (r.width >= 130 && r.width <= 460 && r.height >= 180 && r.height <= 680) {
          return cur;
        }
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function enhanceCard(card, vh) {
    if (!card || card.getAttribute("data-tw-card") === "1" || isExcluded(card)) return;
    card.setAttribute("data-tw-card", "1");
    card.classList.add("tw-card-motion");
    if (!hasPseudoAfter(card)) {
      card.classList.add("tw-card-sheen");
    }
    var imgs = card.querySelectorAll("img");
    var mainImg = null;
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
    if (mainImg && !mainImg.classList.contains("tw-card-img")) {
      mainImg.classList.add("tw-card-img");
    }
    markReveal(card, vh);
  }

  function enhanceCardsAndSections() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;

    var explicit = document.querySelectorAll(
      ".product-card, .phone-card, .tw-product-card, [data-product-card], [data-product-id], article.product, .catalog-card"
    );
    for (var i = 0; i < explicit.length; i++) {
      enhanceCard(explicit[i], vh);
    }

    var links = document.querySelectorAll('a[href*="#dien-thoai/"]');
    for (var j = 0; j < links.length; j++) {
      if (isExcluded(links[j])) continue;
      var card = findCardFromNode(links[j]);
      if (card) enhanceCard(card, vh);
    }

    /* Toi uu lazy-load cho anh ben duoi khung nhin dau (bo qua banner/logo) */
    var allImgs = document.querySelectorAll("img");
    for (var k = 0; k < allImgs.length; k++) {
      var img = allImgs[k];
      if (img.getAttribute("loading")) continue;
      if (closestEl(img, "header, .tw-hero-kb-host, [data-tw-hero-motion]")) continue;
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

    /* Hieu ung nhan dan hoi cho nut loc hang / sub-tab (chi nut khong co transform goc) */
    var chips = document.querySelectorAll(
      "#filter-panel button, #filter-panel a, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']"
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

    /* Reveal nhe cho tieu de section & card tin tuc */
    var sections = document.querySelectorAll("#tin-tuc article, #tin-tuc .news-card, main > section > h2, footer");
    for (var s = 0; s < sections.length; s++) {
      markReveal(sections[s], vh);
    }

    flushVisibleReveals();
  }

  function triggerGridPulse() {
    if (reduced) return;
    var grids = document.querySelectorAll("#product-grid, .product-grid, .products-grid, .phone-grid, #dien-thoai .grid");
    for (var i = 0; i < grids.length; i++) {
      var g = grids[i];
      if (isExcluded(g)) continue;
      g.classList.remove("tw-grid-enter");
      void g.offsetWidth;
      g.classList.add("tw-grid-enter");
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
        var hit = closestEl(ev.target, "#filter-panel button, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']");
        if (hit && !isExcluded(hit)) {
          setTimeout(function () {
            triggerGridPulse();
            enhanceCardsAndSections();
          }, 40);
        }
      },
      true
    );

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        document.documentElement.classList.add("tw-tab-hidden");
      } else {
        document.documentElement.classList.remove("tw-tab-hidden");
      }
    });

    /* Chot bao hiem: khong bao gio de phan tu ket opacity:0 */
    setTimeout(flushVisibleReveals, 750);
    setTimeout(flushVisibleReveals, 1600);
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