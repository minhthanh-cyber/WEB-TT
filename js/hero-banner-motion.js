(function () {
  "use strict";
  if (window.__TW_HERO_MOTION_INIT__) return;
  window.__TW_HERO_MOTION_INIT__ = true;

  var AUTO_MS = 4500;
  var ZOOM_MS = 4800;

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\u0111/g, "d")
      .replace(/\.(webp|jpg|jpeg|png|avif)$/i, "")
      .replace(/-(pc|mob|mobile|pad|tablet|banner|hero|v\d+|white|black|tai|732)(?=-|$)/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatVnd(n) {
    var num = Number(n);
    if (!isFinite(num) || num <= 0) return "";
    return Math.round(num).toLocaleString("vi-VN") + "\u20ab";
  }

  function cleanSpecText(val) {
    var txt = String(val || "").replace(/\s+/g, " ").trim();
    if (!txt) return "";
    if (/^(dang cap nhat|chua ro|khong co|n\/a|-|--)$/i.test(norm(txt))) return "";
    if (txt.length > 26) {
      var cut = txt.split(/[,;/|(]/)[0].trim();
      txt = cut.length >= 4 && cut.length <= 28 ? cut : txt.slice(0, 25).trim() + "\u2026";
    }
    return txt;
  }

  function collectEntries(obj, out) {
    if (!obj || typeof obj !== "object") return;
    if (Array.isArray(obj)) {
      for (var i = 0; i < obj.length; i++) {
        var it = obj[i];
        if (it && typeof it === "object") {
          var lbl = it.label || it.key || it.name || "";
          var val = it.value || it.val || it.text || "";
          if (lbl && (typeof val === "string" || typeof val === "number")) {
            out.push({ k: norm(lbl), v: String(val) });
          } else {
            collectEntries(it, out);
          }
        }
      }
      return;
    }
    var keys = Object.keys(obj);
    for (var j = 0; j < keys.length; j++) {
      var k = keys[j];
      var v = obj[k];
      if (typeof v === "string" || typeof v === "number") {
        out.push({ k: norm(k), v: String(v) });
      }
    }
  }

  function pickSpec(entries, rx) {
    for (var i = 0; i < entries.length; i++) {
      if (rx.test(entries[i].k)) {
        var cleaned = cleanSpecText(entries[i].v);
        if (cleaned) return cleaned;
      }
    }
    return "";
  }

  function extractHighlights(p) {
    var chips = [];
    if (Array.isArray(p.highlights) && p.highlights.length) {
      for (var i = 0; i < p.highlights.length && chips.length < 3; i++) {
        var h = cleanSpecText(p.highlights[i]);
        if (h && chips.indexOf(h) === -1) chips.push(h);
      }
      if (chips.length >= 2) return chips;
    }

    var entries = [];
    collectEntries(p.config, entries);
    collectEntries(p.cameraDisplay, entries);
    collectEntries(p.battery, entries);
    collectEntries(p.specs, entries);
    collectEntries({
      chip: p.chip || p.processor || "",
      screen: p.screen || p.display || "",
      battery: typeof p.battery === "string" || typeof p.battery === "number" ? p.battery : "",
      ram: p.ram || "",
      storage: p.storage || p.rom || ""
    }, entries);

    var candidates = [
      pickSpec(entries, /(chip|vi xu ly|processor|soc|cpu)/),
      pickSpec(entries, /(man hinh|display|kich thuoc man)/),
      pickSpec(entries, /(dung luong pin|pin$|\bpin\b|battery)/),
      pickSpec(entries, /\bram\b/),
      pickSpec(entries, /(bo nho trong|\brom\b|storage|dung luong)/)
    ];

    for (var c = 0; c < candidates.length && chips.length < 3; c++) {
      if (candidates[c] && chips.indexOf(candidates[c]) === -1) {
        chips.push(candidates[c]);
      }
    }
    return chips;
  }

  function normalizeProducts(raw) {
    if (Array.isArray(raw)) return raw;
    if (raw && Array.isArray(raw.products)) return raw.products;
    return [];
  }

  function getHref(slide) {
    if (!slide) return "#dien-thoai";
    if (slide.tagName === "A" && slide.getAttribute("href")) return slide.getAttribute("href");
    var a = slide.querySelector("a[href]");
    return a ? a.getAttribute("href") : "#dien-thoai";
  }

  function slugFromHref(href) {
    var m = String(href || "").match(/#dien-thoai\/([^/?#]+)/i);
    return m ? decodeURIComponent(m[1]).toLowerCase() : "";
  }

  function getSlideSourcesText(slide) {
    var parts = [];
    if (!slide) return "";
    parts.push(slide.getAttribute("data-model") || "");
    parts.push(slide.getAttribute("data-title") || "");
    parts.push(slide.getAttribute("data-slug") || "");
    parts.push(slide.getAttribute("aria-label") || "");
    var imgs = slide.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      parts.push(imgs[i].getAttribute("alt") || "");
      var src = imgs[i].getAttribute("src") || "";
      parts.push(src.split("/").pop() || "");
    }
    var srcs = slide.querySelectorAll("source[srcset]");
    for (var j = 0; j < srcs.length; j++) {
      var ss = (srcs[j].getAttribute("srcset") || "").split(",")[0].trim().split(" ")[0];
      parts.push(ss.split("/").pop() || "");
    }
    return parts.join(" ");
  }

  function matchProduct(slide, products) {
    var href = getHref(slide);
    var slug = slugFromHref(href) || String(slide.getAttribute("data-slug") || "").toLowerCase();
    var idAttr = String(slide.getAttribute("data-product-id") || slide.getAttribute("data-id") || "").toLowerCase();

    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      if (!p) continue;
      if (slug && (String(p.slug || "").toLowerCase() === slug || String(p.id || "").toLowerCase() === slug)) {
        return p;
      }
      if (idAttr && String(p.id || "").toLowerCase() === idAttr) {
        return p;
      }
    }

    var hay = " " + norm(getSlideSourcesText(slide)) + " ";
    if (!hay.trim()) return null;

    var best = null;
    var bestScore = 0;

    for (var j = 0; j < products.length; j++) {
      var prod = products[j];
      if (!prod || !prod.name) continue;
      var fullName = norm(prod.name);
      var brandNorm = norm(prod.brand);
      var shortName = brandNorm && fullName.indexOf(brandNorm + " ") === 0
        ? fullName.slice(brandNorm.length + 1).trim()
        : fullName;

      if (fullName.length >= 4 && hay.indexOf(" " + fullName + " ") !== -1) {
        var score1 = 100 + fullName.length;
        if (score1 > bestScore) { bestScore = score1; best = prod; }
      } else if (shortName.length >= 5 && hay.indexOf(" " + shortName + " ") !== -1) {
        var score2 = 70 + shortName.length;
        if (score2 > bestScore) { bestScore = score2; best = prod; }
      }
    }

    return best;
  }

  function findHeroHost() {
    var selectors = [
      "[data-hero-slider]",
      "#hero-banner",
      "#hero-slider",
      ".hero-banner",
      ".hero-slider",
      ".hero-carousel",
      ".home-hero",
      "section.hero",
      '[class*="hero-banner"]',
      '[class*="hero-slider"]',
      '[class*="hero-carousel"]'
    ];
    for (var i = 0; i < selectors.length; i++) {
      var list = document.querySelectorAll(selectors[i]);
      for (var j = 0; j < list.length; j++) {
        var el = list[j];
        if (el.closest("header, footer, #tw-auth-backdrop, #tin-tuc")) continue;
        if (el.querySelector("img")) return el;
      }
    }
    return null;
  }

  function getSlides(host) {
    var selectors = [
      "[data-hero-slide]",
      "[data-slide]",
      ".hero-slide",
      ".banner-slide",
      ".hero-banner-slide",
      ".carousel-slide",
      ".swiper-slide",
      ".carousel-item"
    ];
    for (var i = 0; i < selectors.length; i++) {
      var found = host.querySelectorAll(selectors[i]);
      var valid = [];
      for (var j = 0; j < found.length; j++) {
        if (found[j].querySelector("img")) valid.push(found[j]);
      }
      if (valid.length >= 1) return valid;
    }

    var imgs = host.querySelectorAll("img");
    var fallback = [];
    for (var k = 0; k < imgs.length; k++) {
      var img = imgs[k];
      var meta = ((img.getAttribute("src") || "") + " " + (img.getAttribute("alt") || "") + " " + img.className).toLowerCase();
      if (/(logo|icon|qr|arrow|dot)/.test(meta)) continue;
      var box = img.closest("a, figure") || img.parentElement;
      if (box && box !== host && fallback.indexOf(box) === -1) fallback.push(box);
    }
    return fallback;
  }

  function findNextBtn(host) {
    return host.querySelector(
      '[data-hero-next], [data-slide="next"], .hero-next, .hero-arrow-next, .banner-next, .carousel-next, button[aria-label*="sau" i], button[aria-label*="next" i], button[aria-label*="tiếp" i]'
    );
  }

  function getDots(host) {
    var els = host.querySelectorAll(
      '[data-hero-dot], [data-slide-to], .hero-dot, .banner-dot, .carousel-dot, .hero-dots button, [class*="hero-dot" i]'
    );
    return Array.prototype.slice.call(els);
  }

  function getActiveIndex(host, slides, dots) {
    var activeRx = /\b(is-active|active|current|is-selected|selected|is-visible)\b/i;
    for (var i = 0; i < slides.length; i++) {
      var s = slides[i];
      if (activeRx.test(s.className) || s.getAttribute("data-active") === "true" || s.getAttribute("aria-hidden") === "false") {
        return i;
      }
    }
    for (var d = 0; d < dots.length; d++) {
      var dot = dots[d];
      if (activeRx.test(dot.className) || dot.getAttribute("aria-current") === "true" || dot.getAttribute("aria-selected") === "true") {
        if (d < slides.length) return d;
      }
    }
    var hRect = host.getBoundingClientRect();
    var centerX = hRect.left + hRect.width / 2;
    var bestIdx = 0;
    var bestDist = Infinity;
    for (var k = 0; k < slides.length; k++) {
      var st = window.getComputedStyle(slides[k]);
      var op = parseFloat(st.opacity || "1");
      if (op > 0.65 && st.visibility !== "hidden" && st.display !== "none") {
        var r = slides[k].getBoundingClientRect();
        var dist = Math.abs((r.left + r.width / 2) - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = k;
        }
      }
    }
    return bestIdx;
  }

  function buildCard(host) {
    var existing = host.querySelector(".tw-hero-info-card");
    if (existing) return existing;
    var card = document.createElement("aside");
    card.className = "tw-hero-info-card";
    card.setAttribute("aria-label", "Th\u00f4ng tin s\u1ea3n ph\u1ea9m n\u1ed5i b\u1eadt");
    host.appendChild(card);
    return card;
  }

  function guessTitleFromSlide(slide) {
    var alt = "";
    var img = slide.querySelector("img");
    if (img) alt = img.getAttribute("alt") || "";
    if (!alt) alt = slide.getAttribute("aria-label") || "";
    alt = alt.replace(/^xem\s+/i, "").replace(/\s*[-|].*$/, "").trim();
    if (alt && alt.length >= 3) return alt;
    return "";
  }

  function renderCard(card, slide, product) {
    var href = getHref(slide);
    var brand = "";
    var name = "";
    var chips = [];
    var priceHtml = "";
    var discountHtml = "";

    if (product) {
      brand = product.brand || "";
      name = product.name || guessTitleFromSlide(slide);
      href = product.slug ? "#dien-thoai/" + product.slug : (product.id ? "#dien-thoai/" + product.id : href);
      chips = extractHighlights(product);

      var pNow = Number(product.price || 0);
      var pOld = Number(product.originalPrice || product.oldPrice || product.listPrice || 0);
      if (pNow > 0) {
        priceHtml = '<span class="tw-hero-info-price">' + esc(formatVnd(pNow)) + "</span>";
        if (pOld > pNow) {
          var pct = Math.round(((pOld - pNow) / pOld) * 100);
          priceHtml += '<span class="tw-hero-info-old">' + esc(formatVnd(pOld)) + "</span>";
          if (pct >= 1 && pct <= 90) {
            discountHtml = '<span class="tw-hero-info-discount">-' + pct + "%</span>";
          }
        }
      } else {
        priceHtml = '<span class="tw-hero-info-price is-contact">Gi\u00e1 li\u00ean h\u1ec7</span>';
      }
    } else {
      name = guessTitleFromSlide(slide);
      if (!name) {
        card.style.display = "none";
        return;
      }
      if (/iphone/i.test(name)) brand = "Apple";
      else if (/huawei|mate|pura/i.test(name)) brand = "Huawei";
      else if (/vivo|iqoo/i.test(name)) brand = "vivo";
      else if (/samsung|galaxy/i.test(name)) brand = "Samsung";
      else if (/xiaomi|redmi|poco/i.test(name)) brand = "Xiaomi";
      else if (/sony|xperia/i.test(name)) brand = "Sony";
      else if (/redmagic/i.test(name)) brand = "REDMAGIC";
      priceHtml = '<span class="tw-hero-info-price is-contact">Kh\u00e1m ph\u00e1 d\u00f2ng m\u00e1y</span>';
    }

    var chipsHtml = "";
    if (chips.length) {
      chipsHtml = '<div class="tw-hero-info-specs">' +
        chips.map(function (c) { return '<span class="tw-hero-info-chip">' + esc(c) + "</span>"; }).join("") +
        "</div>";
    }

    card.style.display = "";
    card.innerHTML =
      (brand || discountHtml
        ? '<div class="tw-hero-info-top">' +
          (brand ? '<span class="tw-hero-info-brand">' + esc(brand) + "</span>" : "") +
          discountHtml +
          "</div>"
        : "") +
      '<h2 class="tw-hero-info-name">' + esc(name) + "</h2>" +
      chipsHtml +
      '<div class="tw-hero-info-bottom">' +
      '<div class="tw-hero-info-prices">' + priceHtml + "</div>" +
      '<a class="tw-hero-info-cta" href="' + esc(href) + '">Xem chi ti\u1ebft \u203a</a>' +
      "</div>" +
      '<div class="tw-hero-progress-track"><div class="tw-hero-progress-fill"></div></div>';

    var cta = card.querySelector(".tw-hero-info-cta");
    if (cta) {
      cta.addEventListener("click", function (e) { e.stopPropagation(); });
    }

    card.classList.remove("tw-hero-card-anim");
    void card.offsetWidth;
    card.classList.add("tw-hero-card-anim");

    var fill = card.querySelector(".tw-hero-progress-fill");
    if (fill) {
      fill.classList.remove("is-running");
      void fill.offsetWidth;
      fill.classList.add("is-running");
    }
  }

  function attach(host, products) {
    if (host.getAttribute("data-tw-hero-motion") === "1") return;
    host.setAttribute("data-tw-hero-motion", "1");
    host.classList.add("tw-hero-kb-host");
    host.style.setProperty("--tw-hero-cycle-duration", AUTO_MS + "ms");
    host.style.setProperty("--tw-hero-zoom-duration", ZOOM_MS + "ms");

    var slides = getSlides(host);
    if (!slides.length) return;
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.add("tw-hero-kb-slide");
    }

    var dots = getDots(host);
    var nextBtn = findNextBtn(host);
    var card = buildCard(host);
    var currentIdx = -1;
    var paused = false;
    var autoTimer = null;
    var lastChangeTs = Date.now();
    var nativeAutoDetected = false;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function triggerNext() {
      if (paused || document.hidden || slides.length < 2) return;
      var btn = nextBtn || findNextBtn(host);
      if (btn) {
        btn.click();
        return;
      }
      var curDots = getDots(host);
      if (curDots.length >= slides.length) {
        curDots[(currentIdx + 1) % slides.length].click();
      }
    }

    function scheduleAuto(ms) {
      clearTimeout(autoTimer);
      if (reduced || paused || document.hidden || slides.length < 2) return;
      autoTimer = setTimeout(function () {
        if (!nativeAutoDetected) triggerNext();
        scheduleAuto(AUTO_MS);
      }, ms || AUTO_MS);
    }

    function sync(fromObserver) {
      slides = getSlides(host);
      dots = getDots(host);
      var idx = getActiveIndex(host, slides, dots);
      if (idx === currentIdx && currentIdx !== -1) return;

      var now = Date.now();
      var delta = now - lastChangeTs;
      if (fromObserver && currentIdx !== -1 && delta >= 2800 && delta <= 5300) {
        nativeAutoDetected = true;
        host.style.setProperty("--tw-hero-cycle-duration", delta + "ms");
        host.style.setProperty("--tw-hero-zoom-duration", (delta + 300) + "ms");
      }
      lastChangeTs = now;
      currentIdx = idx;

      for (var s = 0; s < slides.length; s++) {
        if (s !== idx) slides[s].classList.remove("tw-hero-kb-active");
      }
      var activeSlide = slides[idx];
      if (activeSlide) {
        activeSlide.classList.remove("tw-hero-kb-active");
        void activeSlide.offsetWidth;
        activeSlide.classList.add("tw-hero-kb-active");
        renderCard(card, activeSlide, matchProduct(activeSlide, products));
      }
      scheduleAuto(AUTO_MS);
    }

    sync(false);

    var obs = new MutationObserver(function () {
      sync(true);
    });
    obs.observe(host, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class", "style", "aria-hidden", "aria-current", "aria-selected", "data-active"]
    });

    host.addEventListener("mouseenter", function () {
      paused = true;
      host.classList.add("tw-hero-paused");
      clearTimeout(autoTimer);
    });

    host.addEventListener("mouseleave", function () {
      paused = false;
      host.classList.remove("tw-hero-paused");
      scheduleAuto(AUTO_MS);
    });

    host.addEventListener("touchstart", function () {
      paused = true;
      clearTimeout(autoTimer);
    }, { passive: true });

    host.addEventListener("touchend", function () {
      paused = false;
      setTimeout(function () { sync(false); }, 180);
      scheduleAuto(AUTO_MS);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        clearTimeout(autoTimer);
      } else {
        scheduleAuto(AUTO_MS);
      }
    });
  }

  function boot() {
    var productsPromise = fetch("./data/products.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(normalizeProducts)
      .catch(function () { return []; });

    productsPromise.then(function (products) {
      var host = findHeroHost();
      if (host) {
        attach(host, products);
        return;
      }
      var tries = 0;
      var waitObs = new MutationObserver(function () {
        tries++;
        var h = findHeroHost();
        if (h) {
          waitObs.disconnect();
          attach(h, products);
        } else if (tries > 120) {
          waitObs.disconnect();
        }
      });
      waitObs.observe(document.body || document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { waitObs.disconnect(); }, 15000);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();