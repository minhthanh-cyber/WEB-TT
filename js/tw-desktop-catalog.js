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

  
  /* TW_BRAND_WAVE_START */
  var REPO_BRAND_LOGOS = {"iPhone":{"src":"./assets/icons/apple-touch-icon.png","mode":"icon"},"Samsung":{"src":"./assets/brands/samsung.png","mode":"wordmark"},"Xiaomi":{"src":"./assets/brands/xiaomi.png","mode":"wordmark"},"OPPO":{"src":"./assets/brands/oppo.png","mode":"wordmark"},"vivo":{"src":"./assets/brands/vivo.png","mode":"wordmark"},"realme":{"src":"./assets/brands/realme.jpg","mode":"wordmark"},"HONOR":{"src":"./assets/brands/honor.png","mode":"wordmark"},"OnePlus":{"src":"./assets/brands/one-plus.jpg","mode":"wordmark"},"Google Pixel":{"src":"./assets/brands/google-pixel.webp","mode":"wordmark"},"REDMAGIC":{"src":"./assets/brands/redmagic.webp","mode":"wordmark"},"Huawei":{"src":"./assets/brands/huawei.png","mode":"wordmark"},"Sony":{"src":"./assets/brands/sony.webp","mode":"wordmark"},"Motorola":{"src":"./assets/brands/motorola.png","mode":"wordmark"}};

  var FALLBACK_BRAND_SVGS = {
    "ALL": {
      mode: "icon",
      svg: '<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><rect x="1.5" y="1.5" width="5.2" height="5.2" rx="1.2"/><rect x="9.3" y="1.5" width="5.2" height="5.2" rx="1.2"/><rect x="1.5" y="9.3" width="5.2" height="5.2" rx="1.2"/><rect x="9.3" y="9.3" width="5.2" height="5.2" rx="1.2"/></svg>'
    },
    "iPhone": {
      mode: "icon",
      svg: '<svg viewBox="0 0 24 24" width="13" height="13" fill="#1d1d1f" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>'
    },
    "Samsung": {
      mode: "wordmark",
      svg: '<svg viewBox="0 0 78 16" height="11.5" aria-hidden="true"><text x="39" y="12.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="11.5" letter-spacing="1.1" fill="#1428A0">SAMSUNG</text></svg>'
    },
    "Xiaomi": {
      mode: "icon",
      svg: '<svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true"><rect width="18" height="18" rx="4.5" fill="#FF6900"/><path d="M4.2 12.6V6.6h3.9c1.2 0 1.9.7 1.9 1.9v4.1H8.4V8.8c0-.45-.25-.7-.7-.7H5.8v4.5H4.2zm2.3 0V9.5h1.2v3.1H6.5zm5.2 0V6.6h1.6v6h-1.6z" fill="#fff"/></svg>'
    },
    "OPPO": {
      mode: "wordmark",
      svg: '<svg viewBox="0 0 46 16" height="12.5" aria-hidden="true"><text x="23" y="12.2" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="13.5" letter-spacing="0.3" fill="#00834E">oppo</text></svg>'
    },
    "vivo": {
      mode: "wordmark",
      svg: '<svg viewBox="0 0 38 16" height="12.5" aria-hidden="true"><text x="19" y="12.3" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="14" letter-spacing="-0.2" fill="#415FFF">vivo</text></svg>'
    },
    "realme": {
      mode: "icon",
      svg: '<svg viewBox="0 0 8 14" width="7" height="12" aria-hidden="true"><rect x="1" y="2" width="5.5" height="10" rx="2.75" fill="#FFC915"/></svg>'
    },
    "HONOR": {
      mode: "wordmark",
      svg: '<svg viewBox="0 0 56 16" height="11.5" aria-hidden="true"><text x="28" y="12.3" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="11.5" letter-spacing="1.4" fill="#1d1d1f">HONOR</text></svg>'
    },
    "OnePlus": {
      mode: "icon",
      svg: '<svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true"><rect x="1" y="3" width="13.5" height="13.5" rx="1.8" fill="none" stroke="#EB0028" stroke-width="1.8"/><text x="7.8" y="13.2" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="8.6" fill="#EB0028">1</text><path d="M14.3 1.5v5.4M11.6 4.2H17" stroke="#EB0028" stroke-width="1.8" stroke-linecap="square"/></svg>'
    },
    "Google Pixel": {
      mode: "icon",
      svg: '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>'
    },
    "ROG Phone": {
      mode: "icon",
      svg: '<svg viewBox="0 0 28 18" width="18" height="12" aria-hidden="true"><path d="M2 13.5L9.5 4.2l6.2 4.3L26 2.5 21 12.8l-7.2 3.1-3.1-4.3 4.5-1.6-2.6-2-6.5 5.5z" fill="#E60012"/></svg>'
    },
    "REDMAGIC": {
      mode: "icon",
      svg: '<svg viewBox="0 0 18 18" width="13" height="13" aria-hidden="true"><polygon points="9,1.2 16.5,9 9,16.8 1.5,9" fill="none" stroke="#D71920" stroke-width="2"/><polygon points="9,4.8 13,9 9,13.2 5,9" fill="#D71920"/></svg>'
    },
    "Huawei": {
      mode: "icon",
      svg: '<svg viewBox="0 0 24 20" width="15" height="12.5" aria-hidden="true"><g fill="#CF0A2C"><ellipse cx="12" cy="8.4" rx="1.9" ry="5.9"/><ellipse cx="7.4" cy="10.2" rx="1.8" ry="5.5" transform="rotate(-28 7.4 10.2)"/><ellipse cx="16.6" cy="10.2" rx="1.8" ry="5.5" transform="rotate(28 16.6 10.2)"/><ellipse cx="4.8" cy="13.4" rx="1.6" ry="4.5" transform="rotate(-56 4.8 13.4)"/><ellipse cx="19.2" cy="13.4" rx="1.6" ry="4.5" transform="rotate(56 19.2 13.4)"/></g></svg>'
    },
    "Sony": {
      mode: "wordmark",
      svg: '<svg viewBox="0 0 46 16" height="11.5" aria-hidden="true"><text x="23" y="12.3" text-anchor="middle" font-family="Georgia,Times New Roman,serif" font-weight="700" font-size="12.2" letter-spacing="1.6" fill="#1d1d1f">SONY</text></svg>'
    },
    "Motorola": {
      mode: "icon",
      svg: '<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><circle cx="10" cy="10" r="9.2" fill="#1d1d1f"/><path d="M5.2 14.4L8.1 5.4 10 10.6 11.9 5.4l2.9 9h-1.6l-1.4-4.7-1.4 3.6h-.8l-1.4-3.6-1.4 4.7z" fill="#fff"/></svg>'
    }
  };

  function appendSvgFallback(btn, key, labelText) {
    var fb = FALLBACK_BRAND_SVGS[key];
    if (!fb) {
      btn.appendChild(el("span", "tw-dc-pill-txt", labelText));
      return;
    }
    var iconWrap = el("span", "tw-dc-pill-svg");
    iconWrap.innerHTML = fb.svg;
    btn.appendChild(iconWrap);
    if (fb.mode === "icon") {
      btn.appendChild(el("span", "tw-dc-pill-txt", labelText));
    } else {
      btn.classList.add("is-wordmark-only");
      btn.setAttribute("aria-label", labelText);
      btn.title = labelText;
    }
  }

  function appendBrandContent(btn, brand) {
    if (brand === "ALL") {
      appendSvgFallback(btn, "ALL", "Tất cả");
      return;
    }
    var repo = REPO_BRAND_LOGOS[brand];
    if (repo && repo.src) {
      var img = document.createElement("img");
      img.className = "tw-dc-pill-logo-img";
      img.src = repo.src;
      img.alt = brand;
      img.loading = "eager";
      img.decoding = "async";
      img.onerror = function () {
        this.onerror = null;
        btn.innerHTML = "";
        btn.classList.remove("is-wordmark-only");
        appendSvgFallback(btn, brand, brand);
      };
      btn.appendChild(img);
      if (repo.mode === "icon") {
        btn.appendChild(el("span", "tw-dc-pill-txt", brand));
      } else {
        btn.classList.add("is-wordmark-only");
        btn.setAttribute("aria-label", brand);
        btn.title = brand;
      }
      return;
    }
    appendSvgFallback(btn, brand, brand);
  }

  function findWavePill(node, root) {
    var cur = node;
    while (cur && cur !== root && cur.nodeType === 1) {
      if (cur.classList && cur.classList.contains("tw-dc-pill")) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function clearWave(container) {
    if (!container) return;
    var items = container.querySelectorAll(".tw-dc-pill");
    for (var i = 0; i < items.length; i++) {
      var node = items[i];
      node.classList.remove("is-wave-0", "is-wave-1", "is-wave-2");
      node.style.removeProperty("--tw-la");
      node.style.removeProperty("--tw-lb");
      node.style.removeProperty("--tw-la-d");
      node.style.removeProperty("--tw-lb-d");
    }
  }

  function bindPillWave(container) {
    if (!container || container.getAttribute("data-tw-wave-bound") === "1") return;
    container.setAttribute("data-tw-wave-bound", "1");

    var lastIdx = -1;
    var lastX = 0;
    var lastY = 0;
    var rafId = 0;
    var cachedItems = null;
    var cachedRects = null;
    var cachedCount = -1;

    function canHover() {
      try {
        return !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
      } catch (e) {
        return (window.innerWidth || 1024) >= 1024;
      }
    }

    function invalidateRects() {
      cachedItems = null;
      cachedRects = null;
      cachedCount = -1;
    }

    function measureRects() {
      var items = container.querySelectorAll(".tw-dc-pill");
      var rects = [];
      for (var i = 0; i < items.length; i++) {
        rects.push(items[i].getBoundingClientRect());
      }
      cachedItems = items;
      cachedRects = rects;
      cachedCount = items.length;
    }

    function applyLightWave() {
      rafId = 0;
      if (!canHover()) return;
      var curLen = container.querySelectorAll(".tw-dc-pill").length;
      if (!cachedItems || !cachedRects || cachedCount !== curLen) {
        measureRects();
      }
      if (!cachedItems || !cachedItems.length) return;

      var activeRowTop = null;
      var minRowDist = 9999;
      for (var r = 0; r < cachedRects.length; r++) {
        var rc = cachedRects[r];
        var cy = rc.top + rc.height * 0.5;
        var dy = Math.abs(lastY - cy);
        if (dy < minRowDist && dy <= rc.height + 10) {
          minRowDist = dy;
          activeRowTop = rc.top;
        }
      }

      var radius = 175;
      for (var i = 0; i < cachedItems.length; i++) {
        var node = cachedItems[i];
        var rect = cachedRects[i];
        if (activeRowTop === null || Math.abs(rect.top - activeRowTop) > 10) {
          node.style.removeProperty("--tw-la");
          node.style.removeProperty("--tw-lb");
          node.style.removeProperty("--tw-la-d");
          node.style.removeProperty("--tw-lb-d");
          continue;
        }
        var centerX = rect.left + rect.width * 0.5;
        var dist = Math.abs(lastX - centerX);
        if (dist >= radius) {
          node.style.removeProperty("--tw-la");
          node.style.removeProperty("--tw-lb");
          node.style.removeProperty("--tw-la-d");
          node.style.removeProperty("--tw-lb-d");
          continue;
        }
        var t = 1 - dist / radius;
        var w = t * t * (3 - 2 * t);
        var lx = Math.round(lastX - rect.left);
        node.style.setProperty("--tw-lx", lx + "px");
        node.style.setProperty("--tw-la", (w * 0.16).toFixed(3));
        node.style.setProperty("--tw-lb", (w * 0.065).toFixed(3));
        node.style.setProperty("--tw-la-d", (w * 0.22).toFixed(3));
        node.style.setProperty("--tw-lb-d", (w * 0.10).toFixed(3));
      }
    }

    container.addEventListener("pointerenter", function () {
      if (!canHover()) return;
      measureRects();
    });

    container.addEventListener("pointermove", function (ev) {
      if (!canHover()) return;
      lastX = ev.clientX;
      lastY = ev.clientY;
      if (!rafId) {
        var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
        rafId = raf(applyLightWave);
      }
    }, { passive: true });

    container.addEventListener("pointerover", function (ev) {
      if (!canHover()) return;
      var target = findWavePill(ev.target, container);
      if (!target) return;
      var items = container.querySelectorAll(".tw-dc-pill");
      if (items.length !== cachedCount) measureRects();
      var idx = -1;
      for (var i = 0; i < items.length; i++) {
        if (items[i] === target) { idx = i; break; }
      }
      if (idx === -1 || idx === lastIdx) return;
      lastIdx = idx;

      var targetTop = target.offsetTop;
      for (var j = 0; j < items.length; j++) {
        var elItem = items[j];
        elItem.classList.remove("is-wave-0", "is-wave-1", "is-wave-2");
        if (Math.abs(elItem.offsetTop - targetTop) > 10) continue;
        var dist = Math.abs(j - idx);
        if (dist === 0) elItem.classList.add("is-wave-0");
        else if (dist === 1) elItem.classList.add("is-wave-1");
        else if (dist === 2) elItem.classList.add("is-wave-2");
      }
    });

    container.addEventListener("pointerleave", function () {
      lastIdx = -1;
      if (rafId) {
        if (window.cancelAnimationFrame) window.cancelAnimationFrame(rafId);
        else clearTimeout(rafId);
        rafId = 0;
      }
      invalidateRects();
      clearWave(container);
    });

    container.addEventListener("click", function () {
      lastIdx = -1;
      setTimeout(invalidateRects, 0);
    });

    window.addEventListener("resize", invalidateRects, { passive: true });
    window.addEventListener("scroll", invalidateRects, { passive: true });
  }
  /* TW_BRAND_WAVE_END */

  function renderPills() {
    pillsEl.innerHTML = "";
    bindPillWave(pillsEl);
    if (!state.loaded) return;

    if (state.brand === "ALL") {
      var allBrandBtn = el("button", "tw-dc-pill tw-dc-pill--brand is-active");
      allBrandBtn.type = "button";
      allBrandBtn.setAttribute("data-brand", "ALL");
      appendBrandContent(allBrandBtn, "ALL");
      pillsEl.appendChild(allBrandBtn);

      for (var i = 0; i < state.brands.length; i++) {
        (function (brand) {
          var b = el("button", "tw-dc-pill tw-dc-pill--brand");
          b.type = "button";
          b.setAttribute("data-brand", brand);
          appendBrandContent(b, brand);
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
        var cls = "tw-dc-pill tw-dc-pill--series" + (isAct ? " is-active" : (hasActive ? " is-soft" : ""));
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