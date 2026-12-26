/* WEB-TT (Thanh Wind) — Xiaomi-Style White Search Overlay (Vietnamese-only, hardened) */
(function initTwMiSearchOverlay() {
  if (window.__TW_MI_SEARCH_V3_READY) return;
  window.__TW_MI_SEARCH_V3_READY = true;

  var ACTIVE_BRANDS = {
    Apple: 'apple', Samsung: 'samsung', Xiaomi: 'xiaomi', OPPO: 'oppo',
    vivo: 'vivo', Realme: 'realme', Honor: 'honor', OnePlus: 'oneplus',
    Google: 'google', 'ROG Phone': 'rog-phone', Motorola: 'motorola', Sony: 'sony', REDMAGIC: 'redmagic', Huawei: 'huawei'
  };
  var FALLBACK_QUICK_LINKS = [
    { name: 'iPhone 18 Pro Max', brand: 'Apple' },
    { name: 'Xiaomi 18 Pro', brand: 'Xiaomi' },
    { name: 'OPPO Find X9 Ultra', brand: 'OPPO' },
    { name: 'Vivo X500', brand: 'vivo' },
    { name: 'Sony Xperia 1 VIII', brand: 'Sony' }
  ];
  var TRIGGER_SEL = '#tw-ax-search-trigger, #search-toggle, #mobile-search-toggle, .search-toggle, .search-trigger, [data-search-toggle]';

  var catalogCache = null, catalogPromise = null, isOpen = false, openedAt = 0;
  var activeIdx = -1, placeholderTimer = null, currentRenderedItems = [];
  var backdropEl = null, overlayEl = null, inputEl = null, clearBtnEl = null, bodyEl = null;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function normText(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
  }
  function normBrand(raw) {
    var b = normText(raw);
    if (!b) return '';
    if (b === 'apple' || b === 'iphone') return 'Apple';
    if (b === 'samsung') return 'Samsung';
    if (b === 'xiaomi' || b === 'redmi' || b === 'poco') return 'Xiaomi';
    if (b === 'oppo') return 'OPPO';
    if (b === 'vivo') return 'vivo';
    if (b === 'realme') return 'Realme';
    if (b === 'honor') return 'Honor';
    if (b === 'oneplus' || b === 'one plus' || b === 'one-plus') return 'OnePlus';
    if (b === 'google' || b === 'pixel' || b === 'google pixel' || b === 'google-pixel') return 'Google';
    if (b === 'rog phone' || b === 'rogphone' || b === 'rog' || b === 'asus') return 'ROG Phone';
    if (b === 'motorola' || b === 'moto') return 'Motorola';
    if (b === 'sony' || b === 'xperia') return 'Sony';
    if (b === 'redmagic' || b === 'red magic' || b === 'nubia redmagic' || b === 'nubia') return 'REDMAGIC';
    if (b === 'huawei' || b === 'mate' || b === 'pura') return 'Huawei';
    return '';
  }
  function scrubOldSearchArtifacts() {
    var badRx = /(frosted[-_]?search|desktop[-_]?header[-_]?search|^(?:is-)?search[-_]?(?:open|active|focused)$|^tw-search-open$)/i;
    [document.documentElement, document.body].forEach(function (el) {
      if (!el || !el.classList) return;
      Array.prototype.slice.call(el.classList).forEach(function (c) { if (badRx.test(c)) el.classList.remove(c); });
      if (el.style && /blur\(/i.test(el.style.filter || '')) { el.style.filter = ''; el.style.webkitFilter = ''; }
    });
    document.querySelectorAll('#frosted-search-backdrop, #frosted-search-overlay, .frosted-search-backdrop, .frosted-search-overlay').forEach(function (n) {
      if (n && n.parentNode) n.parentNode.removeChild(n);
    });
  }
  function getLogoSrc() {
    var imgs = document.querySelectorAll('header .tw-ax-left img, header img');
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute('src') || '';
      if (src && !/noel|giangsinh|santa|brands\//i.test(src)) return src;
    }
    return 'assets/images/logo.png';
  }
  function getMinPrice(p) {
    if (!p || !Array.isArray(p.variants)) return null;
    var best = null;
    for (var i = 0; i < p.variants.length; i++) {
      var pr = Number(p.variants[i] && p.variants[i].price);
      if (Number.isFinite(pr) && pr > 100000 && (best === null || pr < best)) best = pr;
    }
    return best;
  }
  function formatVnd(n) { return n ? Number(n).toLocaleString('vi-VN') + '₫' : ''; }
  function isNew2026(p) {
    return p && (p.isNew2026 === true || Number(p.releaseYear) === 2026 || /^2026/.test(String(p.releaseDate || '')) || /2026/.test(String(p.badge || '')) || (p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026)));
  }

  function loadCatalog() {
    if (catalogCache && catalogCache.length) return Promise.resolve(catalogCache);
    if (catalogPromise) return catalogPromise;
    catalogPromise = (async function () {
      var list = null;
      try {
        var sb = window.ThanhWindSupabase;
        if (sb && sb.isConfigured && sb.isConfigured() && sb.fetchPublishedProducts) {
          var rows = await sb.fetchPublishedProducts();
          if (Array.isArray(rows) && rows.length) list = rows;
        }
      } catch (_) {}
      if (!list) {
        try {
          var res = await fetch('data/products.json?v=' + Date.now());
          if (res.ok) {
            var data = await res.json();
            list = Array.isArray(data) ? data : (data.products || data.items || []);
          }
        } catch (_) {}
      }
      catalogCache = Array.isArray(list) ? list.filter(function (p) { return p && p.name && ACTIVE_BRANDS[normBrand(p.brand)]; }) : [];
      return catalogCache;
    })();
    return catalogPromise;
  }

  function pickQuickLinks() {
    if (!catalogCache || !catalogCache.length) return FALLBACK_QUICK_LINKS;
    var preferred = ['iphone 18 pro max', 'xiaomi 18 pro', 'oppo find x9 ultra', 'vivo x500', 'sony xperia 1 viii'];
    var picked = [], used = {};
    preferred.forEach(function (target) {
      var hit = catalogCache.find(function (p) { return !used[p.id] && normText(p.name) === target; }) ||
                catalogCache.find(function (p) { return !used[p.id] && normText(p.name).indexOf(target) !== -1; });
      if (hit) { picked.push(hit); used[hit.id] = true; }
    });
    if (picked.length < 5) {
      var cands = catalogCache.filter(function (p) { return !used[p.id] && isNew2026(p); }).sort(function (a, b) { return (getMinPrice(b) || 0) - (getMinPrice(a) || 0); });
      for (var i = 0; i < cands.length && picked.length < 5; i++) { picked.push(cands[i]); used[cands[i].id] = true; }
    }
    return picked.length ? picked.slice(0, 5) : FALLBACK_QUICK_LINKS;
  }

  function stopPlaceholderCycle() { if (placeholderTimer) { clearInterval(placeholderTimer); placeholderTimer = null; } }
  function startPlaceholderCycle(items) {
    stopPlaceholderCycle();
    if (!inputEl) return;
    var names = items.map(function (x) { return x && x.name; }).filter(Boolean);
    if (!names.length) { inputEl.setAttribute('placeholder', 'Tìm điện thoại, chip, hãng...'); return; }
    var idx = 0;
    inputEl.setAttribute('placeholder', names[0]);
    if (names.length < 2) return;
    placeholderTimer = setInterval(function () {
      if (!isOpen || !inputEl || (inputEl.value || '').trim()) return;
      idx = (idx + 1) % names.length;
      inputEl.setAttribute('placeholder', names[idx]);
    }, 3500);
  }

  function openProductOrBrand(item) {
    if (!item) return;
    closeOverlay();
    if (item.id) {
      var card = document.querySelector('[data-product-id="' + String(item.id).replace(/"/g, '') + '"], [data-id="' + String(item.id).replace(/"/g, '') + '"]');
      if (card && typeof card.click === 'function') { card.click(); return; }
    }
    var slug = ACTIVE_BRANDS[normBrand(item.brand)] || '';
    if (slug) { window.location.href = 'brand.html?brand=' + encodeURIComponent(slug) + (item.id ? '#' + encodeURIComponent(item.id) : ''); return; }
    applyQueryToLegacySearch(item.name || '');
  }

  function applyQueryToLegacySearch(query) {
    var q = String(query || '').trim();
    var legacy = document.getElementById('search-input');
    if (legacy && window.location.pathname.indexOf('brand.html') === -1) {
      legacy.value = q;
      try { legacy.dispatchEvent(new Event('input', { bubbles: true })); } catch (_) {}
      var sec = document.getElementById('dien-thoai') || document.getElementById('filter-panel') || document.getElementById('product-grid');
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.location.href = 'index.html#dien-thoai';
  }

  function updateActiveHighlight() {
    if (!bodyEl) return;
    var els = bodyEl.querySelectorAll('.tw-mi-quick-item, .tw-mi-result-item');
    for (var i = 0; i < els.length; i++) els[i].classList.toggle('is-active', i === activeIdx);
    if (activeIdx >= 0 && els[activeIdx] && els[activeIdx].scrollIntoView) els[activeIdx].scrollIntoView({ block: 'nearest' });
  }

  function renderQuickLinks() {
    if (!bodyEl) return;
    var links = pickQuickLinks();
    activeIdx = -1;
    currentRenderedItems = links;
    bodyEl.innerHTML = '<div class="tw-mi-search-heading">Liên kết nhanh</div>'
      + '<ul class="tw-mi-quick-list" role="listbox" aria-label="Liên kết nhanh">'
      + links.map(function (it, i) {
          return '<li><button type="button" class="tw-mi-quick-item" role="option" data-idx="' + i + '"><span>' + esc(it.name) + '</span><span class="tw-mi-quick-arrow" aria-hidden="true">→</span></button></li>';
        }).join('') + '</ul>';
    bodyEl.querySelectorAll('.tw-mi-quick-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        if (!Number.isNaN(idx) && links[idx]) openProductOrBrand(links[idx]);
      });
    });
    startPlaceholderCycle(links);
  }

  function renderResults(rawQuery) {
    if (!bodyEl) return;
    var cleanQ = String(rawQuery || '').replace(/[\u0000-\u001F\u007F<>]/g, '').trim();
    var nq = normText(cleanQ);
    if (!nq) { renderQuickLinks(); return; }
    stopPlaceholderCycle();
    var tokens = nq.split(' ').filter(Boolean);
    var scored = [];
    (catalogCache || []).forEach(function (p) {
      var name = normText(p.name), brand = normText(p.brand);
      var chip = normText(p.specs && p.specs.config ? p.specs.config.chipset : '');
      var hl = Array.isArray(p.highlights) ? normText(p.highlights.join(' ')) : '';
      var hay = name + ' ' + brand + ' ' + chip + ' ' + hl;
      if (tokens.every(function (tk) { return hay.indexOf(tk) !== -1; })) {
        var sc = (name === nq ? 200 : name.indexOf(nq) === 0 ? 120 : name.indexOf(nq) !== -1 ? 80 : brand.indexOf(nq) !== -1 ? 45 : 10) + (isNew2026(p) ? 12 : 0);
        scored.push({ p: p, sc: sc });
      }
    });
    scored.sort(function (a, b) { return b.sc !== a.sc ? b.sc - a.sc : (getMinPrice(b.p) || 0) - (getMinPrice(a.p) || 0); });
    var top = scored.slice(0, 7).map(function (x) { return x.p; });
    activeIdx = -1; currentRenderedItems = top;

    if (!top.length) {
      bodyEl.innerHTML = '<div class="tw-mi-search-heading">Kết quả phù hợp</div><div class="tw-mi-empty">Không tìm thấy sản phẩm phù hợp.</div>';
      return;
    }
    bodyEl.innerHTML = '<div class="tw-mi-search-heading">Kết quả phù hợp (' + scored.length + ')</div>'
      + '<ul class="tw-mi-result-list" role="listbox">'
      + top.map(function (p, i) {
          var minP = getMinPrice(p);
          var chip = p.specs && p.specs.config && p.specs.config.chipset && p.specs.config.chipset !== 'đang cập nhật!' ? p.specs.config.chipset : '';
          var meta = [normBrand(p.brand) === 'Apple' ? 'iPhone' : p.brand, chip].filter(Boolean).join(' · ');
          return '<li><button type="button" class="tw-mi-result-item" role="option" data-idx="' + i + '">'
            + '<span class="tw-mi-result-thumb"><img src="' + encodeURI(String(p.image || '')) + '" alt="' + esc(p.name) + '" loading="lazy" /></span>'
            + '<span class="tw-mi-result-info"><span class="tw-mi-result-name">' + esc(p.name) + '</span>' + (meta ? '<span class="tw-mi-result-meta">' + esc(meta) + '</span>' : '') + '</span>'
            + (minP ? '<span class="tw-mi-result-price">' + esc(formatVnd(minP)) + '</span>' : '') + '</button></li>';
        }).join('') + '</ul>'
      + '<button type="button" class="tw-mi-view-all" id="tw-mi-view-all-btn">Xem tất cả kết quả cho &ldquo;' + esc(cleanQ) + '&rdquo;</button>';

    bodyEl.querySelectorAll('.tw-mi-result-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        if (!Number.isNaN(idx) && top[idx]) openProductOrBrand(top[idx]);
      });
    });
    var viewAllBtn = document.getElementById('tw-mi-view-all-btn');
    if (viewAllBtn) viewAllBtn.addEventListener('click', function () { closeOverlay(); applyQueryToLegacySearch(cleanQ); });
  }

  function ensureDom() {
    if (overlayEl && backdropEl) return;
    backdropEl = document.createElement('div');
    backdropEl.id = 'tw-mi-search-backdrop';
    backdropEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdropEl);

    overlayEl = document.createElement('div');
    overlayEl.id = 'tw-mi-search-overlay';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-label', 'Tìm kiếm sản phẩm');
    overlayEl.setAttribute('aria-hidden', 'true');
    overlayEl.innerHTML = '<div class="tw-mi-search-shell">'
      + '<a href="index.html" class="tw-mi-search-logo" aria-label="Thanh Wind"><img id="tw-mi-search-logo-img" src="' + esc(getLogoSrc()) + '" alt="Thanh Wind" /></a>'
      + '<div class="tw-mi-search-bar">'
      + '<svg class="tw-mi-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.2"></circle><path d="m20 20-3.5-3.5"></path></svg>'
      + '<input id="tw-mi-search-input" type="search" maxlength="120" autocomplete="off" spellcheck="false" enterkeyhint="search" />'
      + '<button type="button" id="tw-mi-search-clear" class="tw-mi-search-clear" aria-label="Xóa">×</button>'
      + '</div>'
      + '<button type="button" id="tw-mi-search-close" class="tw-mi-search-close" aria-label="Đóng tìm kiếm">×</button>'
      + '<div id="tw-mi-search-body" class="tw-mi-search-body"></div>'
      + '</div>';
    document.body.appendChild(overlayEl);

    inputEl = document.getElementById('tw-mi-search-input');
    clearBtnEl = document.getElementById('tw-mi-search-clear');
    bodyEl = document.getElementById('tw-mi-search-body');

    document.getElementById('tw-mi-search-close').addEventListener('click', closeOverlay);
    backdropEl.addEventListener('click', function (e) { if (Date.now() - openedAt >= 260 && e.target === backdropEl) closeOverlay(); });
    clearBtnEl.addEventListener('click', function () { inputEl.value = ''; clearBtnEl.classList.remove('is-visible'); renderQuickLinks(); inputEl.focus(); });
    inputEl.addEventListener('input', function () { clearBtnEl.classList.toggle('is-visible', inputEl.value.length > 0); renderResults(inputEl.value); });
    inputEl.addEventListener('keydown', function (e) {
      var listEls = bodyEl.querySelectorAll('.tw-mi-quick-item, .tw-mi-result-item');
      if (e.key === 'ArrowDown' && listEls.length) { e.preventDefault(); activeIdx = (activeIdx + 1) % listEls.length; updateActiveHighlight(); }
      else if (e.key === 'ArrowUp' && listEls.length) { e.preventDefault(); activeIdx = activeIdx <= 0 ? listEls.length - 1 : activeIdx - 1; updateActiveHighlight(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIdx >= 0 && currentRenderedItems[activeIdx]) openProductOrBrand(currentRenderedItems[activeIdx]);
        else if (inputEl.value.trim()) { var q = inputEl.value.trim(); closeOverlay(); applyQueryToLegacySearch(q); }
      } else if (e.key === 'Escape') { e.preventDefault(); closeOverlay(); }
    });
  }

  function openOverlay() {
    ensureDom();
    scrubOldSearchArtifacts();
    var mega = document.getElementById('tw-ax-megamenu');
    if (mega) mega.classList.remove('is-open');
    var megaBd = document.getElementById('tw-ax-mega-backdrop');
    if (megaBd) megaBd.classList.remove('is-open');
    var logoImg = document.getElementById('tw-mi-search-logo-img');
    if (logoImg) logoImg.src = getLogoSrc();
    isOpen = true; openedAt = Date.now();
    document.body.classList.add('tw-mi-search-open');
    backdropEl.classList.add('is-open'); backdropEl.setAttribute('aria-hidden', 'false');
    overlayEl.classList.add('is-open'); overlayEl.setAttribute('aria-hidden', 'false');
    if (inputEl.value.trim()) renderResults(inputEl.value); else renderQuickLinks();
    loadCatalog().then(function () { if (isOpen) { if (inputEl.value.trim()) renderResults(inputEl.value); else renderQuickLinks(); } });
    setTimeout(function () { if (inputEl && isOpen) { try { inputEl.focus({ preventScroll: true }); } catch (_) { inputEl.focus(); } } }, 50);
  }
  function closeOverlay() {
    if (!overlayEl || !backdropEl) return;
    isOpen = false; stopPlaceholderCycle();
    document.body.classList.remove('tw-mi-search-open');
    backdropEl.classList.remove('is-open'); backdropEl.setAttribute('aria-hidden', 'true');
    overlayEl.classList.remove('is-open'); overlayEl.setAttribute('aria-hidden', 'true');
  }
  function isSearchTrigger(t) {
    if (!t || !t.closest || t.closest('#tw-mi-search-overlay')) return false;
    if (t.closest(TRIGGER_SEL)) return true;
    var hb = t.closest('header button, header a[role="button"]');
    return !!(hb && /(tìm kiếm|tim kiem|search)/.test(((hb.getAttribute('aria-label') || '') + ' ' + (hb.getAttribute('title') || '')).toLowerCase()));
  }

  ['pointerdown', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      if (!isSearchTrigger(e.target)) return;
      e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }, true);
  });
  window.addEventListener('click', function (e) {
    if (!isSearchTrigger(e.target)) return;
    e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (isOpen) closeOverlay(); else openOverlay();
  }, true);
  window.addEventListener('focusin', function (e) {
    if (e.target && e.target.id !== 'tw-mi-search-input' && e.target.matches && e.target.matches('header #search-input, #search-input')) {
      try { e.target.blur(); } catch (_) {}
      openOverlay();
    }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) closeOverlay(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scrubOldSearchArtifacts);
  else scrubOldSearchArtifacts();
})();