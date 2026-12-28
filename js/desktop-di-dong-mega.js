/* ==========================================================================
   WEB-TT — DESKTOP "DI ĐỘNG" MEGA-MENU (VIVO.COM/EN/ORIGINOS STYLE)
   Chỉ chạy trên Desktop >= 1024px; giữ nguyên popup 14 hãng trên mobile < 1024px
   Dữ liệu thật 100% từ Supabase / data/products.json (ưu tiên flagship 2026)
   ========================================================================== */
(function () {
  "use strict";
  if (window.__TW_DD_MEGA_INIT__) return;
  window.__TW_DD_MEGA_INIT__ = true;

  var mqDesktop = window.matchMedia ? window.matchMedia("(min-width: 1024px)") : null;
  var OPEN_DELAY = 70;
  var CLOSE_DELAY = 180;
  var MAX_ITEMS = 12;

  var PREFERRED_BRANDS = [
    "iPhone", "Samsung", "Vivo", "Xiaomi", "OPPO", "Huawei",
    "Sony", "Google", "OnePlus", "Honor", "Realme", "REDMAGIC",
    "ROG Phone", "Motorola"
  ];

  var SVG_GRID = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></svg>';
  var SVG_COMPARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/></svg>';
  var SVG_PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  var SVG_NEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  var FALLBACK_SVG = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">' +
    '<rect x="34" y="14" width="52" height="92" rx="10" stroke="#94a3b8" stroke-width="3" fill="#e2e8f0"/>' +
    '<circle cx="60" cy="96" r="3" fill="#94a3b8"/></svg>'
  );

  var triggerEl = null;
  var backdropEl = null;
  var panelEl = null;
  var trackEl = null;
  var prevBtn = null;
  var nextBtn = null;
  var openTimer = null;
  var closeTimer = null;
  var settleTimer = null;
  var isOpen = false;
  var catalogPromise = null;
  var rendered = false;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isDesktop() {
    return mqDesktop ? mqDesktop.matches : window.innerWidth >= 1024;
  }

  function syncHeaderH() {
    var hdr = document.querySelector("header");
    var h = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
    if (!h || h < 32 || h > 160) h = 69;
    document.documentElement.style.setProperty("--tw-header-h", h + "px");
  }

  function isModel2026(p) {
    if (!p || typeof p !== "object") return false;
    return p.isNew2026 === true ||
      Number(p.releaseYear) === 2026 ||
      /^2026/.test(String(p.releaseDate || "")) ||
      /2026/.test(String(p.badge || "")) ||
      !!(p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026));
  }

  function normBrand(raw) {
    var b = String(raw || "").trim().toLowerCase();
    if (b === "apple" || b === "iphone") return "iPhone";
    if (b === "samsung") return "Samsung";
    if (b === "vivo" || b === "iqoo") return "Vivo";
    if (b === "xiaomi" || b === "redmi" || b === "poco") return "Xiaomi";
    if (b === "oppo") return "OPPO";
    if (b === "huawei") return "Huawei";
    if (b === "sony" || b === "xperia") return "Sony";
    if (b === "google" || b === "pixel" || b === "google pixel") return "Google";
    if (b === "oneplus" || b === "one plus") return "OnePlus";
    if (b === "honor") return "Honor";
    if (b === "realme") return "Realme";
    if (b === "redmagic" || b === "nubia redmagic") return "REDMAGIC";
    if (b === "rog phone" || b === "rog" || b === "asus") return "ROG Phone";
    if (b === "motorola" || b === "moto") return "Motorola";
    return String(raw || "").trim();
  }

  function getMinPrice(p) {
    if (!p) return 0;
    if (Array.isArray(p.variants) && p.variants.length) {
      var best = 0;
      for (var i = 0; i < p.variants.length; i++) {
        var pr = Number(p.variants[i] && p.variants[i].price);
        if (isFinite(pr) && pr > 100000 && (!best || pr < best)) best = pr;
      }
      if (best) return best;
    }
    var single = Number(p.price || 0);
    return isFinite(single) && single > 100000 ? single : 0;
  }

  function pickFeatured(list) {
    var active = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p || p.hidden === true || p.is_legacy === true) continue;
      if (!p.image || !String(p.image).trim()) continue;
      active.push(p);
    }

    var sorted = active.slice().sort(function (a, b) {
      var nA = isModel2026(a) ? 1 : 0;
      var nB = isModel2026(b) ? 1 : 0;
      if (nA !== nB) return nB - nA;
      var dCmp = String(b.releaseDate || "").localeCompare(String(a.releaseDate || ""));
      if (dCmp !== 0) return dCmp;
      return getMinPrice(b) - getMinPrice(a);
    });

    var picked = [];
    var usedIds = {};
    var iBrand, j, item;

    /* Ưu tiên mỗi hãng nổi bật 1 flagship mới nhất cho đa dạng */
    for (iBrand = 0; iBrand < PREFERRED_BRANDS.length && picked.length < MAX_ITEMS; iBrand++) {
      var targetBrand = PREFERRED_BRANDS[iBrand];
      for (j = 0; j < sorted.length; j++) {
        item = sorted[j];
        var key = String(item.id || item.slug || "");
        if (usedIds[key]) continue;
        if (normBrand(item.brand) === targetBrand) {
          usedIds[key] = true;
          picked.push(item);
          break;
        }
      }
    }

    /* Nếu chưa đủ 12 thì bù thêm flagship 2026 còn lại */
    for (j = 0; j < sorted.length && picked.length < MAX_ITEMS; j++) {
      item = sorted[j];
      var id2 = String(item.id || item.slug || "");
      if (usedIds[id2]) continue;
      usedIds[id2] = true;
      picked.push(item);
    }

    return picked;
  }

  function loadCatalog() {
    if (catalogPromise) return catalogPromise;
    catalogPromise = (function () {
      var isLocal = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || "");
      function fetchJson() {
        return fetch("data/products.json", { cache: "no-cache" })
          .then(function (r) { return r.ok ? r.json() : []; })
          .then(function (d) { return Array.isArray(d) ? d : (d.products || d.items || []); })
          .catch(function () { return []; });
      }
      if (isLocal) return fetchJson();
      var sb = window.ThanhWindSupabase;
      if (sb && typeof sb.isConfigured === "function" && sb.isConfigured() && typeof sb.fetchPublishedProducts === "function") {
        return sb.fetchPublishedProducts()
          .then(function (rows) { return Array.isArray(rows) && rows.length ? rows : fetchJson(); })
          .catch(fetchJson);
      }
      return fetchJson();
    })();
    return catalogPromise;
  }

  function updateArrows() {
    if (!trackEl || !prevBtn || !nextBtn) return;
    var maxScroll = Math.max(0, trackEl.scrollWidth - trackEl.clientWidth - 2);
    if (maxScroll <= 4) {
      prevBtn.classList.add("is-disabled");
      nextBtn.classList.add("is-disabled");
      return;
    }
    prevBtn.classList.toggle("is-disabled", trackEl.scrollLeft <= 4);
    nextBtn.classList.toggle("is-disabled", trackEl.scrollLeft >= maxScroll);
  }

  function renderCards(items) {
    if (!trackEl) return;
    rendered = true;
    trackEl.innerHTML = items.map(function (p, i) {
      var slug = String(p.slug || p.id || "");
      var href = "#dien-thoai/" + encodeURIComponent(slug);
      var imgSrc = encodeURI(String(p.image || ""));
      var isNew = isModel2026(p);
      var delay = Math.min(i * 48, 280);
      return '<a class="tw-dd-card" href="' + esc(href) + '" style="--tw-dd-delay:' + delay + 'ms">'
        + '<div class="tw-dd-img-box tw-img-shine">'
        + '<img class="tw-dd-img" src="' + esc(imgSrc) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" '
        + 'onerror="this.onerror=null;this.src=\'' + FALLBACK_SVG + '\';" />'
        + '</div>'
        + '<div class="tw-dd-meta">'
        + '<span class="tw-dd-name">' + esc(p.name) + '</span>'
        + (isNew ? '<span class="tw-dd-badge">Mới</span>' : '')
        + '</div>'
        + '</a>';
    }).join("");
    setTimeout(updateArrows, 60);
  }

  function buildDom() {
    if (panelEl) return;

    backdropEl = document.createElement("div");
    backdropEl.className = "tw-dd-backdrop";
    backdropEl.setAttribute("aria-hidden", "true");

    panelEl = document.createElement("div");
    panelEl.id = "tw-dd-mega";
    panelEl.className = "tw-dd-mega";
    panelEl.setAttribute("role", "region");
    panelEl.setAttribute("aria-label", "Sản phẩm di động nổi bật");
    panelEl.setAttribute("aria-hidden", "true");
    panelEl.innerHTML =
      '<div class="tw-dd-inner">'
      + '  <div class="tw-dd-strip-wrap">'
      + '    <button type="button" class="tw-dd-arrow prev is-disabled" aria-label="Xem trước">' + SVG_PREV + '</button>'
      + '    <div class="tw-dd-track" id="tw-dd-track"></div>'
      + '    <button type="button" class="tw-dd-arrow next is-disabled" aria-label="Xem tiếp">' + SVG_NEXT + '</button>'
      + '  </div>'
      + '  <div class="tw-dd-footer">'
      + '    <a class="tw-dd-footer-link" href="#dien-thoai">' + SVG_GRID + '<span>Tất cả điện thoại</span></a>'
      + '    <span class="tw-dd-divider" aria-hidden="true"></span>'
      + '    <a class="tw-dd-footer-link" href="#so-sanh">' + SVG_COMPARE + '<span>So sánh</span></a>'
      + '  </div>'
      + '</div>';

    document.body.appendChild(backdropEl);
    document.body.appendChild(panelEl);

    trackEl = panelEl.querySelector("#tw-dd-track");
    prevBtn = panelEl.querySelector(".tw-dd-arrow.prev");
    nextBtn = panelEl.querySelector(".tw-dd-arrow.next");

    prevBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var step = Math.max(360, Math.round(trackEl.clientWidth * 0.72));
      trackEl.scrollBy({ left: -step, behavior: "smooth" });
    });

    nextBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var step = Math.max(360, Math.round(trackEl.clientWidth * 0.72));
      trackEl.scrollBy({ left: step, behavior: "smooth" });
    });

    trackEl.addEventListener("scroll", updateArrows, { passive: true });

    panelEl.addEventListener("mouseenter", cancelClose);
    panelEl.addEventListener("mouseleave", scheduleClose);
    backdropEl.addEventListener("click", closeNow);

    panelEl.addEventListener("click", function (e) {
      var link = e.target.closest("a[href]");
      if (link) {
        closeNow();
      }
    });
  }

  function findTrigger() {
    var hdr = document.querySelector("header");
    if (!hdr) return null;
    var el = hdr.querySelector("[data-tw-ax-mobile-trigger], [data-tw-dd-trigger]");
    if (el) return el;
    var links = hdr.querySelectorAll("a, button");
    for (var i = 0; i < links.length; i++) {
      var txt = (links[i].textContent || "").replace(/\s+/g, " ").trim();
      if (/^(di\s*động|điện\s*thoại)$/i.test(txt)) return links[i];
    }
    return null;
  }

  function cancelOpen() {
    if (openTimer) { clearTimeout(openTimer); openTimer = null; }
  }

  function cancelClose() {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
  }

  function openNow() {
    if (!isDesktop()) return;
    if (document.querySelector("#tw-auth-backdrop.is-open, .tw-mi-search-overlay.is-open, [role='dialog'].open")) return;

    cancelClose();
    syncHeaderH();
    buildDom();

    if (!rendered) {
      loadCatalog().then(function (list) {
        renderCards(pickFeatured(list));
      });
    } else if (trackEl) {
      trackEl.scrollLeft = 0;
      updateArrows();
    }

    if (isOpen) return;
    isOpen = true;

    panelEl.classList.remove("is-settled");
    panelEl.classList.add("is-open");
    panelEl.setAttribute("aria-hidden", "false");
    backdropEl.classList.add("is-open");
    if (triggerEl) triggerEl.classList.add("is-dd-open");

    if (settleTimer) clearTimeout(settleTimer);
    settleTimer = setTimeout(function () {
      if (isOpen && panelEl) panelEl.classList.add("is-settled");
      updateArrows();
    }, 640);
  }

  function scheduleOpen() {
    if (!isDesktop()) return;
    cancelClose();
    if (isOpen) return;
    cancelOpen();
    openTimer = setTimeout(openNow, OPEN_DELAY);
  }

  function closeNow() {
    cancelOpen();
    cancelClose();
    if (settleTimer) { clearTimeout(settleTimer); settleTimer = null; }
    if (!panelEl) return;
    isOpen = false;
    panelEl.classList.remove("is-open", "is-settled");
    panelEl.setAttribute("aria-hidden", "true");
    if (backdropEl) backdropEl.classList.remove("is-open");
    if (triggerEl) triggerEl.classList.remove("is-dd-open");
  }

  function scheduleClose() {
    cancelOpen();
    cancelClose();
    closeTimer = setTimeout(closeNow, CLOSE_DELAY);
  }

  function bindTrigger() {
    triggerEl = findTrigger();
    if (!triggerEl || triggerEl.getAttribute("data-tw-dd-bound") === "1") return;
    triggerEl.setAttribute("data-tw-dd-bound", "1");
    triggerEl.setAttribute("data-tw-dd-trigger", "1");

    triggerEl.addEventListener("mouseenter", scheduleOpen);
    triggerEl.addEventListener("mouseleave", scheduleClose);
    triggerEl.addEventListener("focus", function () {
      if (isDesktop()) scheduleOpen();
    });
    triggerEl.addEventListener("click", function () {
      closeNow();
    });
  }

  function init() {
    /* Không khởi tạo mega-menu PC trên thiết bị cảm ứng / mobile (tránh tốn tài nguyên & listener) */
    var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    syncHeaderH();
    bindTrigger();
    setTimeout(bindTrigger, 250);
    setTimeout(bindTrigger, 900);

    /* Nạp sẵn dữ liệu nền nhẹ khi desktop rảnh */
    if (isDesktop()) {
      setTimeout(function () {
        loadCatalog().then(function (list) {
          buildDom();
          if (!rendered) renderCards(pickFeatured(list));
        });
      }, 900);
    }

    window.addEventListener("resize", function () {
      syncHeaderH();
      if (!isDesktop() && isOpen) closeNow();
      else if (isOpen) updateArrows();
    }, { passive: true });

    window.addEventListener("hashchange", closeNow);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) closeNow();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
