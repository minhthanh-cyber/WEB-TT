(function () {
  "use strict";
  if (window.__TW_COLOR_APPLY_INIT__) return;
  window.__TW_COLOR_APPLY_INIT__ = true;

  var CANON_LIST = [
    { canon: "bang thanh", rx: /bang[\s\-_]*thanh|glacier|ice[\s\-_]*blue|xanh[\s\-_]*bang|mist[\s\-_]*blue/i },
    { canon: "xanh la", rx: /xanh[\s\-_]*la|green|wintergreen|mint|sage|emerald|jade|teal|hazel/i },
    { canon: "xanh duong", rx: /xanh[\s\-_]*duong|xanh[\s\-_]*bien|blue|navy|ultramarine|cobalt|bay|\bxanh\b/i },
    { canon: "do", rx: /\bdo\b|red|burgundy|wine|ruou|crimson|maroon/i },
    { canon: "den", rx: /\bden\b|black|obsidian|midnight|graphite/i },
    { canon: "bac", rx: /\bbac\b|silver|moonstone|tu[\s\-_]*nhien|natural/i },
    { canon: "trang", rx: /\btrang\b|white|porcelain|starlight|kem|cream|pearl/i },
    { canon: "vang", rx: /\bvang\b|gold|desert|sa[\s\-_]*mac|lemongrass|amber|yellow/i },
    { canon: "cam", rx: /\bcam\b|orange|coral|peach/i },
    { canon: "tim", rx: /\btim\b|purple|violet|lavender|iris/i },
    { canon: "hong", rx: /\bhong\b|pink|rose|peony|sakura|blush/i },
    { canon: "xam", rx: /\bxam\b|gray|grey|slate|charcoal/i }
  ];

  var colorDb = null;
  var loadingDb = false;
  var dbCbs = [];
  var activeSlug = "";
  var activeHero = null;
  var lastApplied = "";
  var waitTimer = 0;

  function stripAccents(str) {
    var s = String(str || "").toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); } catch (e) {}
    return s.replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function slugify(str) {
    return stripAccents(str).replace(/\s+/g, "-");
  }

  function canonColor(str) {
    var s = stripAccents(str);
    if (!s) return "";
    for (var i = 0; i < CANON_LIST.length; i++) {
      if (CANON_LIST[i].rx.test(s)) return CANON_LIST[i].canon;
    }
    return "";
  }

  function classifyBtnRgb(btn) {
    if (!btn || !window.getComputedStyle) return "";
    var nodes = [btn];
    if (btn.firstElementChild) nodes.push(btn.firstElementChild);
    for (var i = 0; i < nodes.length; i++) {
      var bg = window.getComputedStyle(nodes[i]).backgroundColor || "";
      var m = bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
      if (!m) continue;
      if (m[4] !== undefined && parseFloat(m[4]) < 0.25) continue;
      var r = parseInt(m[1], 10), g = parseInt(m[2], 10), b = parseInt(m[3], 10);
      var max = Math.max(r, g, b), min = Math.min(r, g, b);
      var lum = 0.299 * r + 0.587 * g + 0.114 * b;
      var sat = max === 0 ? 0 : (max - min) / max;
      if (lum < 60 && sat < 0.45) return "den";
      if (r > 90 && r > g * 1.4 && r > b * 1.25) return "do";
      if (b > 110 && b > r * 1.08 && b >= g * 0.92) return "bang thanh";
      if (g > 110 && g > r * 1.12 && g > b * 1.05) return "xanh la";
      if (lum >= 165 && lum < 232 && sat < 0.2) return "bac";
      if (lum >= 232) return "trang";
      if (r > 150 && g > 120 && b < 110) return "vang";
    }
    return "";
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
    window.fetch("./data/product-colors.json", { cache: "no-cache" })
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

  function findColorUrl(entry, colorLabel, fallbackBtn) {
    if (!entry) return "";
    var target = stripAccents(colorLabel);
    var keys = Object.keys(entry);
    var i;

    if (target) {
      for (i = 0; i < keys.length; i++) {
        if (stripAccents(keys[i]) === target) return entry[keys[i]];
      }
      var targetCanon = canonColor(colorLabel);
      if (targetCanon) {
        for (i = 0; i < keys.length; i++) {
          if (canonColor(keys[i]) === targetCanon) return entry[keys[i]];
        }
      }
    }

    if (fallbackBtn) {
      var btnText = fallbackBtn.getAttribute("aria-label") || fallbackBtn.getAttribute("title") || fallbackBtn.textContent || "";
      var btCanon = canonColor(btnText) || classifyBtnRgb(fallbackBtn);
      if (btCanon) {
        for (i = 0; i < keys.length; i++) {
          if (canonColor(keys[i]) === btCanon) return entry[keys[i]];
        }
      }
    }
    return "";
  }

  function isExcluded(node) {
    return !!(node && node.closest && node.closest("header, footer, nav, #tw-dc-view, #tw-mi-compare-view"));
  }

  function findColorUI() {
    var root = document.querySelector("main") || document.body;
    var els = root.querySelectorAll("div, p, span, label, h3, h4");
    var lbl = null;
    for (var i = 0; i < els.length; i++) {
      var n = els[i];
      if (isExcluded(n)) continue;
      var txt = (n.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 52) continue;
      if (!/^mau(?:\s+sac)?\s*[:\-]/.test(stripAccents(txt))) continue;
      if (!lbl || lbl.contains(n)) lbl = n;
    }
    if (!lbl) return null;
    var full = (lbl.textContent || "").replace(/\s+/g, " ").trim();
    var cIdx = full.indexOf(":");
    var activeName = cIdx >= 0 ? full.slice(cIdx + 1).trim() : "";

    var wrap = null;
    var cands = [lbl.nextElementSibling];
    if (lbl.parentElement) cands.push(lbl.parentElement.nextElementSibling);
    for (var c = 0; c < cands.length; c++) {
      var cand = cands[c];
      if (!cand || isExcluded(cand)) continue;
      var btns = cand.querySelectorAll("button, [role='button'], [role='radio']");
      if (btns.length >= 2 && btns.length <= 16) { wrap = cand; break; }
    }
    return { labelEl: lbl, activeName: activeName, swatchWrap: wrap };
  }

  function findHeroImg(slug) {
    var root = document.querySelector("main") || document.body;
    var imgs = root.querySelectorAll("img");
    var tokens = slugify(slug).split("-").filter(function (t) { return t.length >= 2; });
    var vw = window.innerWidth || 1280;
    var vh = window.innerHeight || 800;
    var best = null, bestScore = -1;

    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (isExcluded(img)) continue;
      if (img.classList && img.classList.contains("tw-dc-pill-logo-img")) continue;
      var r = img.getBoundingClientRect();
      if (!r || r.width < 120 || r.height < 90 || r.top > Math.max(vh, 920)) continue;
      var st = window.getComputedStyle ? window.getComputedStyle(img) : null;
      if (st && (st.display === "none" || st.visibility === "hidden" || st.opacity === "0")) continue;

      var score = Math.min(r.width * r.height, 260000) / 1000;
      if (vw >= 900 && r.left < vw * 0.55) score += 220;
      var meta = stripAccents((img.getAttribute("alt") || "") + " " + (img.getAttribute("src") || ""));
      var hits = 0;
      for (var t = 0; t < tokens.length; t++) {
        if (meta.indexOf(tokens[t]) !== -1) hits++;
      }
      if (hits > 0) score += Math.min(hits, 4) * 90;
      if (score > bestScore) { bestScore = score; best = img; }
    }
    return best;
  }

  function restorePrevHero() {
    if (!activeHero) return;
    try {
      if (lastApplied && (activeHero.getAttribute("src") || "") === lastApplied && activeHero.dataset.twOrigSrc) {
        activeHero.setAttribute("src", activeHero.dataset.twOrigSrc);
        if (activeHero.dataset.twOrigSrcset) activeHero.setAttribute("srcset", activeHero.dataset.twOrigSrcset);
      }
      delete activeHero.dataset.twOrigSrc;
      delete activeHero.dataset.twOrigSrcset;
    } catch (e) {}
    activeHero = null;
    lastApplied = "";
  }

  function applyNow(fallbackBtn) {
    var slug = getDetailSlug();
    if (!slug || slug !== activeSlug) return false;
    var entry = getEntryForSlug(slug);
    if (!entry) return true;
    var ui = findColorUI();
    var hero = findHeroImg(slug);
    if (!hero || !ui) return false;

    var url = findColorUrl(entry, ui.activeName, fallbackBtn);
    if (!url) return true;

    activeHero = hero;
    if (!hero.dataset.twOrigSrc) {
      hero.dataset.twOrigSrc = hero.getAttribute("src") || "";
      var ss = hero.getAttribute("srcset");
      if (ss) hero.dataset.twOrigSrcset = ss;
    }
    hero.removeAttribute("srcset");
    hero.style.objectFit = "contain";
    if ((hero.getAttribute("src") || "") !== url) {
      hero.src = url;
    }
    lastApplied = url;
    return true;
  }

  function scheduleSync() {
    if (waitTimer) clearInterval(waitTimer);
    var tries = 0;
    waitTimer = setInterval(function () {
      tries++;
      if (applyNow(null) || tries >= 10) {
        clearInterval(waitTimer);
        waitTimer = 0;
      }
    }, 180);
  }

  function onRouteChange() {
    var slug = getDetailSlug();
    if (!slug) {
      if (waitTimer) { clearInterval(waitTimer); waitTimer = 0; }
      restorePrevHero();
      activeSlug = "";
      return;
    }
    if (slug !== activeSlug) {
      restorePrevHero();
      activeSlug = slug;
    }
    loadDb(function () {
      if (getDetailSlug() !== slug) return;
      if (!getEntryForSlug(slug)) return;
      if (!applyNow(null)) scheduleSync();
    });
  }

  function onDocClick(ev) {
    if (!activeSlug) return;
    var btn = ev.target && ev.target.closest ? ev.target.closest("button, [role='button'], [role='radio']") : null;
    if (!btn || isExcluded(btn)) return;
    var ui = findColorUI();
    if (!ui || !ui.swatchWrap || !ui.swatchWrap.contains(btn)) return;
    setTimeout(function () { applyNow(btn); }, 30);
    setTimeout(function () { applyNow(btn); }, 130);
  }

  function boot() {
    onRouteChange();
    window.addEventListener("hashchange", onRouteChange);
    document.addEventListener("click", onDocClick);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();