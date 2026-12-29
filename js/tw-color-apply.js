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
  var activeHero = null;
  var lastApplied = "";
  var waitTimer = 0;

  function stripKeepColon(str) {
    var s = String(str || "").toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); } catch (e) {}
    return s.replace(/\s+/g, " ").trim();
  }

  function stripAccents(str) {
    return stripKeepColon(str).replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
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
    if (btn.firstElementChild && btn.firstElementChild !== inner) nodes.push(btn.firstElementChild);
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
    window.fetch("./data/product-colors.json" + ver, { cache: "no-cache" })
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

  function matchKeyByCanon(entry, c) {
    if (!c) return "";
    var keys = Object.keys(entry);
    for (var i = 0; i < keys.length; i++) {
      if (canonColor(keys[i]) === c) return entry[keys[i]];
    }
    return "";
  }

  function findColorUrl(entry, colorLabel, fallbackBtn) {
    if (!entry) return "";
    var keys = Object.keys(entry);
    var target = stripAccents(colorLabel);
    var i;

    if (target) {
      for (i = 0; i < keys.length; i++) {
        if (stripAccents(keys[i]) === target) return entry[keys[i]];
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

    if (fallbackBtn) {
      var bt = fallbackBtn.getAttribute("data-color") || fallbackBtn.getAttribute("aria-label") || fallbackBtn.getAttribute("title") || fallbackBtn.textContent || "";
      var bc = canonColor(bt) || classifyBtnRgb(fallbackBtn);
      var bHit = matchKeyByCanon(entry, bc);
      if (bHit) return bHit;
    }
    return "";
  }

  function isExcluded(node) {
    return !!(node && node.closest && node.closest("header, footer, nav, #tw-dc-view, #tw-mi-compare-view"));
  }

  function extractAfterSep(text) {
    var idx = text.indexOf(":");
    if (idx < 0) idx = text.indexOf("-");
    return idx >= 0 ? text.slice(idx + 1).trim() : "";
  }

  function findColorUI() {
    var root = document.querySelector("main") || document.body;
    var els = root.querySelectorAll("div, p, span, label, h3, h4");
    var lbl = null;
    for (var i = 0; i < els.length; i++) {
      var n = els[i];
      if (isExcluded(n)) continue;
      var txt = (n.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 72) continue;
      if (!/^mau(?:\s+sac)?\s*[:\-]/i.test(stripKeepColon(txt))) continue;
      if (!lbl || lbl.contains(n)) lbl = n;
    }
    if (!lbl) return null;

    var full = (lbl.textContent || "").replace(/\s+/g, " ").trim();
    var activeName = extractAfterSep(full);
    if (!activeName && lbl.parentElement) {
      var pFull = (lbl.parentElement.textContent || "").replace(/\s+/g, " ").trim();
      var pName = extractAfterSep(pFull);
      if (pFull.length <= 72 && pName) {
        lbl = lbl.parentElement;
        activeName = pName;
      }
    }

    var wrap = null;
    var cands = [lbl.nextElementSibling];
    if (lbl.parentElement) {
      cands.push(lbl.parentElement.nextElementSibling);
      if (lbl.parentElement.parentElement) cands.push(lbl.parentElement.parentElement.nextElementSibling);
    }
    for (var c = 0; c < cands.length; c++) {
      var cand = cands[c];
      if (!cand || isExcluded(cand)) continue;
      var btns = cand.querySelectorAll("button, [role='button'], [role='radio']");
      if (btns.length >= 1 && btns.length <= 16) { wrap = cand; break; }
    }
    if (!wrap) {
      for (var c2 = 0; c2 < cands.length; c2++) {
        var cand2 = cands[c2];
        if (!cand2 || isExcluded(cand2)) continue;
        if (cand2.children && cand2.children.length >= 2 && cand2.children.length <= 16) {
          wrap = cand2;
          break;
        }
      }
    }
    return { labelEl: lbl, activeName: activeName, swatchWrap: wrap };
  }

  function findHeroImg(slug) {
    var root = document.querySelector("main") || document.body;
    var imgs = root.querySelectorAll("img");
    var tokens = slugify(slug).split("-").filter(function (t) { return t.length >= 2; });
    var vw = window.innerWidth || 1280;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var best = null, bestScore = -1;

    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (isExcluded(img)) continue;
      if (img.classList && img.classList.contains("tw-dc-pill-logo-img")) continue;
      var r = img.getBoundingClientRect();
      var topAbs = r.top + scrollY;
      if (!r || r.width < 110 || r.height < 90 || topAbs > 1400) continue;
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

  function restoreHero(img) {
    if (!img) return;
    try {
      restorePictureSources(img);
      if (lastApplied && (img.getAttribute("src") || "") === lastApplied && img.dataset.twOrigSrc) {
        img.setAttribute("src", img.dataset.twOrigSrc);
        if (img.dataset.twOrigSrcset) img.setAttribute("srcset", img.dataset.twOrigSrcset);
      }
      delete img.dataset.twOrigSrc;
      delete img.dataset.twOrigSrcset;
      img.removeAttribute("data-tw-color-applied");
    } catch (e) {}
    if (activeHero === img) activeHero = null;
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
    if (!url) {
      if (activeHero === hero) restoreHero(hero);
      return true;
    }

    activeHero = hero;
    if (!hero.dataset.twOrigSrc) {
      hero.dataset.twOrigSrc = hero.getAttribute("src") || "";
      var ss = hero.getAttribute("srcset");
      if (ss) hero.dataset.twOrigSrcset = ss;
    }
    stripPictureSources(hero);
    hero.removeAttribute("srcset");
    hero.style.objectFit = "contain";
    if ((hero.getAttribute("src") || "") !== url) {
      hero.src = url;
    }
    hero.setAttribute("data-tw-color-applied", ui.activeName || "ok");
    lastApplied = url;
    return true;
  }

  function scheduleSync() {
    if (waitTimer) clearInterval(waitTimer);
    var tries = 0;
    waitTimer = setInterval(function () {
      tries++;
      if (applyNow(null) || tries >= 20) {
        clearInterval(waitTimer);
        waitTimer = 0;
        if (tries < 20) setTimeout(function () { applyNow(null); }, 450);
      }
    }, 180);
  }

  function onRouteChange() {
    var slug = getDetailSlug();
    if (!slug) {
      if (waitTimer) { clearInterval(waitTimer); waitTimer = 0; }
      restoreHero(activeHero);
      activeSlug = "";
      return;
    }
    if (slug !== activeSlug) {
      restoreHero(activeHero);
      activeSlug = slug;
    }
    loadDb(function () {
      if (getDetailSlug() !== slug) return;
      if (!getEntryForSlug(slug)) return;
      if (!applyNow(null)) scheduleSync();
      else setTimeout(function () { applyNow(null); }, 450);
    });
  }

  function onDocClick(ev) {
    if (!activeSlug || !ev.target) return;
    var ui = findColorUI();
    if (!ui || !ui.swatchWrap || !ui.swatchWrap.contains(ev.target)) return;
    var btn = ev.target.closest ? ev.target.closest("button, [role='button'], [role='radio']") : ev.target;
    setTimeout(function () { applyNow(btn); }, 30);
    setTimeout(function () { applyNow(btn); }, 140);
    setTimeout(function () { applyNow(btn); }, 320);
    setTimeout(function () { applyNow(btn); }, 700);
  }

  window.__TW_COLOR_DEBUG__ = function () {
    var slug = getDetailSlug();
    return {
      slug: slug,
      dbLoaded: colorDb !== null,
      dbCount: colorDb ? Object.keys(colorDb).length : 0,
      entry: getEntryForSlug(slug),
      ui: findColorUI(),
      hero: findHeroImg(slug),
      lastApplied: lastApplied
    };
  };

  function boot() {
    onRouteChange();
    window.addEventListener("hashchange", onRouteChange);
    document.addEventListener("click", onDocClick, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();