(function () {
  "use strict";
  if (window.__TW_COLOR_APPLY_INIT__) return;
  window.__TW_COLOR_APPLY_INIT__ = true;

  var CANON_LIST = [
    { canon: "titan sa mac", rx: /titan[\s\-_]*sa[\s\-_]*mac|desert[\s\-_]*titanium|\bsa[\s\-_]*mac\b|desert/i },
    { canon: "titan tu nhien", rx: /titan[\s\-_]*tu[\s\-_]*nhien|natural[\s\-_]*titanium|\btu[\s\-_]*nhien\b/i },
    { canon: "bang thanh", rx: /bang[\s\-_]*thanh|glacier|ice[\s\-_]*blue|xanh[\s\-_]*bang|mist[\s\-_]*blue|sky[\s\-_]*blue|xanh[\s\-_]*troi|xanh[\s\-_]*nhat/i },
    { canon: "xanh la", rx: /xanh[\s\-_]*mong[\s\-_]*ket|mong[\s\-_]*ket|xanh[\s\-_]*la|xanh[\s\-_]*reu|xanh[\s\-_]*ngoc|green|wintergreen|mint|sage|emerald|jade|teal|hazel/i },
    { canon: "xanh duong", rx: /xanh[\s\-_]*luu[\s\-_]*ly|luu[\s\-_]*ly|xanh[\s\-_]*duong|xanh[\s\-_]*lam|xanh[\s\-_]*bien|xanh[\s\-_]*dam|deep[\s\-_]*blue|blue|navy|ultramarine|cobalt|pacific|\bxanh\b/i },
    { canon: "do", rx: /\bdo\b|red|burgundy|wine|ruou|crimson|maroon/i },
    { canon: "den", rx: /\bden\b|troi[\s\-_]*dem|night[\s\-_]*sky|black|obsidian|midnight|graphite|space[\s\-_]*black/i },
    { canon: "bac", rx: /\bbac\b|silver|sliver|moonstone|chrome|platinum/i },
    { canon: "trang", rx: /\btrang\b|white|cloud[\s\-_]*white|porcelain|starlight|kem|cream|pearl/i },
    { canon: "vang", rx: /\bvang\b|gold|light[\s\-_]*gold|lemongrass|amber|yellow|champagne/i },
    { canon: "cam", rx: /\bcam\b|cosmic[\s\-_]*orange|orange|coral|peach/i },
    { canon: "tim", rx: /\btim\b|oai[\s\-_]*huong|purple|violet|lavender|iris|indigo/i },
    { canon: "hong", rx: /\bhong\b|pink|rose|peony|sakura|blush/i },
    { canon: "xam", rx: /\bxam\b|gray|grey|slate|charcoal/i }
  ];

  var SAFE_FALLBACKS = {
    "bang thanh": ["xanh duong"],
    "xanh duong": ["bang thanh"],
    "titan sa mac": ["vang"],
    "vang": ["titan sa mac"],
    "titan tu nhien": ["bac", "xam"]
  };

  var BRAND_PREFIX_RX = /^(?:apple|samsung|xiaomi|oppo|vivo|realme|honor|huawei|oneplus|google|sony|motorola|redmagic|rog-phone)-/;
  var colorDb = null;
  var dbPromise = null;
  var preloadedKey = "";
  var rafId = 0;
  var syncTimer = 0;
  var activeKey = "";

  function cleanText(str) {
    return String(str || "").replace(/[\u00a0\u200b-\u200f\ufeff]/g, " ").replace(/\s+/g, " ").trim();
  }

  function stripKeepColon(str) {
    var s = cleanText(str).toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d"); } catch (e) {}
    return s;
  }

  function stripAccents(str) {
    return stripKeepColon(str).replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function slugify(str) {
    return stripAccents(str).replace(/\s+/g, "-");
  }

  function toRelPath(u) {
    return String(u || "").trim().replace(/^\.?\//, "");
  }

  function toWebPath(u) {
    var s = String(u || "").trim();
    if (!s) return "";
    if (/^(?:https?:|data:|blob:)/i.test(s)) return s;
    if (window.location.protocol === "file:") return s.charAt(0) === "." ? s : "./" + s.replace(/^\/+/, "");
    return "/" + s.replace(/^\.?\//, "");
  }

  function canonColor(str) {
    var s = stripAccents(str);
    if (!s) return "";
    for (var i = 0; i < CANON_LIST.length; i++) {
      if (CANON_LIST[i].rx.test(s)) return CANON_LIST[i].canon;
    }
    return "";
  }

  function loadDbPromise() {
    if (colorDb !== null) return Promise.resolve(colorDb);
    if (dbPromise) return dbPromise;
    if (typeof window.fetch !== "function") {
      colorDb = {};
      return Promise.resolve(colorDb);
    }
    var meta = document.querySelector('meta[name="tw-build"]');
    var ver = meta && meta.content ? "?v=" + encodeURIComponent(meta.content) : "?t=" + Date.now();
    dbPromise = window.fetch(toWebPath("/data/product-colors.json") + ver, { cache: "no-cache" })
      .then(function (r) { return r && r.ok ? r.json() : {}; })
      .then(function (data) {
        colorDb = (data && typeof data === "object") ? data : {};
        return colorDb;
      })
      .catch(function () {
        colorDb = {};
        return colorDb;
      });
    return dbPromise;
  }

  function findEntryBySlug(slug) {
    if (!colorDb || !slug) return null;
    if (colorDb[slug]) return { key: slug, entry: colorDb[slug] };
    var ns = slugify(slug);
    if (colorDb[ns]) return { key: ns, entry: colorDb[ns] };
    var stripped = ns.replace(BRAND_PREFIX_RX, "");
    if (stripped !== ns && colorDb[stripped]) return { key: stripped, entry: colorDb[stripped] };
    for (var k in colorDb) {
      if (!Object.prototype.hasOwnProperty.call(colorDb, k)) continue;
      var nk = slugify(k);
      if (nk === ns || (stripped !== ns && nk === stripped)) return { key: k, entry: colorDb[k] };
    }
    return null;
  }

  function matchColorPath(entry, label) {
    if (!entry || !label) return "";
    var keys = Object.keys(entry);
    var target = stripAccents(label);
    var i;
    for (i = 0; i < keys.length; i++) {
      if (stripAccents(keys[i]) === target) return toRelPath(entry[keys[i]]);
    }
    var tc = canonColor(label);
    if (tc) {
      for (i = 0; i < keys.length; i++) {
        if (canonColor(keys[i]) === tc) return toRelPath(entry[keys[i]]);
      }
      var fbs = SAFE_FALLBACKS[tc] || [];
      for (var f = 0; f < fbs.length; f++) {
        for (i = 0; i < keys.length; i++) {
          if (canonColor(keys[i]) === fbs[f]) return toRelPath(entry[keys[i]]);
        }
      }
    }
    return "";
  }

  function hydrateProductsArray(rows) {
    if (!Array.isArray(rows) || !colorDb) return rows;
    for (var i = 0; i < rows.length; i++) {
      var p = rows[i];
      if (!p || typeof p !== "object" || !Array.isArray(p.colors)) continue;
      var hit = findEntryBySlug(p.slug) || findEntryBySlug(p.name) || findEntryBySlug(p.title);
      if (!hit) continue;
      for (var j = 0; j < p.colors.length; j++) {
        var c = p.colors[j];
        if (!c || typeof c !== "object") continue;
        var label = c.name || c.label || c.title || c.color_name || "";
        var rel = matchColorPath(hit.entry, label);
        if (rel && !c.image) c.image = rel;
      }
    }
    return rows;
  }

  function hookSupabaseLoader() {
    var sb = window.ThanhWindSupabase;
    if (!sb || typeof sb.fetchPublishedProducts !== "function" || sb.__twColorWrapped) return;
    var orig = sb.fetchPublishedProducts.bind(sb);
    sb.__twColorWrapped = true;
    sb.fetchPublishedProducts = function () {
      var args = arguments;
      return Promise.all([orig.apply(sb, args), loadDbPromise()]).then(function (res) {
        return hydrateProductsArray(res[0]);
      });
    };
  }

  function isExcluded(node) {
    return !!(node && node.closest && node.closest("header, footer, nav, #tw-dc-view, #tw-mi-compare-view"));
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    if (!r || r.width < 1 || r.height < 1) return false;
    var st = window.getComputedStyle ? window.getComputedStyle(el) : null;
    if (st && (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) < 0.05)) return false;
    return true;
  }

  function getDetailSlug() {
    var p = (window.location.pathname || "/").toLowerCase();
    if (/login\.html|admin/i.test(p)) return "";
    var h = (window.location.hash || "").trim();
    var q = h.indexOf("?");
    var base = q >= 0 ? h.slice(0, q) : h;
    var m = base.match(/^#(?:dien-thoai|di-dong)\/([^\/?#]+)\/?$/i);
    if (!m) return "";
    try { return decodeURIComponent(m[1]).trim(); } catch (e) { return m[1].trim(); }
  }

  function getMatchFromDOM() {
    var nodes = document.querySelectorAll("#tw-pd-summary h1, #tw-pd-summary h2, #modal-product-summary h1, #modal-product-summary h2, .tw-pd-title");
    for (var i = 0; i < nodes.length; i++) {
      if (!isVisible(nodes[i])) continue;
      var txt = cleanText(nodes[i].textContent);
      if (txt && txt.length <= 60) {
        var hit = findEntryBySlug(txt);
        if (hit) return hit;
      }
    }
    return null;
  }

  function findActiveColorInfo() {
    var sel = document.getElementById("tw-pd-selected-color") || document.getElementById("modal-selected-color");
    if (sel && isVisible(sel)) {
      var name = cleanText(sel.textContent);
      if (name) return { labelEl: sel, activeName: name };
    }

    var activeBtn = document.querySelector(".tw-pd-color-swatch.is-active, .tw-pd-color-swatch[aria-pressed='true']");
    if (activeBtn && isVisible(activeBtn)) {
      var bName = cleanText(activeBtn.getAttribute("aria-label") || activeBtn.getAttribute("title") || "");
      if (bName) return { labelEl: activeBtn, activeName: bName };
    }

    var els = document.body.querySelectorAll("div, p, span, label, strong");
    for (var i = 0; i < els.length; i++) {
      var n = els[i];
      if (isExcluded(n) || !isVisible(n)) continue;
      var txt = cleanText(n.textContent);
      if (!txt || txt.length > 72) continue;
      if (!/^mau(?:\s+sac)?\s*[:\-]/i.test(stripKeepColon(txt))) continue;
      var sep = txt.indexOf(":");
      if (sep < 0) sep = txt.indexOf("-");
      if (sep >= 0) return { labelEl: n, activeName: cleanText(txt.slice(sep + 1)) };
    }
    return null;
  }

  function findLargestImg(container, key) {
    if (!container) return null;
    var imgs = container.querySelectorAll("img");
    var tokens = slugify(key).split("-").filter(function (t) { return t.length >= 2; });
    var vw = window.innerWidth || 1280;
    var best = null, bestScore = -1;
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (isExcluded(img) || !isVisible(img)) continue;
      if (img.classList && img.classList.contains("tw-dc-pill-logo-img")) continue;
      var r = img.getBoundingClientRect();
      if (!r || r.width < 110 || r.height < 90) continue;
      var score = Math.min(r.width * r.height, 260000) / 1000;
      if (vw >= 900 && r.left < vw * 0.58) score += 180;
      var meta = stripAccents((img.getAttribute("alt") || "") + " " + (img.getAttribute("src") || ""));
      var hits = 0;
      for (var t = 0; t < tokens.length; t++) {
        if (meta.indexOf(tokens[t]) !== -1) hits++;
      }
      if (hits > 0) score += Math.min(hits, 4) * 80;
      if (score > bestScore) { bestScore = score; best = img; }
    }
    return best;
  }

  function findHeroImg(key, labelEl) {
    var direct = document.getElementById("tw-pd-hero-img")
      || document.getElementById("modal-product-img")
      || document.getElementById("modal-product-image")
      || document.getElementById("modal-hero-img");
    if (direct && isVisible(direct)) return direct;

    var glow = document.getElementById("tw-pd-hero-glow") || document.getElementById("modal-product-glow");
    if (glow && glow.parentElement) {
      var gImg = findLargestImg(glow.parentElement, key) || (glow.parentElement.parentElement ? findLargestImg(glow.parentElement.parentElement, key) : null);
      if (gImg) return gImg;
    }

    var start = document.getElementById("tw-pd-summary") || document.getElementById("modal-product-summary") || labelEl;
    var anc = start;
    var depth = 0;
    while (anc && anc !== document.body && depth < 10) {
      var found = findLargestImg(anc, key);
      if (found) return found;
      anc = anc.parentElement;
      depth++;
    }
    return null;
  }

  function isOwnUrl(entry, src) {
    if (!entry || !src) return false;
    var norm = toWebPath(src);
    var keys = Object.keys(entry);
    for (var i = 0; i < keys.length; i++) {
      var u = toWebPath(entry[keys[i]]);
      if (norm === u || src.indexOf(toRelPath(entry[keys[i]])) !== -1) return true;
    }
    return false;
  }

  function preloadEntry(key, entry) {
    if (!entry || preloadedKey === key) return;
    preloadedKey = key;
    var keys = Object.keys(entry);
    for (var i = 0; i < keys.length; i++) {
      try {
        var pre = new Image();
        pre.src = toWebPath(entry[keys[i]]);
      } catch (e) {}
    }
  }

  function stripPictureSources(img) {
    var pic = img && img.closest ? img.closest("picture") : null;
    if (!pic) return;
    var sources = pic.querySelectorAll("source");
    for (var s = 0; s < sources.length; s++) {
      if (!sources[s].dataset.twOrigSrcset && sources[s].getAttribute("srcset")) {
        sources[s].dataset.twOrigSrcset = sources[s].getAttribute("srcset");
      }
      sources[s].removeAttribute("srcset");
    }
  }

  function restorePictureSources(img) {
    var pic = img && img.closest ? img.closest("picture") : null;
    if (!pic) return;
    var sources = pic.querySelectorAll("source");
    for (var s = 0; s < sources.length; s++) {
      if (sources[s].dataset.twOrigSrcset) {
        sources[s].setAttribute("srcset", sources[s].dataset.twOrigSrcset);
        delete sources[s].dataset.twOrigSrcset;
      }
    }
  }

  function applyNow(fallbackBtn) {
    var slug = getDetailSlug();
    var colorUi = findActiveColorInfo();
    if (!slug && !colorUi) return;
    if (!colorDb) return;

    var match = (slug ? findEntryBySlug(slug) : null) || getMatchFromDOM();
    if (!match || !colorUi) return;

    activeKey = match.key;
    preloadEntry(match.key, match.entry);

    var hero = findHeroImg(match.key, colorUi.labelEl);
    if (!hero) return;

    var curSrc = hero.getAttribute("src") || "";
    var activeName = colorUi.activeName;
    if (fallbackBtn && fallbackBtn.classList && fallbackBtn.classList.contains("tw-pd-color-swatch")) {
      var bt = cleanText(fallbackBtn.getAttribute("aria-label") || fallbackBtn.getAttribute("title") || "");
      if (bt) activeName = bt;
    }

    var rel = matchColorPath(match.entry, activeName);
    var url = rel ? toWebPath(rel) : "";

    if (hero.dataset.twOrigSlug !== match.key) {
      if (!isOwnUrl(match.entry, curSrc)) {
        hero.dataset.twOrigSlug = match.key;
        hero.dataset.twOrigSrc = curSrc;
        var ss0 = hero.getAttribute("srcset");
        if (ss0) hero.dataset.twOrigSrcset = ss0;
        else delete hero.dataset.twOrigSrcset;
      }
    }

    if (!url) {
      if (hero.dataset.twOrigSlug === match.key && hero.dataset.twOrigSrc && isOwnUrl(match.entry, curSrc)) {
        restorePictureSources(hero);
        hero.setAttribute("src", hero.dataset.twOrigSrc);
        if (hero.dataset.twOrigSrcset) hero.setAttribute("srcset", hero.dataset.twOrigSrcset);
        hero.removeAttribute("data-tw-color-applied");
      }
      return;
    }

    if (toWebPath(curSrc) !== url) {
      stripPictureSources(hero);
      hero.removeAttribute("srcset");
      hero.style.objectFit = "contain";
      hero.setAttribute("src", url);
      hero.setAttribute("data-tw-color-applied", activeName || "ok");
    }
  }

  function scheduleApply() {
    if (rafId) return;
    rafId = (window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); })(function () {
      rafId = 0;
      applyNow(null);
    });
  }

  function onRouteChange() {
    var slug = getDetailSlug();
    if (!slug) {
      if (syncTimer) { clearInterval(syncTimer); syncTimer = 0; }
      activeKey = "";
      return;
    }
    loadDbPromise().then(function () {
      applyNow(null);
      if (syncTimer) clearInterval(syncTimer);
      var tries = 0;
      syncTimer = setInterval(function () {
        tries++;
        applyNow(null);
        if (!getDetailSlug() || tries >= 25) {
          clearInterval(syncTimer);
          syncTimer = 0;
        }
      }, 200);
    });
  }

  function onDocClick(ev) {
    if (!ev.target || !ev.target.closest) return;
    var swatch = ev.target.closest(".tw-pd-color-swatch, button[data-color-index]");
    if (!swatch) return;
    loadDbPromise().then(function () {
      applyNow(swatch);
      setTimeout(function () { applyNow(swatch); }, 40);
      setTimeout(function () { applyNow(swatch); }, 180);
    });
  }

  function boot() {
    hookSupabaseLoader();
    loadDbPromise().then(function () {
      onRouteChange();
      if (typeof MutationObserver === "function" && document.body) {
        var obs = new MutationObserver(function () {
          if (getDetailSlug() || document.getElementById("tw-pd-selected-color")) {
            scheduleApply();
          }
        });
        obs.observe(document.body, { childList: true, subtree: true, characterData: true });
      }
    });
    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("popstate", onRouteChange);
    document.addEventListener("click", onDocClick, true);
  }

  hookSupabaseLoader();
  loadDbPromise();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();