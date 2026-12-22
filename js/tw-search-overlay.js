/* ==========================================================================
   WEB-TT (Thanh Wind) — Hardened Xiaomi-Style Search Overlay Controller
   - Cleans leftover frosted-search classes/nodes/inline blurs automatically
   - Intercepts search button & legacy header input in capture phase
   - 5 dynamic 2026 Quick Links + live product search (.webp + price)
   ========================================================================== */
(function initTwMiSearchOverlay() {
  if (window.__TW_MI_SEARCH_V2_READY) return;
  window.__TW_MI_SEARCH_V2_READY = true;

  var ACTIVE_BRANDS = {
    Apple: 'apple',
    Samsung: 'samsung',
    Xiaomi: 'xiaomi',
    OPPO: 'oppo',
    vivo: 'vivo',
    Realme: 'realme',
    Honor: 'honor',
    OnePlus: 'oneplus',
    Google: 'google',
    'ROG Phone': 'rog-phone',
    Motorola: 'motorola',
    Sony: 'sony'
  };

  var FALLBACK_QUICK_LINKS = [
    { name: 'iPhone 18 Pro Max', brand: 'Apple' },
    { name: 'Xiaomi 18 Pro', brand: 'Xiaomi' },
    { name: 'OPPO Find X9 Ultra', brand: 'OPPO' },
    { name: 'Vivo X500', brand: 'vivo' },
    { name: 'Sony Xperia 1 VIII', brand: 'Sony' }
  ];

  var TRIGGER_SEL = [
    '#tw-ax-search-trigger',
    '#search-toggle',
    '#mobile-search-toggle',
    '.search-toggle',
    '.search-trigger',
    '[data-search-toggle]',
    '[data-tw-ax-search-trigger]'
  ].join(', ');

  var catalogCache = null;
  var catalogPromise = null;
  var isOpen = false;
  var openedAt = 0;
  var activeIdx = -1;
  var placeholderTimer = null;
  var currentRenderedItems = [];

  var backdropEl = null;
  var overlayEl = null;
  var inputEl = null;
  var clearBtnEl = null;
  var bodyEl = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normText(str) {
    return String(str == null ? '' : str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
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
    return '';
  }

  function scrubOldSearchArtifacts() {
    var badClassRx = /(frosted[-_]?search|desktop[-_]?header[-_]?search|^(?:is-)?search[-_]?(?:open|active|focused)$|^tw-search-open$)/i;
    [document.documentElement, document.body].forEach(function (el) {
      if (!el || !el.classList) return;
      Array.prototype.slice.call(el.classList).forEach(function (c) {
        if (badClassRx.test(c)) el.classList.remove(c);
      });
      if (el.style && /blur\(/i.test(el.style.filter || '')) {
        el.style.filter = '';
        el.style.webkitFilter = '';
      }
    });

    var oldNodes = document.querySelectorAll(
      '#frosted-search-backdrop, #frosted-search-overlay, #frosted-search-panel, ' +
      '.frosted-search-backdrop, .frosted-search-overlay, .frosted-search-modal, .frosted-search-panel, ' +
      '.desktop-header-search-backdrop, .desktop-header-search-overlay'
    );
    for (var i = 0; i < oldNodes.length; i++) {
      if (oldNodes[i] && oldNodes[i].parentNode) oldNodes[i].parentNode.removeChild(oldNodes[i]);
    }

    var oldDrawer = document.getElementById('tw-ax-search-drawer');
    if (oldDrawer) oldDrawer.classList.remove('is-open');
    var sugg = document.getElementById('search-suggestions');
    if (sugg) sugg.classList.add('hidden');
  }

  function getLangPack() {
    var lang = String(document.documentElement.lang || 'vi').toLowerCase();
    if (lang.indexOf('zh') === 0) {
      return {
        quickTitle: '快速链接',
        resultTitle: '搜索结果',
        noResult: '未找到相关产品。',
        viewAll: '查看全部结果：',
        closeLabel: '关闭搜索',
        placeholderFallback: '搜索手机、芯片、品牌...'
      };
    }
    if (lang.indexOf('en') === 0) {
      return {
        quickTitle: 'Quick Links',
        resultTitle: 'Results',
        noResult: 'No matching phones found.',
        viewAll: 'View all results for ',
        closeLabel: 'Close search',
        placeholderFallback: 'Search phones, chips, brands...'
      };
    }
    return {
      quickTitle: 'Liên kết nhanh',
      resultTitle: 'Kết quả phù hợp',
      noResult: 'Không tìm thấy sản phẩm phù hợp.',
      viewAll: 'Xem tất cả kết quả cho ',
      closeLabel: 'Đóng tìm kiếm',
      placeholderFallback: 'Tìm điện thoại, chip, hãng...'
    };
  }

  function getLogoSrc() {
    var candidates = document.querySelectorAll('header .tw-ax-left img, header a[href*="index"] img, header img');
    for (var i = 0; i < candidates.length; i++) {
      var src = candidates[i].getAttribute('src') || '';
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

  function formatVnd(n) {
    if (!n) return '';
    return Number(n).toLocaleString('vi-VN') + '₫';
  }

  function isNew2026(p) {
    if (!p || typeof p !== 'object') return false;
    if (p.isNew2026 === true || Number(p.releaseYear) === 2026) return true;
    if (/^2026/.test(String(p.releaseDate || '')) || /2026/.test(String(p.badge || ''))) return true;
    if (p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026)) return true;
    return false;
  }

  function loadCatalog() {
    if (catalogCache && catalogCache.length) return Promise.resolve(catalogCache);
    if (catalogPromise) return catalogPromise;

    catalogPromise = (async function () {
      var list = null;
      try {
        var sb = window.ThanhWindSupabase;
        if (sb && typeof sb.isConfigured === 'function' && sb.isConfigured() && typeof sb.fetchPublishedProducts === 'function') {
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

      catalogCache = Array.isArray(list)
        ? list.filter(function (p) {
            if (!p || !p.name) return false;
            var nb = normBrand(p.brand);
            return !!nb && !!ACTIVE_BRANDS[nb];
          })
        : [];
      return catalogCache;
    })();

    return catalogPromise;
  }

  function pickQuickLinks() {
    if (!catalogCache || !catalogCache.length) return FALLBACK_QUICK_LINKS;

    var preferredNames = [
      'iphone 18 pro max',
      'xiaomi 18 pro',
      'oppo find x9 ultra',
      'vivo x500',
      'sony xperia 1 viii'
    ];
    var picked = [];
    var usedIds = {};

    for (var i = 0; i < preferredNames.length; i++) {
      var target = normText(preferredNames[i]);
      var found = catalogCache.find(function (p) {
        return !usedIds[p.id] && normText(p.name) === target;
      }) || catalogCache.find(function (p) {
        return !usedIds[p.id] && normText(p.name).indexOf(target) !== -1;
      });
      if (found) {
        picked.push(found);
        usedIds[found.id] = true;
      }
    }

    if (picked.length < 5) {
      var candidates = catalogCache.filter(function (p) {
        return !usedIds[p.id] && isNew2026(p);
      }).sort(function (a, b) {
        return (getMinPrice(b) || 0) - (getMinPrice(a) || 0);
      });
      var seenBrands = {};
      picked.forEach(function (p) { seenBrands[normBrand(p.brand)] = true; });
      for (var c = 0; c < candidates.length && picked.length < 5; c++) {
        var nb = normBrand(candidates[c].brand);
        if (!seenBrands[nb]) {
          picked.push(candidates[c]);
          usedIds[candidates[c].id] = true;
          seenBrands[nb] = true;
        }
      }
      for (var d = 0; d < candidates.length && picked.length < 5; d++) {
        if (!usedIds[candidates[d].id]) {
          picked.push(candidates[d]);
          usedIds[candidates[d].id] = true;
        }
      }
    }

    return picked.length ? picked.slice(0, 5) : FALLBACK_QUICK_LINKS;
  }

  function startPlaceholderCycle(items) {
    stopPlaceholderCycle();
    if (!inputEl) return;
    var names = items.map(function (x) { return x && x.name; }).filter(Boolean);
    if (!names.length) {
      inputEl.setAttribute('placeholder', getLangPack().placeholderFallback);
      return;
    }
    var idx = 0;
    inputEl.setAttribute('placeholder', names[0]);
    if (names.length < 2) return;
    placeholderTimer = setInterval(function () {
      if (!isOpen || !inputEl || (inputEl.value || '').trim()) return;
      idx = (idx + 1) % names.length;
      inputEl.setAttribute('placeholder', names[idx]);
    }, 3500);
  }

  function stopPlaceholderCycle() {
    if (placeholderTimer) {
      clearInterval(placeholderTimer);
      placeholderTimer = null;
    }
  }

  function openProductOrBrand(item) {
    if (!item) return;
    closeOverlay();

    if (item.id) {
      var safeId = String(item.id).replace(/"/g, '');
      var card = document.querySelector('[data-product-id="' + safeId + '"], [data-id="' + safeId + '"]');
      if (card && typeof card.click === 'function') {
        card.click();
        return;
      }
    }

    var nb = normBrand(item.brand);
    var slug = ACTIVE_BRANDS[nb] || '';
    if (slug) {
      window.location.href = 'brand.html?brand=' + encodeURIComponent(slug) + (item.id ? ('#' + encodeURIComponent(item.id)) : '');
      return;
    }

    applyQueryToLegacySearch(item.name || '');
  }

  function applyQueryToLegacySearch(query) {
    var q = String(query || '').trim();
    var legacyInput = document.getElementById('search-input');
    if (legacyInput && window.location.pathname.indexOf('brand.html') === -1) {
      legacyInput.value = q;
      try { legacyInput.dispatchEvent(new Event('input', { bubbles: true })); } catch (_) {}
      var section = document.getElementById('dien-thoai') || document.getElementById('filter-panel') || document.getElementById('product-grid');
      if (section && typeof section.scrollIntoView === 'function') {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    window.location.href = 'index.html#dien-thoai';
  }

  function updateActiveHighlight() {
    if (!bodyEl) return;
    var els = bodyEl.querySelectorAll('.tw-mi-quick-item, .tw-mi-result-item');
    for (var i = 0; i < els.length; i++) {
      els[i].classList.toggle('is-active', i === activeIdx);
    }
    if (activeIdx >= 0 && els[activeIdx] && typeof els[activeIdx].scrollIntoView === 'function') {
      els[activeIdx].scrollIntoView({ block: 'nearest' });
    }
  }

  function renderQuickLinks() {
    if (!bodyEl) return;
    var lp = getLangPack();
    var links = pickQuickLinks();
    activeIdx = -1;
    currentRenderedItems = links;

    bodyEl.innerHTML = ''
      + '<div class="tw-mi-search-heading">' + esc(lp.quickTitle) + '</div>'
      + '<ul class="tw-mi-quick-list" role="listbox" aria-label="' + esc(lp.quickTitle) + '">'
      + links.map(function (item, idx) {
          return '<li><button type="button" class="tw-mi-quick-item" role="option" data-idx="' + idx + '">'
            + '<span>' + esc(item.name) + '</span>'
            + '<span class="tw-mi-quick-arrow" aria-hidden="true">→</span>'
            + '</button></li>';
        }).join('')
      + '</ul>';

    bodyEl.querySelectorAll('.tw-mi-quick-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        if (!Number.isNaN(idx) && links[idx]) openProductOrBrand(links[idx]);
      });
    });

    startPlaceholderCycle(links);
  }

  function scoreProduct(p, nq, tokens) {
    var name = normText(p.name);
    var brand = normText(p.brand);
    var chip = normText(p.specs && p.specs.config ? p.specs.config.chipset : '');
    var hl = Array.isArray(p.highlights) ? normText(p.highlights.join(' ')) : '';
    var hay = name + ' ' + brand + ' ' + chip + ' ' + hl;

    for (var i = 0; i < tokens.length; i++) {
      if (hay.indexOf(tokens[i]) === -1) return 0;
    }

    var score = 10;
    if (name === nq) score += 200;
    else if (name.indexOf(nq) === 0) score += 120;
    else if (name.indexOf(nq) !== -1) score += 80;
    else if (brand.indexOf(nq) !== -1) score += 45;
    if (isNew2026(p)) score += 12;
    return score;
  }

  function renderResults(rawQuery) {
    if (!bodyEl) return;
    var lp = getLangPack();
    var cleanQ = String(rawQuery || '').replace(/[\u0000-\u001F\u007F<>]/g, '').trim();
    var nq = normText(cleanQ);
    if (!nq) {
      renderQuickLinks();
      return;
    }

    stopPlaceholderCycle();
    var tokens = nq.split(' ').filter(Boolean);
    var list = catalogCache || [];
    var scored = [];

    for (var i = 0; i < list.length; i++) {
      var sc = scoreProduct(list[i], nq, tokens);
      if (sc > 0) scored.push({ p: list[i], sc: sc });
    }

    scored.sort(function (a, b) {
      if (b.sc !== a.sc) return b.sc - a.sc;
      return (getMinPrice(b.p) || 0) - (getMinPrice(a.p) || 0);
    });

    var top = scored.slice(0, 7).map(function (x) { return x.p; });
    activeIdx = -1;
    currentRenderedItems = top;

    if (!top.length) {
      bodyEl.innerHTML = ''
        + '<div class="tw-mi-search-heading">' + esc(lp.resultTitle) + '</div>'
        + '<div class="tw-mi-empty">' + esc(lp.noResult) + '</div>';
      return;
    }

    var rowsHtml = top.map(function (p, idx) {
      var minP = getMinPrice(p);
      var chip = p.specs && p.specs.config && p.specs.config.chipset && p.specs.config.chipset !== 'đang cập nhật!'
        ? p.specs.config.chipset
        : '';
      var meta = [normBrand(p.brand) === 'Apple' ? 'iPhone' : p.brand, chip].filter(Boolean).join(' · ');
      var safeImg = encodeURI(String(p.image || ''));
      return '<li><button type="button" class="tw-mi-result-item" role="option" data-idx="' + idx + '">'
        + '  <span class="tw-mi-result-thumb">'
        + (safeImg ? '<img src="' + safeImg + '" alt="' + esc(p.name) + '" loading="lazy" />' : '')
        + '  </span>'
        + '  <span class="tw-mi-result-info">'
        + '    <span class="tw-mi-result-name">' + esc(p.name) + '</span>'
        + (meta ? '<span class="tw-mi-result-meta">' + esc(meta) + '</span>' : '')
        + '  </span>'
        + (minP ? '<span class="tw-mi-result-price">' + esc(formatVnd(minP)) + '</span>' : '')
        + '</button></li>';
    }).join('');

    bodyEl.innerHTML = ''
      + '<div class="tw-mi-search-heading">' + esc(lp.resultTitle) + ' (' + scored.length + ')</div>'
      + '<ul class="tw-mi-result-list" role="listbox">' + rowsHtml + '</ul>'
      + '<button type="button" class="tw-mi-view-all" id="tw-mi-view-all-btn">'
      + esc(lp.viewAll) + '&ldquo;' + esc(cleanQ) + '&rdquo;</button>';

    bodyEl.querySelectorAll('.tw-mi-result-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        if (!Number.isNaN(idx) && top[idx]) openProductOrBrand(top[idx]);
      });
    });

    var viewAllBtn = document.getElementById('tw-mi-view-all-btn');
    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', function () {
        closeOverlay();
        applyQueryToLegacySearch(cleanQ);
      });
    }
  }

  function syncViewportHeight() {
    if (!isOpen || !bodyEl || !window.visualViewport) return;
    var vh = Math.floor(window.visualViewport.height);
    if (vh > 220) bodyEl.style.maxHeight = Math.max(150, vh - 140) + 'px';
  }

  function ensureDom() {
    if (overlayEl && backdropEl) return;

    var lp = getLangPack();

    backdropEl = document.createElement('div');
    backdropEl.id = 'tw-mi-search-backdrop';
    backdropEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdropEl);

    overlayEl = document.createElement('div');
    overlayEl.id = 'tw-mi-search-overlay';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-label', lp.resultTitle);
    overlayEl.setAttribute('aria-hidden', 'true');

    overlayEl.innerHTML = ''
      + '<div class="tw-mi-search-shell">'
      + '  <a href="index.html" class="tw-mi-search-logo" aria-label="Thanh Wind">'
      + '    <img id="tw-mi-search-logo-img" src="' + esc(getLogoSrc()) + '" alt="Thanh Wind" />'
      + '  </a>'
      + '  <div class="tw-mi-search-bar">'
      + '    <svg class="tw-mi-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
      + '      <circle cx="11" cy="11" r="7.2"></circle><path d="m20 20-3.5-3.5"></path>'
      + '    </svg>'
      + '    <input id="tw-mi-search-input" type="search" maxlength="120" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" />'
      + '    <button type="button" id="tw-mi-search-clear" class="tw-mi-search-clear" aria-label="Xóa">×</button>'
      + '  </div>'
      + '  <button type="button" id="tw-mi-search-close" class="tw-mi-search-close" aria-label="' + esc(lp.closeLabel) + '">×</button>'
      + '  <div id="tw-mi-search-body" class="tw-mi-search-body"></div>'
      + '</div>';

    document.body.appendChild(overlayEl);

    inputEl = document.getElementById('tw-mi-search-input');
    clearBtnEl = document.getElementById('tw-mi-search-clear');
    bodyEl = document.getElementById('tw-mi-search-body');

    var closeBtn = document.getElementById('tw-mi-search-close');
    if (closeBtn) closeBtn.addEventListener('click', closeOverlay);

    backdropEl.addEventListener('click', function (e) {
      if (Date.now() - openedAt < 260) return;
      if (e.target === backdropEl) closeOverlay();
    });

    if (clearBtnEl) {
      clearBtnEl.addEventListener('click', function () {
        inputEl.value = '';
        clearBtnEl.classList.remove('is-visible');
        renderQuickLinks();
        inputEl.focus();
      });
    }

    inputEl.addEventListener('input', function () {
      var val = inputEl.value || '';
      if (clearBtnEl) clearBtnEl.classList.toggle('is-visible', val.length > 0);
      renderResults(val);
    });

    inputEl.addEventListener('keydown', function (e) {
      var listEls = bodyEl ? bodyEl.querySelectorAll('.tw-mi-quick-item, .tw-mi-result-item') : [];
      if (e.key === 'ArrowDown') {
        if (!listEls.length) return;
        e.preventDefault();
        activeIdx = (activeIdx + 1) % listEls.length;
        updateActiveHighlight();
      } else if (e.key === 'ArrowUp') {
        if (!listEls.length) return;
        e.preventDefault();
        activeIdx = activeIdx <= 0 ? listEls.length - 1 : activeIdx - 1;
        updateActiveHighlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIdx >= 0 && currentRenderedItems[activeIdx]) {
          openProductOrBrand(currentRenderedItems[activeIdx]);
        } else if ((inputEl.value || '').trim()) {
          var q = inputEl.value.trim();
          closeOverlay();
          applyQueryToLegacySearch(q);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeOverlay();
      }
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncViewportHeight, { passive: true });
    }
  }

  function closeOtherPanels() {
    scrubOldSearchArtifacts();
    var mega = document.getElementById('tw-ax-megamenu');
    var megaBd = document.getElementById('tw-ax-mega-backdrop');
    if (mega) mega.classList.remove('is-open');
    if (megaBd) megaBd.classList.remove('is-open');
    var mPanel = document.getElementById('mobile-menu-panel');
    if (mPanel) mPanel.classList.remove('open', 'active', 'show', 'is-open');
  }

  function openOverlay() {
    ensureDom();
    closeOtherPanels();

    var logoImg = document.getElementById('tw-mi-search-logo-img');
    if (logoImg) logoImg.src = getLogoSrc();

    isOpen = true;
    openedAt = Date.now();
    document.body.classList.add('tw-mi-search-open');
    backdropEl.classList.add('is-open');
    backdropEl.setAttribute('aria-hidden', 'false');
    overlayEl.classList.add('is-open');
    overlayEl.setAttribute('aria-hidden', 'false');

    var val = (inputEl.value || '').trim();
    if (val) renderResults(val);
    else renderQuickLinks();

    loadCatalog().then(function () {
      if (!isOpen) return;
      var cur = (inputEl.value || '').trim();
      if (cur) renderResults(cur);
      else renderQuickLinks();
    });

    setTimeout(function () {
      if (inputEl && isOpen) {
        try { inputEl.focus({ preventScroll: true }); } catch (_) { inputEl.focus(); }
      }
      syncViewportHeight();
    }, 50);
  }

  function closeOverlay() {
    if (!overlayEl || !backdropEl) return;
    isOpen = false;
    stopPlaceholderCycle();
    document.body.classList.remove('tw-mi-search-open');
    backdropEl.classList.remove('is-open');
    backdropEl.setAttribute('aria-hidden', 'true');
    overlayEl.classList.remove('is-open');
    overlayEl.setAttribute('aria-hidden', 'true');
    if (bodyEl) bodyEl.style.maxHeight = '';
  }

  function isSearchTrigger(target) {
    if (!target || typeof target.closest !== 'function') return false;
    if (target.closest('#tw-mi-search-overlay')) return false;
    if (target.closest(TRIGGER_SEL)) return true;

    var headerBtn = target.closest('header button, header a[role="button"]');
    if (headerBtn) {
      var label = ((headerBtn.getAttribute('aria-label') || '') + ' ' + (headerBtn.getAttribute('title') || '')).toLowerCase();
      if (/(tìm kiếm|tim kiem|search|搜索)/.test(label)) return true;
    }
    return false;
  }

  // Chan ca pointerdown/mousedown/click o muc window (capture) de script cu khong kip bat
  ['pointerdown', 'mousedown'].forEach(function (evName) {
    window.addEventListener(evName, function (e) {
      if (!isSearchTrigger(e.target)) return;
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    }, true);
  });

  window.addEventListener('click', function (e) {
    if (!isSearchTrigger(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    if (isOpen) closeOverlay();
    else openOverlay();
  }, true);

  window.addEventListener('focusin', function (e) {
    var el = e.target;
    if (!el || el.id === 'tw-mi-search-input') return;
    if (el.matches && el.matches('header #search-input, header input[type="search"], #search-input')) {
      try { el.blur(); } catch (_) {}
      openOverlay();
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen) {
      closeOverlay();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scrubOldSearchArtifacts);
  } else {
    scrubOldSearchArtifacts();
  }
})();