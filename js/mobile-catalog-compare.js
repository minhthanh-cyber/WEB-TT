/* ==========================================================================
   WEB-TT — POPUP "DI ĐỘNG" (XIAOMI ACCORDION) & "SO SÁNH" (OPPO MINIMAL)
   Module: js/mobile-catalog-compare.js
   - 14 hãng đầy đủ, series filter chips, vuốt ngang scroll-snap, capsule
   - Giao diện So Sánh & bộ chọn 3 cấp chevron kiểu OPPO + #so-sanh?a=&b=
   ========================================================================== */
(function initThanhWindCatalogCompare() {
  "use strict";
  if (window.ThanhWindCatalogCompare) return;

  var STORAGE_KEY = "tw_compare_pair_v1";
  var BRAND_ORDER = [
    "Apple", "Samsung", "Xiaomi", "OPPO", "vivo", "Realme",
    "Honor", "OnePlus", "Google", "ROG Phone", "Motorola", "Sony", "REDMAGIC", "Huawei"
  ];
  var BRAND_LABELS = {
    Apple: "iPhone", Samsung: "Samsung", Xiaomi: "Xiaomi", OPPO: "OPPO",
    vivo: "vivo", Realme: "Realme", Honor: "Honor", OnePlus: "OnePlus",
    Google: "Google Pixel", "ROG Phone": "ROG Phone", Motorola: "Motorola",
    Sony: "Sony", REDMAGIC: "REDMAGIC", Huawei: "Huawei"
  };
  var BRAND_LOGOS = {
    Apple: "assets/brands/apple-iphone.png",
    Samsung: "assets/brands/samsung.png",
    Xiaomi: "assets/brands/xiaomi.png",
    OPPO: "assets/brands/oppo.png",
    vivo: "assets/brands/vivo.png",
    Realme: "assets/brands/realme.jpg",
    Honor: "assets/brands/honor.png",
    OnePlus: "assets/brands/one-plus.jpg",
    Google: "assets/brands/google-pixel.webp",
    "ROG Phone": "assets/brands/rogphone.jpg",
    Motorola: "assets/brands/motorola.png",
    Sony: "assets/brands/sony.webp",
    REDMAGIC: "assets/brands/redmagic.webp",
    Huawei: "assets/brands/huawei.png"
  };

  var FALLBACK_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">' +
    '<rect width="120" height="120" rx="16" fill="#f5f7fa"/>' +
    '<rect x="38" y="18" width="44" height="84" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
    '<circle cx="60" cy="27" r="2.2" fill="#64748b"/>' +
    '</svg>'
  );

  var SVG_BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';
  var SVG_CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  var SVG_CHEV_D = '<svg class="tw-ox-sec-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  var SVG_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var SVG_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  var SVG_COMPARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>';
  var SVG_SWAP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>';
  var SVG_GRID = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';

  var catalog = [];
  var catalogLoaded = false;
  var loadPromise = null;

  // State cho popup "Di động"
  var openBrands = { Apple: true };
  var selectedSeriesByBrand = {};
  var catSearch = "";

  // State cho "So Sánh" + bộ chọn 3 cấp kiểu OPPO
  var comparePair = [null, null];
  var diffOnly = false;
  var pickerOpen = false;
  var pickerSlot = 0;
  var pickerBrand = null; // null = level 1 (14 hãng), string = level 2 (series của hãng)
  var pickerSeries = null; // null = level 2, string = level 3 (lưới máy trong series)
  var pickerSearch = "";

  var toastTimer = null;
  var catSheetEl = null;
  var cmpSheetEl = null;
  var comparePageEl = null;
  var toastEl = null;
  var floatPillEl = null;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function normBrand(raw) {
    var b = String(raw || "").trim().toLowerCase();
    if (!b) return "";
    if (b === "apple" || b === "iphone") return "Apple";
    if (b === "samsung") return "Samsung";
    if (b === "xiaomi" || b === "redmi" || b === "poco") return "Xiaomi";
    if (b === "oppo") return "OPPO";
    if (b === "vivo") return "vivo";
    if (b === "realme") return "Realme";
    if (b === "honor") return "Honor";
    if (b === "oneplus" || b === "one plus" || b === "one-plus") return "OnePlus";
    if (b === "google" || b === "pixel" || b === "google pixel" || b === "google-pixel") return "Google";
    if (b === "rog phone" || b === "rogphone" || b === "rog" || b === "asus") return "ROG Phone";
    if (b === "motorola" || b === "moto") return "Motorola";
    if (b === "sony" || b === "xperia") return "Sony";
    if (b === "redmagic" || b === "red magic" || b === "nubia redmagic" || b === "nubia") return "REDMAGIC";
    if (b === "huawei" || b === "mate" || b === "pura") return "Huawei";
    return "";
  }

  function normText(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0111/g, "d").trim();
  }

  function getLogoSrc() {
    var imgs = document.querySelectorAll("header .tw-ax-left img, header img");
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute("src") || "";
      if (src && !/noel|giangsinh|santa|brands\//i.test(src)) return src;
    }
    return "assets/images/logo.png";
  }

  function readSavedPair() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(raw)) comparePair = [raw[0] || null, raw[1] || null];
    } catch (_) {}
  }
  function savePair() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(comparePair)); } catch (_) {}
  }
  function pairCount() {
    return (comparePair[0] ? 1 : 0) + (comparePair[1] ? 1 : 0);
  }
  function findProductById(id) {
    if (!id) return null;
    for (var i = 0; i < catalog.length; i++) if (catalog[i].id === id) return catalog[i];
    return null;
  }
  function getProductImage(p) {
    if (!p) return FALLBACK_SVG;
    if (p.image && String(p.image).trim()) return String(p.image).trim();
    if (Array.isArray(p.colors)) {
      for (var i = 0; i < p.colors.length; i++) if (p.colors[i] && p.colors[i].image) return String(p.colors[i].image).trim();
    }
    return FALLBACK_SVG;
  }
  function getMinPriceVariant(p) {
    if (!p || !Array.isArray(p.variants) || !p.variants.length) return { price: null, oldPrice: null, discount: "" };
    var best = null;
    for (var i = 0; i < p.variants.length; i++) {
      var v = p.variants[i];
      var n = Number(v && v.price);
      if (Number.isFinite(n) && n > 100000) {
        if (!best || n < Number(best.price)) best = v;
      }
    }
    return best || p.variants[0] || { price: null, oldPrice: null, discount: "" };
  }
  function formatVnd(n) {
    var num = Number(n);
    if (!Number.isFinite(num) || num <= 0) return "Giá liên hệ";
    return num.toLocaleString("vi-VN") + "₫";
  }
  function isNew2026(p) {
    return Boolean(
      p && (
        p.isNew2026 === true ||
        Number(p.releaseYear) === 2026 ||
        /^2026/.test(String(p.releaseDate || "")) ||
        /2026/.test(String(p.badge || "")) ||
        (p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026))
      )
    );
  }
  function cleanSpecVal(v) {
    var s = String(v == null ? "" : v).trim();
    if (!s || /^đang cập nhật!?$/i.test(s) || /^updating!?$/i.test(s)) return "";
    return s;
  }

  function ensureCatalog() {
    if (catalogLoaded && catalog.length) return Promise.resolve(catalog);
    if (loadPromise) return loadPromise;
    loadPromise = (async function () {
      var raw = null;
      var isLocal = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || "") &&
        new URLSearchParams(window.location.search).get("source") !== "supabase";

      if (isLocal) {
        try {
          var lr = await fetch("data/products.json?v=" + Date.now(), { cache: "no-store" });
          if (lr.ok) raw = await lr.json();
        } catch (_) {}
      }
      if (!Array.isArray(raw) || !raw.length) {
        try {
          var sb = window.ThanhWindSupabase;
          if (sb && sb.isConfigured && sb.isConfigured() && sb.fetchPublishedProducts) raw = await sb.fetchPublishedProducts();
        } catch (_) {}
      }
      if (!Array.isArray(raw) || !raw.length) {
        try {
          var fr = await fetch("data/products.json?v=" + Date.now());
          if (fr.ok) raw = await fr.json();
        } catch (_) {}
      }
      catalog = Array.isArray(raw)
        ? raw.filter(function (p) { return p && p.id && normBrand(p.brand) && p.hidden !== true && p.is_legacy !== true && p.is_published !== false; })
        : [];
      catalogLoaded = true;
      comparePair = comparePair.map(function (id) { return findProductById(id) ? id : null; });
      savePair();
      syncBadges();
      return catalog;
    })();
    return loadPromise;
  }

  function getSeriesName(p) {
    var b = normBrand(p.brand);
    var n = String(p.name || "");
    var s = String(p.series || "").trim();

    if (b === "Xiaomi") {
      if (/\bpoco\b/i.test(n) || /poco/i.test(s)) return "POCO";
      if (/\bredmi\b/i.test(n) || /redmi/i.test(s)) return "REDMI Series";
      return "Xiaomi Series";
    }
    if (b === "OPPO") {
      if (/\bfind\s+n/i.test(n)) return "Find N Series";
      if (/\bfind\s+x/i.test(n)) return "Find X Series";
      if (/\breno/i.test(n)) return "Reno Series";
      return "A Series";
    }
    if (b === "Huawei") {
      if (s === "RS / Ultimate" || /rs\s+ultimate|ultimate\s+design|extraordinary/i.test(n)) return "RS / Ultimate";
      if (s === "Mate X" || /\bmate\s+x\d|\bmate\s+xt/i.test(n)) return "Mate X";
      if (s === "Pura X" || /\bpura\s+x\b/i.test(n)) return "Pura X";
      if (s === "Pura" || /\bpura\s+\d/i.test(n)) return "Pura Series";
      if (s === "Enjoy" || /enjoy/i.test(n)) return "Enjoy Series";
      return "Mate Series";
    }
    if (b === "Sony") {
      if (s === "Xperia 1" || /xperia\s+1(\b|\s+(ii|iii|iv|v|vi|vii|viii))/i.test(n)) return "Xperia 1";
      if (s === "Xperia 5" || /xperia\s+5(\b|\s+(ii|iii|iv|v))/i.test(n)) return "Xperia 5";
      if (s === "Xperia 10" || /xperia\s+10(\b|\s+(ii|iii|iv|v))/i.test(n)) return "Xperia 10";
      if (s === "Xperia PRO" || /xperia\s+pro/i.test(n)) return "Xperia PRO";
      return "Xperia XZ / Z / Khác";
    }
    if (b === "vivo") {
      if (s === "X Fold" || /x\s*fold/i.test(n)) return "X Fold";
      if (s === "iQOO" || /iqoo/i.test(n)) return "iQOO";
      if (s === "Vivo X" || /\bvivo\s+x\d/i.test(n)) return "Vivo X";
      if (s === "Vivo V" || /\bvivo\s+v\d/i.test(n)) return "Vivo V";
      if (s === "Vivo Y" || /\bvivo\s+y\d/i.test(n)) return "Vivo Y";
      if (s === "Vivo S" || /\bvivo\s+s\d/i.test(n)) return "Vivo S";
      if (s === "Vivo T" || /\bvivo\s+t\d/i.test(n)) return "Vivo T";
      return "Khác";
    }
    if (b === "Samsung") {
      if (/\bz\s*(fold|flip)/i.test(n)) return "Galaxy Z Series";
      if (/\bgalaxy\s+s\d/i.test(n)) return "Galaxy S Series";
      if (/\bgalaxy\s+a\d/i.test(n)) return "Galaxy A Series";
      if (/\bgalaxy\s+m\d/i.test(n)) return "Galaxy M Series";
      return s || "Samsung Series";
    }
    return s || (BRAND_LABELS[b] || b);
  }

  function getActiveBrands() {
    var counts = {};
    catalog.forEach(function (p) {
      var b = normBrand(p.brand);
      if (b) counts[b] = (counts[b] || 0) + 1;
    });
    return BRAND_ORDER.filter(function (b) { return counts[b] > 0; }).map(function (b) {
      return { brand: b, label: BRAND_LABELS[b] || b, count: counts[b], logo: BRAND_LOGOS[b] || "" };
    });
  }

  function getBrandSeriesList(brand) {
    var items = catalog.filter(function (p) { return normBrand(p.brand) === brand; });
    var map = {}, order = [];
    items.forEach(function (p) {
      var s = getSeriesName(p);
      if (!map[s]) { map[s] = []; order.push(s); }
      map[s].push(p);
    });
    return order.map(function (s) { return { name: s, items: map[s] }; });
  }

  function showToast(text, actionLabel, onAction) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "tw-cc-toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = "<span>" + esc(text) + "</span>" +
      (actionLabel ? '<button type="button" class="tw-cc-toast-btn">' + esc(actionLabel) + "</button>" : "");
    var btn = toastEl.querySelector(".tw-cc-toast-btn");
    if (btn && onAction) btn.addEventListener("click", function () { hideToast(); onAction(); });
    toastEl.classList.add("is-open");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3200);
  }
  function hideToast() {
    if (toastEl) toastEl.classList.remove("is-open");
  }

  function syncLockState() {
    var catOpen = catSheetEl && catSheetEl.classList.contains("is-open");
    var cmpOpen = cmpSheetEl && cmpSheetEl.classList.contains("is-open");
    var drw = document.getElementById("tw-mi-drawer");
    var drwOpen = drw && drw.classList.contains("is-open");
    var locked = Boolean(catOpen || cmpOpen || drwOpen);
    document.documentElement.classList.toggle("tw-cc-locked", locked);
    document.body.classList.toggle("tw-cc-locked", locked);
  }

  function syncBadges() {
    var cnt = pairCount();
    var drawerBadge = document.getElementById("tw-mi-drawer-compare-badge");
    if (drawerBadge) {
      drawerBadge.textContent = cnt + "/2";
      drawerBadge.classList.toggle("is-empty", cnt === 0);
    }
    var catCmpBtn = document.getElementById("tw-ox-cat-btn-cmp");
    if (catCmpBtn) catCmpBtn.textContent = cnt > 0 ? "So Sánh (" + cnt + "/2)" : "So Sánh";

    if (!floatPillEl) {
      floatPillEl = document.createElement("button");
      floatPillEl.type = "button";
      floatPillEl.id = "tw-cc-float-pill";
      floatPillEl.innerHTML = SVG_COMPARE + '<span>So Sánh (<b id="tw-cc-float-cnt">0/2</b>)</span>';
      floatPillEl.addEventListener("click", function () {
        if (window.innerWidth <= 900) openCompareSheet();
        else navigateToCompareRoute();
      });
      document.body.appendChild(floatPillEl);
    }
    var fc = document.getElementById("tw-cc-float-cnt");
    if (fc) fc.textContent = cnt + "/2";
    var onCmpRoute = /^#so-sanh/i.test(window.location.hash || "");
    var anySheet = (catSheetEl && catSheetEl.classList.contains("is-open")) || (cmpSheetEl && cmpSheetEl.classList.contains("is-open"));
    floatPillEl.classList.toggle("is-visible", cnt > 0 && !onCmpRoute && !anySheet);
  }

  function closeAllOverlays() {
    if (catSheetEl) { catSheetEl.classList.remove("is-open"); catSheetEl.setAttribute("aria-hidden", "true"); }
    if (cmpSheetEl) { cmpSheetEl.classList.remove("is-open"); cmpSheetEl.setAttribute("aria-hidden", "true"); }
    var d = document.getElementById("tw-mi-drawer");
    if (d) { d.classList.remove("is-open"); d.setAttribute("aria-hidden", "true"); }
    document.documentElement.classList.remove("tw-mi-drawer-open");
    document.body.classList.remove("tw-mi-drawer-open");
    syncLockState();
    syncBadges();
  }

  function navigateToProduct(id) {
    closeAllOverlays();
    window.location.hash = "#dien-thoai/" + encodeURIComponent(id);
  }

  function navigateToBrandFilter(brand) {
    closeAllOverlays();
    window.location.hash = "#dien-thoai";
    setTimeout(function () {
      var btn = document.querySelector('#brand-filters .brand-btn[data-brand="' + brand + '"]');
      if (btn) btn.click();
      else {
        var mt = document.getElementById("brand-more-toggle");
        if (mt) {
          mt.click();
          setTimeout(function () {
            var opt = document.querySelector('.tw-more-brand-option[data-more-brand="' + brand + '"]');
            if (opt) opt.click();
          }, 80);
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 120);
  }

  function navigateToCompareRoute() {
    var parts = [];
    if (comparePair[0]) parts.push("a=" + encodeURIComponent(comparePair[0]));
    if (comparePair[1]) parts.push("b=" + encodeURIComponent(comparePair[1]));
    closeAllOverlays();
    window.location.hash = "#so-sanh" + (parts.length ? "?" + parts.join("&") : "");
  }

  function pinProduct(id) {
    var p = findProductById(id);
    if (!p) return;
    var idx = comparePair.indexOf(id);
    if (idx !== -1) {
      comparePair[idx] = null;
      savePair(); syncBadges(); renderCatalogContent(); rerenderActiveCompare();
      showToast("Đã gỡ " + p.name + " khỏi So Sánh");
      return;
    }
    if (!comparePair[0]) comparePair[0] = id;
    else if (!comparePair[1]) comparePair[1] = id;
    else comparePair[1] = id;
    savePair(); syncBadges(); renderCatalogContent(); rerenderActiveCompare();
    showToast("Đã chọn So Sánh (" + pairCount() + "/2)", "Mở ngay", function () {
      if (window.innerWidth <= 900) openCompareSheet();
      else navigateToCompareRoute();
    });
  }

  // ------------------------------------------------------------------------
  // 1. POPUP "DI ĐỘNG" (XIAOMI 14-BRAND ACCORDION + OPPO BOTTOM BAR)
  // ------------------------------------------------------------------------
  function ensureCatSheet() {
    if (catSheetEl) return;
    catSheetEl = document.createElement("aside");
    catSheetEl.id = "tw-cc-sheet";
    catSheetEl.setAttribute("role", "dialog");
    catSheetEl.setAttribute("aria-modal", "true");
    catSheetEl.setAttribute("aria-label", "Di động");
    catSheetEl.setAttribute("aria-hidden", "true");
    catSheetEl.innerHTML =
      '<div class="tw-ox-header">' +
      '  <div class="tw-ox-header-row">' +
      '    <div class="tw-ox-header-left">' +
      '      <button type="button" class="tw-ox-icon-btn" id="tw-ox-cat-back" aria-label="Quay lại menu">' + SVG_BACK + '</button>' +
      '      <h2 class="tw-ox-title">Di động</h2>' +
      '    </div>' +
      '    <button type="button" class="tw-ox-icon-btn" id="tw-ox-cat-close" aria-label="Đóng">' + SVG_CLOSE + '</button>' +
      '  </div>' +
      '</div>' +
      '<div class="tw-ox-scroll" id="tw-ox-cat-scroll"></div>' +
      '<div class="tw-ox-bottom-bar">' +
      '  <button type="button" class="tw-ox-btn-gray" id="tw-ox-cat-btn-cmp">So Sánh</button>' +
      '  <button type="button" class="tw-ox-btn-outline" id="tw-ox-cat-btn-all">Tất cả điện thoại</button>' +
      '</div>';
    document.body.appendChild(catSheetEl);

    document.getElementById("tw-ox-cat-back").addEventListener("click", closeCatSheet);
    document.getElementById("tw-ox-cat-close").addEventListener("click", closeAllOverlays);
    document.getElementById("tw-ox-cat-btn-cmp").addEventListener("click", function () { openCompareSheet(); });
    document.getElementById("tw-ox-cat-btn-all").addEventListener("click", function () {
      closeAllOverlays();
      window.location.hash = "#dien-thoai";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function productStripCardHtml(p, showPin) {
    var isNew = isNew2026(p);
    var pinned = comparePair.indexOf(p.id) !== -1;
    return (
      '<div class="tw-ox-prod-card" data-ox-pid="' + esc(p.id) + '">' +
      '  <div class="tw-ox-prod-box">' +
      (isNew ? '<span class="tw-ox-badge-new">Mới</span>' : '') +
      (showPin
        ? '<button type="button" class="tw-ox-pin-btn' + (pinned ? " is-pinned" : "") + '" data-ox-pin="' + esc(p.id) + '" aria-label="Ghim So Sánh ' + esc(p.name) + '">' + SVG_COMPARE + '</button>'
        : '') +
      '    <img src="' + esc(getProductImage(p)) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'' + FALLBACK_SVG + '\';" />' +
      '  </div>' +
      '  <div class="tw-ox-prod-name">' + esc(p.name) + '</div>' +
      '</div>'
    );
  }

  function renderCatalogContent() {
    var scrollEl = document.getElementById("tw-ox-cat-scroll");
    if (!scrollEl) return;

    var brands = getActiveBrands();
    var q = normText(catSearch);
    var headHtml =
      '<div class="tw-ox-sec-head">' +
      '  <h3 class="tw-ox-sec-title"><span>Điện thoại</span>' + SVG_CHEV_D + '</h3>' +
      '  <span class="tw-ox-sec-meta">' + brands.length + ' hãng · ' + catalog.length + ' mẫu</span>' +
      '</div>' +
      '<div class="tw-ox-search-wrap">' +
      '  <span class="tw-ox-search-icon">' + SVG_SEARCH + '</span>' +
      '  <input type="search" id="tw-ox-cat-search" class="tw-ox-search-input" placeholder="Tìm tên máy hoặc hãng..." value="' + esc(catSearch) + '" />' +
      '  <button type="button" id="tw-ox-cat-clear" class="tw-ox-search-clear' + (catSearch ? " is-visible" : "") + '" aria-label="Xóa">×</button>' +
      '</div>';

    var bodyHtml = "";
    if (q) {
      var hits = catalog.filter(function (p) {
        return normText(p.name + " " + p.brand + " " + (BRAND_LABELS[normBrand(p.brand)] || "") + " " + (p.series || "")).indexOf(q) !== -1;
      });
      bodyHtml = hits.length
        ? '<div class="tw-ox-prod-grid is-search-grid">' + hits.slice(0, 60).map(function (p) { return productStripCardHtml(p, true); }).join("") + '</div>'
        : '<div style="padding:36px 12px;text-align:center;color:#6b7280;font-size:14px;">Không tìm thấy sản phẩm khớp "' + esc(catSearch) + '".</div>';
    } else {
      bodyHtml = brands.map(function (b) {
        var isOpen = Boolean(openBrands[b.brand]);
        var inner = "";
        if (isOpen) {
          var seriesList = getBrandSeriesList(b.brand);
          var activeSer = selectedSeriesByBrand[b.brand] || "ALL";
          if (activeSer !== "ALL" && !seriesList.some(function (s) { return s.name === activeSer; })) activeSer = "ALL";
          var allItems = catalog.filter(function (p) { return normBrand(p.brand) === b.brand; });
          var shownItems = activeSer === "ALL" ? allItems : (seriesList.find(function (s) { return s.name === activeSer; }) || { items: [] }).items;

          var seriesChipsHtml = seriesList.length >= 2
            ? '<div class="tw-ox-series-strip">' +
              '<button type="button" class="tw-ox-series-chip' + (activeSer === "ALL" ? " is-active" : "") + '" data-ox-ser-brand="' + esc(b.brand) + '" data-ox-ser="ALL">Tất cả</button>' +
              seriesList.map(function (s) {
                return '<button type="button" class="tw-ox-series-chip' + (activeSer === s.name ? " is-active" : "") + '" data-ox-ser-brand="' + esc(b.brand) + '" data-ox-ser="' + esc(s.name) + '">' + esc(s.name) + '</button>';
              }).join("") +
              '</div>'
            : "";

          inner =
            seriesChipsHtml +
            '<div class="tw-ox-card-strip">' + shownItems.map(function (p) { return productStripCardHtml(p, true); }).join("") + '</div>' +
            '<div class="tw-ox-capsule">' +
            '  <button type="button" class="tw-ox-capsule-btn" data-ox-all-brand="' + esc(b.brand) + '">' + SVG_GRID + '<span>Tất cả ' + esc(b.label) + '</span></button>' +
            '  <span class="tw-ox-capsule-sep"></span>' +
            '  <button type="button" class="tw-ox-capsule-btn" data-ox-cmp-brand="' + esc(b.brand) + '">' + SVG_COMPARE + '<span>So sánh ' + esc(b.label) + '</span></button>' +
            '</div>';
        }
        return (
          '<section class="tw-ox-brand-acc' + (isOpen ? " is-open" : "") + '" data-ox-brand="' + esc(b.brand) + '">' +
          '  <button type="button" class="tw-ox-acc-head" data-ox-toggle="' + esc(b.brand) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
          '    <span class="tw-ox-acc-left">' +
          '      <span class="tw-ox-acc-logo-box"><img src="' + b.logo + '" alt="' + esc(b.label) + '" loading="lazy" /></span>' +
          '      <span class="tw-ox-acc-name">' + esc(b.label) + '</span>' +
          '      <span class="tw-ox-acc-count">' + b.count + '</span>' +
          '    </span>' +
          '    <span class="tw-ox-acc-pm">' + (isOpen ? "−" : "+") + '</span>' +
          '  </button>' +
          '  <div class="tw-ox-acc-body">' + inner + '</div>' +
          '</section>'
        );
      }).join("");
    }

    var focused = document.activeElement && document.activeElement.id === "tw-ox-cat-search";
    var pos = focused ? document.activeElement.selectionStart : null;
    scrollEl.innerHTML = headHtml + bodyHtml;

    var inp = document.getElementById("tw-ox-cat-search");
    if (inp) {
      inp.addEventListener("input", function () { catSearch = inp.value; renderCatalogContent(); });
      if (focused) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (_) {} }
    }
    var clr = document.getElementById("tw-ox-cat-clear");
    if (clr) clr.addEventListener("click", function () { catSearch = ""; renderCatalogContent(); });

    scrollEl.querySelectorAll("[data-ox-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var br = btn.getAttribute("data-ox-toggle");
        openBrands[br] = !openBrands[br];
        renderCatalogContent();
      });
    });
    scrollEl.querySelectorAll("[data-ox-ser]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        selectedSeriesByBrand[chip.getAttribute("data-ox-ser-brand")] = chip.getAttribute("data-ox-ser");
        renderCatalogContent();
      });
    });
    scrollEl.querySelectorAll("[data-ox-pin]").forEach(function (btn) {
      btn.addEventListener("click", function (e) { e.stopPropagation(); pinProduct(btn.getAttribute("data-ox-pin")); });
    });
    scrollEl.querySelectorAll("[data-ox-pid]").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-ox-pin]")) return;
        navigateToProduct(card.getAttribute("data-ox-pid"));
      });
    });
    scrollEl.querySelectorAll("[data-ox-all-brand]").forEach(function (b) {
      b.addEventListener("click", function () { navigateToBrandFilter(b.getAttribute("data-ox-all-brand")); });
    });
    scrollEl.querySelectorAll("[data-ox-cmp-brand]").forEach(function (b) {
      b.addEventListener("click", function () {
        var br = b.getAttribute("data-ox-cmp-brand");
        openCompareSheet(br);
      });
    });
  }

  function openCatalog(mode) {
    if (mode === "compare") { openCompareSheet(); return; }
    ensureCatSheet();
    catSheetEl.classList.add("is-open");
    catSheetEl.setAttribute("aria-hidden", "false");
    syncLockState();
    syncBadges();
    ensureCatalog().then(function () {
      renderCatalogContent();
      syncBadges();
    });
  }
  function closeCatSheet() {
    if (!catSheetEl) return;
    catSheetEl.classList.remove("is-open");
    catSheetEl.setAttribute("aria-hidden", "true");
    syncLockState();
    syncBadges();
  }

  // ------------------------------------------------------------------------
  // 2. GIAO DIỆN "SO SÁNH" & BỘ CHỌN MÁY 3 CẤP CHEVRON KIỂU OPPO
  // ------------------------------------------------------------------------
  function parseFirstNum(str, rx) {
    var m = String(str || "").replace(/,/g, ".").match(rx);
    if (!m) return null;
    var n = Number(m[1]);
    return Number.isFinite(n) && n > 0 ? n : null;
  }
  function parseStorageGb(str) {
    var s = String(str || ""), best = null;
    for (var m of s.matchAll(/(\d+(?:\.\d+)?)\s*TB/gi)) { var v = Number(m[1]) * 1024; if (best === null || v > best) best = v; }
    for (var g of s.matchAll(/(\d+(?:\.\d+)?)\s*GB/gi)) { var v2 = Number(g[1]); if (best === null || v2 > best) best = v2; }
    return best;
  }
  function compareNum(a, b, mode) {
    if (a === null || b === null || a === b) return 0;
    return mode === "low" ? (a < b ? 1 : 2) : (a > b ? 1 : 2);
  }

  function getPopularPresets() {
    var pairs = [
      ["iphone-18-pro-max", "samsung-galaxy-s26-ultra"],
      ["xiaomi-18-pro", "oppo-find-x9-ultra"],
      ["vivo-x300-ultra", "huawei-mate-90-pro-max"],
      ["xperia-1-viii", "pixel-11-pro-xl"]
    ];
    var out = [];
    pairs.forEach(function (pair) {
      var a = findProductById(pair[0]), b = findProductById(pair[1]);
      if (a && b) out.push([a, b]);
    });
    return out;
  }

  function getFeaturedModels(brand) {
    var list = brand ? catalog.filter(function (p) { return normBrand(p.brand) === brand; }) : catalog;
    var newer = list.filter(isNew2026);
    var src = newer.length >= 3 ? newer : list;
    return src.slice(0, 3);
  }

  function buildCompareData(a, b) {
    var va = getMinPriceVariant(a), vb = getMinPriceVariant(b);
    var sa = a.specs || {}, sb = b.specs || {};
    var cfgA = sa.config || {}, cfgB = sb.config || {};
    var cdA = sa.cameraDisplay || {}, cdB = sb.cameraDisplay || {};
    var btA = sa.battery || {}, btB = sb.battery || {};
    var ftA = sa.features || {}, ftB = sb.features || {};
    var cnA = sa.connectivity || {}, cnB = sb.connectivity || {};
    var dsA = sa.design || {}, dsB = sb.design || {};

    var paNum = Number(va.price) > 100000 ? Number(va.price) : null;
    var pbNum = Number(vb.price) > 100000 ? Number(vb.price) : null;
    var batA = parseFirstNum(btA.capacity, /(\d{3,5})\s*mAh/i);
    var batB = parseFirstNum(btB.capacity, /(\d{3,5})\s*mAh/i);
    var chgA = parseFirstNum(btA.chargingTech, /(\d{2,3})\s*W/i);
    var chgB = parseFirstNum(btB.chargingTech, /(\d{2,3})\s*W/i);
    var hzA = parseFirstNum(cdA.displayTech, /(\d{2,3})\s*Hz/i);
    var hzB = parseFirstNum(cdB.displayTech, /(\d{2,3})\s*Hz/i);
    var ramA = parseFirstNum(cfgA.ram, /(\d{1,2})\s*GB/i);
    var ramB = parseFirstNum(cfgB.ram, /(\d{1,2})\s*GB/i);
    var romA = parseStorageGb(cfgA.storage || va.storage);
    var romB = parseStorageGb(cfgB.storage || vb.storage);
    var wtA = parseFirstNum(dsA.weight, /(\d{2,3}(?:\.\d+)?)\s*g/i);
    var wtB = parseFirstNum(dsB.weight, /(\d{2,3}(?:\.\d+)?)\s*g/i);

    function r(label, x, y, win, exA, exB) {
      var tx = cleanSpecVal(x) || "—", ty = cleanSpecVal(y) || "—";
      return { label: label, a: tx, b: ty, extraA: exA || "", extraB: exB || "", win: win || 0, same: tx.toLowerCase() === ty.toLowerCase() };
    }

    var groups = [
      {
        title: "1. Giá bán",
        rows: [
          r("Giá tham khảo thấp nhất", formatVnd(va.price), formatVnd(vb.price), compareNum(paNum, pbNum, "low"),
            (va.oldPrice ? "Giá gốc: " + formatVnd(va.oldPrice) + (va.discount ? " (" + va.discount + ")" : "") + "\n" : "") + "Nguồn giá: Tổng hợp",
            (vb.oldPrice ? "Giá gốc: " + formatVnd(vb.oldPrice) + (vb.discount ? " (" + vb.discount + ")" : "") + "\n" : "") + "Nguồn giá: Tổng hợp"),
          r("Phiên bản tiêu chuẩn", va.storage, vb.storage)
        ]
      },
      {
        title: "2. Cấu hình & Bộ nhớ",
        rows: [
          r("Hệ điều hành", cfgA.os, cfgB.os),
          r("Chipset (CPU)", cfgA.chipset, cfgB.chipset),
          r("Tốc độ CPU", cfgA.cpu, cfgB.cpu),
          r("GPU", cfgA.gpu, cfgB.gpu),
          r("RAM", cfgA.ram, cfgB.ram, compareNum(ramA, ramB, "high")),
          r("Bộ nhớ trong", cfgA.storage, cfgB.storage, compareNum(romA, romB, "high")),
          r("Thẻ nhớ ngoài", cfgA.externalMemory, cfgB.externalMemory)
        ]
      },
      {
        title: "3. Camera & Màn hình",
        rows: [
          r("Kích thước màn hình", cdA.screenSize, cdB.screenSize),
          r("Công nghệ & tần số quét", cdA.displayTech, cdB.displayTech, compareNum(hzA, hzB, "high")),
          r("Độ phân giải", cdA.resolution, cdB.resolution),
          r("Mặt kính bảo vệ", cdA.glassProtection, cdB.glassProtection),
          r("Camera sau", cdA.rearCamera, cdB.rearCamera),
          r("Quay video sau", cdA.rearVideo, cdB.rearVideo),
          r("Camera trước", cdA.frontCamera, cdB.frontCamera)
        ]
      },
      {
        title: "4. Pin & Sạc",
        rows: [
          r("Dung lượng pin", btA.capacity, btB.capacity, compareNum(batA, batB, "high")),
          r("Công nghệ sạc", btA.chargingTech, btB.chargingTech, compareNum(chgA, chgB, "high")),
          r("Cổng sạc", btA.chargingPort, btB.chargingPort)
        ]
      },
      {
        title: "5. Tiện ích",
        rows: [
          r("Bảo mật", ftA.security, ftB.security),
          r("Kháng nước & bụi", ftA.waterDust, ftB.waterDust),
          r("Âm thanh / Loa", ftA.audio, ftB.audio),
          r("Cảm biến & điểm nhấn", ftA.special || ftA.sensors, ftB.special || ftB.sensors)
        ]
      },
      {
        title: "6. Kết nối",
        rows: [
          r("Mạng di động", cnA.network, cnB.network),
          r("SIM", cnA.sim, cnB.sim),
          r("Wi-Fi", cnA.wifi, cnB.wifi),
          r("Bluetooth", cnA.bluetooth, cnB.bluetooth),
          r("NFC / Kết nối khác", cnA.other, cnB.other)
        ]
      },
      {
        title: "7. Thiết kế & Chất liệu",
        rows: [
          r("Chất liệu", dsA.materials, dsB.materials),
          r("Kích thước", dsA.dimensions, dsB.dimensions),
          r("Trọng lượng", dsA.weight, dsB.weight, compareNum(wtA, wtB, "low")),
          r("Năm ra mắt", dsA.releaseDate || a.releaseYear, dsB.releaseDate || b.releaseYear)
        ]
      }
    ];

    var bullets = [];
    if (paNum && pbNum && paNum !== pbNum) {
      bullets.push("<b>" + esc((paNum < pbNum ? a : b).name) + "</b> tiết kiệm hơn khoảng <b>" + formatVnd(Math.abs(paNum - pbNum)) + "</b>.");
    }
    var advA = [], advB = [];
    if (batA && batB && batA !== batB) (batA > batB ? advA : advB).push("pin " + Math.max(batA, batB) + " mAh");
    if (chgA && chgB && chgA !== chgB) (chgA > chgB ? advA : advB).push("sạc " + Math.max(chgA, chgB) + "W");
    if (hzA && hzB && hzA !== hzB) (hzA > hzB ? advA : advB).push(Math.max(hzA, hzB) + "Hz");
    if (romA && romB && romA !== romB) (romA > romB ? advA : advB).push("bộ nhớ lớn hơn");
    if (wtA && wtB && wtA !== wtB) (wtA < wtB ? advA : advB).push("nhẹ hơn (" + Math.min(wtA, wtB) + "g)");
    if (advA.length) bullets.push("<b>" + esc(a.name) + "</b> trội hơn về: " + advA.join(", ") + ".");
    if (advB.length) bullets.push("<b>" + esc(b.name) + "</b> trội hơn về: " + advB.join(", ") + ".");
    if (!bullets.length) bullets.push("Thông số định lượng tương đương — hãy so kỹ camera và thiết kế bên dưới.");
    return { groups: groups, bullets: bullets.slice(0, 2) };
  }

  function oppoPickerCardHtml(p) {
    var isNew = isNew2026(p);
    return (
      '<button type="button" class="tw-ox-prod-card" data-oppo-pick-id="' + esc(p.id) + '" style="border:none;background:transparent;padding:0;">' +
      '  <div class="tw-ox-prod-box">' +
      '    <img src="' + esc(getProductImage(p)) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK_SVG + '\';" />' +
      '  </div>' +
      '  <div class="tw-ox-prod-name">' + esc(p.name) + '</div>' +
      (isNew ? '<div class="tw-ox-new-under">Mới</div>' : '') +
      '</button>'
    );
  }

  function renderCompareInner(container) {
    if (!container) return;
    var a = findProductById(comparePair[0]);
    var b = findProductById(comparePair[1]);

    function slotHtml(p, idx) {
      if (!p) {
        return (
          '<div class="tw-oppo-slot">' +
          '  <button type="button" class="tw-oppo-slot-box is-empty" data-cmp-open-pick="' + idx + '">' +
          '    <span class="tw-oppo-slot-plus">+</span>' +
          '    <span>Chọn máy ' + (idx + 1) + '</span>' +
          '  </button>' +
          '</div>'
        );
      }
      var isNew = isNew2026(p);
      return (
        '<div class="tw-oppo-slot">' +
        '  <button type="button" class="tw-oppo-slot-box" data-cmp-open-pick="' + idx + '" aria-label="Đổi ' + esc(p.name) + '">' +
        '    <img src="' + esc(getProductImage(p)) + '" alt="' + esc(p.name) + '" onerror="this.onerror=null;this.src=\'' + FALLBACK_SVG + '\';" />' +
        '  </button>' +
        '  <div class="tw-oppo-slot-name">' + esc(p.name) + '</div>' +
        (isNew ? '<div class="tw-ox-new-under">Mới</div>' : '') +
        '  <div class="tw-oppo-slot-price">' + esc(formatVnd(getMinPriceVariant(p).price)) + '</div>' +
        '  <div class="tw-oppo-slot-actions">' +
        '    <button type="button" class="tw-oppo-slot-link" data-cmp-open-pick="' + idx + '">Đổi máy</button>' +
        '    <span>|</span>' +
        '    <button type="button" class="tw-oppo-slot-link is-danger" data-cmp-clear="' + idx + '">Xóa</button>' +
        '  </div>' +
        '</div>'
      );
    }

    var html =
      '<div class="tw-oppo-slots-wrap">' +
      slotHtml(a, 0) +
      slotHtml(b, 1) +
      '  <button type="button" class="tw-oppo-swap-circle" data-cmp-swap aria-label="Đảo chỗ 2 máy" title="Đảo chỗ">' + SVG_SWAP + '</button>' +
      '</div>';

    var showPicker = pickerOpen || !a || !b;
    if (showPicker) {
      var targetSlot = (!a && !pickerOpen) ? 0 : ((!b && !pickerOpen) ? 1 : pickerSlot);
      html += '<div class="tw-oppo-picker-wrap">';
      html +=
        '<div class="tw-ox-search-wrap">' +
        '  <span class="tw-ox-search-icon">' + SVG_SEARCH + '</span>' +
        '  <input type="search" id="tw-oppo-pick-search" class="tw-ox-search-input" placeholder="Tìm máy gắn vào Slot ' + (targetSlot + 1) + '..." value="' + esc(pickerSearch) + '" />' +
        '</div>';

      var q = normText(pickerSearch);
      if (q) {
        var hits = catalog.filter(function (p) {
          return normText(p.name + " " + p.brand + " " + (BRAND_LABELS[normBrand(p.brand)] || "")).indexOf(q) !== -1;
        }).slice(0, 30);
        html += hits.length
          ? '<div class="tw-ox-prod-grid">' + hits.map(oppoPickerCardHtml).join("") + '</div>'
          : '<div style="padding:28px;text-align:center;color:#6b7280;font-size:13.5px;">Không tìm thấy máy phù hợp.</div>';
      } else if (!pickerBrand) {
        // Cấp 1: Máy nổi bật + 14 hãng chevron > + cặp gợi ý
        var feat = getFeaturedModels(null);
        var brands = getActiveBrands();
        var presets = getPopularPresets();
        html +=
          '<div class="tw-oppo-subhead">Máy nổi bật</div>' +
          '<div class="tw-oppo-featured-strip">' + feat.map(oppoPickerCardHtml).join("") + '</div>' +
          '<div class="tw-oppo-subhead">Chọn theo hãng</div>' +
          '<div class="tw-oppo-chevron-list">' +
          brands.map(function (br) {
            return '<button type="button" class="tw-oppo-chevron-row" data-oppo-br="' + esc(br.brand) + '"><span>' + esc(br.label) + '</span><span class="tw-oppo-chevron-sub">' + br.count + '</span>' + SVG_CHEV_R + '</button>';
          }).join("") +
          '</div>';
        if (presets.length) {
          html +=
            '<div class="tw-oppo-subhead">Cặp so sánh phổ biến</div>' +
            '<div style="margin-bottom:12px;">' +
            presets.map(function (pr) {
              return '<button type="button" class="tw-oppo-preset-row" data-oppo-pa="' + esc(pr[0].id) + '" data-oppo-pb="' + esc(pr[1].id) + '"><span>' + esc(pr[0].name) + '</span><span class="tw-oppo-vs-tag">VS</span><span>' + esc(pr[1].name) + '</span></button>';
            }).join("") +
            '</div>';
        }
      } else if (!pickerSeries) {
        // Cấp 2: ‹ Tất cả hãng + 3 máy nổi bật hãng + danh sách series chevron >
        var brLabel = BRAND_LABELS[pickerBrand] || pickerBrand;
        var brFeat = getFeaturedModels(pickerBrand);
        var seriesList = getBrandSeriesList(pickerBrand);
        html +=
          '<button type="button" class="tw-oppo-picker-back" data-oppo-back-lvl="1">' + SVG_BACK + '<span>Tất cả hãng</span></button>' +
          '<div class="tw-oppo-subhead">' + esc(brLabel) + ' nổi bật</div>' +
          '<div class="tw-oppo-featured-strip">' + brFeat.map(oppoPickerCardHtml).join("") + '</div>' +
          '<div class="tw-oppo-chevron-list">' +
          '  <button type="button" class="tw-oppo-chevron-row" data-oppo-ser="ALL"><span>Tất cả ' + esc(brLabel) + '</span><span class="tw-oppo-chevron-sub">' + catalog.filter(function (p) { return normBrand(p.brand) === pickerBrand; }).length + '</span>' + SVG_CHEV_R + '</button>' +
          seriesList.map(function (s) {
            return '<button type="button" class="tw-oppo-chevron-row" data-oppo-ser="' + esc(s.name) + '"><span>' + esc(s.name) + '</span><span class="tw-oppo-chevron-sub">' + s.items.length + '</span>' + SVG_CHEV_R + '</button>';
          }).join("") +
          '</div>';
      } else {
        // Cấp 3: Lưới máy trong series
        var brLbl = BRAND_LABELS[pickerBrand] || pickerBrand;
        var items = pickerSeries === "ALL"
          ? catalog.filter(function (p) { return normBrand(p.brand) === pickerBrand; })
          : (getBrandSeriesList(pickerBrand).find(function (s) { return s.name === pickerSeries; }) || { items: [] }).items;
        html +=
          '<button type="button" class="tw-oppo-picker-back" data-oppo-back-lvl="2">' + SVG_BACK + '<span>' + esc(brLbl) + '</span></button>' +
          '<div class="tw-oppo-subhead">' + esc(pickerSeries === "ALL" ? "Tất cả " + brLbl : pickerSeries) + ' (' + items.length + ')</div>' +
          '<div class="tw-ox-prod-grid">' + items.map(oppoPickerCardHtml).join("") + '</div>';
      }
      html += '</div>';
    } else {
      // Đủ 2 máy & không mở picker -> hiện bảng so sánh tối giản kiểu OPPO
      var data = buildCompareData(a, b);
      html +=
        '<div class="tw-oppo-diff-bar">' +
        '  <label class="tw-oppo-diff-toggle"><input type="checkbox" data-cmp-diff ' + (diffOnly ? "checked" : "") + ' /><span>Chỉ xem điểm khác biệt</span></label>' +
        '  <span style="font-size:12px;color:#6b7280;font-weight:500;">Nguồn giá: Tổng hợp</span>' +
        '</div>' +
        '<div class="tw-oppo-summary">' +
        '  <h3 class="tw-oppo-summary-title">Gợi ý lựa chọn nhanh</h3>' +
        '  <ul>' + data.bullets.map(function (bl) { return "<li>" + bl + "</li>"; }).join("") + '</ul>' +
        '  <div class="tw-oppo-detail-links">' +
        '    <a class="tw-oppo-detail-link" href="#dien-thoai/' + encodeURIComponent(a.id) + '" data-cmp-detail="' + esc(a.id) + '">Chi tiết: ' + esc(a.name) + '</a>' +
        '    <a class="tw-oppo-detail-link" href="#dien-thoai/' + encodeURIComponent(b.id) + '" data-cmp-detail="' + esc(b.id) + '">Chi tiết: ' + esc(b.name) + '</a>' +
        '  </div>' +
        '</div>';

      var anyRow = false;
      var tbl = data.groups.map(function (g) {
        var rows = g.rows.filter(function (rw) { return !diffOnly || !rw.same; });
        if (!rows.length) return "";
        anyRow = true;
        return (
          '<section class="tw-oppo-spec-sec">' +
          '  <h3 class="tw-oppo-spec-heading">' + esc(g.title) + '</h3>' +
          rows.map(function (rw) {
            return (
              '<div class="tw-oppo-spec-row">' +
              '  <div class="tw-oppo-spec-label">' + esc(rw.label) + '</div>' +
              '  <div class="tw-oppo-spec-vals">' +
              '    <div class="tw-oppo-spec-val' + (rw.win === 1 ? " is-better" : "") + '">' + (rw.win === 1 ? '<span class="tw-oppo-win-dot"></span>' : '') + esc(rw.a) + (rw.extraA ? '<span class="tw-oppo-spec-note">' + esc(rw.extraA) + '</span>' : '') + '</div>' +
              '    <div class="tw-oppo-spec-val' + (rw.win === 2 ? " is-better" : "") + '">' + (rw.win === 2 ? '<span class="tw-oppo-win-dot"></span>' : '') + esc(rw.b) + (rw.extraB ? '<span class="tw-oppo-spec-note">' + esc(rw.extraB) + '</span>' : '') + '</div>' +
              '  </div>' +
              '</div>'
            );
          }).join("") +
          '</section>'
        );
      }).join("");
      html += anyRow ? tbl : '<div style="padding:28px;text-align:center;color:#6b7280;font-size:13.5px;">Hai máy có thông số hoàn toàn giống nhau ở các mục đang hiển thị.</div>';
    }

    var focused = document.activeElement && document.activeElement.id === "tw-oppo-pick-search";
    var pos = focused ? document.activeElement.selectionStart : null;
    container.innerHTML = html;

    var ps = container.querySelector("#tw-oppo-pick-search");
    if (ps) {
      ps.addEventListener("input", function () { pickerSearch = ps.value; renderCompareInner(container); });
      if (focused) { ps.focus(); try { ps.setSelectionRange(pos, pos); } catch (_) {} }
    }

    container.querySelectorAll("[data-cmp-open-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pickerSlot = Number(btn.getAttribute("data-cmp-open-pick"));
        pickerOpen = true;
        pickerSearch = "";
        pickerSeries = null;
        renderCompareInner(container);
      });
    });
    container.querySelectorAll("[data-cmp-clear]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        comparePair[Number(btn.getAttribute("data-cmp-clear"))] = null;
        pickerOpen = false;
        savePair(); syncBadges(); rerenderActiveCompare();
        if (comparePair[0] && comparePair[1]) {
          var sc = document.getElementById("tw-ox-cmp-scroll");
          if (sc) sc.scrollTop = 0;
          else window.scrollTo(0, 0);
        }
      });
    });
    var swap = container.querySelector("[data-cmp-swap]");
    if (swap) swap.addEventListener("click", function () {
      comparePair = [comparePair[1], comparePair[0]];
      savePair(); rerenderActiveCompare();
      if (/^#so-sanh/i.test(window.location.hash || "") && comparePair[0] && comparePair[1]) {
        history.replaceState(null, "", "#so-sanh?a=" + encodeURIComponent(comparePair[0]) + "&b=" + encodeURIComponent(comparePair[1]));
      }
    });
    container.querySelectorAll("[data-oppo-br]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pickerBrand = btn.getAttribute("data-oppo-br");
        pickerSeries = null;
        renderCompareInner(container);
      });
    });
    container.querySelectorAll("[data-oppo-ser]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pickerSeries = btn.getAttribute("data-oppo-ser");
        renderCompareInner(container);
      });
    });
    container.querySelectorAll("[data-oppo-back-lvl]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.getAttribute("data-oppo-back-lvl") === "1") { pickerBrand = null; pickerSeries = null; }
        else pickerSeries = null;
        renderCompareInner(container);
      });
    });
    container.querySelectorAll("[data-oppo-pick-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slot = (!findProductById(comparePair[0]) && !pickerOpen) ? 0 : ((!findProductById(comparePair[1]) && !pickerOpen) ? 1 : pickerSlot);
        comparePair[slot] = btn.getAttribute("data-oppo-pick-id");
        pickerOpen = false;
        pickerSearch = "";
        savePair(); syncBadges(); rerenderActiveCompare();
        if (comparePair[0] && comparePair[1]) {
          var sc = document.getElementById("tw-ox-cmp-scroll");
          if (sc) sc.scrollTop = 0;
          else window.scrollTo(0, 0);
        }
      });
    });
    container.querySelectorAll("[data-oppo-pa]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        comparePair = [btn.getAttribute("data-oppo-pa"), btn.getAttribute("data-oppo-pb")];
        pickerOpen = false;
        savePair(); syncBadges(); rerenderActiveCompare();
        if (comparePair[0] && comparePair[1]) {
          var sc = document.getElementById("tw-ox-cmp-scroll");
          if (sc) sc.scrollTop = 0;
          else window.scrollTo(0, 0);
        }
      });
    });
    var diffChk = container.querySelector("[data-cmp-diff]");
    if (diffChk) diffChk.addEventListener("change", function () { diffOnly = diffChk.checked; rerenderActiveCompare(); });
    container.querySelectorAll("[data-cmp-detail]").forEach(function (lnk) {
      lnk.addEventListener("click", function (e) { e.preventDefault(); navigateToProduct(lnk.getAttribute("data-cmp-detail")); });
    });

    // Sync reset button disabled state
    var parentBar = container.closest("#tw-cmp-sheet, #tw-compare-page");
    var resetBtn = parentBar ? parentBar.querySelector("[data-ox-cmp-reset]") : null;
    if (resetBtn) resetBtn.disabled = pairCount() === 0;
  }

  function handleResetCompare() {
    comparePair = [null, null];
    pickerOpen = true;
    pickerBrand = null;
    pickerSeries = null;
    pickerSearch = "";
    savePair(); syncBadges(); rerenderActiveCompare();
    if (/^#so-sanh/i.test(window.location.hash || "")) history.replaceState(null, "", "#so-sanh");
  }

  function handleShareCompare() {
    if (!comparePair[0] || !comparePair[1]) {
      showToast("Hãy chọn đủ 2 máy để tạo link so sánh");
      return;
    }
    var url = window.location.origin + window.location.pathname +
      "#so-sanh?a=" + encodeURIComponent(comparePair[0]) + "&b=" + encodeURIComponent(comparePair[1]);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).catch(function () {});
    showToast("Đã sao chép link so sánh!");
  }

  function ensureCmpSheet() {
    if (cmpSheetEl) return;
    cmpSheetEl = document.createElement("aside");
    cmpSheetEl.id = "tw-cmp-sheet";
    cmpSheetEl.setAttribute("role", "dialog");
    cmpSheetEl.setAttribute("aria-modal", "true");
    cmpSheetEl.setAttribute("aria-label", "So Sánh");
    cmpSheetEl.setAttribute("aria-hidden", "true");
    cmpSheetEl.innerHTML =
      '<div class="tw-ox-header is-oppo-accent">' +
      '  <div class="tw-ox-header-row">' +
      '    <div class="tw-ox-header-left">' +
      '      <button type="button" class="tw-ox-icon-btn" id="tw-ox-cmp-back" aria-label="Quay lại">' + SVG_BACK + '</button>' +
      '      <h2 class="tw-ox-title">So Sánh</h2>' +
      '    </div>' +
      '    <button type="button" class="tw-ox-icon-btn" id="tw-ox-cmp-close" aria-label="Đóng">' + SVG_CLOSE + '</button>' +
      '  </div>' +
      '</div>' +
      '<div class="tw-ox-scroll" id="tw-ox-cmp-scroll"></div>' +
      '<div class="tw-ox-bottom-bar">' +
      '  <button type="button" class="tw-ox-btn-gray" data-ox-cmp-reset>Đặt lại</button>' +
      '  <button type="button" class="tw-ox-btn-outline" data-ox-cmp-share>Sao chép link</button>' +
      '</div>';
    document.body.appendChild(cmpSheetEl);

    document.getElementById("tw-ox-cmp-back").addEventListener("click", closeCmpSheet);
    document.getElementById("tw-ox-cmp-close").addEventListener("click", closeAllOverlays);
    cmpSheetEl.querySelector("[data-ox-cmp-reset]").addEventListener("click", handleResetCompare);
    cmpSheetEl.querySelector("[data-ox-cmp-share]").addEventListener("click", handleShareCompare);
  }

  function openCompareSheet(presetBrand) {
    ensureCmpSheet();
    hideToast();
    if (presetBrand) {
      pickerBrand = presetBrand;
      pickerSeries = null;
      pickerOpen = true;
      pickerSlot = comparePair[0] ? 1 : 0;
    } else {
      pickerOpen = false;
    }
    cmpSheetEl.classList.add("is-open");
    cmpSheetEl.setAttribute("aria-hidden", "false");
    syncLockState();
    syncBadges();
    ensureCatalog().then(function () {
      renderCompareInner(document.getElementById("tw-ox-cmp-scroll"));
      syncBadges();
    });
  }
  function closeCmpSheet() {
    if (!cmpSheetEl) return;
    cmpSheetEl.classList.remove("is-open");
    cmpSheetEl.setAttribute("aria-hidden", "true");
    syncLockState();
    syncBadges();
  }

  function ensureComparePage() {
    if (comparePageEl) return comparePageEl;
    comparePageEl = document.getElementById("tw-compare-page");
    if (!comparePageEl) {
      comparePageEl = document.createElement("section");
      comparePageEl.id = "tw-compare-page";
      comparePageEl.className = "hidden";
      comparePageEl.innerHTML =
        '<div class="tw-oppo-cmp-desktop-head">' +
        '  <div class="tw-oppo-cmp-desktop-head-inner">' +
        '    <div class="tw-ox-header-left">' +
        '      <img class="tw-ox-header-logo" src="' + esc(getLogoSrc()) + '" alt="Thanh Wind" />' +
        '      <h1 class="tw-ox-title">So Sánh</h1>' +
        '    </div>' +
        '    <button type="button" class="tw-ox-icon-btn" id="tw-oppo-page-close" aria-label="Về Di động">' + SVG_CLOSE + '</button>' +
        '  </div>' +
        '</div>' +
        '<div class="tw-oppo-cmp-body" id="tw-oppo-page-body"></div>' +
        '<div class="tw-ox-bottom-bar">' +
        '  <button type="button" class="tw-ox-btn-gray" data-ox-cmp-reset>Đặt lại</button>' +
        '  <button type="button" class="tw-ox-btn-outline" data-ox-cmp-share>Sao chép link</button>' +
        '</div>';
      (document.querySelector("main") || document.body).appendChild(comparePageEl);
      document.getElementById("tw-oppo-page-close").addEventListener("click", function () { window.location.hash = "#dien-thoai"; });
      comparePageEl.querySelector("[data-ox-cmp-reset]").addEventListener("click", handleResetCompare);
      comparePageEl.querySelector("[data-ox-cmp-share]").addEventListener("click", handleShareCompare);
    }
    return comparePageEl;
  }

  function rerenderActiveCompare() {
    if (cmpSheetEl && cmpSheetEl.classList.contains("is-open")) {
      renderCompareInner(document.getElementById("tw-ox-cmp-scroll"));
    }
    if (comparePageEl && !comparePageEl.classList.contains("hidden")) {
      renderCompareInner(document.getElementById("tw-oppo-page-body"));
    }
  }

  function applyHashParams() {
    var h = window.location.hash || "";
    var qi = h.indexOf("?");
    if (qi !== -1) {
      var params = new URLSearchParams(h.slice(qi + 1));
      var pa = params.get("a"), pb = params.get("b");
      if (pa && findProductById(pa)) comparePair[0] = pa;
      if (pb && findProductById(pb)) comparePair[1] = pb;
      savePair();
    }
  }

  function syncRouteView() {
    var h = window.location.hash || "";
    var isCmp = /^#so-sanh(\?|$)/i.test(h);
    var page = ensureComparePage();
    if (!isCmp) {
      page.classList.add("hidden");
      syncBadges();
      return;
    }
    ensureCatalog().then(function () {
      applyHashParams();
      ["home-view-container", "phones-section", "news-section", "blank-page-section", "product-detail-view"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });
      document.documentElement.classList.remove("tw-pd-active");
      page.classList.remove("hidden");
      renderCompareInner(document.getElementById("tw-oppo-page-body"));
      syncBadges();
      window.scrollTo(0, 0);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (cmpSheetEl && cmpSheetEl.classList.contains("is-open")) { e.stopPropagation(); closeCmpSheet(); return; }
    if (catSheetEl && catSheetEl.classList.contains("is-open")) { e.stopPropagation(); closeCatSheet(); }
  }, true);

  window.addEventListener("hashchange", syncRouteView);

  readSavedPair();
  window.ThanhWindCatalogCompare = {
    openCatalog: openCatalog,
    openCompare: openCompareSheet,
    closeAll: closeAllOverlays,
    pinProduct: pinProduct,
    syncBadges: syncBadges,
    syncRouteView: syncRouteView,
    getPair: function () { return comparePair.slice(); }
  };

  function boot() {
    ensureComparePage();
    syncBadges();
    ensureCatalog().then(function () {
      if (/^#so-sanh(\?|$)/i.test(window.location.hash || "")) syncRouteView();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
