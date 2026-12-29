(function () {
  "use strict";
  if (window.__TW_LIGHT_DETAIL_INIT__) return;
  window.__TW_LIGHT_DETAIL_INIT__ = true;

  var ADDON_ID = "tw-ld-gallery-addon";
  var LB_ID = "tw-ld-lightbox";
  var ZOOM_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>';

  var COLOR_MATCHERS = [
    { canon: "Băng thanh", rx: /bang[\s\-_]*thanh|glacier|ice[\s\-_]*blue|xanh[\s\-_]*bang/i },
    { canon: "Xanh lá", rx: /xanh[\s\-_]*la|green|mint|sage|teal/i },
    { canon: "Xanh dương", rx: /xanh[\s\-_]*duong|\bxanh\b|blue|navy|sierra/i },
    { canon: "Đỏ", rx: /\bdo\b|red|burgundy|wine|ruou|man/i },
    { canon: "Đen", rx: /\bden\b|black|obsidian|midnight|graphite/i },
    { canon: "Bạc", rx: /\bbac\b|silver|natural|tu[\s\-_]*nhien/i },
    { canon: "Trắng", rx: /\btrang\b|white|starlight|kem|cream/i },
    { canon: "Vàng", rx: /\bvang\b|gold|desert|sa[\s\-_]*mac/i },
    { canon: "Cam", rx: /\bcam\b|orange|coral/i },
    { canon: "Tím", rx: /\btim\b|purple|violet|lavender/i },
    { canon: "Hồng", rx: /\bhong\b|pink|rose/i },
    { canon: "Xám", rx: /\bxam\b|gray|grey/i }
  ];

  var state = {
    manifest: null,
    loadingManifest: false,
    manifestCbs: [],
    slug: "",
    images: [],
    colors: [],
    activeIdx: 0,
    activeColorIdx: 0,
    heroImg: null,
    lastAppliedUrl: "",
    hasNativeColorUI: false,
    manualSlide: false,
    observer: null,
    timer: 0,
    lbEl: null,
    lbImg: null,
    lbCounter: null,
    lbPrev: null,
    lbNext: null
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function stripAccents(str) {
    var s = String(str || "").toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); } catch (e) {}
    return s;
  }

  function slugify(str) {
    return stripAccents(str).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function safeUrl(u) {
    var s = String(u || "").trim().replace(/ /g, "%20");
    if (!s) return "";
    if (/^(https?:|data:|\/|\.\/)/i.test(s)) return s;
    return "./" + s;
  }

  function getDetailSlug() {
    var p = (window.location.pathname || "/").toLowerCase();
    if (/login\.html|admin/i.test(p)) return "";
    var h = (window.location.hash || "").trim();
    var qIdx = h.indexOf("?");
    var base = qIdx >= 0 ? h.slice(0, qIdx) : h;
    var m = base.match(/^#(?:dien-thoai|di-dong)\/([^\/?#]+)\/?$/i);
    if (!m) return "";
    try { return decodeURIComponent(m[1]).trim(); } catch (e) { return m[1].trim(); }
  }

  function detectColorCanon(text) {
    var s = stripAccents(text);
    if (!s) return "";
    for (var i = 0; i < COLOR_MATCHERS.length; i++) {
      if (COLOR_MATCHERS[i].rx.test(s)) return COLOR_MATCHERS[i].canon;
    }
    return "";
  }

  function classifyRgbColor(btn) {
    if (!btn) return "";
    var targets = [btn];
    if (btn.firstElementChild) targets.push(btn.firstElementChild);
    for (var i = 0; i < targets.length; i++) {
      var bg = "";
      try { bg = window.getComputedStyle(targets[i]).backgroundColor || ""; } catch (e) {}
      var m = bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
      if (!m) continue;
      var a = m[4] !== undefined ? parseFloat(m[4]) : 1;
      if (a < 0.25) continue;
      var r = parseInt(m[1], 10), g = parseInt(m[2], 10), b = parseInt(m[3], 10);
      var max = Math.max(r, g, b), min = Math.min(r, g, b);
      var lum = 0.299 * r + 0.587 * g + 0.114 * b;
      var sat = max === 0 ? 0 : (max - min) / max;
      if (lum < 60 && sat < 0.45) return "Đen";
      if (r > 90 && r > g * 1.4 && r > b * 1.25) return "Đỏ";
      if (b > 110 && b > r * 1.08 && b >= g * 0.92) return "Băng thanh";
      if (g > 110 && g > r * 1.12 && g > b * 1.05) return "Xanh lá";
      if (lum >= 165 && sat < 0.2) return "Bạc";
      if (lum >= 225) return "Trắng";
      if (r > 150 && g > 120 && b < 110) return "Vàng";
    }
    return "";
  }

  function findColorEntryByName(name) {
    if (!name || !state.colors.length) return -1;
    var normTarget = stripAccents(name);
    var canonTarget = detectColorCanon(name);
    for (var i = 0; i < state.colors.length; i++) {
      var cn = stripAccents(state.colors[i].name);
      if (cn === normTarget) return i;
    }
    if (canonTarget) {
      for (var j = 0; j < state.colors.length; j++) {
        if (detectColorCanon(state.colors[j].name) === canonTarget) return j;
      }
      if (canonTarget === "Bạc") {
        for (var k = 0; k < state.colors.length; k++) {
          if (detectColorCanon(state.colors[k].name) === "Trắng") return k;
        }
      }
    }
    return -1;
  }

  function loadManifest(cb) {
    if (state.manifest !== null) { if (cb) cb(state.manifest); return; }
    if (cb) state.manifestCbs.push(cb);
    if (state.loadingManifest) return;
    state.loadingManifest = true;

    function done(data) {
      state.manifest = (data && typeof data === "object") ? data : {};
      state.loadingManifest = false;
      var list = state.manifestCbs.slice();
      state.manifestCbs = [];
      for (var i = 0; i < list.length; i++) {
        try { list[i](state.manifest); } catch (e) {}
      }
    }

    if (typeof window.fetch !== "function") { done({}); return; }
    window.fetch("./data/gallery-manifest.json", { cache: "no-cache" })
      .then(function (r) { return r && r.ok ? r.json() : {}; })
      .then(done)
      .catch(function () { done({}); });
  }

  function findManifestEntry(manifest, slug) {
    if (!manifest || !slug) return null;
    if (manifest[slug]) return manifest[slug];
    var ns = slugify(slug);
    if (manifest[ns]) return manifest[ns];
    for (var k in manifest) {
      if (Object.prototype.hasOwnProperty.call(manifest, k) && slugify(k) === ns) {
        return manifest[k];
      }
    }
    return null;
  }

  function isExcludedNode(node) {
    if (!node || !node.closest) return false;
    return !!node.closest(
      "header, footer, nav, #" + ADDON_ID + ", #" + LB_ID + ", #tw-dc-view, #tw-mi-compare-view"
    );
  }

  function findNativeColorUI() {
    var root = document.querySelector("main") || document.body;
    var els = root.querySelectorAll("div, p, span, label, h3, h4");
    var labelEl = null;
    for (var i = 0; i < els.length; i++) {
      var node = els[i];
      if (isExcludedNode(node)) continue;
      var txt = (node.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 52) continue;
      var norm = stripAccents(txt);
      if (!/^mau(?:\s+sac)?\s*[:\-]/.test(norm)) continue;
      if (!labelEl || labelEl.contains(node)) {
        labelEl = node;
      }
    }
    if (!labelEl) return null;

    var fullText = (labelEl.textContent || "").replace(/\s+/g, " ").trim();
    var activeName = "";
    var colonIdx = fullText.indexOf(":");
    if (colonIdx !== -1) activeName = fullText.slice(colonIdx + 1).trim();

    var swatchWrap = null;
    var cands = [labelEl.nextElementSibling];
    if (labelEl.parentElement) cands.push(labelEl.parentElement.nextElementSibling);
    for (var c = 0; c < cands.length; c++) {
      var cand = cands[c];
      if (!cand || isExcludedNode(cand)) continue;
      var btns = cand.querySelectorAll("button, [role='button'], [role='radio']");
      if (btns.length >= 2 && btns.length <= 16) {
        swatchWrap = cand;
        break;
      }
    }
    return { labelEl: labelEl, activeName: activeName, swatchWrap: swatchWrap };
  }

  function findHeroImage(slug) {
    var root = document.querySelector("main") || document.body;
    var imgs = root.querySelectorAll("img");
    var tokens = slugify(slug).split("-").filter(function (t) { return t.length >= 2; });
    var vw = window.innerWidth || 1280;
    var vh = window.innerHeight || 800;

    var best = null;
    var bestScore = -1;

    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (isExcludedNode(img)) continue;
      if (img.classList && img.classList.contains("tw-dc-pill-logo-img")) continue;
      var rect = img.getBoundingClientRect();
      if (!rect || rect.width < 120 || rect.height < 90) continue;
      if (rect.top > Math.max(vh, 920)) continue;

      var style = window.getComputedStyle ? window.getComputedStyle(img) : null;
      if (style && (style.display === "none" || style.visibility === "hidden" || style.opacity === "0")) continue;

      var score = Math.min(rect.width * rect.height, 260000) / 1000;
      if (vw >= 900 && rect.left < vw * 0.55) score += 220;

      var metaText = stripAccents((img.getAttribute("alt") || "") + " " + (img.getAttribute("src") || ""));
      var hits = 0;
      for (var t = 0; t < tokens.length; t++) {
        if (metaText.indexOf(tokens[t]) !== -1) hits++;
      }
      if (hits > 0) score += Math.min(hits, 4) * 90;

      if (score > bestScore) {
        bestScore = score;
        best = img;
      }
    }
    return best;
  }

  function findInsertAnchor(heroImg) {
    if (!heroImg) return null;
    var cur = heroImg;
    while (cur && cur.parentElement) {
      var parent = cur.parentElement;
      var tag = (parent.tagName || "").toUpperCase();
      if (tag === "MAIN" || tag === "BODY" || tag === "HTML") break;
      if (parent.querySelector("h1, table, [role='tablist']")) break;
      var pr = parent.getBoundingClientRect();
      if (!pr || pr.width > 680 || pr.height > 660) break;
      cur = parent;
    }
    return cur;
  }

  function restoreHeroImgIfOurs() {
    var img = state.heroImg;
    if (!img) return;
    try {
      var curSrc = img.getAttribute("src") || "";
      if (state.lastAppliedUrl && curSrc === state.lastAppliedUrl) {
        if (img.dataset.twOrigSrc) img.setAttribute("src", img.dataset.twOrigSrc);
        if (img.dataset.twOrigSrcset) img.setAttribute("srcset", img.dataset.twOrigSrcset);
        img.classList.remove("tw-ld-preview-img");
      }
      delete img.dataset.twOrigSrc;
      delete img.dataset.twOrigSrcset;
    } catch (e) {}
    state.heroImg = null;
    state.lastAppliedUrl = "";
  }

  function removeAddon() {
    var old = document.getElementById(ADDON_ID);
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function applyImageIndex(idx, updateHero) {
    if (!state.images.length) return;
    var safeIdx = ((idx % state.images.length) + state.images.length) % state.images.length;
    state.activeIdx = safeIdx;
    var chosen = state.images[safeIdx];

    if (updateHero && state.heroImg && document.body.contains(state.heroImg)) {
      if (!state.heroImg.dataset.twOrigSrc) {
        state.heroImg.dataset.twOrigSrc = state.heroImg.getAttribute("src") || "";
        var origSet = state.heroImg.getAttribute("srcset");
        if (origSet) state.heroImg.dataset.twOrigSrcset = origSet;
      }
      state.heroImg.removeAttribute("srcset");
      state.heroImg.classList.add("tw-ld-preview-img");
      if ((state.heroImg.getAttribute("src") || "") !== chosen) {
        state.heroImg.src = chosen;
      }
      state.lastAppliedUrl = chosen;
    }

    var addon = document.getElementById(ADDON_ID);
    if (addon) {
      var ths = addon.querySelectorAll(".tw-ld-thumb");
      var activeEl = null;
      for (var i = 0; i < ths.length; i++) {
        if (i === safeIdx) { ths[i].classList.add("is-active"); activeEl = ths[i]; }
        else { ths[i].classList.remove("is-active"); }
      }
      if (activeEl && activeEl.scrollIntoView) {
        try { activeEl.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" }); } catch (e) {}
      }

      if (state.colors.length) {
        var matchedColor = -1;
        for (var c = 0; c < state.colors.length; c++) {
          if (state.colors[c].image === chosen) { matchedColor = c; break; }
        }
        if (matchedColor !== -1) {
          state.activeColorIdx = matchedColor;
          var cBtns = addon.querySelectorAll(".tw-ld-color-btn");
          for (var cb = 0; cb < cBtns.length; cb++) {
            if (cb === matchedColor) cBtns[cb].classList.add("is-active");
            else cBtns[cb].classList.remove("is-active");
          }
          var cLbl = addon.querySelector(".tw-ld-colors-label strong");
          if (cLbl) cLbl.textContent = state.colors[matchedColor].name;
        }
      }
    }

    if (state.lbEl && state.lbEl.classList.contains("is-open") && state.lbImg) {
      state.lbImg.src = chosen;
      if (state.lbCounter) state.lbCounter.textContent = (safeIdx + 1) + " / " + state.images.length;
    }
  }

  function syncFromNativeColor(fallbackBtn) {
    if (!state.slug || !state.colors.length) return;
    if (!state.heroImg || !document.body.contains(state.heroImg)) {
      state.heroImg = findHeroImage(state.slug);
    }
    var ui = findNativeColorUI();
    var colorName = ui && ui.activeName ? ui.activeName : "";

    if (!colorName && fallbackBtn) {
      colorName = fallbackBtn.getAttribute("aria-label") || fallbackBtn.getAttribute("title") || fallbackBtn.textContent || "";
      if (!colorName) colorName = classifyRgbColor(fallbackBtn);
    }
    var cIdx = findColorEntryByName(colorName);
    if (cIdx === -1 && fallbackBtn) {
      var rgbName = classifyRgbColor(fallbackBtn);
      cIdx = findColorEntryByName(rgbName);
    }
    if (cIdx === -1) return;

    var col = state.colors[cIdx];
    if (!col || !col.image) return;
    state.activeColorIdx = cIdx;
    var imgIdx = state.images.indexOf(col.image);
    if (imgIdx !== -1) applyImageIndex(imgIdx, true);
  }

  function ensureLightbox() {
    if (state.lbEl) return;
    var lb = el("div");
    lb.id = LB_ID;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.addEventListener("click", function (ev) { if (ev.target === lb) closeLightbox(); });

    var frame = el("div", "tw-ld-lb-frame");
    var img = el("img", "tw-ld-lb-img");
    img.alt = "Xem ảnh chi tiết";
    frame.appendChild(img);

    var counter = el("div", "tw-ld-lb-counter", "");
    frame.appendChild(counter);

    var cls = el("button", "tw-ld-lb-close", "×");
    cls.type = "button";
    cls.setAttribute("aria-label", "Đóng ảnh phóng to");
    cls.addEventListener("click", closeLightbox);
    frame.appendChild(cls);

    lb.appendChild(frame);

    var prev = el("button", "tw-ld-lb-nav is-prev", "‹");
    prev.type = "button";
    prev.setAttribute("aria-label", "Ảnh trước");
    prev.addEventListener("click", function () { state.manualSlide = true; applyImageIndex(state.activeIdx - 1, true); });
    lb.appendChild(prev);

    var next = el("button", "tw-ld-lb-nav is-next", "›");
    next.type = "button";
    next.setAttribute("aria-label", "Ảnh tiếp theo");
    next.addEventListener("click", function () { state.manualSlide = true; applyImageIndex(state.activeIdx + 1, true); });
    lb.appendChild(next);

    document.body.appendChild(lb);
    state.lbEl = lb;
    state.lbImg = img;
    state.lbCounter = counter;
    state.lbPrev = prev;
    state.lbNext = next;
  }

  function openLightbox() {
    if (!state.images.length) return;
    ensureLightbox();
    state.lbImg.src = state.images[state.activeIdx] || state.images[0];
    state.lbCounter.textContent = (state.activeIdx + 1) + " / " + state.images.length;
    var multi = state.images.length > 1;
    state.lbPrev.style.display = multi ? "inline-flex" : "none";
    state.lbNext.style.display = multi ? "inline-flex" : "none";
    state.lbEl.classList.add("is-open");
  }

  function closeLightbox() {
    if (state.lbEl) state.lbEl.classList.remove("is-open");
  }

  function buildAddon() {
    var box = el("div");
    box.id = ADDON_ID;
    box.setAttribute("data-slug", state.slug);

    var head = el("div", "tw-ld-head");
    var left = el("div", "tw-ld-head-left");
    left.appendChild(el("span", "tw-ld-label", "Hình ảnh chi tiết"));
    left.appendChild(el("span", "tw-ld-count-badge", state.images.length + " ảnh"));
    head.appendChild(left);

    var zBtn = el("button", "tw-ld-zoom-btn");
    zBtn.type = "button";
    zBtn.innerHTML = ZOOM_ICON + "<span>Phóng to</span>";
    zBtn.addEventListener("click", openLightbox);
    head.appendChild(zBtn);
    box.appendChild(head);

    var tWrap = el("div", "tw-ld-thumbs-wrap");
    var thumbs = el("div", "tw-ld-thumbs");
    for (var i = 0; i < state.images.length; i++) {
      (function (idx, url) {
        var btn = el("button", "tw-ld-thumb" + (idx === state.activeIdx ? " is-active" : ""));
        btn.type = "button";
        btn.setAttribute("aria-label", "Xem ảnh " + (idx + 1));
        var tim = document.createElement("img");
        tim.src = url;
        tim.alt = "Ảnh " + (idx + 1);
        tim.loading = "lazy";
        tim.onerror = function () { btn.style.display = "none"; };
        btn.appendChild(tim);
        btn.addEventListener("click", function () {
          state.manualSlide = true;
          applyImageIndex(idx, true);
        });
        thumbs.appendChild(btn);
      })(i, state.images[i]);
    }
    tWrap.appendChild(thumbs);

    if (state.images.length > 4) {
      var prevA = el("button", "tw-ld-arrow is-prev", "‹");
      prevA.type = "button";
      prevA.setAttribute("aria-label", "Cuộn ảnh trước");
      prevA.addEventListener("click", function () { thumbs.scrollBy({ left: -210, behavior: "smooth" }); });
      tWrap.appendChild(prevA);

      var nextA = el("button", "tw-ld-arrow is-next", "›");
      nextA.type = "button";
      nextA.setAttribute("aria-label", "Cuộn ảnh tiếp");
      nextA.addEventListener("click", function () { thumbs.scrollBy({ left: 210, behavior: "smooth" }); });
      tWrap.appendChild(nextA);
    }
    box.appendChild(tWrap);

    // Chi hien thi hang chon mau du phong khi trang goc KHONG co san Muc "Mau sac:"
    if (state.colors.length && !state.hasNativeColorUI) {
      var cBox = el("div", "tw-ld-colors-box");
      var cLbl = el("p", "tw-ld-colors-label");
      cLbl.appendChild(document.createTextNode("Màu sắc: "));
      var curColor = state.colors[state.activeColorIdx] || state.colors[0];
      cLbl.appendChild(el("strong", "", curColor.name));
      cBox.appendChild(cLbl);

      var cRow = el("div", "tw-ld-colors");
      for (var c = 0; c < state.colors.length; c++) {
        (function (ci, col) {
          var cb = el("button", "tw-ld-color-btn" + (ci === state.activeColorIdx ? " is-active" : ""));
          cb.type = "button";
          cb.setAttribute("aria-label", "Màu " + col.name);
          var dot = el("span", "tw-ld-color-dot");
          dot.style.backgroundColor = col.hex || "#9ca3af";
          cb.appendChild(dot);
          cb.appendChild(el("span", "", col.name));
          cb.addEventListener("click", function () {
            state.manualSlide = false;
            state.activeColorIdx = ci;
            if (col.image) {
              var idx = state.images.indexOf(col.image);
              if (idx !== -1) applyImageIndex(idx, true);
            }
          });
          cRow.appendChild(cb);
        })(c, state.colors[c]);
      }
      cBox.appendChild(cRow);
      box.appendChild(cBox);
    }

    return box;
  }

  function tryMount() {
    var slug = getDetailSlug();
    if (!slug || slug !== state.slug || !state.images.length) return;

    var hero = findHeroImage(slug);
    if (!hero) return;
    state.heroImg = hero;

    var nativeUI = findNativeColorUI();
    state.hasNativeColorUI = !!(nativeUI && nativeUI.swatchWrap);

    var existing = document.getElementById(ADDON_ID);
    var needMount = !existing || existing.getAttribute("data-slug") !== slug ||
      (existing.getAttribute("data-has-native") !== (state.hasNativeColorUI ? "1" : "0"));

    if (needMount) {
      var anchor = findInsertAnchor(hero);
      if (anchor && anchor.parentNode) {
        var ps = window.getComputedStyle ? window.getComputedStyle(anchor.parentNode) : null;
        if (!ps || (ps.display !== "grid" && !(ps.display === "flex" && ps.flexDirection.indexOf("row") === 0))) {
          removeAddon();
          var addon = buildAddon();
          addon.setAttribute("data-has-native", state.hasNativeColorUI ? "1" : "0");
          anchor.parentNode.insertBefore(addon, anchor.nextSibling);
        }
      }
    }

    // Tu dong dong bo anh theo mau goc dang duoc chon (vd: "Mau sac: Den") khi khong xem slide thu cong
    if (state.hasNativeColorUI && !state.manualSlide) {
      syncFromNativeColor(null);
    }
    if (document.getElementById(ADDON_ID) && state.heroImg && document.body.contains(state.heroImg)) {
      stopObserver();
    }
  }

  function onGlobalClick(ev) {
    if (!state.slug || !state.colors.length) return;
    var btn = ev.target && ev.target.closest ? ev.target.closest("button, [role='button'], [role='radio']") : null;
    if (!btn || isExcludedNode(btn)) return;
    var ui = findNativeColorUI();
    if (!ui || !ui.swatchWrap || !ui.swatchWrap.contains(btn)) return;

    state.manualSlide = false;
    setTimeout(function () { syncFromNativeColor(btn); }, 35);
    setTimeout(function () { syncFromNativeColor(btn); }, 140);
  }

  function scheduleMount() {
    if (state.timer) clearTimeout(state.timer);
    state.timer = setTimeout(function () {
      state.timer = 0;
      tryMount();
    }, 200);
  }

  function stopObserver() {
    if (state.observer) {
      try { state.observer.disconnect(); } catch (e) {}
      state.observer = null;
    }
  }

  function startObserver() {
    stopObserver();
    if (typeof window.MutationObserver !== "function") return;
    var target = document.querySelector("main") || document.body;
    state.observer = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.closest && (t.closest("#" + ADDON_ID) || t.closest("#" + LB_ID))) continue;
        scheduleMount();
        return;
      }
    });
    state.observer.observe(target, { childList: true, subtree: true });
  }

  function syncRoute() {
    document.body.classList.remove("tw-tz-detail-active");
    var slug = getDetailSlug();

    if (!slug) {
      document.body.classList.remove("tw-ld-detail-route");
      stopObserver();
      closeLightbox();
      removeAddon();
      restoreHeroImgIfOurs();
      state.slug = "";
      state.images = [];
      state.colors = [];
      state.manualSlide = false;
      return;
    }

    document.body.classList.add("tw-ld-detail-route");
    if (state.slug !== slug) {
      removeAddon();
      restoreHeroImgIfOurs();
      state.slug = slug;
      state.activeIdx = 0;
      state.activeColorIdx = 0;
      state.images = [];
      state.colors = [];
      state.manualSlide = false;
      state.hasNativeColorUI = false;
    }

    loadManifest(function (manifest) {
      if (getDetailSlug() !== slug) return;
      var entry = findManifestEntry(manifest, slug);
      if (!entry || !entry.images || !entry.images.length) {
        stopObserver();
        removeAddon();
        return;
      }
      state.images = entry.images.map(safeUrl).filter(Boolean);
      state.colors = (entry.colors || []).map(function (c) {
        return { name: c.name, hex: c.hex, image: safeUrl(c.image) };
      });
      startObserver();
      tryMount();
      setTimeout(tryMount, 180);
      setTimeout(tryMount, 500);
      setTimeout(tryMount, 950);
    });
  }

  function boot() {
    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    document.addEventListener("click", onGlobalClick);
    document.addEventListener("keydown", function (ev) {
      if (!state.lbEl || !state.lbEl.classList.contains("is-open")) return;
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") { state.manualSlide = true; applyImageIndex(state.activeIdx - 1, true); }
      else if (ev.key === "ArrowRight") { state.manualSlide = true; applyImageIndex(state.activeIdx + 1, true); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();