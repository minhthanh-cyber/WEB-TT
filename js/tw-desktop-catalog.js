(function () {
  "use strict";
  if (window.__TW_DESKTOP_CATALOG_INIT__) return;
  window.__TW_DESKTOP_CATALOG_INIT__ = true;

  var PAGE_SIZE = 20;
  var BRAND_ORDER = [
    "iPhone", "Samsung", "Xiaomi", "OPPO", "vivo", "realme",
    "HONOR", "OnePlus", "Google Pixel", "ROG Phone", "REDMAGIC",
    "Huawei", "Sony", "Nothing", "Infinix", "TECNO", "Motorola", "Nokia"
  ];

  var PLACEHOLDER_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160"><rect x="22" y="10" width="76" height="140" rx="14" fill="#f3f4f6" stroke="#d1d5db" stroke-width="2"/><rect x="44" y="18" width="32" height="5" rx="2.5" fill="#cbd5e1"/><circle cx="60" cy="138" r="4" fill="#cbd5e1"/></svg>'
  );

  var CHEV_SVG = '<svg class="tw-dc-sort-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

  var state = {
    products: [],
    brands: [],
    loaded: false,
    loading: false,
    callbacks: [],
    brand: "ALL",
    series: "ALL",
    sort: "featured",
    page: 1,
    skipNextHashReset: false
  };

  var viewEl = null;
  var bcEl = null;
  var countEl = null;
  var sortEl = null;
  var pillsEl = null;
  var gridEl = null;
  var pagerEl = null;

  function stripAccents(str) {
    var s = String(str || "").toLowerCase();
    try {
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
    } catch (e) {}
    return s;
  }

  function slugify(str) {
    return stripAccents(str).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isDesktop() {
    var w = window.innerWidth || document.documentElement.clientWidth || 1024;
    return w >= 1024;
  }

  function isCatalogRoute() {
    var p = (window.location.pathname || "/").toLowerCase();
    if (/login\.html|admin/i.test(p)) return false;
    var h = (window.location.hash || "").toLowerCase().trim();
    var qIdx = h.indexOf("?");
    var base = qIdx >= 0 ? h.slice(0, qIdx) : h;
    return base === "#dien-thoai" || base === "#dien-thoai/" || base === "#di-dong" || base === "#di-dong/";
  }

  function readQueryBrand() {
    var h = window.location.hash || "";
    var m = h.match(/[?&](?:hang|brand)=([^&]+)/i);
    if (!m) return "";
    try {
      return decodeURIComponent(m[1]).trim();
    } catch (e) {
      return "";
    }
  }

  function measureHeader() {
    var h = document.querySelector("header");
    var px = 64;
    if (h) {
      var r = h.getBoundingClientRect();
      if (r && r.height >= 40 && r.height <= 120) px = Math.round(r.height);
    }
    document.documentElement.style.setProperty("--tw-header-h", px + "px");
  }

  function normBrand(raw, name) {
    var b = String(raw || "").trim();
    var n = stripAccents(name || "");
    var bl = stripAccents(b);
    if (bl === "apple" || bl === "iphone" || (!b && n.indexOf("iphone") === 0)) return "iPhone";
    if (bl === "samsung") return "Samsung";
    if (bl === "xiaomi" || bl === "redmi" || bl === "poco") return "Xiaomi";
    if (bl === "oppo") return "OPPO";
    if (bl === "vivo" || bl === "iqoo") return "vivo";
    if (bl === "realme") return "realme";
    if (bl === "honor") return "HONOR";
    if (bl === "oneplus") return "OnePlus";
    if (bl === "google" || bl === "pixel" || bl === "google pixel") return "Google Pixel";
    if (bl === "asus" || bl === "rog" || bl === "rog phone") return "ROG Phone";
    if (bl === "redmagic" || bl === "nubia") return "REDMAGIC";
    if (bl === "huawei") return "Huawei";
    if (bl === "sony") return "Sony";
    if (bl === "nothing") return "Nothing";
    if (bl === "infinix") return "Infinix";
    if (bl === "tecno") return "TECNO";
    if (bl === "motorola" || bl === "moto") return "Motorola";
    if (bl === "nokia") return "Nokia";
    return b || "Khác";
  }

  function resolveBrandMatch(input) {
    if (!input || stripAccents(input) === "all" || stripAccents(input) === "tat ca") return "ALL";
    var target = stripAccents(normBrand(input, input));
    for (var i = 0; i < state.brands.length; i++) {
      if (stripAccents(state.brands[i]) === target) return state.brands[i];
    }
    for (var j = 0; j < state.brands.length; j++) {
      if (stripAccents(state.brands[j]).indexOf(target) !== -1) return state.brands[j];
    }
    return "ALL";
  }

  function parsePriceNumber(v) {
    if (typeof v === "number" && isFinite(v)) {
      return v > 0 ? Math.round(v) : 0;
    }
    if (!v) return 0;
    var s = stripAccents(String(v)).trim();
    var trM = s.match(/(\d+(?:[.,]\d+)?)\s*trieu/);
    if (trM) {
      var n = parseFloat(trM[1].replace(",", "."));
      return isFinite(n) && n > 0 ? Math.round(n * 1000000) : 0;
    }
    var digits = s.replace(/\D/g, "");
    if (digits.length >= 5) {
      var val = parseInt(digits, 10);
      return isFinite(val) && val > 0 ? val : 0;
    }
    return 0;
  }

  function fmtPrice(num, raw) {
    if (num && num > 0) {
      return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "₫";
    }
    var s = raw !== undefined && raw !== null ? String(raw).trim() : "";
    if (s && s !== "0") return s;
    return "Liên hệ";
  }

  function parseJsonMaybe(v) {
    if (typeof v !== "string") return v;
    var t = v.trim();
    if (!t || (t.charAt(0) !== "{" && t.charAt(0) !== "[")) return v;
    try { return JSON.parse(t); } catch (e) { return v; }
  }

  function pickFirstStr(obj, keys) {
    if (!obj || typeof obj !== "object") return "";
    for (var i = 0; i < keys.length; i++) {
      var v = obj[keys[i]];
      if (v !== undefined && v !== null && String(v).trim() !== "") {
        return typeof v === "string" ? v.trim() : String(v);
      }
    }
    return "";
  }

  function detectSeries(brand, name, rawSeries) {
    if (rawSeries && rawSeries.length <= 24) return rawSeries;
    var n = stripAccents(name);
    var m;

    if (brand === "iPhone") {
      if (/\biphone\s*fold\b/.test(n)) return "iPhone Fold";
      if (/\biphone\s*air\b/.test(n)) return "iPhone Air";
      m = n.match(/\biphone\s*(1[0-9]|20)\b/);
      if (m) return "iPhone " + m[1] + " Series";
      if (/\bse\b|\b16e\b|\b17e\b/.test(n)) return "iPhone SE / e";
      return "iPhone Series";
    }

    if (brand === "Samsung") {
      if (/\bz\s*fold\b/.test(n)) return "Galaxy Z Fold";
      if (/\bz\s*flip\b/.test(n)) return "Galaxy Z Flip";
      m = n.match(/\bs\s*(2[0-9])\b/);
      if (m) return "Galaxy S" + m[1];
      if (/\bgalaxy\s*a\d/.test(n) || /\ba[0-9]{2}\b/.test(n)) return "Galaxy A Series";
      if (/\bgalaxy\s*[mf]\d/.test(n)) return "Galaxy M / F";
      return "Galaxy Series";
    }

    if (brand === "Xiaomi") {
      if (/\bmix\s*(fold|flip)\b/.test(n)) return "MIX Fold / Flip";
      if (/\bredmi\s*note\b/.test(n)) return "Redmi Note";
      if (/\bredmi\s*turbo\b/.test(n)) return "Redmi Turbo";
      if (/\bredmi\s*k\d/.test(n)) return "Redmi K Series";
      if (/\bredmi\b/.test(n)) return "Redmi Series";
      if (/\bpoco\s*f\d/.test(n)) return "POCO F Series";
      if (/\bpoco\s*x\d/.test(n)) return "POCO X Series";
      if (/\bpoco\b/.test(n)) return "POCO";
      m = n.match(/\bxiaomi\s*(1[0-9]|20)\b/);
      if (m) return "Xiaomi " + m[1] + " Series";
      return "Xiaomi Series";
    }

    if (brand === "OPPO") {
      if (/\bfind\s*n\b/.test(n)) return "Find N Series";
      m = n.match(/\bfind\s*x(\d+)/);
      if (m) return "Find X" + m[1];
      m = n.match(/\breno\s*(\d{1,2})\b/);
      if (m) return "Reno" + m[1] + " Series";
      if (/\breno\b/.test(n)) return "Reno Series";
      if (/\bk\d{1,2}\b/.test(n)) return "K Series";
      if (/\ba\d{1,2}\b/.test(n)) return "A Series";
      return "OPPO Series";
    }

    if (brand === "vivo") {
      if (/\biqoo\b/.test(n)) return "iQOO";
      if (/\bx\s*fold\b/.test(n)) return "X Fold";
      m = n.match(/\bx(\d{3})\b/);
      if (m) return "X" + m[1] + " Series";
      m = n.match(/\bs(\d{2})\b/);
      if (m) return "S" + m[1] + " Series";
      if (/\bv\d{2}\b/.test(n)) return "V Series";
      if (/\by\d{2,3}\b/.test(n)) return "Y Series";
      if (/\bx\d/.test(n)) return "X Series";
      return "vivo Series";
    }

    if (brand === "realme") {
      if (/\bgt\b/.test(n)) return "GT Series";
      if (/\bneo\b/.test(n)) return "Neo Series";
      if (/\bnarzo\b/.test(n)) return "Narzo Series";
      if (/\bc\d{2}\b/.test(n)) return "C Series";
      return "realme Series";
    }

    if (brand === "HONOR") {
      if (/\bmagic\s*v/.test(n)) return "Magic V";
      m = n.match(/\bmagic\s*(\d)\b/);
      if (m) return "Magic" + m[1] + " Series";
      if (/\bmagic\b/.test(n)) return "Magic Series";
      if (/\bgt\b/.test(n)) return "GT Series";
      if (/\bx\d/.test(n)) return "X Series";
      return "HONOR Series";
    }

    if (brand === "OnePlus") {
      if (/\bopen\b/.test(n)) return "OnePlus Open";
      if (/\bace\b/.test(n)) return "Ace Series";
      if (/\bnord\b/.test(n)) return "Nord Series";
      m = n.match(/\boneplus\s*(1[0-9])\b/);
      if (m) return "OnePlus " + m[1];
      return "OnePlus Series";
    }

    if (brand === "Google Pixel") {
      if (/\bfold\b/.test(n)) return "Pixel Fold";
      m = n.match(/\bpixel\s*(\d{1,2})\s*a\b/);
      if (m) return "Pixel " + m[1] + "a";
      m = n.match(/\bpixel\s*(\d{1,2})\b/);
      if (m) return "Pixel " + m[1] + " Series";
      return "Pixel Series";
    }

    if (brand === "Huawei") {
      if (/\bmate\s*x/.test(n)) return "Mate X / XT";
      m = n.match(/\bmate\s*(\d{2})\b/);
      if (m) return "Mate " + m[1];
      m = n.match(/\bpura\s*(\d{2})\b/);
      if (m) return "Pura " + m[1];
      if (/\bnova\b/.test(n)) return "nova Series";
      if (/\bpocket\b/.test(n)) return "Pocket";
      return "Huawei Series";
    }

    if (brand === "Sony") {
      if (/\bxperia\s*10\b/.test(n)) return "Xperia 10";
      if (/\bxperia\s*5\b/.test(n)) return "Xperia 5";
      if (/\bxperia\s*1\b/.test(n)) return "Xperia 1";
      if (/\bpro\b/.test(n)) return "Xperia PRO";
      return "Xperia Series";
    }

    if (brand === "ROG Phone") {
      m = n.match(/\brog\s*phone\s*(\d{1,2})\b/);
      if (m) return "ROG Phone " + m[1];
      return "ROG Phone";
    }

    if (brand === "REDMAGIC") {
      m = n.match(/\bred\s*magic\s*(\d{1,2})\b/);
      if (m) return "REDMAGIC " + m[1];
      return "REDMAGIC";
    }

    return brand;
  }

  function normalizeProduct(raw, idx) {
    if (!raw || typeof raw !== "object") return null;
    if (raw.hidden === true || raw.is_hidden === true || raw.active === false || raw.published === false) return null;
    if (String(raw.status || "").toLowerCase() === "hidden") return null;

    var name = pickFirstStr(raw, ["name", "title", "model", "product_name"]);
    if (!name) return null;
    var brand = normBrand(pickFirstStr(raw, ["brand", "manufacturer", "hang"]), name);
    var id = pickFirstStr(raw, ["id", "slug", "sku"]) || slugify(name + "-" + idx);
    var slug = pickFirstStr(raw, ["slug"]) || slugify(name);

    var imgs = parseJsonMaybe(raw.images);
    var img = pickFirstStr(raw, ["image", "thumbnail", "img", "image_url", "cover"]);
    if (!img && Object.prototype.toString.call(imgs) === "[object Array]" && imgs.length) {
      img = typeof imgs[0] === "string" ? imgs[0] : pickFirstStr(imgs[0], ["url", "src", "image"]);
    }
    if (img && img.indexOf("http") !== 0 && img.indexOf("/") !== 0 && img.indexOf("data:") !== 0) {
      img = "./" + img;
    }

    var rawPrice = raw.price !== undefined ? raw.price : (raw.sale_price !== undefined ? raw.sale_price : raw.price_vnd);
    var priceNum = parsePriceNumber(rawPrice);
    if (!priceNum) {
      var vars = parseJsonMaybe(raw.variants || raw.storage_options || raw.options);
      if (Object.prototype.toString.call(vars) === "[object Array]" && vars.length) {
        var minV = 0;
        for (var vi = 0; vi < vars.length; vi++) {
          var vp = vars[vi] && typeof vars[vi] === "object" ? parsePriceNumber(vars[vi].price) : 0;
          if (vp > 0 && (!minV || vp < minV)) minV = vp;
        }
        if (minV > 0) priceNum = minV;
      }
    }

    var yearNum = parseInt(pickFirstStr(raw, ["year", "release_year", "nam"]), 10) || 0;
    var badgeStr = pickFirstStr(raw, ["badge", "tag", "label"]);
    var isNew = yearNum >= 2026 || /2026|moi|new/i.test(stripAccents(badgeStr)) || /2026/.test(name) || raw.is_new === true;
    var rawSeries = pickFirstStr(raw, ["series", "line", "product_line", "sub_brand"]);
    var series = detectSeries(brand, name, rawSeries);

    return {
      order: idx,
      id: id,
      slug: slug,
      name: name,
      brand: brand,
      series: series,
      image: img || PLACEHOLDER_IMG,
      priceNum: priceNum,
      priceText: fmtPrice(priceNum, rawPrice),
      yearNum: yearNum,
      isNew: isNew
    };
  }

  function extractArray(payload) {
    if (!payload) return null;
    if (Object.prototype.toString.call(payload) === "[object Array]") return payload;
    if (typeof payload === "object") {
      if (Object.prototype.toString.call(payload.products) === "[object Array]") return payload.products;
      if (Object.prototype.toString.call(payload.data) === "[object Array]") return payload.data;
      if (Object.prototype.toString.call(payload.items) === "[object Array]") return payload.items;
    }
    return null;
  }

  function finalizeProducts(rawList) {
    var out = [];
    var seen = {};
    var bCounts = {};
    for (var i = 0; i < rawList.length; i++) {
      var p = normalizeProduct(rawList[i], i);
      if (!p || seen[p.id]) continue;
      seen[p.id] = true;
      out.push(p);
      bCounts[p.brand] = (bCounts[p.brand] || 0) + 1;
    }

    var brands = [];
    for (var b in bCounts) {
      if (Object.prototype.hasOwnProperty.call(bCounts, b)) brands.push(b);
    }
    brands.sort(function (a, b) {
      var ia = BRAND_ORDER.indexOf(a);
      var ib = BRAND_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return bCounts[b] - bCounts[a];
    });

    state.products = out;
    state.brands = brands;
    state.loaded = true;
    state.loading = false;

    var cbs = state.callbacks.slice();
    state.callbacks = [];
    for (var k = 0; k < cbs.length; k++) {
      try { cbs[k](); } catch (e) {}
    }
  }

  function ensureProducts(cb) {
    if (state.loaded) {
      if (cb) cb();
      return;
    }
    if (cb) state.callbacks.push(cb);
    if (state.loading) return;
    state.loading = true;

    var winCandidates = [window.__TW_PRODUCTS__, window.ALL_PRODUCTS, window.products, window.catalogProducts];
    for (var i = 0; i < winCandidates.length; i++) {
      var arr = extractArray(winCandidates[i]);
      if (arr && arr.length > 0) {
        finalizeProducts(arr);
        return;
      }
    }

    if (typeof window.fetch === "function") {
      window.fetch("./data/products.json", { cache: "no-cache" })
        .then(function (r) { return r && r.ok ? r.json() : []; })
        .then(function (json) { finalizeProducts(extractArray(json) || []); })
        .catch(function () { finalizeProducts([]); });
    } else {
      finalizeProducts([]);
    }
  }

  function buildShell() {
    if (viewEl) return;

    viewEl = el("section");
    viewEl.id = "tw-dc-view";
    viewEl.setAttribute("aria-label", "Danh sách điện thoại");

    var wrap = el("div", "tw-dc-wrap");

    var topBar = el("div", "tw-dc-top-bar");
    bcEl = el("nav", "tw-dc-bc");
    bcEl.setAttribute("aria-label", "Đường dẫn");
    topBar.appendChild(bcEl);

    var controls = el("div", "tw-dc-controls");
    countEl = el("span", "tw-dc-count", "");
    controls.appendChild(countEl);

    var sortWrap = el("div", "tw-dc-sort-wrap");
    sortEl = el("select", "tw-dc-sort");
    sortEl.setAttribute("aria-label", "Sắp xếp sản phẩm");
    var opts = [
      { v: "featured", t: "Nổi bật nhất" },
      { v: "price_desc", t: "Sắp xếp theo giá: cao đến thấp" },
      { v: "price_asc", t: "Sắp xếp theo giá: thấp đến cao" },
      { v: "newest", t: "Mới nhất" },
      { v: "name_asc", t: "Tên: A → Z" }
    ];
    for (var i = 0; i < opts.length; i++) {
      var o = document.createElement("option");
      o.value = opts[i].v;
      o.textContent = opts[i].t;
      sortEl.appendChild(o);
    }
    sortEl.addEventListener("change", function () {
      state.sort = sortEl.value;
      state.page = 1;
      render();
    });
    sortWrap.appendChild(sortEl);
    var chevBox = el("span");
    chevBox.innerHTML = CHEV_SVG;
    sortWrap.appendChild(chevBox.firstChild);
    controls.appendChild(sortWrap);

    topBar.appendChild(controls);
    wrap.appendChild(topBar);

    pillsEl = el("div", "tw-dc-pills");
    wrap.appendChild(pillsEl);

    gridEl = el("div", "tw-dc-grid");
    wrap.appendChild(gridEl);

    pagerEl = el("div", "tw-dc-pager");
    wrap.appendChild(pagerEl);

    viewEl.appendChild(wrap);

    var mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.appendChild(viewEl);
    } else {
      var headerEl = document.querySelector("header");
      if (headerEl && headerEl.parentNode) {
        headerEl.parentNode.insertBefore(viewEl, headerEl.nextSibling);
      } else {
        document.body.appendChild(viewEl);
      }
    }
  }

  function getFilteredSorted() {
    var list = [];
    for (var i = 0; i < state.products.length; i++) {
      var p = state.products[i];
      if (state.brand !== "ALL" && p.brand !== state.brand) continue;
      if (state.series !== "ALL" && p.series !== state.series) continue;
      list.push(p);
    }

    list.sort(function (a, b) {
      if (state.sort === "price_desc") {
        if (a.priceNum > 0 && b.priceNum <= 0) return -1;
        if (b.priceNum > 0 && a.priceNum <= 0) return 1;
        if (b.priceNum !== a.priceNum) return b.priceNum - a.priceNum;
        return a.order - b.order;
      }
      if (state.sort === "price_asc") {
        if (a.priceNum > 0 && b.priceNum <= 0) return -1;
        if (b.priceNum > 0 && a.priceNum <= 0) return 1;
        if (a.priceNum !== b.priceNum) return a.priceNum - b.priceNum;
        return a.order - b.order;
      }
      if (state.sort === "newest") {
        if (b.yearNum !== a.yearNum) return b.yearNum - a.yearNum;
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        if (b.priceNum !== a.priceNum) return b.priceNum - a.priceNum;
        return a.order - b.order;
      }
      if (state.sort === "name_asc") {
        if (a.name.localeCompare) return a.name.localeCompare(b.name, "vi");
        return a.name < b.name ? -1 : (a.name > b.name ? 1 : 0);
      }
      // featured
      if (a.isNew && !b.isNew) return -1;
      if (!a.isNew && b.isNew) return 1;
      if (a.priceNum > 0 && b.priceNum <= 0) return -1;
      if (b.priceNum > 0 && a.priceNum <= 0) return 1;
      return a.order - b.order;
    });

    return list;
  }

  function getSeriesForBrand(brand) {
    var counts = {};
    var order = [];
    for (var i = 0; i < state.products.length; i++) {
      var p = state.products[i];
      if (p.brand !== brand) continue;
      if (!counts[p.series]) {
        counts[p.series] = 0;
        order.push(p.series);
      }
      counts[p.series]++;
    }
    order.sort(function (a, b) {
      if (a === "iQOO") return -1;
      if (b === "iQOO") return 1;
      var na = parseInt((a.match(/\d+/) || ["0"])[0], 10);
      var nb = parseInt((b.match(/\d+/) || ["0"])[0], 10);
      if (nb !== na && (na >= 10 || nb >= 10)) return nb - na;
      return counts[b] - counts[a];
    });
    return order;
  }

  function renderBreadcrumb() {
    bcEl.innerHTML = "";
    var home = el("a", "", "Trang chủ");
    home.href = "#trang-chu";
    bcEl.appendChild(home);

    bcEl.appendChild(el("span", "tw-dc-bc-sep", "/"));

    if (state.brand === "ALL") {
      bcEl.appendChild(el("strong", "tw-dc-bc-cur", "Điện thoại"));
    } else {
      var allBtn = el("button", "tw-dc-bc-btn", "Điện thoại");
      allBtn.type = "button";
      allBtn.addEventListener("click", function () {
        state.brand = "ALL";
        state.series = "ALL";
        state.page = 1;
        render();
      });
      bcEl.appendChild(allBtn);

      bcEl.appendChild(el("span", "tw-dc-bc-sep", "/"));

      if (state.series === "ALL") {
        bcEl.appendChild(el("strong", "tw-dc-bc-cur", state.brand));
      } else {
        var brandBtn = el("button", "tw-dc-bc-btn", state.brand);
        brandBtn.type = "button";
        brandBtn.addEventListener("click", function () {
          state.series = "ALL";
          state.page = 1;
          render();
        });
        bcEl.appendChild(brandBtn);

        bcEl.appendChild(el("span", "tw-dc-bc-sep", "/"));
        bcEl.appendChild(el("strong", "tw-dc-bc-cur", state.series));
      }
    }
  }

  function renderPills() {
    pillsEl.innerHTML = "";
    if (!state.loaded) return;

    if (state.brand === "ALL") {
      var allBrandBtn = el("button", "tw-dc-pill is-active", "Tất cả");
      allBrandBtn.type = "button";
      pillsEl.appendChild(allBrandBtn);

      for (var i = 0; i < state.brands.length; i++) {
        (function (brand) {
          var b = el("button", "tw-dc-pill", brand);
          b.type = "button";
          b.addEventListener("click", function () {
            state.brand = brand;
            state.series = "ALL";
            state.page = 1;
            render();
          });
          pillsEl.appendChild(b);
        })(state.brands[i]);
      }
      return;
    }

    var backAll = el("button", "tw-dc-pill is-ghost", "‹ Đổi hãng");
    backAll.type = "button";
    backAll.addEventListener("click", function () {
      state.brand = "ALL";
      state.series = "ALL";
      state.page = 1;
      render();
    });
    pillsEl.appendChild(backAll);

    var seriesList = getSeriesForBrand(state.brand);
    var hasMultiSeries = seriesList.length > 1 || (seriesList.length === 1 && seriesList[0] !== state.brand);
    if (!hasMultiSeries) return;

    var hasActive = state.series !== "ALL";
    for (var s = 0; s < seriesList.length; s++) {
      (function (ser) {
        var isAct = state.series === ser;
        var cls = "tw-dc-pill" + (isAct ? " is-active" : (hasActive ? " is-soft" : ""));
        var sb = el("button", cls, ser);
        sb.type = "button";
        sb.addEventListener("click", function () {
          state.series = (state.series === ser) ? "ALL" : ser;
          state.page = 1;
          render();
        });
        pillsEl.appendChild(sb);
      })(seriesList[s]);
    }
  }

  function renderPager(totalPages) {
    pagerEl.innerHTML = "";
    if (totalPages <= 1) return;

    function goPage(p) {
      if (p < 1 || p > totalPages || p === state.page) return;
      state.page = p;
      render();
      if (window.scrollTo) {
        try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
      }
    }

    var prev = el("button", "tw-dc-pg-btn", "‹");
    prev.type = "button";
    prev.disabled = state.page <= 1;
    prev.setAttribute("aria-label", "Trang trước");
    prev.addEventListener("click", function () { goPage(state.page - 1); });
    pagerEl.appendChild(prev);

    var pages = [];
    for (var i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - state.page) <= 1) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }

    for (var k = 0; k < pages.length; k++) {
      (function (item) {
        if (item === "...") {
          pagerEl.appendChild(el("span", "tw-dc-pg-dots", "…"));
          return;
        }
        var btn = el("button", "tw-dc-pg-btn" + (item === state.page ? " is-active" : ""), String(item));
        btn.type = "button";
        btn.addEventListener("click", function () { goPage(item); });
        pagerEl.appendChild(btn);
      })(pages[k]);
    }

    var next = el("button", "tw-dc-pg-btn", "›");
    next.type = "button";
    next.disabled = state.page >= totalPages;
    next.setAttribute("aria-label", "Trang sau");
    next.addEventListener("click", function () { goPage(state.page + 1); });
    pagerEl.appendChild(next);
  }

  function render() {
    if (!viewEl) return;
    renderBreadcrumb();
    renderPills();

    if (!state.loaded) {
      countEl.textContent = "Đang tải...";
      gridEl.innerHTML = "";
      gridEl.appendChild(el("div", "tw-dc-empty", "Đang tải danh sách sản phẩm..."));
      pagerEl.innerHTML = "";
      return;
    }

    var list = getFilteredSorted();
    var total = list.length;
    var totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    if (total === 0) {
      countEl.textContent = "Hiển thị 0 kết quả";
      gridEl.innerHTML = "";
      var empty = el("div", "tw-dc-empty");
      empty.appendChild(el("div", "", "Chưa có sản phẩm phù hợp bộ lọc hiện tại."));
      var rst = el("button", "tw-dc-empty-btn", "Xem tất cả điện thoại");
      rst.type = "button";
      rst.addEventListener("click", function () {
        state.brand = "ALL";
        state.series = "ALL";
        state.page = 1;
        render();
      });
      empty.appendChild(rst);
      gridEl.appendChild(empty);
      pagerEl.innerHTML = "";
      return;
    }

    var startIdx = (state.page - 1) * PAGE_SIZE;
    var endIdx = Math.min(total, startIdx + PAGE_SIZE);
    countEl.textContent = "Hiển thị " + (startIdx + 1) + "–" + endIdx + " của " + total + " kết quả";

    var frag = document.createDocumentFragment();
    for (var i = startIdx; i < endIdx; i++) {
      (function (p) {
        var card = el("a", "tw-dc-card");
        card.href = "#dien-thoai/" + p.slug;
        card.setAttribute("data-product-id", p.id);
        card.setAttribute("data-product-slug", p.slug);

        var cmpBtn = el("button", "tw-dc-cmp-quick", "+ So sánh");
        cmpBtn.type = "button";
        cmpBtn.title = "So sánh " + p.name;
        cmpBtn.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          window.location.hash = "#so-sanh?ids=" + encodeURIComponent(p.slug);
        });
        card.appendChild(cmpBtn);

        var imgBox = el("div", "tw-dc-img-box");
        var im = el("img", "tw-dc-img");
        im.src = p.image;
        im.alt = p.name;
        im.loading = "lazy";
        im.decoding = "async";
        im.onerror = function () { this.onerror = null; this.src = PLACEHOLDER_IMG; };
        imgBox.appendChild(im);
        card.appendChild(imgBox);

        var info = el("div", "tw-dc-info");
        info.appendChild(el("h3", "tw-dc-name", p.name));
        info.appendChild(el("p", "tw-dc-price", p.priceText));
        info.appendChild(el("p", "tw-dc-price-src", "Nguồn giá: Tổng hợp"));
        card.appendChild(info);

        frag.appendChild(card);
      })(list[i]);
    }

    gridEl.innerHTML = "";
    gridEl.appendChild(frag);
    renderPager(totalPages);
  }

  function activateView() {
    buildShell();
    measureHeader();
    document.body.classList.add("tw-dc-active");
    ensureProducts(function () {
      var qb = readQueryBrand();
      if (qb) {
        state.brand = resolveBrandMatch(qb);
        state.series = "ALL";
      }
      render();
    });
    render();
  }

  function deactivateView() {
    document.body.classList.remove("tw-dc-active");
  }

  function openCatalog(brand) {
    if (!isDesktop()) return;
    buildShell();
    measureHeader();
    state.skipNextHashReset = true;
    if (!isCatalogRoute()) {
      window.location.hash = "#dien-thoai";
    } else {
      state.skipNextHashReset = false;
    }
    document.body.classList.add("tw-dc-active");
    if (window.scrollTo) window.scrollTo(0, 0);

    ensureProducts(function () {
      state.brand = brand ? resolveBrandMatch(brand) : "ALL";
      state.series = "ALL";
      state.page = 1;
      render();
    });
  }

  window.__TW_OPEN_CATALOG__ = openCatalog;

  function syncRoute() {
    if (isDesktop() && isCatalogRoute()) {
      if (state.skipNextHashReset) {
        state.skipNextHashReset = false;
        activateView();
        return;
      }
      var qb = readQueryBrand();
      if (qb && state.loaded) {
        state.brand = resolveBrandMatch(qb);
        state.series = "ALL";
        state.page = 1;
      }
      activateView();
    } else {
      state.skipNextHashReset = false;
      deactivateView();
    }
  }

  function boot() {
    measureHeader();
    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("resize", function () {
      measureHeader();
      syncRoute();
    }, { passive: true });
    document.addEventListener("tw:catalog-filter", function (ev) {
      var b = ev && ev.detail ? ev.detail.brand : "ALL";
      openCatalog(b);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();