/* ==========================================================================
   WEB-TT — THANH WIND FROST: MOBILE "DI ĐỘNG" POPUP & SO SÁNH 2 ĐIỆN THOẠI
   Module độc lập: js/mobile-catalog-compare.js
   - Tái sử dụng nguồn dữ liệu live/fallback (data/products.json / Supabase)
   - Không ghi đè dữ liệu gốc, không thêm backdrop-filter lên <header>
   - Hỗ trợ đầy đủ route #so-sanh & #so-sanh?a=<id1>&b=<id2> trên cả Mobile & Desktop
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
    '<rect width="120" height="120" rx="18" fill="#f4f6fa"/>' +
    '<rect x="38" y="18" width="44" height="84" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
    '<circle cx="60" cy="27" r="2.2" fill="#64748b"/>' +
    '</svg>'
  );

  var SVG_BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';
  var SVG_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var SVG_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  var SVG_COMPARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>';
  var SVG_SWAP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>';
  var SVG_GRID = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';
  var SVG_LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';

  var catalog = [];
  var catalogLoaded = false;
  var loadPromise = null;

  var activeSheetTab = "catalog"; // 'catalog' | 'compare'
  var selectedCatalogBrand = "ALL";
  var catalogSearch = "";
  var expandedAllBrands = false;
  var openGroupKeys = {};

  var comparePair = [null, null];
  var diffOnly = false;
  var pickerSlot = 0;
  var pickerBrand = "ALL";
  var pickerSearch = "";
  var toastTimer = null;

  var sheetEl = null;
  var pickerBackdropEl = null;
  var toastEl = null;
  var floatPillEl = null;
  var comparePageEl = null;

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
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\u0111/g, "d")
      .trim();
  }

  function readSavedPair() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(raw)) {
        comparePair = [raw[0] || null, raw[1] || null];
      }
    } catch (_) {}
  }

  function savePair() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comparePair));
    } catch (_) {}
  }

  function pairCount() {
    return (comparePair[0] ? 1 : 0) + (comparePair[1] ? 1 : 0);
  }

  function findProductById(id) {
    if (!id) return null;
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].id === id) return catalog[i];
    }
    return null;
  }

  function getProductImage(p) {
    if (!p) return FALLBACK_SVG;
    if (p.image && String(p.image).trim()) return String(p.image).trim();
    if (Array.isArray(p.colors)) {
      for (var i = 0; i < p.colors.length; i++) {
        if (p.colors[i] && p.colors[i].image) return String(p.colors[i].image).trim();
      }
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
          if (sb && sb.isConfigured && sb.isConfigured() && sb.fetchPublishedProducts) {
            raw = await sb.fetchPublishedProducts();
          }
        } catch (_) {}
      }
      if (!Array.isArray(raw) || !raw.length) {
        try {
          var fr = await fetch("data/products.json?v=" + Date.now());
          if (fr.ok) raw = await fr.json();
        } catch (_) {}
      }

      catalog = Array.isArray(raw)
        ? raw.filter(function (p) {
            return p && p.id && normBrand(p.brand) && p.hidden !== true && p.is_legacy !== true && p.is_published !== false;
          })
        : [];
      catalogLoaded = true;
      // Validate saved pair against real catalog
      comparePair = comparePair.map(function (id) { return findProductById(id) ? id : null; });
      savePair();
      syncBadges();
      return catalog;
    })();
    return loadPromise;
  }

  // Phân loại series thông minh cho từng hãng (đồng bộ với js/app.js)
  function getSeriesName(p) {
    var b = normBrand(p.brand);
    var n = String(p.name || "");
    var s = String(p.series || "").trim();

    if (b === "Xiaomi") {
      if (/\bpoco\b/i.test(n) || /poco/i.test(s)) return "POCO Series";
      if (/\bredmi\b/i.test(n) || /redmi/i.test(s)) return "REDMI Series";
      return "Xiaomi Series";
    }
    if (b === "Huawei") {
      if (s === "RS / Ultimate" || /rs\s+ultimate|ultimate\s+design|extraordinary/i.test(n)) return "RS / Ultimate";
      if (s === "Mate X" || /\bmate\s+x\d|\bmate\s+xt/i.test(n)) return "Mate X";
      if (s === "Pura X" || /\bpura\s+x\b/i.test(n)) return "Pura X";
      if (s === "Pura" || /\bpura\s+\d/i.test(n)) return "Pura";
      if (s === "Enjoy" || /enjoy/i.test(n)) return "Enjoy";
      return "Mate";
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
    if (b === "OPPO") {
      if (/\bfind\s+n/i.test(n)) return "Find N Series";
      if (/\bfind\s+x/i.test(n)) return "Find X Series";
      if (/\breno/i.test(n)) return "Reno Series";
      return "A Series";
    }
    if (s) return s;
    return BRAND_LABELS[b] || b;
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

  function showToast(text, actionLabel, onAction) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "tw-cc-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = '<span>' + esc(text) + '</span>' +
      (actionLabel ? '<button type="button" class="tw-cc-toast-btn">' + esc(actionLabel) + '</button>' : "");
    var btn = toastEl.querySelector(".tw-cc-toast-btn");
    if (btn && onAction) btn.addEventListener("click", function () { hideToast(); onAction(); });
    toastEl.classList.add("is-open");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3400);
  }
  function hideToast() {
    if (toastEl) toastEl.classList.remove("is-open");
  }

  function syncBadges() {
    var cnt = pairCount();
    var drawerBadge = document.getElementById("tw-mi-drawer-compare-badge");
    if (drawerBadge) {
      drawerBadge.textContent = cnt + "/2";
      drawerBadge.classList.toggle("is-empty", cnt === 0);
    }
    var segBadge = document.getElementById("tw-cc-seg-cmp-count");
    if (segBadge) segBadge.textContent = cnt + "/2";

    if (!floatPillEl) {
      floatPillEl = document.createElement("button");
      floatPillEl.type = "button";
      floatPillEl.id = "tw-cc-float-pill";
      floatPillEl.innerHTML = SVG_COMPARE + '<span>So sánh (<b id="tw-cc-float-cnt">0/2</b>)</span>';
      floatPillEl.addEventListener("click", function () {
        if (window.innerWidth <= 900) openCatalog("compare");
        else navigateToCompareRoute();
      });
      document.body.appendChild(floatPillEl);
    }
    var fc = document.getElementById("tw-cc-float-cnt");
    if (fc) fc.textContent = cnt + "/2";
    var onCompareRoute = /^#so-sanh/i.test(window.location.hash || "");
    var sheetOpen = sheetEl && sheetEl.classList.contains("is-open");
    floatPillEl.classList.toggle("is-visible", cnt > 0 && !onCompareRoute && !sheetOpen);
  }

  function pinProductForCompare(productId) {
    var p = findProductById(productId);
    if (!p) return;
    var existingIdx = comparePair.indexOf(productId);
    if (existingIdx !== -1) {
      comparePair[existingIdx] = null;
      savePair();
      syncBadges();
      rerenderAllCompare();
      showToast("Đã gỡ " + p.name + " khỏi So sánh");
      return;
    }
    if (!comparePair[0]) comparePair[0] = productId;
    else if (!comparePair[1]) comparePair[1] = productId;
    else comparePair[1] = productId;

    savePair();
    syncBadges();
    rerenderAllCompare();
    renderCatalogPane();
    showToast("Đã thêm vào So sánh (" + pairCount() + "/2)", "Mở so sánh ngay", function () {
      if (sheetEl && sheetEl.classList.contains("is-open")) switchSheetTab("compare");
      else if (window.innerWidth <= 900) openCatalog("compare");
      else navigateToCompareRoute();
    });
  }

  function navigateToCompareRoute() {
    var parts = [];
    if (comparePair[0]) parts.push("a=" + encodeURIComponent(comparePair[0]));
    if (comparePair[1]) parts.push("b=" + encodeURIComponent(comparePair[1]));
    var nextHash = "#so-sanh" + (parts.length ? "?" + parts.join("&") : "");
    closeSheet();
    closeMobileDrawerIfOpen();
    window.location.hash = nextHash;
  }

  function closeMobileDrawerIfOpen() {
    var d = document.getElementById("tw-mi-drawer");
    if (d && d.classList.contains("is-open")) {
      d.classList.remove("is-open");
      d.setAttribute("aria-hidden", "true");
    }
    document.documentElement.classList.remove("tw-mi-drawer-open");
    document.body.classList.remove("tw-mi-drawer-open");
  }

  function navigateToProduct(productId) {
    closeSheet();
    closeMobileDrawerIfOpen();
    window.location.hash = "#dien-thoai/" + encodeURIComponent(productId);
  }

  function navigateToBrandFilter(brand) {
    closeSheet();
    closeMobileDrawerIfOpen();
    window.location.hash = "#dien-thoai";
    setTimeout(function () {
      var btn = document.querySelector('#brand-filters .brand-btn[data-brand="' + brand + '"]');
      if (btn) btn.click();
      else {
        var moreToggle = document.getElementById("brand-more-toggle");
        if (moreToggle) {
          moreToggle.click();
          setTimeout(function () {
            var opt = document.querySelector('.tw-more-brand-option[data-more-brand="' + brand + '"]');
            if (opt) opt.click();
          }, 80);
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 120);
  }

  // ------------------------------------------------------------------------
  // BUILD & RENDER: POPUP "DI ĐỘNG" (2 LỚP)
  // ------------------------------------------------------------------------
  function ensureSheetDom() {
    if (sheetEl) return;
    sheetEl = document.createElement("aside");
    sheetEl.id = "tw-cc-sheet";
    sheetEl.setAttribute("role", "dialog");
    sheetEl.setAttribute("aria-modal", "true");
    sheetEl.setAttribute("aria-label", "Danh mục Di động & So sánh");
    sheetEl.setAttribute("aria-hidden", "true");
    sheetEl.innerHTML =
      '<div class="tw-cc-header">' +
      '  <div class="tw-cc-header-row">' +
      '    <button type="button" class="tw-cc-icon-btn" id="tw-cc-back" aria-label="Quay lại menu">' + SVG_BACK + '</button>' +
      '    <h2 class="tw-cc-title">Di động</h2>' +
      '    <button type="button" class="tw-cc-icon-btn" id="tw-cc-close" aria-label="Đóng">' + SVG_CLOSE + '</button>' +
      '  </div>' +
      '  <div class="tw-cc-segmented" role="tablist">' +
      '    <button type="button" role="tab" class="tw-cc-seg-btn is-active" data-cc-tab="catalog" aria-selected="true">Danh mục máy</button>' +
      '    <button type="button" role="tab" class="tw-cc-seg-btn" data-cc-tab="compare" aria-selected="false">So sánh <span class="tw-cc-seg-count" id="tw-cc-seg-cmp-count">0/2</span></button>' +
      '  </div>' +
      '</div>' +
      '<div class="tw-cc-scroll" id="tw-cc-scroll">' +
      '  <div class="tw-cc-pane is-active" id="tw-cc-pane-catalog"></div>' +
      '  <div class="tw-cc-pane" id="tw-cc-pane-compare"></div>' +
      '</div>';
    document.body.appendChild(sheetEl);

    document.getElementById("tw-cc-back").addEventListener("click", closeSheet);
    document.getElementById("tw-cc-close").addEventListener("click", function () {
      closeSheet();
      closeMobileDrawerIfOpen();
    });
    sheetEl.querySelectorAll("[data-cc-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchSheetTab(btn.getAttribute("data-cc-tab"));
      });
    });
  }

  function switchSheetTab(tab) {
    activeSheetTab = tab === "compare" ? "compare" : "catalog";
    if (!sheetEl) return;
    sheetEl.querySelectorAll("[data-cc-tab]").forEach(function (btn) {
      var act = btn.getAttribute("data-cc-tab") === activeSheetTab;
      btn.classList.toggle("is-active", act);
      btn.setAttribute("aria-selected", act ? "true" : "false");
    });
    var cPane = document.getElementById("tw-cc-pane-catalog");
    var mPane = document.getElementById("tw-cc-pane-compare");
    if (cPane) cPane.classList.toggle("is-active", activeSheetTab === "catalog");
    if (mPane) mPane.classList.toggle("is-active", activeSheetTab === "compare");
    var sc = document.getElementById("tw-cc-scroll");
    if (sc) sc.scrollTop = 0;
    if (activeSheetTab === "compare") { hideToast(); renderCompareInto(mPane, false); }
    else renderCatalogPane();
    syncBadges();
  }

  function renderProductCardHtml(p) {
    var v = getMinPriceVariant(p);
    var priceTxt = formatVnd(v.price);
    var isContact = priceTxt === "Giá liên hệ";
    var badgeHtml = "";
    if (v.discount && /-\d+%/.test(String(v.discount))) {
      badgeHtml = '<span class="tw-cc-prod-badge is-sale">' + esc(v.discount) + '</span>';
    } else if (isNew2026(p)) {
      badgeHtml = '<span class="tw-cc-prod-badge">Mới</span>';
    }
    var pinned = comparePair.indexOf(p.id) !== -1;
    return (
      '<div class="tw-cc-prod-card" data-cc-pid="' + esc(p.id) + '">' +
      '  <div class="tw-cc-prod-media">' +
      badgeHtml +
      '    <button type="button" class="tw-cc-pin-btn' + (pinned ? " is-pinned" : "") + '" data-cc-pin="' + esc(p.id) + '" aria-label="Ghim so sánh ' + esc(p.name) + '" title="Thêm vào So sánh">' + SVG_COMPARE + '</button>' +
      '    <img src="' + esc(getProductImage(p)) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'' + FALLBACK_SVG + '\';" />' +
      '  </div>' +
      '  <div class="tw-cc-prod-name">' + esc(p.name) + '</div>' +
      '  <div class="tw-cc-prod-price' + (isContact ? " is-contact" : "") + '">' + esc(priceTxt) + '</div>' +
      '</div>'
    );
  }

  function renderCatalogPane() {
    var pane = document.getElementById("tw-cc-pane-catalog");
    if (!pane) return;

    var brands = getActiveBrands();
    var q = normText(catalogSearch);

    var searchHtml =
      '<div class="tw-cc-search-wrap">' +
      '  <span class="tw-cc-search-icon">' + SVG_SEARCH + '</span>' +
      '  <input type="search" id="tw-cc-cat-search" class="tw-cc-search-input" placeholder="Tìm tên máy hoặc hãng..." value="' + esc(catalogSearch) + '" />' +
      '  <button type="button" id="tw-cc-cat-clear" class="tw-cc-search-clear' + (catalogSearch ? " is-visible" : "") + '" aria-label="Xóa tìm kiếm">×</button>' +
      '</div>';

    var stripHtml =
      '<div class="tw-cc-brand-strip" role="tablist" aria-label="Chọn nhanh hãng">' +
      '  <button type="button" class="tw-cc-brand-chip' + (selectedCatalogBrand === "ALL" ? " is-active" : "") + '" data-cc-brand="ALL">Tất cả <small>' + catalog.length + '</small></button>' +
      brands.map(function (b) {
        return '<button type="button" class="tw-cc-brand-chip' + (selectedCatalogBrand === b.brand ? " is-active" : "") + '" data-cc-brand="' + esc(b.brand) + '">' + esc(b.label) + ' <small>' + b.count + '</small></button>';
      }).join("") +
      '</div>';

    var bodyHtml = "";
    if (q) {
      var hits = catalog.filter(function (p) {
        return normText(p.name + " " + p.brand + " " + (BRAND_LABELS[normBrand(p.brand)] || "") + " " + (p.series || "")).indexOf(q) !== -1;
      });
      bodyHtml =
        '<div class="tw-cc-list-meta"><span>Tìm thấy <b>' + hits.length + '</b> sản phẩm</span></div>' +
        (hits.length
          ? '<div class="tw-cc-prod-grid">' + hits.slice(0, 60).map(renderProductCardHtml).join("") + '</div>'
          : '<div class="tw-cc-group" style="padding:26px;text-align:center;color:#6b7280;font-size:13.5px;">Không tìm thấy mẫu máy khớp "' + esc(catalogSearch) + '".</div>');
    } else if (selectedCatalogBrand === "ALL") {
      var groups = brands.map(function (b, idx) {
        var key = "brand:" + b.brand;
        var isOpen = expandedAllBrands || (openGroupKeys[key] !== undefined ? openGroupKeys[key] : idx === 0);
        var items = catalog.filter(function (p) { return normBrand(p.brand) === b.brand; });
        return (
          '<section class="tw-cc-group' + (isOpen ? " is-open" : "") + '" data-cc-gkey="' + esc(key) + '">' +
          '  <button type="button" class="tw-cc-group-head" data-cc-gtoggle="' + esc(key) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
          '    <span class="tw-cc-group-title-wrap">' +
          (b.logo ? '<img class="tw-cc-group-logo" src="' + b.logo + '" alt="' + esc(b.label) + '" loading="lazy" />' : '') +
          '      <span class="tw-cc-group-title">' + esc(b.label) + '</span>' +
          '      <span class="tw-cc-group-count">' + b.count + '</span>' +
          '    </span>' +
          '    <span class="tw-cc-group-pm">' + (isOpen ? "−" : "+") + '</span>' +
          '  </button>' +
          '  <div class="tw-cc-group-body">' +
          (isOpen
            ? '    <div class="tw-cc-prod-grid">' + items.map(renderProductCardHtml).join("") + '</div>' +
              '    <div class="tw-cc-capsule">' +
              '      <button type="button" class="tw-cc-capsule-btn" data-cc-all-brand="' + esc(b.brand) + '">' + SVG_GRID + '<span>Tất cả ' + esc(b.label) + '</span></button>' +
              '      <span class="tw-cc-capsule-sep"></span>' +
              '      <button type="button" class="tw-cc-capsule-btn" data-cc-cmp-brand="' + esc(b.brand) + '">' + SVG_COMPARE + '<span>So sánh ' + esc(b.label) + '</span></button>' +
              '    </div>'
            : '') +
          '  </div>' +
          '</section>'
        );
      }).join("");
      bodyHtml =
        '<div class="tw-cc-list-meta">' +
        '  <span><b>' + brands.length + '</b> hãng · <b>' + catalog.length + '</b> mẫu máy</span>' +
        '  <button type="button" class="tw-cc-expand-all-btn" id="tw-cc-expand-all">' + (expandedAllBrands ? "Thu gọn" : "Mở tất cả hãng") + '</button>' +
        '</div>' + groups;
    } else {
      var brandItems = catalog.filter(function (p) { return normBrand(p.brand) === selectedCatalogBrand; });
      var label = BRAND_LABELS[selectedCatalogBrand] || selectedCatalogBrand;
      var bySeries = {};
      var order = [];
      brandItems.forEach(function (p) {
        var s = getSeriesName(p);
        if (!bySeries[s]) { bySeries[s] = []; order.push(s); }
        bySeries[s].push(p);
      });
      var seriesHtml = order.map(function (sName, idx) {
        var key = "ser:" + selectedCatalogBrand + ":" + sName;
        var isOpen = order.length === 1 || (openGroupKeys[key] !== undefined ? openGroupKeys[key] : idx === 0);
        return (
          '<section class="tw-cc-group' + (isOpen ? " is-open" : "") + '" data-cc-gkey="' + esc(key) + '">' +
          '  <button type="button" class="tw-cc-group-head" data-cc-gtoggle="' + esc(key) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
          '    <span class="tw-cc-group-title-wrap">' +
          '      <span class="tw-cc-group-title">' + esc(sName) + '</span>' +
          '      <span class="tw-cc-group-count">' + bySeries[sName].length + '</span>' +
          '    </span>' +
          '    <span class="tw-cc-group-pm">' + (isOpen ? "−" : "+") + '</span>' +
          '  </button>' +
          '  <div class="tw-cc-group-body">' +
          (isOpen
            ? '    <div class="tw-cc-prod-grid">' + bySeries[sName].map(renderProductCardHtml).join("") + '</div>' +
              '    <div class="tw-cc-capsule">' +
              '      <button type="button" class="tw-cc-capsule-btn" data-cc-all-brand="' + esc(selectedCatalogBrand) + '">' + SVG_GRID + '<span>Tất cả ' + esc(label) + '</span></button>' +
              '      <span class="tw-cc-capsule-sep"></span>' +
              '      <button type="button" class="tw-cc-capsule-btn" data-cc-cmp-brand="' + esc(selectedCatalogBrand) + '">' + SVG_COMPARE + '<span>So sánh ' + esc(label) + '</span></button>' +
              '    </div>'
            : '') +
          '  </div>' +
          '</section>'
        );
      }).join("");
      bodyHtml = '<div class="tw-cc-list-meta"><span><b>' + esc(label) + '</b> · ' + brandItems.length + ' mẫu · ' + order.length + ' nhóm</span></div>' + seriesHtml;
    }

    var focusedSearch = document.activeElement && document.activeElement.id === "tw-cc-cat-search";
    var selPos = focusedSearch ? document.activeElement.selectionStart : null;
    pane.innerHTML = searchHtml + stripHtml + bodyHtml;

    var inp = document.getElementById("tw-cc-cat-search");
    if (inp) {
      inp.addEventListener("input", function () {
        catalogSearch = inp.value;
        renderCatalogPane();
      });
      if (focusedSearch) {
        inp.focus();
        try { inp.setSelectionRange(selPos, selPos); } catch (_) {}
      }
    }
    var clr = document.getElementById("tw-cc-cat-clear");
    if (clr) clr.addEventListener("click", function () { catalogSearch = ""; renderCatalogPane(); });

    pane.querySelectorAll("[data-cc-brand]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        selectedCatalogBrand = chip.getAttribute("data-cc-brand");
        catalogSearch = "";
        renderCatalogPane();
      });
    });

    var expBtn = document.getElementById("tw-cc-expand-all");
    if (expBtn) expBtn.addEventListener("click", function () {
      expandedAllBrands = !expandedAllBrands;
      if (!expandedAllBrands) openGroupKeys = {};
      renderCatalogPane();
    });

    pane.querySelectorAll("[data-cc-gtoggle]").forEach(function (head) {
      head.addEventListener("click", function () {
        var key = head.getAttribute("data-cc-gtoggle");
        var sec = head.closest(".tw-cc-group");
        var wasOpen = sec.classList.contains("is-open");
        openGroupKeys[key] = !wasOpen;
        if (expandedAllBrands && wasOpen) expandedAllBrands = false;
        renderCatalogPane();
      });
    });

    pane.querySelectorAll("[data-cc-pin]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault();
        pinProductForCompare(btn.getAttribute("data-cc-pin"));
      });
    });

    pane.querySelectorAll("[data-cc-pid]").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-cc-pin]")) return;
        navigateToProduct(card.getAttribute("data-cc-pid"));
      });
    });

    pane.querySelectorAll("[data-cc-all-brand]").forEach(function (b) {
      b.addEventListener("click", function () { navigateToBrandFilter(b.getAttribute("data-cc-all-brand")); });
    });

    pane.querySelectorAll("[data-cc-cmp-brand]").forEach(function (b) {
      b.addEventListener("click", function () {
        pickerBrand = b.getAttribute("data-cc-cmp-brand") || "ALL";
        switchSheetTab("compare");
        openPicker(comparePair[0] ? 1 : 0, pickerBrand);
      });
    });
  }

  // ------------------------------------------------------------------------
  // PARSE CHỈ SỐ ĐỊNH LƯỢNG ĐỂ TÔ ĐIỂM LỢI THẾ KHÁCH QUAN
  // ------------------------------------------------------------------------
  function parseFirstNum(str, rx) {
    var m = String(str || "").replace(/,/g, ".").match(rx);
    if (!m) return null;
    var n = Number(m[1]);
    return Number.isFinite(n) && n > 0 ? n : null;
  }

  function parseStorageGb(str) {
    var s = String(str || "");
    var best = null;
    var tbM = s.matchAll(/(\d+(?:\.\d+)?)\s*TB/gi);
    for (var m of tbM) {
      var val = Number(m[1]) * 1024;
      if (best === null || val > best) best = val;
    }
    var gbM = s.matchAll(/(\d+(?:\.\d+)?)\s*GB/gi);
    for (var g of gbM) {
      var v2 = Number(g[1]);
      if (best === null || v2 > best) best = v2;
    }
    return best;
  }

  function compareNumeric(va, vb, mode) {
    if (va === null || vb === null || va === vb) return 0;
    if (mode === "low") return va < vb ? 1 : 2;
    return va > vb ? 1 : 2;
  }

  function getPopularPresets() {
    var candidates = [
      ["iphone-18-pro-max", "samsung-galaxy-s26-ultra"],
      ["xiaomi-18-pro", "oppo-find-x9-ultra"],
      ["vivo-x300-ultra", "huawei-mate-90-pro-max"],
      ["xperia-1-viii", "pixel-11-pro-xl"],
    ];
    var out = [];
    for (var i = 0; i < candidates.length; i++) {
      var a = findProductById(candidates[i][0]);
      var b = findProductById(candidates[i][1]);
      if (a && b) out.push([a, b]);
    }
    // Dynamic fallback if any preset ID differs
    if (out.length < 3 && catalog.length >= 6) {
      var picked = [];
      BRAND_ORDER.forEach(function (br) {
        var first = catalog.find(function (p) { return normBrand(p.brand) === br && Number(getMinPriceVariant(p).price) > 0; });
        if (first) picked.push(first);
      });
      for (var j = 0; j + 1 < picked.length && out.length < 4; j += 2) {
        out.push([picked[j], picked[j + 1]]);
      }
    }
    return out.slice(0, 4);
  }

  function buildCompareGroups(a, b) {
    var va = getMinPriceVariant(a);
    var vb = getMinPriceVariant(b);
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

    function row(label, valA, valB, win, extraA, extraB, winLabel) {
      return {
        label: label,
        a: cleanSpecVal(valA) || "—",
        b: cleanSpecVal(valB) || "—",
        extraA: extraA || "",
        extraB: extraB || "",
        win: win || 0,
        winLabel: winLabel || "Lợi thế hơn",
        same: (cleanSpecVal(valA) || "—").toLowerCase() === (cleanSpecVal(valB) || "—").toLowerCase()
      };
    }

    var groups = [
      {
        title: "1. Giá bán",
        rows: [
          row(
            "Giá tham khảo thấp nhất",
            formatVnd(va.price),
            formatVnd(vb.price),
            compareNumeric(paNum, pbNum, "low"),
            (va.oldPrice ? "Giá gốc: " + formatVnd(va.oldPrice) + (va.discount ? " (" + va.discount + ")" : "") : "") + "\nNguồn giá: Tổng hợp",
            (vb.oldPrice ? "Giá gốc: " + formatVnd(vb.oldPrice) + (vb.discount ? " (" + vb.discount + ")" : "") : "") + "\nNguồn giá: Tổng hợp",
            "Giá thấp hơn"
          ),
          row("Phiên bản tiêu chuẩn", va.storage || "—", vb.storage || "—", 0)
        ]
      },
      {
        title: "2. Cấu hình & Bộ nhớ",
        rows: [
          row("Hệ điều hành", cfgA.os, cfgB.os),
          row("Chipset (CPU)", cfgA.chipset, cfgB.chipset),
          row("Tốc độ CPU", cfgA.cpu, cfgB.cpu),
          row("GPU", cfgA.gpu, cfgB.gpu),
          row("RAM", cfgA.ram, cfgB.ram, compareNumeric(ramA, ramB, "high"), "", "", "RAM lớn hơn"),
          row("Bộ nhớ trong", cfgA.storage, cfgB.storage, compareNumeric(romA, romB, "high"), "", "", "Bộ nhớ lớn hơn"),
          row("Thẻ nhớ ngoài", cfgA.externalMemory, cfgB.externalMemory)
        ]
      },
      {
        title: "3. Camera & Màn hình",
        rows: [
          row("Kích thước màn hình", cdA.screenSize, cdB.screenSize),
          row("Công nghệ & tần số quét", cdA.displayTech, cdB.displayTech, compareNumeric(hzA, hzB, "high"), "", "", "Tần số quét cao hơn"),
          row("Độ phân giải", cdA.resolution, cdB.resolution),
          row("Mặt kính bảo vệ", cdA.glassProtection, cdB.glassProtection),
          row("Camera sau", cdA.rearCamera, cdB.rearCamera),
          row("Quay video sau", cdA.rearVideo, cdB.rearVideo),
          row("Camera trước", cdA.frontCamera, cdB.frontCamera)
        ]
      },
      {
        title: "4. Pin & Sạc",
        rows: [
          row("Dung lượng pin", btA.capacity, btB.capacity, compareNumeric(batA, batB, "high"), "", "", "Pin cao hơn"),
          row("Công nghệ & tốc độ sạc", btA.chargingTech, btB.chargingTech, compareNumeric(chgA, chgB, "high"), "", "", "Sạc nhanh hơn"),
          row("Cổng sạc", btA.chargingPort, btB.chargingPort)
        ]
      },
      {
        title: "5. Tiện ích",
        rows: [
          row("Bảo mật", ftA.security, ftB.security),
          row("Kháng nước & bụi", ftA.waterDust, ftB.waterDust),
          row("Âm thanh / Loa", ftA.audio, ftB.audio),
          row("Cảm biến & điểm nhấn", ftA.special || ftA.sensors, ftB.special || ftB.sensors)
        ]
      },
      {
        title: "6. Kết nối",
        rows: [
          row("Mạng di động", cnA.network, cnB.network),
          row("SIM", cnA.sim, cnB.sim),
          row("Wi-Fi", cnA.wifi, cnB.wifi),
          row("Bluetooth", cnA.bluetooth, cnB.bluetooth),
          row("NFC / Kết nối khác", cnA.other, cnB.other)
        ]
      },
      {
        title: "7. Thiết kế & Chất liệu",
        rows: [
          row("Chất liệu", dsA.materials, dsB.materials),
          row("Kích thước", dsA.dimensions, dsB.dimensions),
          row("Trọng lượng", dsA.weight, dsB.weight, compareNumeric(wtA, wtB, "low"), "", "", "Nhẹ hơn"),
          row("Năm ra mắt", dsA.releaseDate || a.releaseYear, dsB.releaseDate || b.releaseYear)
        ]
      }
    ];

    var bullets = [];
    if (paNum && pbNum && paNum !== pbNum) {
      var cheaper = paNum < pbNum ? a : b;
      var diffP = Math.abs(paNum - pbNum);
      bullets.push("<b>" + esc(cheaper.name) + "</b> tiết kiệm chi phí hơn khoảng <b>" + formatVnd(diffP) + "</b>.");
    }
    var advA = [], advB = [];
    if (batA && batB && batA !== batB) (batA > batB ? advA : advB).push("pin " + Math.max(batA, batB) + " mAh");
    if (chgA && chgB && chgA !== chgB) (chgA > chgB ? advA : advB).push("sạc " + Math.max(chgA, chgB) + "W");
    if (hzA && hzB && hzA !== hzB) (hzA > hzB ? advA : advB).push("màn hình " + Math.max(hzA, hzB) + "Hz");
    if (romA && romB && romA !== romB) (romA > romB ? advA : advB).push("bộ nhớ lớn hơn");
    if (wtA && wtB && wtA !== wtB) (wtA < wtB ? advA : advB).push("trọng lượng nhẹ hơn (" + Math.min(wtA, wtB) + "g)");
    if (advA.length) bullets.push("<b>" + esc(a.name) + "</b> nổi bật hơn ở: " + advA.join(", ") + ".");
    if (advB.length) bullets.push("<b>" + esc(b.name) + "</b> nổi bật hơn ở: " + advB.join(", ") + ".");
    if (!bullets.length) bullets.push("Hai mẫu máy có thông số định lượng tương đương — hãy xem kỹ camera & thiết kế bên dưới.");

    return { groups: groups, bullets: bullets.slice(0, 3) };
  }

  function renderCompareInto(container, isStandalonePage) {
    if (!container) return;
    var a = findProductById(comparePair[0]);
    var b = findProductById(comparePair[1]);

    function slotHtml(p, idx) {
      if (!p) {
        return (
          '<button type="button" class="tw-cmp-slot is-empty" data-cmp-pick="' + idx + '">' +
          '  <span class="tw-cmp-slot-plus">+</span>' +
          '  <span>Chọn máy ' + (idx + 1) + '</span>' +
          '</button>'
        );
      }
      return (
        '<div class="tw-cmp-slot">' +
        '  <button type="button" class="tw-cmp-slot-clear" data-cmp-clear="' + idx + '" aria-label="Gỡ ' + esc(p.name) + '">×</button>' +
        '  <img class="tw-cmp-slot-img" src="' + esc(getProductImage(p)) + '" alt="' + esc(p.name) + '" onerror="this.onerror=null;this.src=\'' + FALLBACK_SVG + '\';" />' +
        '  <div class="tw-cmp-slot-name">' + esc(p.name) + '</div>' +
        '  <div class="tw-cmp-slot-price">' + esc(formatVnd(getMinPriceVariant(p).price)) + '</div>' +
        '  <button type="button" class="tw-cmp-slot-change" data-cmp-pick="' + idx + '">Đổi</button>' +
        '</div>'
      );
    }

    var html = "";
    if (isStandalonePage) {
      html +=
        '<div class="tw-cmp-page-head">' +
        '  <h1 class="tw-cmp-page-title">So sánh 2 điện thoại</h1>' +
        '  <button type="button" class="tw-cmp-back-btn" id="tw-cmp-go-phones">← Quay lại Di động</button>' +
        '</div>';
    }

    html +=
      '<div class="tw-cmp-sticky-slots">' +
      slotHtml(a, 0) +
      '  <button type="button" class="tw-cmp-swap-btn" data-cmp-swap aria-label="Đảo chỗ 2 máy" title="Đảo chỗ">' + SVG_SWAP + '</button>' +
      slotHtml(b, 1) +
      '</div>';

    if (a && b) {
      var res = buildCompareGroups(a, b);
      html +=
        '<div class="tw-cmp-toolbar">' +
        '  <label class="tw-cmp-diff-toggle">' +
        '    <input type="checkbox" data-cmp-diff ' + (diffOnly ? "checked" : "") + ' />' +
        '    <span>Chỉ xem điểm khác biệt</span>' +
        '  </label>' +
        '  <button type="button" class="tw-cmp-share-btn" data-cmp-share>' + SVG_LINK + '<span>Sao chép link so sánh</span></button>' +
        '</div>' +
        '<div class="tw-cmp-summary">' +
        '  <h3 class="tw-cmp-summary-title">Gợi ý lựa chọn nhanh</h3>' +
        '  <ul>' + res.bullets.map(function (bl) { return "<li>" + bl + "</li>"; }).join("") + '</ul>' +
        '  <div class="tw-cmp-summary-actions">' +
        '    <a class="tw-cmp-detail-link" href="#dien-thoai/' + encodeURIComponent(a.id) + '" data-cmp-detail="' + esc(a.id) + '" title="Xem chi tiết ' + esc(a.name) + '"><span>Chi tiết: ' + esc(a.name) + '</span></a>' +
        '    <a class="tw-cmp-detail-link" href="#dien-thoai/' + encodeURIComponent(b.id) + '" data-cmp-detail="' + esc(b.id) + '" title="Xem chi tiết ' + esc(b.name) + '"><span>Chi tiết: ' + esc(b.name) + '</span></a>' +
        '  </div>' +
        '</div>';

      var anyRowShown = false;
      var tableHtml = res.groups.map(function (g) {
        var rows = g.rows.filter(function (r) { return !diffOnly || !r.same; });
        if (!rows.length) return "";
        anyRowShown = true;
        return (
          '<section class="tw-cmp-group">' +
          '  <h3 class="tw-cmp-group-title">' + esc(g.title) + '</h3>' +
          rows.map(function (r) {
            return (
              '<div class="tw-cmp-row">' +
              '  <div class="tw-cmp-row-label">' + esc(r.label) + '</div>' +
              '  <div class="tw-cmp-row-vals">' +
              '    <div class="tw-cmp-val' + (r.win === 1 ? " is-better" : "") + '">' + esc(r.a) +
              (r.extraA ? '<span class="tw-cmp-note">' + esc(r.extraA.trim()) + '</span>' : '') +
              (r.win === 1 ? '<div class="tw-cmp-win-dot">' + esc(r.winLabel) + '</div>' : '') +
              '    </div>' +
              '    <div class="tw-cmp-val' + (r.win === 2 ? " is-better" : "") + '">' + esc(r.b) +
              (r.extraB ? '<span class="tw-cmp-note">' + esc(r.extraB.trim()) + '</span>' : '') +
              (r.win === 2 ? '<div class="tw-cmp-win-dot">' + esc(r.winLabel) + '</div>' : '') +
              '    </div>' +
              '  </div>' +
              '</div>'
            );
          }).join("") +
          '</section>'
        );
      }).join("");

      html += anyRowShown ? tableHtml : '<div class="tw-cmp-group tw-cmp-empty-diff">Hai mẫu máy giống hệt nhau ở mọi dòng đang hiển thị.</div>';
    } else {
      var presets = getPopularPresets();
      html +=
        '<div class="tw-cmp-presets">' +
        '  <h3 class="tw-cmp-presets-title">Cặp so sánh phổ biến</h3>' +
        '  <div class="tw-cmp-presets-grid">' +
        presets.map(function (pair) {
          return (
            '<button type="button" class="tw-cmp-preset-btn" data-cmp-preset-a="' + esc(pair[0].id) + '" data-cmp-preset-b="' + esc(pair[1].id) + '">' +
            '  <span>' + esc(pair[0].name) + '</span>' +
            '  <span class="tw-cmp-preset-vs">VS</span>' +
            '  <span>' + esc(pair[1].name) + '</span>' +
            '</button>'
          );
        }).join("") +
        '  </div>' +
        '</div>';
    }

    container.innerHTML = html;

    var backBtn = container.querySelector("#tw-cmp-go-phones");
    if (backBtn) backBtn.addEventListener("click", function () { window.location.hash = "#dien-thoai"; });

    container.querySelectorAll("[data-cmp-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () { openPicker(Number(btn.getAttribute("data-cmp-pick"))); });
    });
    container.querySelectorAll("[data-cmp-clear]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        comparePair[Number(btn.getAttribute("data-cmp-clear"))] = null;
        savePair(); syncBadges(); rerenderAllCompare(); renderCatalogPane();
      });
    });
    var swapBtn = container.querySelector("[data-cmp-swap]");
    if (swapBtn) swapBtn.addEventListener("click", function () {
      comparePair = [comparePair[1], comparePair[0]];
      savePair(); rerenderAllCompare();
      if (isStandalonePage && comparePair[0] && comparePair[1]) {
        history.replaceState(null, "", "#so-sanh?a=" + encodeURIComponent(comparePair[0]) + "&b=" + encodeURIComponent(comparePair[1]));
      }
    });
    var diffChk = container.querySelector("[data-cmp-diff]");
    if (diffChk) diffChk.addEventListener("change", function () {
      diffOnly = diffChk.checked;
      rerenderAllCompare();
    });
    var shareBtn = container.querySelector("[data-cmp-share]");
    if (shareBtn) shareBtn.addEventListener("click", function () {
      var url = window.location.origin + window.location.pathname +
        "#so-sanh?a=" + encodeURIComponent(comparePair[0]) + "&b=" + encodeURIComponent(comparePair[1]);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(function () {});
      }
      showToast("Đã sao chép link so sánh!");
    });
    container.querySelectorAll("[data-cmp-preset-a]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        comparePair = [btn.getAttribute("data-cmp-preset-a"), btn.getAttribute("data-cmp-preset-b")];
        savePair(); syncBadges(); rerenderAllCompare(); renderCatalogPane();
      });
    });
    container.querySelectorAll("[data-cmp-detail]").forEach(function (lnk) {
      lnk.addEventListener("click", function (e) {
        e.preventDefault();
        navigateToProduct(lnk.getAttribute("data-cmp-detail"));
      });
    });
  }

  function rerenderAllCompare() {
    var mPane = document.getElementById("tw-cc-pane-compare");
    if (mPane && sheetEl && sheetEl.classList.contains("is-open") && activeSheetTab === "compare") {
      renderCompareInto(mPane, false);
    }
    if (comparePageEl && !comparePageEl.classList.contains("hidden")) {
      renderCompareInto(comparePageEl, true);
    }
  }

  // ------------------------------------------------------------------------
  // PICKER SHEET / MODAL CHỌN MÁY
  // ------------------------------------------------------------------------
  function ensurePickerDom() {
    if (pickerBackdropEl) return;
    pickerBackdropEl = document.createElement("div");
    pickerBackdropEl.id = "tw-cc-picker-backdrop";
    pickerBackdropEl.setAttribute("role", "dialog");
    pickerBackdropEl.setAttribute("aria-modal", "true");
    pickerBackdropEl.innerHTML =
      '<div class="tw-cc-picker-sheet">' +
      '  <div class="tw-cc-picker-head">' +
      '    <div class="tw-cc-picker-title-row">' +
      '      <h3 class="tw-cc-picker-title" id="tw-cc-picker-title">Chọn máy so sánh</h3>' +
      '      <button type="button" class="tw-cc-icon-btn" id="tw-cc-picker-close" aria-label="Đóng">' + SVG_CLOSE + '</button>' +
      '    </div>' +
      '    <div class="tw-cc-search-wrap" style="margin-bottom:8px;">' +
      '      <span class="tw-cc-search-icon">' + SVG_SEARCH + '</span>' +
      '      <input type="search" id="tw-cc-picker-search" class="tw-cc-search-input" placeholder="Tìm nhanh điện thoại..." />' +
      '    </div>' +
      '    <div class="tw-cc-brand-strip" id="tw-cc-picker-brands" style="padding-bottom:4px;margin:0;"></div>' +
      '  </div>' +
      '  <div class="tw-cc-picker-list" id="tw-cc-picker-list"></div>' +
      '</div>';
    document.body.appendChild(pickerBackdropEl);

    pickerBackdropEl.addEventListener("click", function (e) {
      if (e.target === pickerBackdropEl) closePicker();
    });
    document.getElementById("tw-cc-picker-close").addEventListener("click", closePicker);
    document.getElementById("tw-cc-picker-search").addEventListener("input", function (e) {
      pickerSearch = e.target.value;
      renderPickerList();
    });
  }

  function openPicker(slotIdx, presetBrand) {
    ensurePickerDom();
    pickerSlot = slotIdx === 1 ? 1 : 0;
    if (presetBrand) pickerBrand = presetBrand;
    pickerSearch = "";
    document.getElementById("tw-cc-picker-title").textContent = "Chọn máy " + (pickerSlot + 1) + " để so sánh";
    document.getElementById("tw-cc-picker-search").value = "";
    pickerBackdropEl.classList.add("is-open");
    document.documentElement.classList.add("tw-cc-locked");
    document.body.classList.add("tw-cc-locked");
    renderPickerBrands();
    renderPickerList();
  }

  function closePicker() {
    if (!pickerBackdropEl) return;
    pickerBackdropEl.classList.remove("is-open");
    if (!sheetEl || !sheetEl.classList.contains("is-open")) {
      document.documentElement.classList.remove("tw-cc-locked");
      document.body.classList.remove("tw-cc-locked");
    }
  }

  function renderPickerBrands() {
    var wrap = document.getElementById("tw-cc-picker-brands");
    if (!wrap) return;
    var brands = getActiveBrands();
    wrap.innerHTML =
      '<button type="button" class="tw-cc-brand-chip' + (pickerBrand === "ALL" ? " is-active" : "") + '" data-pk-brand="ALL">Tất cả</button>' +
      brands.map(function (b) {
        return '<button type="button" class="tw-cc-brand-chip' + (pickerBrand === b.brand ? " is-active" : "") + '" data-pk-brand="' + esc(b.brand) + '">' + esc(b.label) + '</button>';
      }).join("");
    wrap.querySelectorAll("[data-pk-brand]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pickerBrand = btn.getAttribute("data-pk-brand");
        renderPickerBrands();
        renderPickerList();
      });
    });
  }

  function renderPickerList() {
    var listEl = document.getElementById("tw-cc-picker-list");
    if (!listEl) return;
    var q = normText(pickerSearch);
    var items = catalog.filter(function (p) {
      if (pickerBrand !== "ALL" && normBrand(p.brand) !== pickerBrand) return false;
      if (!q) return true;
      return normText(p.name + " " + p.brand + " " + (BRAND_LABELS[normBrand(p.brand)] || "")).indexOf(q) !== -1;
    }).slice(0, 80);

    listEl.innerHTML = items.length
      ? items.map(function (p) {
          var sub = [cleanSpecVal(p.specs?.config?.chipset), cleanSpecVal(p.specs?.config?.ram)].filter(Boolean).join(" · ") || (BRAND_LABELS[normBrand(p.brand)] || p.brand);
          return (
            '<button type="button" class="tw-cc-picker-item" data-pk-id="' + esc(p.id) + '">' +
            '  <img src="' + esc(getProductImage(p)) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK_SVG + '\';" />' +
            '  <div><div class="tw-cc-picker-item-name">' + esc(p.name) + '</div><div class="tw-cc-picker-item-sub">' + esc(sub) + '</div></div>' +
            '  <div class="tw-cc-picker-item-price">' + esc(formatVnd(getMinPriceVariant(p).price)) + '</div>' +
            '</button>'
          );
        }).join("")
      : '<div style="padding:28px;text-align:center;color:#6b7280;font-size:13.5px;">Không tìm thấy máy phù hợp.</div>';

    listEl.querySelectorAll("[data-pk-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        comparePair[pickerSlot] = btn.getAttribute("data-pk-id");
        savePair();
        syncBadges();
        closePicker();
        rerenderAllCompare();
        renderCatalogPane();
      });
    });
  }

  // ------------------------------------------------------------------------
  // STANDALONE #so-sanh ROUTE (Desktop + Mobile direct link)
  // ------------------------------------------------------------------------
  function ensureComparePageDom() {
    if (comparePageEl) return comparePageEl;
    comparePageEl = document.getElementById("tw-compare-page");
    if (!comparePageEl) {
      comparePageEl = document.createElement("section");
      comparePageEl.id = "tw-compare-page";
      comparePageEl.className = "hidden";
      var main = document.querySelector("main") || document.body;
      main.appendChild(comparePageEl);
    }
    return comparePageEl;
  }

  function applyHashCompareParams() {
    var h = window.location.hash || "";
    var qIdx = h.indexOf("?");
    if (qIdx !== -1) {
      var params = new URLSearchParams(h.slice(qIdx + 1));
      var pa = params.get("a");
      var pb = params.get("b");
      if (pa && findProductById(pa)) comparePair[0] = pa;
      if (pb && findProductById(pb)) comparePair[1] = pb;
      savePair();
    }
  }

  function syncRouteView() {
    var h = window.location.hash || "";
    var isCmp = /^#so-sanh(\?|$)/i.test(h);
    var pageEl = ensureComparePageDom();
    if (!isCmp) {
      pageEl.classList.add("hidden");
      syncBadges();
      return;
    }
    ensureCatalog().then(function () {
      applyHashCompareParams();
      ["home-view-container", "phones-section", "news-section", "blank-page-section", "product-detail-view"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });
      document.documentElement.classList.remove("tw-pd-active");
      pageEl.classList.remove("hidden");
      renderCompareInto(pageEl, true);
      syncBadges();
      window.scrollTo(0, 0);
    });
  }

  // ------------------------------------------------------------------------
  // OPEN / CLOSE POPUP SHEET
  // ------------------------------------------------------------------------
  function openCatalog(tab) {
    ensureSheetDom();
    document.documentElement.classList.add("tw-cc-locked");
    document.body.classList.add("tw-cc-locked");
    sheetEl.classList.add("is-open");
    sheetEl.setAttribute("aria-hidden", "false");
    switchSheetTab(tab || "catalog");
    ensureCatalog().then(function () {
      if (activeSheetTab === "compare") renderCompareInto(document.getElementById("tw-cc-pane-compare"), false);
      else renderCatalogPane();
      syncBadges();
    });
  }

  function closeSheet() {
    if (!sheetEl) return;
    sheetEl.classList.remove("is-open");
    sheetEl.setAttribute("aria-hidden", "true");
    if (!pickerBackdropEl || !pickerBackdropEl.classList.contains("is-open")) {
      document.documentElement.classList.remove("tw-cc-locked");
      document.body.classList.remove("tw-cc-locked");
    }
    syncBadges();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (pickerBackdropEl && pickerBackdropEl.classList.contains("is-open")) {
      e.stopPropagation(); closePicker(); return;
    }
    if (sheetEl && sheetEl.classList.contains("is-open")) {
      e.stopPropagation(); closeSheet();
    }
  }, true);

  window.addEventListener("hashchange", syncRouteView);

  readSavedPair();
  window.ThanhWindCatalogCompare = {
    openCatalog: openCatalog,
    closeSheet: closeSheet,
    pinProduct: pinProductForCompare,
    syncBadges: syncBadges,
    syncRouteView: syncRouteView,
    getPair: function () { return comparePair.slice(); }
  };

  function boot() {
    ensureComparePageDom();
    syncBadges();
    ensureCatalog().then(function () {
      if (/^#so-sanh(\?|$)/i.test(window.location.hash || "")) syncRouteView();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
