/* ==========================================================================
   WEB-TT — MOTION PACK V2 ENGINE (ES5 / SAFARI iOS 12 SAFE, ZERO-LAG)
   - Không mousemove, không ripple DOM, không forced reflow (offsetWidth)
   - Bỏ qua route beam trên thiết bị cảm ứng / mobile
   - Giữ bóng mềm <header> khi cuộn (không backdrop-filter), gạch chân h2, Zeiss Pro
   ========================================================================== */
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

  function closestEl(el, sel) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      var fn = cur.matches || cur.webkitMatchesSelector || cur.msMatchesSelector;
      if (fn) {
        try { if (fn.call(cur, sel)) return cur; } catch (e) {}
      }
      cur = cur.parentElement;
    }
    return null;
  }

  var routeBeam = null;
  var headerEl = null;
  var scrollTick = false;
  var headingLines = [];
  var headingIO = null;

  function ensureBeam() {
    if (reduced || !finePointer || !document.body) return;
    routeBeam = document.getElementById("tw-v2-route-beam");
    if (!routeBeam) {
      routeBeam = document.createElement("div");
      routeBeam.id = "tw-v2-route-beam";
      routeBeam.setAttribute("aria-hidden", "true");
      document.body.appendChild(routeBeam);
    }
  }

  function fireBeam() {
    if (reduced || !finePointer || !routeBeam) return;
    routeBeam.classList.remove("is-firing");
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    raf(function () {
      routeBeam.classList.add("is-firing");
    });
  }

  function updateHeaderState() {
    if (!headerEl) headerEl = document.querySelector("header");
    if (!headerEl) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > 24) headerEl.classList.add("tw-v2-header-scrolled");
    else headerEl.classList.remove("tw-v2-header-scrolled");
  }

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
    if (!headingLines.length) return;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var reads = [];
    var i;
    for (i = 0; i < headingLines.length; i++) {
      var line = headingLines[i];
      if (!line || !line.parentNode || line.classList.contains("is-drawn")) {
        reads.push({ remove: true });
        continue;
      }
      reads.push({ remove: false, el: line, show: line.getBoundingClientRect().top <= vh + 24 });
    }
    for (i = reads.length - 1; i >= 0; i--) {
      if (reads[i].remove) headingLines.splice(i, 1);
      else if (reads[i].show) {
        reads[i].el.classList.add("is-drawn");
        if (headingIO) headingIO.unobserve(reads[i].el);
        headingLines.splice(i, 1);
      }
    }
  }

  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    raf(function () {
      scrollTick = false;
      updateHeaderState();
      flushHeadingLines();
    });
  }

  function enhanceMinimal() {
    var zBoxes = document.querySelectorAll(".tw-zeiss-box");
    for (var z = 0; z < zBoxes.length; z++) {
      zBoxes[z].classList.add("tw-v2-zeiss-box");
      var zLogo = zBoxes[z].querySelector("img[src*='Zeiss'], img[alt*='Zeiss']");
      if (zLogo) zLogo.classList.add("tw-v2-zeiss-logo");
    }

    if (!reduced) {
      var h2s = document.querySelectorAll("main section h2, main > h2");
      var newH2s = [];
      for (var h = 0; h < h2s.length; h++) {
        var h2 = h2s[h];
        if (h2.getAttribute("data-tw-v2-h2") === "1") continue;
        if (closestEl(h2, "header, footer, #tw-auth-backdrop, #tw-banner-container, #tw-dd-mega, [role='dialog'], .modal, .product-card")) continue;
        if (h2.querySelector(".tw-v2-h-line")) continue;
        var hr = h2.getBoundingClientRect();
        if (hr.height > 120) continue;
        var isCenter = window.getComputedStyle && window.getComputedStyle(h2).textAlign === "center";
        newH2s.push({ el: h2, isCenter: isCenter });
      }
      for (var j = 0; j < newH2s.length; j++) {
        var item = newH2s[j];
        item.el.setAttribute("data-tw-v2-h2", "1");
        var line = document.createElement("span");
        line.className = item.isCenter ? "tw-v2-h-line is-center" : "tw-v2-h-line";
        line.setAttribute("aria-hidden", "true");
        item.el.appendChild(line);
        headingLines.push(line);
        if (headingIO) headingIO.observe(line);
        else line.classList.add("is-drawn");
      }
    }

    flushHeadingLines();
  }

  function boot() {
    ensureBeam();
    updateHeaderState();
    enhanceMinimal();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", function () {
      fireBeam();
      setTimeout(enhanceMinimal, 120);
    });

    setTimeout(flushHeadingLines, 700);
    setTimeout(flushHeadingLines, 1400);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
