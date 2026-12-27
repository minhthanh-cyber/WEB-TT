/* ==========================================================================
   WEB-TT — MOTION PACK V2 ENGINE (CALM POLISH, 2026-12-27)
   Đã gỡ logic nghiêng 3D / wobble để nhường toàn bộ chuyển động thẻ sản phẩm
   cho hệ lượn sóng thống nhất trong tw-motion.css / tw-motion.js.
   Giữ: bóng header khi cuộn (không backdrop-filter), tia sáng route, ripple
   nhẹ, gạch chân gradient h2, nhịp glow badge & hiệu ứng thẻ Zeiss Pro.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__TW_MOTION_V2_INIT__) return;
  window.__TW_MOTION_V2_INIT__ = true;

  var reduced = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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

  /* 2. Header đổ bóng mềm khi cuộn trang (không dùng backdrop-filter) */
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

  /* 3. Đường gạch chân gradient cho tiêu đề section h2 */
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

  /* 4. Gắn hiệu ứng nhẹ cho Zeiss Pro, badge và tiêu đề h2 */
  function scanAndEnhance() {
    var zBoxes = document.querySelectorAll(".tw-zeiss-box");
    for (var z = 0; z < zBoxes.length; z++) {
      zBoxes[z].classList.add("tw-v2-zeiss-box");
      var zLogo = zBoxes[z].querySelector("img[src*='Zeiss'], img[alt*='Zeiss']");
      if (zLogo) zLogo.classList.add("tw-v2-zeiss-logo");
    }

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

      var h2s = document.querySelectorAll("main section h2, main > h2");
      for (var h = 0; h < h2s.length; h++) {
        var h2 = h2s[h];
        if (h2.getAttribute("data-tw-v2-h2") === "1") continue;
        if (isExcluded(h2) || closestEl(h2, "#tw-banner-container, footer, .tw-card-motion, .product-card, .phone-card")) continue;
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
    }, 420);
  }

  function setupEvents() {
    window.addEventListener("scroll", onScroll, passiveOpt);
    window.addEventListener("resize", onScroll, passiveOpt);

    var downEvt = window.PointerEvent ? "pointerdown" : "mousedown";
    document.addEventListener(
      downEvt,
      function (ev) {
        if (reduced) return;
        if (ev.button && ev.button !== 0) return;
        var tgt = ev.target;
        if (closestEl(tgt, "input, textarea, select, option, [contenteditable='true']")) return;
        var hit = closestEl(tgt, "button, a, .tw-card-motion, .product-card, [role='tab'], .tw-zeiss-btn");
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
          setTimeout(scanAndEnhance, 60);
        }
        var navLink = closestEl(ev.target, "a[href^='#dien-thoai'], a[href^='#so-sanh'], a[href^='#tin-tuc'], a[href^='#trang-chu']");
        if (navLink) fireBeam();
      },
      true
    );

    window.addEventListener("hashchange", function () {
      fireBeam();
      pulseRouteSection();
      setTimeout(scanAndEnhance, 90);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        document.documentElement.classList.add("tw-v2-tab-hidden");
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
