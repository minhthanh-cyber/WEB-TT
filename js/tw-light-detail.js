(function () {
  "use strict";
  if (window.__TW_LIGHT_DETAIL_INIT__) return;
  window.__TW_LIGHT_DETAIL_INIT__ = true;

  var ADDON_ID = "tw-ld-gallery-addon";
  var LB_ID = "tw-ld-lightbox";
  var ZOOM_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>';

  var state = {
    manifest: null,
    loadingManifest: false,
    manifestCbs: [],
    slug: "",
    entry: null,
    images: [],
    colors: [],
    activeIdx: 0,
    activeColorIdx: 0,
    heroImg: null,
    lastAppliedUrl: "",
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
      if (!rect || rect.width < 130 || rect.height < 110) continue;
      if (rect.top > Math.max(vh, 920)) continue;

      var style = window.getComputedStyle ? window.getComputedStyle(img) : null;
      if (style && (style.display === "none" || style.visibility === "hidden" || style.opacity === "0")) continue;

      var score = Math.min(rect.width * rect.height, 260000) / 1000;
      if (vw >= 900 && rect.left < vw * 0.55) score += 200;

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
    var heroRect = heroImg.getBoundingClientRect();
    var cur = heroImg;
    while (cur && cur.parentElement) {
      var parent = cur.parentElement;
      var tag = (parent.tagName || "").toUpperCase();
      if (tag === "MAIN" || tag === "BODY" || tag === "HTML") break;
      if (parent.querySelector("h1, table, [role='tablist']")) break;
      var pr = parent.getBoundingClientRect();
      if (!pr || pr.width > Math.max(heroRect.width + 180, 620) || pr.height > 660) break;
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
      state.heroImg.src = chosen;
      state.lastAppliedUrl = chosen;
    }

    // Dong bo trang thai active tren thumbnail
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

      // Dong bo mau neu trung anh mau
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

  function ensureLightbox() {
    if (state.lbEl) return;
    var lb = el("div");
    lb.id = LB_ID;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb) closeLightbox();
    });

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
    prev.addEventListener("click", function () { applyImageIndex(state.activeIdx - 1, true); });
    lb.appendChild(prev);

    var next = el("button", "tw-ld-lb-nav is-next", "›");
    next.type = "button";
    next.setAttribute("aria-label", "Ảnh tiếp theo");
    next.addEventListener("click", function () { applyImageIndex(state.activeIdx + 1, true); });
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

    // Header: Tieu de + Nhan vang so luong anh + Nut phong to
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

    // Dai thumbnail ngang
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
        btn.addEventListener("click", function () { applyImageIndex(idx, true); });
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

    // Chon mau sac (nen trang, vien xam, cham mau ro net, active vien do)
    if (state.colors.length) {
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
            state.activeColorIdx = ci;
            var all = cRow.querySelectorAll(".tw-ld-color-btn");
            for (var x = 0; x < all.length; x++) {
              if (x === ci) all[x].classList.add("is-active");
              else all[x].classList.remove("is-active");
            }
            var lblStrong = cBox.querySelector("strong");
            if (lblStrong) lblStrong.textContent = col.name;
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

    var existing = document.getElementById(ADDON_ID);
    if (existing && existing.getAttribute("data-slug") === slug && state.heroImg && document.body.contains(state.heroImg)) {
      return;
    }

    var hero = findHeroImage(slug);
    if (!hero) return;

    var anchor = findInsertAnchor(hero);
    if (!anchor || !anchor.parentNode) return;

    // Neu container cha la flex-row hoac grid (nhieu cot), chen ben trong anchor hoac bo qua de tranh vo bo cuc
    var pStyle = window.getComputedStyle ? window.getComputedStyle(anchor.parentNode) : null;
    if (pStyle && (pStyle.display === "grid" || (pStyle.display === "flex" && pStyle.flexDirection.indexOf("row") === 0))) {
      return;
    }

    state.heroImg = hero;

    // Khop san o thumbnail voi anh dang hien tren web (neu trung ten file)
    var curName = ((hero.getAttribute("src") || "").split("/").pop() || "").split("?")[0].toLowerCase();
    if (curName) {
      for (var i = 0; i < state.images.length; i++) {
        var tn = ((state.images[i] || "").split("/").pop() || "").toLowerCase();
        if (tn && tn === curName) {
          state.activeIdx = i;
          break;
        }
      }
    }

    removeAddon();
    var addon = buildAddon();
    anchor.parentNode.insertBefore(addon, anchor.nextSibling);
  }

  function scheduleMount() {
    if (state.timer) clearTimeout(state.timer);
    state.timer = setTimeout(function () {
      state.timer = 0;
      tryMount();
    }, 90);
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
      state.entry = null;
      state.images = [];
      state.colors = [];
      return;
    }

    document.body.classList.add("tw-ld-detail-route");
    if (state.slug !== slug) {
      removeAddon();
      restoreHeroImgIfOurs();
      state.slug = slug;
      state.activeIdx = 0;
      state.activeColorIdx = 0;
      state.entry = null;
      state.images = [];
      state.colors = [];
    }

    loadManifest(function (manifest) {
      if (getDetailSlug() !== slug) return;
      var entry = findManifestEntry(manifest, slug);
      if (!entry || !entry.images || !entry.images.length) {
        stopObserver();
        removeAddon();
        return;
      }
      state.entry = entry;
      state.images = entry.images.map(safeUrl).filter(Boolean);
      state.colors = (entry.colors || []).map(function (c) {
        return { name: c.name, hex: c.hex, image: safeUrl(c.image) };
      });
      startObserver();
      tryMount();
      setTimeout(tryMount, 220);
      setTimeout(tryMount, 650);
    });
  }

  function boot() {
    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    document.addEventListener("keydown", function (ev) {
      if (!state.lbEl || !state.lbEl.classList.contains("is-open")) return;
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") applyImageIndex(state.activeIdx - 1, true);
      else if (ev.key === "ArrowRight") applyImageIndex(state.activeIdx + 1, true);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();