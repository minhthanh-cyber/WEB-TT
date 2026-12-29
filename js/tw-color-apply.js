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
    { canon: "den", rx: /\bden\b|black|obsidian|midnight|graphite|space[\s\-_]*black/i },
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

  var colorDb = null;
  var loadingDb = false;
  var dbCbs = [];
  var activeSlug = "";
  var syncTimer = 0;
  var preloadedSlug = "";
  var lastState = { slug: "", color: "", url: "", reason: "init" };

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

  function parseRgbString(str) {
    var m = String(str || "").match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) < 0.25) return null;
    return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
  }

  function classifyBtnRgb(btn) {
    if (!btn || !window.getComputedStyle) return "";
    var nodes = [btn];
    var inner = btn.querySelector ? btn.querySelector("span, div, i") : null;
    if (inner) nodes.push(inner);
    for (var i = 0; i < nodes.length; i++) {
      var st = window.getComputedStyle(nodes[i]);
      var rgb = parseRgbString(st.backgroundColor) || parseRgbString(st.backgroundImage);
      if (!rgb) continue;
      var r = rgb[0], g = rgb[1], b = rgb[2];
      var max = Math.max(r, g, b), min = Math.min(r, g, b);
      var lum = 0.299 * r + 0.587 * g + 0.114 * b;
      var sat = max === 0 ? 0 : (max - min) / max;
      if (lum < 58 && sat < 0.45) return "den";
      if (r > 180 && g > 70 && g < 165 && b < 85 && r > g * 1.25) return "cam";
      if (r > 90 && r > g * 1.35 && r > b * 1.2) return "do";
      if (r > 170 && b > 140 && g < r * 0.85) return "hong";
      if (b > 130 && r > 115 && b > g * 1.08 && r < b * 1.06) return "tim";
      if (b > 105 && b > r * 1.06 && b >= g * 0.9) return lum >= 165 ? "bang thanh" : "xanh duong";
      if (g > 105 && g > r * 1.08 && g >= b * 0.95) return "xanh la";
      if (r > 165 && g > 140 && b < 130) return "vang";
      if (lum >= 170 && lum < 236 && sat < 0.18) return "bac";
      if (lum >= 236) return "trang";
    }
    return "";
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

  function loadDb(cb) {
    if (colorDb !== null) { if (cb) cb(colorDb); return; }
    if (cb) dbCbs.push(cb);
    if (loadingDb) return;
    loadingDb = true;
    function finish(data) {
      colorDb = (data && typeof data === "object") ? data : {};
      loadingDb = false;
      var queue = dbCbs.slice();
      dbCbs = [];
      for (var i = 0; i < queue.length; i++) {
        try { queue[i](colorDb); } catch (e) {}
      }
    }
    if (typeof window.fetch !== "function") { finish({}); return; }
    var meta = document.querySelector('meta[name="tw-build"]');
    var ver = meta && meta.content ? "?v=" + encodeURIComponent(meta.content) : "?t=" + Date.now();
    window.fetch(toWebPath("/data/product-colors.json") + ver, { cache: "no-cache" })
      .then(function (r) { return r && r.ok ? r.json() : {}; })
      .then(finish)
      .catch(function () { finish({}); });
  }

  function getEntryForSlug(slug) {
    if (!colorDb || !slug) return null;
    if (colorDb[slug]) return colorDb[slug];
    var ns = slugify(slug);
    if (colorDb[ns]) return colorDb[ns];
    for (var k in colorDb) {
      if (Object.prototype.hasOwnProperty.call(colorDb, k) && slugify(k) === ns) return colorDb[k];
    }
    return null;
  }

  function isOwnUrl(entry, src) {
    if (!entry || !src) return false;
    var norm = toWebPath(src);
    var keys = Object.keys(entry);
    for (var i = 0; i < keys.length; i++) {
      var u = toWebPath(entry[keys[i]]);
      if (norm === u || src === entry[keys[i]] || src.indexOf(u) !== -1) return true;
    }
    return false;
  }

  function preloadEntry(slug, entry) {
    if (!entry || preloadedSlug === slug) return;
    preloadedSlug = slug;
    var keys = Object.keys(entry);
    for (var i = 0; i < keys.length; i++) {
      try {
        var pre = new Image();
        pre.src = toWebPath(entry[keys[i]]);
      } catch (e) {}
    }
  }

  function matchKeyByCanon(entry, c) {
    if (!c) return "";
    var keys = Object.keys(entry);
    for (var i = 0; i < keys.length; i++) {
      if (canonColor(keys[i]) === c) return toWebPath(entry[keys[i]]);
    }
    return "";
  }

  function isLikelySwatchBtn(btn, labelEl) {
    if (!btn || !btn.getBoundingClientRect) return false;
    if (btn.hasAttribute && (btn.hasAttribute("data-color") || btn.hasAttribute("data-color-index"))) return true;
    var r = btn.getBoundingClientRect();
    if (!r || r.width < 14 || r.width > 58 || r.height < 14 || r.height > 58) return false;
    if (Math.abs(r.width - r.height) > 8) return false;
    var anc = labelEl && labelEl.parentElement ? labelEl.parentElement.parentElement : null;
    if (anc && anc.contains(btn)) return true;
    return false;
  }

  function findColorUrl(entry, colorLabel, fallbackBtn, labelEl) {
    if (!entry) return "";
    var keys = Object.keys(entry);
    var target = stripAccents(colorLabel);
    var i;

    if (target) {
      for (i = 0; i < keys.length; i++) {
        if (stripAccents(keys[i]) === target) return toWebPath(entry[keys[i]]);
      }
      var tc = canonColor(colorLabel);
      var hit = matchKeyByCanon(entry, tc);
      if (hit) return hit;

      var fbs = SAFE_FALLBACKS[tc] || [];
      for (i = 0; i < fbs.length; i++) {
        var fHit = matchKeyByCanon(entry, fbs[i]);
        if (fHit) return fHit;
      }
    }

    if (fallbackBtn && isLikelySwatchBtn(fallbackBtn, labelEl)) {
      var bt = fallbackBtn.getAttribute("data-color") || fallbackBtn.getAttribute("aria-label") || fallbackBtn.getAttribute("title") || fallbackBtn.textContent || "";
      var bc = canonColor(bt) || classifyBtnRgb(fallbackBtn);
      var bHit = matchKeyByCanon(entry, bc);
      if (bHit) return bHit;
    }
    return "";
  }

  function extractAfterSep(text) {
    var idx = text.indexOf(":");
    if (idx < 0) idx = text.indexOf("-");
    return idx >= 0 ? cleanText(text.slice(idx + 1)) : "";
  }

  function findColorUI() {
    var i, lbl = null;

    // Uu tien 1: Tim theo data-i18n="modal.color" / "modal.colorLabel" tren toan trang
    var i18nNodes = document.body.querySelectorAll('[data-i18n="modal.color"], [data-i18n="modal.colorLabel"]');
    for (i = 0; i < i18nNodes.length; i++) {
      if (isExcluded(i18nNodes[i]) || !isVisible(i18nNodes[i])) continue;
      lbl = i18nNodes[i];
      break;
    }

    // Uu tien 2: Quet chu "Màu sắc:" tren toan document.body (khong bo sot modal ngoai <main>)
    if (!lbl) {
      var els = document.body.querySelectorAll("div, p, span, label, h3, h4, strong, b");
      for (i = 0; i < els.length; i++) {
        var n = els[i];
        if (isExcluded(n) || !isVisible(n)) continue;
        var txt = cleanText(n.textContent);
        if (!txt || txt.length > 72) continue;
        if (!/^mau(?:\s+sac)?\s*[:\-]/i.test(stripKeepColon(txt))) continue;
        if (!lbl || lbl.contains(n)) lbl = n;
      }
    }

    if (!lbl) return null;

    var activeName = extractAfterSep(cleanText(lbl.textContent));
    if (!activeName && lbl.nextElementSibling) {
      var nextEl = lbl.nextElementSibling;
      var nextTxt = cleanText(nextEl.textContent);
      if (nextTxt && nextTxt.length <= 42 && !nextEl.querySelector("button, [role='button'], [role='radio']")) {
        activeName = nextTxt;
      }
    }
    if (!activeName && lbl.parentElement) {
      var pTxt = cleanText(lbl.parentElement.textContent);
      var pName = extractAfterSep(pTxt);
      if (pTxt.length <= 72 && pName) activeName = pName;
    }
    if (!activeName && lbl.parentElement && lbl.parentElement.nextElementSibling) {
      var pnEl = lbl.parentElement.nextElementSibling;
      var pnTxt = cleanText(pnEl.textContent);
      if (pnTxt && pnTxt.length <= 42 && !pnEl.querySelector("button, [role='button'], [role='radio']")) {
        activeName = pnTxt;
      }
    }

    return { labelEl: lbl, activeName: activeName };
  }

  function scoreHeroCandidate(img, tokens, vw) {
    if (isExcluded(img) || !isVisible(img)) return -1;
    if (img.classList && img.classList.contains("tw-dc-pill-logo-img")) return -1;
    var r = img.getBoundingClientRect();
    if (!r || r.width < 110 || r.height < 90) return -1;
    var score = Math.min(r.width * r.height, 260000) / 1000;
    if (vw >= 900 && r.left < vw * 0.58) score += 220;
    var meta = stripAccents((img.getAttribute("alt") || "") + " " + (img.getAttribute("src") || ""));
    var hits = 0;
    for (var t = 0; t < tokens.length; t++) {
      if (meta.indexOf(tokens[t]) !== -1) hits++;
    }
    if (hits > 0) score += Math.min(hits, 4) * 90;
    return score;
  }

  function findHeroImg(slug, labelEl) {
    var tokens = slugify(slug).split("-").filter(function (t) { return t.length >= 2; });
    var vw = window.innerWidth || 1280;
    var vh = window.innerHeight || 800;
    var best = null, bestScore = -1;
    var i, imgs, sc;

    // Uu tien 1: Di nguoc tu nhan "Màu sắc:" len khung san pham gan nhat co chua anh lon
    if (labelEl) {
      var anc = labelEl.parentElement;
      var depth = 0;
      while (anc && anc !== document.body && depth < 10) {
        imgs = anc.querySelectorAll("img");
        for (i = 0; i < imgs.length; i++) {
          sc = scoreHeroCandidate(imgs[i], tokens, vw);
          if (sc > bestScore) { bestScore = sc; best = imgs[i]; }
        }
        if (best) return best;
        anc = anc.parentElement;
        depth++;
      }
    }

    // Uu tien 2: Quet toan trang theo vi tri hien thi trong viewport (khong dung scrollY)
    imgs = document.body.querySelectorAll("img");
    for (i = 0; i < imgs.length; i++) {
      var r = imgs[i].getBoundingClientRect();
      if (!r || r.bottom < -500 || r.top > vh + 600) continue;
      sc = scoreHeroCandidate(imgs[i], tokens, vw);
      if (sc > bestScore) { bestScore = sc; best = imgs[i]; }
    }
    return best;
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
    if (!slug) {
      lastState = { slug: "", color: "", url: "", reason: "no-slug" };
      return false;
    }
    var entry = getEntryForSlug(slug);
    if (!entry) {
      lastState = { slug: slug, color: "", url: "", reason: "no-entry-in-json" };
      return true;
    }
    preloadEntry(slug, entry);

    var ui = findColorUI();
    if (!ui) {
      lastState = { slug: slug, color: "", url: "", reason: "no-color-ui" };
      return false;
    }

    var hero = findHeroImg(slug, ui.labelEl);
    if (!hero) {
      lastState = { slug: slug, color: ui.activeName, url: "", reason: "no-hero-img" };
      return false;
    }

    var curSrc = hero.getAttribute("src") || "";
    var url = findColorUrl(entry, ui.activeName, fallbackBtn, ui.labelEl);

    if (!url) {
      if (hero.dataset.twOrigSrc && isOwnUrl(entry, curSrc)) {
        restorePictureSources(hero);
        hero.setAttribute("src", hero.dataset.twOrigSrc);
        if (hero.dataset.twOrigSrcset) hero.setAttribute("srcset", hero.dataset.twOrigSrcset);
        hero.removeAttribute("data-tw-color-applied");
      }
      lastState = { slug: slug, color: ui.activeName, url: "", reason: "missing-color-image" };
      return true;
    }

    if (!hero.dataset.twOrigSrc && !isOwnUrl(entry, curSrc)) {
      hero.dataset.twOrigSrc = curSrc;
      var ss = hero.getAttribute("srcset");
      if (ss) hero.dataset.twOrigSrcset = ss;
    }

    if (curSrc !== url) {
      stripPictureSources(hero);
      hero.removeAttribute("srcset");
      hero.style.objectFit = "contain";
      hero.setAttribute("src", url);
      hero.setAttribute("data-tw-color-applied", ui.activeName || "ok");
    }

    lastState = { slug: slug, color: ui.activeName, url: url, reason: "applied" };
    return true;
  }

  function startSyncLoop() {
    if (syncTimer) clearInterval(syncTimer);
    syncTimer = setInterval(function () {
      var slug = getDetailSlug();
      if (!slug) {
        clearInterval(syncTimer);
        syncTimer = 0;
        activeSlug = "";
        return;
      }
      applyNow(null);
    }, 260);
  }

  function onRouteChange() {
    var slug = getDetailSlug();
    if (!slug) {
      if (syncTimer) { clearInterval(syncTimer); syncTimer = 0; }
      activeSlug = "";
      preloadedSlug = "";
      return;
    }
    if (slug !== activeSlug) {
      activeSlug = slug;
      preloadedSlug = "";
    }
    loadDb(function () {
      if (getDetailSlug() !== slug) return;
      applyNow(null);
      startSyncLoop();
    });
  }

  function onDocClick(ev) {
    if (!getDetailSlug() || !ev.target) return;
    var btn = ev.target.closest ? ev.target.closest("button, [role='button'], [role='radio'], [data-color]") : ev.target;
    setTimeout(function () { applyNow(btn); }, 25);
    setTimeout(function () { applyNow(btn); }, 110);
    setTimeout(function () { applyNow(btn); }, 260);
    setTimeout(function () { applyNow(btn); }, 550);
  }

  window.__TW_COLOR_DEBUG__ = function () {
    var slug = getDetailSlug();
    var ui = findColorUI();
    return {
      slug: slug,
      dbLoaded: colorDb !== null,
      dbCount: colorDb ? Object.keys(colorDb).length : 0,
      entry: getEntryForSlug(slug),
      ui: ui ? { activeName: ui.activeName, tag: ui.labelEl.tagName, cls: ui.labelEl.className } : null,
      hero: (function () {
        var h = findHeroImg(slug, ui ? ui.labelEl : null);
        return h ? { src: h.getAttribute("src"), alt: h.getAttribute("alt"), w: Math.round(h.getBoundingClientRect().width) } : null;
      })(),
      lastState: lastState
    };
  };

  function boot() {
    onRouteChange();
    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("popstate", onRouteChange);
    document.addEventListener("click", onDocClick, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();