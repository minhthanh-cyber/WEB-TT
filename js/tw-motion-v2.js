(function () {
  "use strict";
  if (window.__TW_MOTION_V2_INIT__) return;
  window.__TW_MOTION_V2_INIT__ = true;

  var reduced = false;
  var finePointer = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    finePointer = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  } catch (e) {}

  var passiveOpt = false;
  try {
    var opts = Object.defineProperty({}, "passive", {
      get: function () { passiveOpt = { passive: true }; }
    });
    window.addEventListener("twV2Test", null, opts);
    window.removeEventListener("twV2Test", null, opts);
  } catch (e) { passiveOpt = false; }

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
      "header, #tw-auth-backdrop, [role='dialog'], .modal, #tw-v2-ripple-layer, #tw-v2-route-beam"
    );
  }

  function hasPseudoBefore(el) {
    if (!window.getComputedStyle) return true;
    try {
      var c = window.getComputedStyle(el, "::before").content;
      return c && c !== "none" && c !== "normal" && c !== '""' && c !== "''";
    } catch (e) { return true; }
  }

  function rafCall(cb) {
    var fn = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    return fn(cb);
  }

  /* 1. Layer fixed cho Ripple Ring + Route Shimmer Beam */
  var rippleLayer = null;
  var routeBeam = null;

  function ensureLayers() {
    if (reduced || !document.body) return;
    if (!rippleLayer) {
      rippleLayer = document.getElementById("tw-v2-ripple-layer");
      if (!rippleLayer) {
        rippleLayer = document.createElement("div");
        rippleLayer.id = "tw-v2-ripple-layer";
        rippleLayer.setAttribute("aria-hidden", "true");
        document.body.appendChild(rippleLayer);
      }
    }
    if (!routeBeam) {
      routeBeam = document.getElementById("tw-v2-route-beam");
      if (!routeBeam) {
        routeBeam = document.createElement("div");
        routeBeam.id = "tw-v2-route-beam";
        routeBeam.setAttribute("aria-hidden", "true");
        document.body.appendChild(routeBeam);
      }
    }
  }

  function fireBeam() {
    if (reduced || !routeBeam) return;
    routeBeam.classList.remove("is-firing");
    void routeBeam.offsetWidth;
    routeBeam.classList.add("is-firing");
  }

  function spawnRipple(x, y) {
    if (reduced || !rippleLayer) return;
    if (rippleLayer.children.length >= 4) {
      rippleLayer.removeChild(rippleLayer.firstChild);
    }
    var dot = document.createElement("span");
    dot.className = "tw-v2-ripple";
    dot.style.left = Math.round(x) + "px";
    dot.style.top = Math.round(y) + "px";
    rippleLayer.appendChild(dot);
    setTimeout(function () {
      if (dot.parentNode) dot.parentNode.removeChild(dot);
    }, 600);
  }

  /* 2. Header do bong mem khi cuon trang (khong dung backdrop-filter) */
  var headerEl = null;
  var scrollTick = false;

  function updateHeaderState() {
    if (!headerEl) headerEl = document.querySelector("header");
    if (!headerEl) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > 28) {
      headerEl.classList.add("tw-v2-header-scrolled");
    } else {
      headerEl.classList.remove("tw-v2-header-scrolled");
    }
  }

  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    rafCall(function () {
      scrollTick = false;
      updateHeaderState();
      flushHeadingLines();
    });
  }

  /* 3. Duong gach chan gradient cho tieu de section h2 */
  var headingLines = [];
  var headingIO = null;

  if (!reduced && "IntersectionObserver" in window) {
    headingIO = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting || entries[i].intersectionRatio > 0) {
            entries[i].target.classList.add("is-drawn");
            headingIO.unobserve(entries[i].target);
          }
        }
      },
      { root: null, rootMargin: "0px 0px -20px 0px", threshold: 0.05 }
    );
  }

  function flushHeadingLines() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    for (var i = headingLines.length - 1; i >= 0; i--) {
      var line = headingLines[i];
      if (!line || !line.parentNode || line.classList.contains("is-drawn")) {
        headingLines.splice(i, 1);
        continue;
      }
      var r = line.getBoundingClientRect();
      if (r.top <= vh + 24) {
        line.classList.add("is-drawn");
        if (headingIO) headingIO.unobserve(line);
        headingLines.splice(i, 1);
      }
    }
  }

  /* 4. Gan class hieu ung cho the, nut nam cham, badge, Zeiss Pro & h2 */
  function markCard(card) {
    if (!card || card.getAttribute("data-tw-v2-card") === "1") return;
    if (isExcluded(card) || closestEl(card, ".tw-hero-kb-host, footer")) return;
    card.setAttribute("data-tw-v2-card", "1");
    card.classList.add("tw-v2-card");
    if (window.getComputedStyle && window.getComputedStyle(card).position === "static") {
      card.classList.add("tw-v2-pos-rel");
    }
    if (finePointer && !hasPseudoBefore(card)) {
      card.classList.add("tw-v2-spot");
    }
  }

  function scanAndEnhance() {
    /* Cards */
    var cards = document.querySelectorAll(
      ".tw-card-motion, .product-card, .phone-card, .tw-product-card, [data-product-card], [data-product-id], article.product, .catalog-card, #tin-tuc article, #tin-tuc .news-card"
    );
    for (var i = 0; i < cards.length; i++) {
      markCard(cards[i]);
    }

    /* Nut nam cham nhe (bo qua nut dang co transform rieng) */
    var mags = document.querySelectorAll(".tw-zeiss-btn, .tw-hero-info-cta");
    for (var m = 0; m < mags.length; m++) {
      var btn = mags[m];
      if (btn.getAttribute("data-tw-v2-mag") === "1") continue;
      btn.setAttribute("data-tw-v2-mag", "1");
      btn.classList.add("tw-v2-mag");
    }

    /* The Zeiss Pro & logo trong Footer */
    var zBoxes = document.querySelectorAll(".tw-zeiss-box");
    for (var z = 0; z < zBoxes.length; z++) {
      zBoxes[z].classList.add("tw-v2-zeiss-box");
      var zLogo = zBoxes[z].querySelector("img[src*='Zeiss'], img[alt*='Zeiss']");
      if (zLogo) zLogo.classList.add("tw-v2-zeiss-logo");
    }

    /* Badge nhip tho sang nhe (Moi / -X% / v1.0.2) */
    if (!reduced) {
      var badges = document.querySelectorAll("span, small, em");
      var badgeRx = /^(m[oớ]i|new|-\d{1,2}%|v\d+\.\d+(\.\d+)?)$/i;
      for (var b = 0; b < badges.length; b++) {
        var el = badges[b];
        if (el.getAttribute("data-tw-v2-badge") === "1") continue;
        if (el.children.length > 0) continue;
        if (closestEl(el, "header, #tw-auth-backdrop")) continue;
        var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (txt.length >= 2 && txt.length <= 12 && badgeRx.test(txt)) {
          el.setAttribute("data-tw-v2-badge", "1");
          el.classList.add("tw-v2-badge-pulse");
        }
      }
    }

    /* Tieu de h2 co vach gradient truot ra */
    if (!reduced) {
      var h2s = document.querySelectorAll("main section h2, main > h2");
      for (var h = 0; h < h2s.length; h++) {
        var h2 = h2s[h];
        if (h2.getAttribute("data-tw-v2-h2") === "1") continue;
        if (isExcluded(h2) || closestEl(h2, ".tw-hero-kb-host, footer, .tw-card-motion, .product-card, .phone-card")) continue;
        if (h2.querySelector(".tw-v2-h-line")) continue;
        var hr = h2.getBoundingClientRect();
        if (hr.height > 120) continue;

        h2.setAttribute("data-tw-v2-h2", "1");
        var line = document.createElement("span");
        line.className = "tw-v2-h-line";
        line.setAttribute("aria-hidden", "true");
        if (window.getComputedStyle && window.getComputedStyle(h2).textAlign === "center") {
          line.classList.add("is-center");
        }
        h2.appendChild(line);
        headingLines.push(line);
        if (headingIO) {
          headingIO.observe(line);
        } else {
          line.classList.add("is-drawn");
        }
      }
    }

    flushHeadingLines();
  }

  /* 5. Nghieng 3D + Spotlight + Nam cham (uy quyen 1 listener duy nhat -> sieu muot) */
  var activeCard = null;
  var activeMag = null;
  var moveTick = false;
  var lastEvX = 0;
  var lastEvY = 0;
  var lastTarget = null;

  function resetActiveCard() {
    if (activeCard) {
      activeCard.classList.remove("tw-v2-tilting");
      activeCard.style.removeProperty("--tw-rx");
      activeCard.style.removeProperty("--tw-ry");
      activeCard = null;
    }
  }

  function resetActiveMag() {
    if (activeMag) {
      activeMag.style.transform = "";
      activeMag = null;
    }
  }

  function handlePointerMove() {
    moveTick = false;
    var target = lastTarget;
    if (!target) return;

    var card = closestEl(target, ".tw-v2-card");
    if (card !== activeCard) {
      resetActiveCard();
      activeCard = card;
    }
    if (activeCard) {
      var r = activeCard.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        var px = (lastEvX - r.left) / r.width;
        var py = (lastEvY - r.top) / r.height;
        px = Math.max(0, Math.min(1, px));
        py = Math.max(0, Math.min(1, py));
        var ry = ((px - 0.5) * 6.8).toFixed(2) + "deg";
        var rx = ((0.5 - py) * 6.2).toFixed(2) + "deg";
        activeCard.style.setProperty("--tw-mx", Math.round(px * 100) + "%");
        activeCard.style.setProperty("--tw-my", Math.round(py * 100) + "%");
        activeCard.style.setProperty("--tw-rx", rx);
        activeCard.style.setProperty("--tw-ry", ry);
        activeCard.classList.add("tw-v2-tilting");
      }
    }

    var mag = closestEl(target, ".tw-v2-mag");
    if (mag !== activeMag) {
      resetActiveMag();
      activeMag = mag;
    }
    if (activeMag) {
      var mr = activeMag.getBoundingClientRect();
      if (mr.width > 0 && mr.height > 0) {
        var dx = ((lastEvX - (mr.left + mr.width / 2)) / (mr.width / 2)) * 3.5;
        var dy = ((lastEvY - (mr.top + mr.height / 2)) / (mr.height / 2)) * 3.0;
        dx = Math.max(-4, Math.min(4, dx)).toFixed(2);
        dy = Math.max(-3.5, Math.min(3.5, dy)).toFixed(2);
        activeMag.style.transform = "translate3d(" + dx + "px, " + dy + "px, 0)";
      }
    }
  }

  /* 6. Song xep lop the khi loc hang / sub-tab */
  function waveVisibleCards() {
    if (reduced) return;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var cards = document.querySelectorAll(".tw-v2-card");
    var idx = 0;
    var animated = [];
    for (var i = 0; i < cards.length && idx < 10; i++) {
      var c = cards[i];
      var r = c.getBoundingClientRect();
      if (r.width > 0 && r.bottom > 0 && r.top < vh) {
        c.style.setProperty("--tw-wd", Math.min(idx * 36, 260) + "ms");
        c.classList.remove("tw-v2-wave-in");
        void c.offsetWidth;
        c.classList.add("tw-v2-wave-in");
        animated.push(c);
        idx++;
      }
    }
    if (animated.length) {
      setTimeout(function () {
        for (var j = 0; j < animated.length; j++) {
          animated[j].classList.remove("tw-v2-wave-in");
          animated[j].style.removeProperty("--tw-wd");
        }
      }, 780);
    }
  }

  function pulseRouteSection() {
    if (reduced) return;
    var h = (window.location.hash || "").toLowerCase();
    var target = null;
    if (h.indexOf("#tin-tuc") === 0) target = document.getElementById("tin-tuc");
    else if (h.indexOf("#dien-thoai") === 0) target = document.getElementById("dien-thoai");
    else if (h.indexOf("#so-sanh") === 0) target = document.getElementById("so-sanh");
    if (!target) return;
    if (target.querySelector("[role='dialog'], .modal")) return;
    target.classList.remove("tw-v2-section-in");
    void target.offsetWidth;
    target.classList.add("tw-v2-section-in");
    setTimeout(function () {
      target.classList.remove("tw-v2-section-in");
    }, 450);
  }

  function setupEvents() {
    window.addEventListener("scroll", onScroll, passiveOpt);
    window.addEventListener("resize", onScroll, passiveOpt);

    if (finePointer && !reduced) {
      document.addEventListener(
        "mousemove",
        function (ev) {
          lastEvX = ev.clientX;
          lastEvY = ev.clientY;
          lastTarget = ev.target;
          if (!moveTick) {
            moveTick = true;
            rafCall(handlePointerMove);
          }
        },
        passiveOpt
      );
      document.addEventListener("mouseleave", function () {
        resetActiveCard();
        resetActiveMag();
      });
    }

    var downEvt = window.PointerEvent ? "pointerdown" : "mousedown";
    document.addEventListener(
      downEvt,
      function (ev) {
        if (reduced) return;
        if (ev.button && ev.button !== 0) return;
        var tgt = ev.target;
        if (closestEl(tgt, "input, textarea, select, option, [contenteditable='true']")) return;
        var hit = closestEl(tgt, "button, a, .tw-v2-card, .tw-card-motion, [role='tab'], .tw-zeiss-btn");
        if (hit && typeof ev.clientX === "number" && typeof ev.clientY === "number") {
          spawnRipple(ev.clientX, ev.clientY);
        }
      },
      passiveOpt
    );

    document.addEventListener(
      "click",
      function (ev) {
        var filterBtn = closestEl(
          ev.target,
          "#filter-panel button, .brand-filter button, .sub-filter button, .tw-subtab, [role='tab']"
        );
        if (filterBtn && !isExcluded(filterBtn)) {
          fireBeam();
          setTimeout(function () {
            scanAndEnhance();
            waveVisibleCards();
          }, 55);
        }
        var navLink = closestEl(ev.target, "a[href^='#dien-thoai'], a[href^='#so-sanh'], a[href^='#tin-tuc'], a[href^='#trang-chu']");
        if (navLink) fireBeam();
      },
      true
    );

    window.addEventListener("hashchange", function () {
      fireBeam();
      pulseRouteSection();
      setTimeout(function () {
        scanAndEnhance();
        waveVisibleCards();
      }, 90);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        document.documentElement.classList.add("tw-v2-tab-hidden");
        resetActiveCard();
        resetActiveMag();
      } else {
        document.documentElement.classList.remove("tw-v2-tab-hidden");
      }
    });

    var mutTick = false;
    if ("MutationObserver" in window && document.body) {
      var mo = new MutationObserver(function () {
        if (mutTick) return;
        mutTick = true;
        rafCall(function () {
          mutTick = false;
          scanAndEnhance();
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    setTimeout(flushHeadingLines, 800);
    setTimeout(flushHeadingLines, 1650);
  }

  function boot() {
    ensureLayers();
    updateHeaderState();
    scanAndEnhance();
    setupEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();