(() => {
  'use strict';

  document.documentElement.setAttribute('data-glass-mode', 'frosted');

  const STATIC_LEGACY_IDS = ["search-suggestions","search-quick-section","search-quick-heading","search-quick-brands","search-suggestion-results","search-suggestion-empty"];
  const STATIC_OVERLAY_SELECTORS = ["#search-modal","#search-panel","#search-modal-title",".apple-search-backdrop",".apple-search-panel"];
  const PREF_KEY = 'webtt_legacy_search_mode'; // 'show' để khôi phục giao diện cũ
  const RECENT_KEY = 'webtt_recent_searches_v1';
  const MAX_RECENT = 4;
  const MAX_SUGGEST = 6;
  const KNOWN_BRANDS = ['motorola', 'google pixel', 'oneplus', 'rog phone', 'honor', 'iphone', 'samsung', 'xiaomi', 'oppo', 'vivo', 'realme', 'huawei', 'sony'];

  const SEARCH_SVG = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>';
  const CLOCK_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><polyline points="12 7.5 12 12 15 13.8"></polyline></svg>';

  const DEFAULT_POPULAR = [
    { name: 'iPhone 18 Pro Max', brand: 'iPhone' },
    { name: 'iPhone 18 Pro', brand: 'iPhone' },
    { name: 'iPhone Duo', brand: 'iPhone' },
    { name: 'iPhone Air', brand: 'iPhone' },
    { name: 'iPhone 17 Pro Max', brand: 'iPhone' },
    { name: 'iPhone 17 Pro', brand: 'iPhone' }
  ];

  let catalog = [];
  let catalogLoaded = false;
  let popupEl = null;
  let mobileScrimEl = null;
  let safeTopProbe = null;
  let activeInput = null;
  let activeWrapper = null;
  let activeIndex = -1;
  let currentItems = [];
  let scanTimer = null;
  let mobileCloseCleanupTimer = null;
  let isMutatingSelf = false;
  let isClosingMobile = false;
  const savedCloseBtns = new Set();

  let isProgrammaticClose = false;
  let wasOpenAtTriggerDown = false;
  let triggerDownTime = 0;
  let triggerResetTimer = null;
  let lastOpenTriggerAt = 0;

  function isHideEnabled() {
    try { return localStorage.getItem(PREF_KEY) !== 'show'; }
    catch { return true; }
  }

  function isMobileView() {
    return window.innerWidth < 768;
  }

  function escHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fold(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0111/g, 'd')
      .replace(/\u0110/g, 'D')
      .toLowerCase()
      .trim();
  }

  function getSafeAreaTopPx() {
    if (!document.body) return 0;
    if (!safeTopProbe) {
      safeTopProbe = document.createElement('div');
      safeTopProbe.setAttribute('aria-hidden', 'true');
      safeTopProbe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:env(safe-area-inset-top,0px);visibility:hidden;pointer-events:none;';
      document.body.appendChild(safeTopProbe);
    }
    return Math.round(safeTopProbe.getBoundingClientRect().height || 0);
  }

  function elMeta(el) {
    if (!el || el.nodeType !== 1) return '';
    const svg = el.querySelector ? el.querySelector('svg') : null;
    const useEl = el.querySelector ? el.querySelector('use') : null;
    return [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('role') || '',
      el.getAttribute('aria-label') || '',
      el.getAttribute('aria-controls') || '',
      el.getAttribute('data-action') || '',
      el.getAttribute('data-target') || '',
      el.getAttribute('data-modal') || '',
      el.getAttribute('title') || '',
      svg ? (svg.getAttribute('data-lucide') || svg.getAttribute('data-icon') || '') : '',
      useEl ? (useEl.getAttribute('href') || useEl.getAttribute('xlink:href') || '') : ''
    ].join(' ').toLowerCase();
  }

  function isCookieOrAuth(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id === 'tw-auth-backdrop' || el.id === 'tw-portal-backdrop' || el.classList.contains('tw-fs-popup')) return true;
    if (el.closest && el.closest('#tw-auth-backdrop, #tw-portal-backdrop, .tw-fs-popup')) return true;
    const m = elMeta(el);
    return /cookie|consent|chinh[-_\s]?sach|tw-auth|tw-portal/.test(m);
  }

  function isBottomNavWrapper(el) {
    if (!el || el.nodeType !== 1) return false;
    const meta = elMeta(el);
    if (/bottom[-_]?nav|tab[-_]?bar|tabbar|floating[-_]?nav|mobile[-_]?dock/i.test(meta)) return true;
    const txt = fold(el.textContent || '');
    const hitCount = ['trang chu', 'dien thoai', 'tin tuc', 'menu'].filter((k) => txt.includes(k)).length;
    return hitCount >= 3;
  }

  function hasContainingBlockTrap(el) {
    if (!el || el.nodeType !== 1) return false;
    const cs = getComputedStyle(el);
    const tf = cs.transform || cs.webkitTransform || 'none';
    const fl = cs.filter || 'none';
    const bf = cs.backdropFilter || cs.webkitBackdropFilter || 'none';
    const ps = cs.perspective || 'none';
    const ct = cs.contain || 'none';
    const wc = cs.willChange || '';
    return (
      (tf && tf !== 'none') ||
      (fl && fl !== 'none') ||
      (bf && bf !== 'none') ||
      (ps && ps !== 'none') ||
      /\b(layout|paint|strict|content)\b/.test(ct) ||
      /\b(transform|filter|backdrop-filter|perspective)\b/.test(wc)
    );
  }

  function isSearchTrigger(target) {
    if (!target || target.nodeType !== 1 || !target.closest) return null;
    const btn = target.closest('button, a, [role="button"]');
    if (!btn) return null;
    if (btn.closest('.tw-fs-pill, .tw-fs-popup, #tw-auth-backdrop, #tw-portal-backdrop')) return null;
    if (btn.classList.contains('tw-fs-orig-close') || btn.classList.contains('tw-legacy-search-btn')) return null;
    if (isCookieOrAuth(btn)) return null;

    const meta = elMeta(btn);
    if (/(account|profile|user|login|signin|sign-in|auth|member|tai[\s_-]*khoan|tài[\s_-]*khoản|dang[\s_-]*nhap|đăng[\s_-]*nhập|login\.html|tw-user-bound|tw-auth-trigger|cookie|consent|\blang\b|\blanguage\b|ngon[\s_-]*ngu|ngôn[\s_-]*ngữ|\btheme\b|\bdark\b|\blight\b|\bhome\b|trang[\s_-]*chu|trang[\s_-]*chủ|tin[\s_-]*tuc|tin[\s_-]*tức|cart|giỏ|menu|hamburger|notif|bell|\bclose\b|\bđóng\b|\bclear\b|\bxóa\b|\bmic\b|voice)/i.test(meta)) {
      return null;
    }

    const txtClean = fold(btn.textContent || '').replace(/\s+/g, ' ').trim();
    const inNavArea = Boolean(
      btn.closest('header, nav, [role="banner"], [role="navigation"], [role="tablist"], .bottom-nav, [class*="bottom-nav"], [class*="tabbar"], [class*="tab-bar"], [class*="mobile-nav"], [class*="dock"]')
    ) || Boolean(btn.parentElement && isBottomNavWrapper(btn.parentElement));

    if (!inNavArea && txtClean !== 'tim kiem') return null;

    if (/(search|tim[\s_-]*kiem|tìm[\s_-]*kiếm|\btìm\b|magnif)/i.test(meta)) return btn;
    if (/^(?:tim kiem|tim|search)$/.test(txtClean)) return btn;

    const svg = btn.querySelector('svg');
    if (svg && txtClean.length <= 14) {
      const circles = svg.querySelectorAll('circle');
      const lines = svg.querySelectorAll('line');
      const paths = svg.querySelectorAll('path');
      if (circles.length === 1 && paths.length === 0 && lines.length >= 1) return btn;
      if (circles.length === 1 && paths.length === 1) {
        const vb = (svg.getAttribute('viewBox') || '0 0 24 24').trim().split(/[\s,]+/).map(Number);
        const vbW = (vb.length === 4 && vb[2] > 0) ? vb[2] : 24;
        const r = parseFloat(circles[0].getAttribute('r') || '0');
        if (r > 0 && r / vbW >= 0.24) return btn;
      }
    }
    return null;
  }

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    let cur = el;
    while (cur && cur.nodeType === 1 && cur !== document.documentElement) {
      const cs = getComputedStyle(cur);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') <= 0.05) {
        return false;
      }
      cur = cur.parentElement;
    }
    const r = el.getBoundingClientRect();
    return r.width > 40 && r.height > 20;
  }

  function isOverlayPill(el) {
    if (!el || el.nodeType !== 1) return false;
    let cur = el;
    while (cur && cur.nodeType === 1 && !['BODY', 'HTML', 'MAIN', 'FOOTER'].includes(cur.tagName.toUpperCase())) {
      if (cur.classList.contains('tw-search-overlay-full') || cur.classList.contains('tw-search-card-clean')) return true;
      const meta = elMeta(cur);
      const tag = cur.tagName.toUpperCase();
      if (tag !== 'HEADER' && tag !== 'NAV') {
        if (/search[-_]?(?:overlay|modal|dialog|panel|sheet|popup|drawer|backdrop|wrap|bar|float|dock)|modal|dialog|overlay/i.test(meta) && !isCookieOrAuth(cur)) {
          return true;
        }
        const cs = getComputedStyle(cur);
        if (cs.position === 'fixed' || cs.position === 'absolute') {
          if (!cur.closest('header, nav, [role="banner"]') || /search|tim/i.test(meta)) return true;
        }
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function isSearchInput(el) {
    if (!el || el.tagName !== 'INPUT') return false;
    if (el.closest('#tw-portal-backdrop, #tw-auth-backdrop, .tw-fs-popup')) return false;
    const type = String(el.getAttribute('type') || 'text').toLowerCase();
    if (!['search', 'text', ''].includes(type)) return false;
    if (el.disabled || el.readOnly) return false;
    const hint = `${el.id} ${el.name} ${el.className} ${el.placeholder || ''} ${el.getAttribute('aria-label') || ''}`.toLowerCase();
    if (type === 'search') return true;
    if (/tim\s*kiem|tìm|search|tra\s*cuu|tra\s*cứu/i.test(hint)) return true;
    return false;
  }

  function getVisibleOverlayInput() {
    const inputs = document.querySelectorAll('input.tw-fs-input, input.tw-fs-input-solo, input[type="search"]');
    for (const inp of inputs) {
      if (!isSearchInput(inp)) continue;
      const pill = inp.closest('.tw-fs-pill') || inp;
      if ((isOverlayPill(pill) || pill.classList.contains('tw-fs-mobile-top')) && isElementVisible(pill)) {
        return inp;
      }
    }
    return null;
  }

  function isOverlaySearchOpen() {
    return Boolean(getVisibleOverlayInput());
  }

  function ensureMobileScrim() {
    if (mobileScrimEl) return mobileScrimEl;
    mobileScrimEl = document.createElement('div');
    mobileScrimEl.className = 'tw-fs-mobile-scrim';
    mobileScrimEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(mobileScrimEl);
    return mobileScrimEl;
  }

  function clearMobileTopClasses() {
    isMutatingSelf = true;
    try {
      document.querySelectorAll('.tw-fs-mobile-top').forEach((el) => {
        el.classList.remove('tw-fs-mobile-top');
        el.style.removeProperty('top');
      });
      document.querySelectorAll('.tw-fs-mobile-top-host').forEach((el) => el.classList.remove('tw-fs-mobile-top-host'));
      document.querySelectorAll('.tw-fs-mobile-top-untrap').forEach((el) => el.classList.remove('tw-fs-mobile-top-untrap'));
      if (mobileScrimEl) mobileScrimEl.classList.remove('open');
      if (popupEl) popupEl.classList.remove('tw-fs-popup-mobile-top');
    } finally {
      setTimeout(() => { isMutatingSelf = false; }, 0);
    }
  }

  function getMobileTopOffsetPx() {
    const vv = window.visualViewport;
    const baseTop = getSafeAreaTopPx() + 12;
    if (vv && vv.offsetTop > 0) {
      return Math.max(baseTop, Math.round(vv.offsetTop + 12));
    }
    return baseTop;
  }

  // Đẩy thanh tìm kiếm lên đỉnh màn hình trên mobile & gỡ containing-block trap của wrapper
  function syncMobileTopForInput(input) {
    if (!isHideEnabled() || !isMobileView() || isClosingMobile) {
      clearMobileTopClasses();
      return false;
    }
    const pill = input ? (input.closest('.tw-fs-pill') || input) : null;
    if (pill && pill.closest && pill.closest('#lg27Root')) {
      clearMobileTopClasses();
      return false;
    }
    if (!pill || !pill.classList.contains('tw-fs-pill') || !isOverlayPill(pill) || !isElementVisible(pill)) {
      clearMobileTopClasses();
      return false;
    }

    isMutatingSelf = true;
    try {
      clearTimeout(mobileCloseCleanupTimer);
      document.querySelectorAll('.tw-fs-mobile-top').forEach((el) => {
        if (el !== pill) {
          el.classList.remove('tw-fs-mobile-top');
          el.style.removeProperty('top');
        }
      });

      const keepHosts = new Set();
      const keepUntraps = new Set();
      let cur = pill;
      for (let depth = 0; depth < 8; depth++) {
        const parent = cur.parentElement;
        if (!parent || ['BODY', 'HTML', 'MAIN', 'FOOTER'].includes(parent.tagName.toUpperCase())) break;
        if (isCookieOrAuth(parent)) break;

        const meta = elMeta(parent);
        const isNavEl = parent.tagName === 'NAV' || parent.getAttribute('role') === 'tablist' || isBottomNavWrapper(parent);
        const isHeaderEl = parent.tagName === 'HEADER' && !/search|tim[-_\s]?kiem/i.test(meta);
        const isDedicatedSearch = /search|tim[-_\s]?kiem|quick[-_]?search/i.test(meta) && !isNavEl && !isHeaderEl;
        const trapped = hasContainingBlockTrap(parent);

        if (isDedicatedSearch) {
          keepHosts.add(parent);
        } else if (trapped) {
          if (!isNavEl && !isHeaderEl && parent.children.length <= 4 && parent.querySelectorAll('a, article').length < 8) {
            keepHosts.add(parent);
          } else {
            keepUntraps.add(parent);
          }
        }
        cur = parent;
      }

      document.querySelectorAll('.tw-fs-mobile-top-host').forEach((el) => {
        if (!keepHosts.has(el)) el.classList.remove('tw-fs-mobile-top-host');
      });
      document.querySelectorAll('.tw-fs-mobile-top-untrap').forEach((el) => {
        if (!keepUntraps.has(el)) el.classList.remove('tw-fs-mobile-top-untrap');
      });
      keepHosts.forEach((el) => el.classList.add('tw-fs-mobile-top-host'));
      keepUntraps.forEach((el) => el.classList.add('tw-fs-mobile-top-untrap'));

      pill.classList.add('tw-fs-mobile-top');
      const vv = window.visualViewport;
      if (vv && vv.offsetTop > 0) {
        pill.style.setProperty('top', getMobileTopOffsetPx() + 'px', 'important');
      } else {
        pill.style.removeProperty('top');
      }
      ensureMobileScrim().classList.add('open');
      if (popupEl) popupEl.classList.add('tw-fs-popup-mobile-top');
      return true;
    } finally {
      setTimeout(() => { isMutatingSelf = false; }, 0);
    }
  }

  let twRefractionDone = false;
  function neutralizeRefraction() {
    if (twRefractionDone) return;
    twRefractionDone = true;
    document.querySelectorAll('feDisplacementMap').forEach((el) => {
      if (el.getAttribute('scale') !== '0') el.setAttribute('scale', '0');
    });
    document.querySelectorAll('[style*="url(#"]').forEach((el) => {
      const f = el.style.backdropFilter || el.style.webkitBackdropFilter || el.style.filter || '';
      if (/url\(#.*(?:liquid|glass|refract|displace)/i.test(f)) el.style.filter = 'none';
    });
  }

  function loadRecents() {
    try {
      const arr = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string' && x.trim()) : [];
    } catch { return []; }
  }

  function saveRecent(term) {
    const clean = String(term || '').trim();
    if (clean.length < 2) return;
    const next = [clean, ...loadRecents().filter((x) => fold(x) !== fold(clean))].slice(0, MAX_RECENT);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch {}
  }

  function removeRecent(term) {
    const next = loadRecents().filter((x) => fold(x) !== fold(term));
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch {}
  }

  async function ensureCatalog() {
    if (catalogLoaded) return catalog;
    catalogLoaded = true;
    try {
      const res = await fetch('./data/products.json', { cache: 'default' });
      if (res.ok) {
        const json = await res.json();
        const raw = Array.isArray(json) ? json : (Array.isArray(json?.products) ? json.products : (Array.isArray(json?.items) ? json.items : []));
        catalog = raw
          .filter((p) => p && !p.hidden && (p.name || p.title))
          .map((p) => ({
            id: p.id || '',
            name: String(p.name || p.title).trim(),
            brand: String(p.brand || '').trim(),
            foldName: fold(p.name || p.title),
            foldBrand: fold(p.brand || '')
          }));
      }
    } catch {}
    if (!catalog.length) {
      catalog = DEFAULT_POPULAR.map((p) => ({ ...p, id: '', foldName: fold(p.name), foldBrand: fold(p.brand) }));
    }
    return catalog;
  }

  function isTightWrapper(parent) {
    if (!parent || !parent.tagName) return false;
    const tag = parent.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'SECTION', 'ARTICLE', 'UL', 'OL', 'FOOTER'].includes(tag)) return false;
    if (parent.querySelectorAll('input').length !== 1) return false;
    if (parent.querySelectorAll('a, select, textarea').length > 0) return false;
    if (parent.querySelectorAll('button').length > 4) return false;
    const rect = parent.getBoundingClientRect();
    if (rect.height > 92 && rect.height !== 0) return false;
    return true;
  }

  function isCloseOrClearBtn(el) {
    if (!el || el.nodeType !== 1) return null;
    if (el.classList.contains('tw-fs-icon-left')) return null;
    const meta = elMeta(el);
    const txt = (el.textContent || '').trim();
    if (/(mic|voice|giọng|speech)/.test(meta)) return 'mic';
    const isClear = /(clear|xoa|xóa|reset)/.test(meta) && !/(close|dong|đóng|dismiss|cancel)/.test(meta);
    if (isClear) return 'clear';
    const isClose = /(close|dong|đóng|dismiss|cancel)/.test(meta) || /^[×✕✖xX]$/.test(txt);
    if (isClose) return 'close';
    const svg = el.querySelector ? el.querySelector('svg') : null;
    if (svg && txt === '') {
      const lines = svg.querySelectorAll('line').length;
      const circles = svg.querySelectorAll('circle').length;
      if (lines === 2 && circles === 0) return 'close';
    }
    return null;
  }

  function normalizeInputInline(input) {
    input.style.setProperty('padding-left', '0px', 'important');
    input.style.setProperty('padding-right', '4px', 'important');
    input.style.setProperty('margin', '0px', 'important');
    input.style.setProperty('text-indent', '0px', 'important');
    input.style.setProperty('flex', '1 1 auto', 'important');
    input.style.setProperty('min-width', '0px', 'important');
    input.style.setProperty('width', 'auto', 'important');
    input.style.setProperty('height', '100%', 'important');
    input.style.setProperty('border', 'none', 'important');
    input.style.setProperty('background', 'transparent', 'important');
    input.style.setProperty('background-image', 'none', 'important');
    input.style.setProperty('box-shadow', 'none', 'important');
    input.style.setProperty('outline', 'none', 'important');
  }

  function dedupeLeftIcon(pill, input) {
    for (const child of [...pill.children]) {
      if (child === input || (child.contains && child.contains(input))) continue;
      if (child.classList && (child.classList.contains('tw-fs-icon-left') || child.classList.contains('tw-fs-actions'))) continue;
      const tag = (child.tagName || '').toLowerCase();
      const txt = (child.textContent || '').trim();
      const isControl = tag === 'button' || tag === 'a' || child.getAttribute?.('role') === 'button';
      if (isControl && isCloseOrClearBtn(child)) continue;

      const hasSvg = tag === 'svg' || Boolean(child.querySelector && child.querySelector('svg'));
      const isIconClass = /search[-_]?icon|icon[-_]?left|magnif|leading/i.test(elMeta(child));
      const isEmojiGlass = /^[\u{1F50D}\u{1F50E}]$/u.test(txt);
      if ((hasSvg && txt === '') || (isIconClass && txt === '') || isEmojiGlass) {
        child.classList.add('tw-legacy-search-icon-hidden');
      }
    }

    const existingIcons = [...pill.querySelectorAll(':scope > .tw-fs-icon-left')];
    if (existingIcons.length > 1) {
      for (let i = 1; i < existingIcons.length; i++) existingIcons[i].remove();
    }
    if (existingIcons.length === 0) {
      const icon = document.createElement('span');
      icon.className = 'tw-fs-icon-left';
      icon.innerHTML = SEARCH_SVG;
      icon.addEventListener('mousedown', (e) => {
        e.preventDefault();
        input.focus();
      });
      pill.insertBefore(icon, pill.firstChild);
    } else if (pill.firstChild !== existingIcons[0]) {
      pill.insertBefore(existingIcons[0], pill.firstChild);
    }
  }

  function collectAndHideControls(pill, input) {
    const candidates = new Set();
    [...pill.querySelectorAll('button, a, [role="button"], input[type="button"], input[type="reset"]')].forEach((b) => candidates.add(b));
    const row = pill.parentElement;
    if (row && !['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'FOOTER'].includes(row.tagName.toUpperCase()) && !isBottomNavWrapper(row) && row.querySelectorAll('input').length === 1 && row.getBoundingClientRect().height <= 100) {
      [...row.children].forEach((c) => {
        if (c !== pill && !c.contains?.(input) && (c.tagName === 'BUTTON' || c.tagName === 'A' || c.getAttribute?.('role') === 'button')) {
          candidates.add(c);
        }
      });
    }

    for (const el of candidates) {
      if (el === input || el.contains?.(input) || el.classList.contains('tw-fs-icon-left')) continue;
      if (isCookieOrAuth(el) || isSearchTrigger(el)) continue;
      const kind = isCloseOrClearBtn(el);
      if (el.classList.contains('tw-fs-orig-close') || kind === 'close') {
        savedCloseBtns.add(el);
        el.classList.add('tw-fs-orig-close');
      } else if (el.classList.contains('tw-fs-mic') || el.classList.contains('tw-fs-clear') || kind === 'clear' || kind === 'mic') {
        el.classList.add('tw-legacy-search-btn');
      }
    }

    pill.querySelectorAll(':scope > .tw-fs-actions').forEach((act) => {
      act.querySelectorAll('.tw-fs-orig-close').forEach((b) => savedCloseBtns.add(b));
      act.classList.add('tw-legacy-search-btn');
    });
  }

  function triggerSearch(input, query, submitForm) {
    input.value = query;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    if (submitForm) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
      const form = input.closest('form');
      if (form && typeof form.requestSubmit === 'function') {
        try { form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); } catch {}
      }
    }
  }

  function enhanceInput(input) {
    const parent = input.parentElement;
    if (input.dataset.twFsBound === '1') {
      const pill = input.closest('.tw-fs-pill');
      if (pill) {
        if (isOverlayPill(pill)) pill.classList.add('tw-fs-pill-overlay');
        normalizeInputInline(input);
        dedupeLeftIcon(pill, input);
        collectAndHideControls(pill, input);
      }
      return;
    }
    input.dataset.twFsBound = '1';

    if (isTightWrapper(parent)) {
      parent.classList.add('tw-fs-pill');
      if (isOverlayPill(parent)) parent.classList.add('tw-fs-pill-overlay');
      input.classList.add('tw-fs-input');
      input.classList.remove('tw-fs-pad-left', 'tw-fs-pad-right', 'tw-fs-pad-right-mic');
      normalizeInputInline(input);
      dedupeLeftIcon(parent, input);
      collectAndHideControls(parent, input);
    } else {
      input.classList.add('tw-fs-input-solo');
    }

    input.addEventListener('focus', () => {
      if (isHideEnabled() && !isClosingMobile) openPopupFor(input);
    });
    input.addEventListener('click', () => {
      if (isHideEnabled() && !isClosingMobile) openPopupFor(input);
    });
    input.addEventListener('input', () => {
      if (activeInput === input) {
        activeIndex = -1;
        renderSuggestions(input.value);
        positionPopup();
      }
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (isHideEnabled()) closeSearchCompletely();
        else closePopup();
        return;
      }
      if (!popupEl || !popupEl.classList.contains('open') || activeInput !== input) return;
      if (e.key === 'ArrowDown') {
        if (!currentItems.length) return;
        e.preventDefault();
        activeIndex = (activeIndex + 1) % currentItems.length;
        highlightActiveRow();
      } else if (e.key === 'ArrowUp') {
        if (!currentItems.length) return;
        e.preventDefault();
        activeIndex = activeIndex <= 0 ? currentItems.length - 1 : activeIndex - 1;
        highlightActiveRow();
      } else if (e.key === 'Enter') {
        if (activeIndex >= 0 && currentItems[activeIndex]) {
          e.preventDefault();
          pickItem(currentItems[activeIndex]);
        } else if (String(input.value || '').trim().length >= 2) {
          saveRecent(input.value);
          closePopup();
        }
      }
    });
    input.addEventListener('blur', () => {
      setTimeout(() => {
        if (Date.now() - triggerDownTime < 600) return;
        if (document.activeElement !== input && activeInput === input) {
          closePopup();
        }
      }, 150);
    });
  }

  function isSafeOverlayShell(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'FOOTER'].includes(tag)) return false;
    if (isCookieOrAuth(el) || isBottomNavWrapper(el)) return false;
    if (el.classList.contains('tw-fs-pill') || el.classList.contains('tw-fs-popup')) return false;
    if (el.querySelector && el.querySelector('main, #dien-thoai')) return false;
    if (el.querySelectorAll && el.querySelectorAll('img').length > 10 && !/search[-_]?(?:overlay|backdrop|modal|sheet)/i.test(elMeta(el))) return false;
    return true;
  }

  function looksLikeLegacyResults(el, pillRect) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id && STATIC_LEGACY_IDS.includes(el.id)) return true;
    if (isCookieOrAuth(el) || isBottomNavWrapper(el)) return false;
    const meta = elMeta(el);
    if (/result|suggest|dropdown|autocomplete|search[-_]?(?:list|body|content|items|panel|brands?|quick|hint|history|popular)|quick[-_]?links?|brand[-_]?list|listbox/.test(meta)) {
      return true;
    }
    const txt = (el.textContent || '').toLowerCase().trim();
    if (!txt || txt.length > 4000) return false;
    const r = el.getBoundingClientRect();
    const isBelow = pillRect && r.width > 0 && r.height > 20 ? r.top >= pillRect.bottom - 20 : true;
    if (!isBelow) return false;
    const brandHits = KNOWN_BRANDS.filter((b) => txt.includes(b)).length;
    const clickables = el.querySelectorAll('a, button, li, [role="option"]').length;
    if (brandHits >= 2 && clickables >= 2) return true;
    const cs = getComputedStyle(el);
    if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && r.width > 160 && r.height > 40 && clickables >= 2) return true;
    return false;
  }

  function cleanLegacyAndOverlays() {
    const hide = isHideEnabled();
    document.documentElement.setAttribute('data-hide-legacy-search', hide ? '1' : '0');
    if (!hide) {
      clearMobileTopClasses();
      document.querySelectorAll('.tw-search-shell-clean, .tw-search-overlay-full, .tw-search-card-clean, .tw-legacy-search-hidden, .tw-legacy-search-btn, .tw-legacy-search-icon-hidden, .tw-fs-pill-overlay').forEach((el) => {
        el.classList.remove('tw-search-shell-clean', 'tw-search-overlay-full', 'tw-search-card-clean', 'tw-legacy-search-hidden', 'tw-legacy-search-btn', 'tw-legacy-search-icon-hidden', 'tw-fs-pill-overlay');
      });
      return;
    }

    isMutatingSelf = true;
    try {
      for (const sel of STATIC_OVERLAY_SELECTORS) {
        try {
          document.querySelectorAll(sel).forEach((el) => {
            if (isSafeOverlayShell(el)) {
              el.classList.add('tw-search-shell-clean');
              if (getComputedStyle(el).position === 'fixed') el.classList.add('tw-search-overlay-full');
            }
          });
        } catch {}
      }

      const inputs = [...document.querySelectorAll('input.tw-fs-input, input.tw-fs-input-solo')];
      for (const id of STATIC_LEGACY_IDS) {
        const el = document.getElementById(id);
        if (el && !inputs.some((inp) => el.contains(inp)) && isSafeOverlayShell(el)) {
          el.classList.add('tw-legacy-search-hidden');
        }
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      for (const inp of inputs) {
        const pill = inp.closest('.tw-fs-pill') || inp;
        const pillRect = pill.getBoundingClientRect();
        let foundOverlay = isOverlayPill(pill);
        if (foundOverlay && pill.classList.contains('tw-fs-pill')) {
          pill.classList.add('tw-fs-pill-overlay');
        }

        let cur = pill;
        for (let depth = 0; depth < 7; depth++) {
          const parent = cur.parentElement;
          if (!parent || ['BODY', 'HTML', 'MAIN', 'FOOTER'].includes(parent.tagName.toUpperCase())) break;
          const pTag = parent.tagName.toUpperCase();
          if ((pTag === 'HEADER' || pTag === 'NAV') && !/search|tim[-_\s]?kiem/i.test(elMeta(parent))) break;
          if (!isSafeOverlayShell(parent)) break;

          const meta = elMeta(parent);
          const cs = getComputedStyle(parent);
          const isDedicated = /search|tim[-_\s]?kiem|quick[-_]?search|modal|dialog|overlay/i.test(meta) || cs.position === 'fixed' || cs.position === 'absolute';
          const isPlainWrap = pTag === 'FORM' || (parent.children.length <= 4 && parent.querySelectorAll('a, article').length < 12);
          if (!isDedicated && !isPlainWrap) break;

          if (isDedicated) {
            foundOverlay = true;
            parent.classList.add('tw-search-shell-clean');
            const pr = parent.getBoundingClientRect();
            if (cs.position === 'fixed' || (pr.width >= vw * 0.85 && pr.height >= vh * 0.5)) {
              parent.classList.add('tw-search-overlay-full');
            } else if (pr.width > 200 || pr.width === 0) {
              parent.classList.add('tw-search-card-clean');
            }

            parent.querySelectorAll('button, a, [role="button"]').forEach((b) => {
              if (isCookieOrAuth(b) || isSearchTrigger(b)) return;
              if (isCloseOrClearBtn(b) === 'close') {
                savedCloseBtns.add(b);
                b.classList.add('tw-fs-orig-close');
              }
            });
          }

          for (const sib of parent.children) {
            if (sib === cur || sib.contains?.(inp) || isCookieOrAuth(sib) || isBottomNavWrapper(sib)) continue;
            if (looksLikeLegacyResults(sib, pillRect)) {
              sib.classList.add('tw-legacy-search-hidden');
            } else {
              const sr = sib.getBoundingClientRect();
              const scs = getComputedStyle(sib);
              const isEmptyBackdrop = (sib.textContent || '').trim() === '' &&
                (scs.position === 'fixed' || scs.position === 'absolute') &&
                (sr.width >= vw * 0.5 || sr.width === 0) &&
                (sr.height >= vh * 0.5 || sr.height === 0);
              if (isEmptyBackdrop) sib.classList.add('tw-search-shell-clean', 'tw-search-overlay-full');
            }
          }
          cur = parent;
        }

        if (foundOverlay && pill.classList.contains('tw-fs-pill')) {
          pill.classList.add('tw-fs-pill-overlay');
        }
      }
    } finally {
      setTimeout(() => { isMutatingSelf = false; }, 0);
    }
  }

  function ensurePopup() {
    if (popupEl) return popupEl;
    popupEl = document.createElement('div');
    popupEl.className = 'tw-fs-popup';
    popupEl.setAttribute('role', 'listbox');
    popupEl.setAttribute('aria-label', 'Gợi ý tìm kiếm');
    document.body.appendChild(popupEl);
    return popupEl;
  }

  function highlightActiveRow() {
    if (!popupEl) return;
    popupEl.querySelectorAll('.tw-fs-row').forEach((row, idx) => {
      row.classList.toggle('is-active', idx === activeIndex);
    });
  }

  function formatSplitText(fullText, query) {
    const clean = String(fullText || '');
    const q = String(query || '').trim();
    if (!q) {
      const idx = clean.indexOf(' ');
      if (idx > 0 && idx < clean.length - 1) {
        return `<span class="tw-fs-prefix">${escHtml(clean.slice(0, idx))}</span><strong class="tw-fs-suffix">${escHtml(clean.slice(idx))}</strong>`;
      }
      return `<strong class="tw-fs-suffix">${escHtml(clean)}</strong>`;
    }
    const fFull = fold(clean);
    const fQ = fold(q);
    const pos = fFull.indexOf(fQ);
    if (pos === 0) {
      const cut = Math.min(clean.length, q.length);
      return `<span class="tw-fs-prefix">${escHtml(clean.slice(0, cut))}</span><strong class="tw-fs-suffix">${escHtml(clean.slice(cut))}</strong>`;
    }
    if (pos > 0) {
      return `<strong class="tw-fs-suffix">${escHtml(clean.slice(0, pos))}</strong><span class="tw-fs-prefix">${escHtml(clean.slice(pos, pos + q.length))}</span><strong class="tw-fs-suffix">${escHtml(clean.slice(pos + q.length))}</strong>`;
    }
    return `<strong class="tw-fs-suffix">${escHtml(clean)}</strong>`;
  }

  function buildSuggestions(query) {
    const q = String(query || '').trim();
    const fQ = fold(q);
    if (!fQ) {
      const recents = loadRecents().map((r) => ({ name: r, brand: '', isRecent: true }));
      const popular = (catalog.length ? catalog : DEFAULT_POPULAR)
        .filter((p) => !recents.some((r) => fold(r.name) === fold(p.name)))
        .slice(0, Math.max(3, MAX_SUGGEST - recents.length))
        .map((p) => ({ name: p.name, brand: p.brand, isRecent: false }));
      return [...recents, ...popular].slice(0, MAX_SUGGEST);
    }
    const tokens = fQ.split(/\s+/).filter(Boolean);
    const list = (catalog.length ? catalog : DEFAULT_POPULAR).map((p) => {
      const fName = fold(p.name);
      const fBrand = fold(p.brand);
      if (!tokens.every((t) => fName.includes(t) || fBrand.includes(t))) return null;
      let score = 10;
      if (fName.startsWith(fQ)) score = 100;
      else if (fName.includes(fQ)) score = 70;
      else if (fBrand.startsWith(fQ)) score = 55;
      return { name: p.name, brand: p.brand, score, isRecent: false };
    }).filter(Boolean);
    list.sort((a, b) => b.score - a.score || a.name.length - b.name.length);
    return list.slice(0, MAX_SUGGEST);
  }

  function renderSuggestions(query) {
    const box = ensurePopup();
    const q = String(query || '').trim();
    currentItems = buildSuggestions(q);
    if (!currentItems.length) {
      box.innerHTML = `<div class="tw-fs-empty">Không tìm thấy mẫu máy khớp “${escHtml(q)}”.</div>`;
      return;
    }
    box.innerHTML = currentItems.map((it, idx) => `
      <button type="button" class="tw-fs-row${idx === activeIndex ? ' is-active' : ''}" role="option" data-idx="${idx}">
        <span class="tw-fs-row-icon">${it.isRecent ? CLOCK_SVG : SEARCH_SVG}</span>
        <span class="tw-fs-row-text">${formatSplitText(it.name, q)}</span>
        ${it.isRecent
          ? `<span class="tw-fs-del" data-del="${escHtml(it.name)}" title="Xóa lịch sử">×</span>`
          : (it.brand ? `<span class="tw-fs-meta">${escHtml(it.brand)}</span>` : '')}
      </button>
    `).join('');

    box.querySelectorAll('.tw-fs-row').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const del = e.target.closest('.tw-fs-del');
        if (del) {
          removeRecent(del.getAttribute('data-del') || '');
          renderSuggestions(activeInput ? activeInput.value : '');
          positionPopup();
          return;
        }
        const item = currentItems[Number(btn.getAttribute('data-idx'))];
        if (item) pickItem(item);
      });
    });
  }

  function pickItem(item) {
    if (!activeInput || !item) return;
    saveRecent(item.name);
    triggerSearch(activeInput, item.name, true);
    closePopup();
  }

  function positionPopup() {
    if (!popupEl || !activeInput || !popupEl.classList.contains('open')) return;
    const vw = window.innerWidth;
    const vv = window.visualViewport;
    const vh = vv ? vv.height : window.innerHeight;
    const vvBottom = vv ? (vv.offsetTop + vv.height) : window.innerHeight;
    const isMobile = vw < 768;
    const pill = (activeWrapper && isElementVisible(activeWrapper)) ? activeWrapper : activeInput;

    // Trên mobile khi thanh tìm kiếm đã neo lên đỉnh: LUÔN thả popup xuống bên dưới (hở 10px, không lật lên)
    if (isMobile && pill.classList.contains('tw-fs-mobile-top')) {
      const targetTop = getMobileTopOffsetPx();
      const pillH = pill.offsetHeight || 48;
      const width = Math.min(560, Math.max(260, vw - 24));
      const left = Math.round((vw - width) / 2);
      const top = Math.round(targetTop + pillH + 10);
      const maxH = Math.max(128, Math.min(320, Math.round(vvBottom - top - 16)));

      popupEl.classList.add('tw-fs-popup-mobile-top');
      popupEl.style.width = width + 'px';
      popupEl.style.left = left + 'px';
      popupEl.style.top = top + 'px';
      popupEl.style.maxHeight = maxH + 'px';
      return;
    }

    popupEl.classList.remove('tw-fs-popup-mobile-top');
    const rect = pill.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) { closePopup(); return; }

    const width = isMobile
      ? Math.max(260, Math.min(vw - 24, 560))
      : Math.min(vw - 32, Math.max(rect.width, 320));
    let left = isMobile ? (vw - width) / 2 : rect.left;
    if (left + width > vw - 12) left = vw - width - 12;
    if (left < 12) left = 12;

    const gap = isMobile ? 10 : 12;
    let top = Math.round(rect.bottom + gap);
    const spaceBelow = vh - top - 12;
    if (!isMobile && spaceBelow < 150 && rect.top > 200) {
      const cap = Math.min(340, rect.top - 24);
      popupEl.style.maxHeight = cap + 'px';
      top = Math.max(12, Math.round(rect.top - gap - Math.min(popupEl.scrollHeight || 220, cap)));
    } else {
      popupEl.style.maxHeight = Math.max(140, Math.min(isMobile ? 320 : 340, spaceBelow)) + 'px';
    }

    popupEl.style.width = Math.round(width) + 'px';
    popupEl.style.left = Math.round(left) + 'px';
    popupEl.style.top = Math.round(top) + 'px';
  }

  async function openPopupFor(input) {
    isClosingMobile = false;
    activeInput = input;
    activeWrapper = input.closest('.tw-fs-pill');
    if (activeWrapper) activeWrapper.classList.add('tw-fs-active');
    cleanLegacyAndOverlays();
    syncMobileTopForInput(input);
    activeIndex = -1;
    ensurePopup();
    renderSuggestions(input.value);
    popupEl.classList.add('open');
    positionPopup();
    requestAnimationFrame(positionPopup);
    setTimeout(positionPopup, 90);
    setTimeout(positionPopup, 240);
    if (!catalogLoaded) {
      await ensureCatalog();
      if (activeInput === input && popupEl.classList.contains('open')) {
        renderSuggestions(input.value);
        positionPopup();
      }
    }
  }

  function closePopup() {
    if (popupEl) popupEl.classList.remove('open');
    if (activeWrapper) activeWrapper.classList.remove('tw-fs-active');
    if (mobileScrimEl) mobileScrimEl.classList.remove('open');
    activeIndex = -1;
  }

  function scheduleMobileCleanupIfHidden() {
    clearTimeout(mobileCloseCleanupTimer);
    let tries = 0;
    const tick = () => {
      tries++;
      if (!isOverlaySearchOpen() || tries >= 4) {
        clearMobileTopClasses();
        isClosingMobile = false;
      } else {
        mobileCloseCleanupTimer = setTimeout(tick, 90);
      }
    };
    mobileCloseCleanupTimer = setTimeout(tick, 70);
  }

  function closeSearchCompletely() {
    isClosingMobile = true;
    closePopup();
    if (activeInput) {
      try { activeInput.blur(); } catch {}
    }
    if (isProgrammaticClose) return;
    isProgrammaticClose = true;
    try {
      const closeBtns = new Set(savedCloseBtns);
      document.querySelectorAll('.tw-fs-orig-close').forEach((b) => closeBtns.add(b));
      for (const btn of closeBtns) {
        if (btn && btn.isConnected) {
          try { btn.click(); } catch {}
        }
      }
      if (isOverlaySearchOpen()) {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true }));
      }
      if (isOverlaySearchOpen()) {
        document.querySelectorAll('.tw-search-overlay-full').forEach((ov) => {
          try { ov.click(); } catch {}
        });
      }
      setTimeout(() => {
        if (isOverlaySearchOpen() && Date.now() - lastOpenTriggerAt > 250) {
          document.querySelectorAll('.tw-search-overlay-full, .tw-search-shell-clean').forEach((ov) => {
            ov.classList.remove('open', 'active', 'show', 'is-open', 'visible');
          });
        }
      }, 45);
      scheduleMobileCleanupIfHidden();
    } finally {
      setTimeout(() => { isProgrammaticClose = false; }, 160);
    }
  }

  function scanAndEnhance() {
    if (isMutatingSelf) return;
    neutralizeRefraction();
    document.querySelectorAll('input').forEach((inp) => {
      if (isSearchInput(inp)) enhanceInput(inp);
    });
    cleanLegacyAndOverlays();
    const visibleOv = getVisibleOverlayInput();
    if (visibleOv && !isClosingMobile) {
      syncMobileTopForInput(visibleOv);
      if (activeInput === visibleOv && popupEl && popupEl.classList.contains('open')) positionPopup();
    } else if (!visibleOv) {
      clearMobileTopClasses();
    }
  }

  window.WebTTSearch = Object.assign(window.WebTTSearch || {}, {
    hideLegacy() {
      try { localStorage.removeItem(PREF_KEY); } catch {}
      cleanLegacyAndOverlays();
      return 'legacy-hidden';
    },
    showLegacy() {
      try { localStorage.setItem(PREF_KEY, 'show'); } catch {}
      cleanLegacyAndOverlays();
      return 'legacy-shown';
    },
    close() {
      closeSearchCompletely();
      return 'closed';
    },
    status() {
      const ov = getVisibleOverlayInput();
      const pill = ov ? (ov.closest('.tw-fs-pill') || ov) : null;
      return {
        hidden: isHideEnabled(),
        isMobileView: isMobileView(),
        isOverlayOpen: Boolean(ov),
        isMobileTopActive: Boolean(pill && pill.classList.contains('tw-fs-mobile-top')),
        pillRect: pill ? pill.getBoundingClientRect().toJSON() : null,
        savedCloseButtons: savedCloseBtns.size,
        cleanedShells: document.querySelectorAll('.tw-search-shell-clean').length
      };
    }
  });

  // Bắt sự kiện ở pha capture: toggle nút Tìm kiếm (cả header desktop & bottom-nav mobile) + chạm ngoài là tắt
  window.addEventListener('pointerdown', (e) => {
    if (!isHideEnabled() || isProgrammaticClose) return;
    const trigger = isSearchTrigger(e.target);
    if (trigger) {
      clearTimeout(triggerResetTimer);
      if (isOverlaySearchOpen() || (popupEl && popupEl.classList.contains('open'))) {
        wasOpenAtTriggerDown = true;
        triggerDownTime = Date.now();
        triggerResetTimer = setTimeout(() => { wasOpenAtTriggerDown = false; }, 700);
      } else {
        wasOpenAtTriggerDown = false;
        isClosingMobile = false;
        lastOpenTriggerAt = Date.now();
      }
      return;
    }

    if (e.target.closest && (e.target.closest('.tw-fs-pill') || e.target.closest('.tw-fs-popup'))) {
      return;
    }

    if (isOverlaySearchOpen() || (popupEl && popupEl.classList.contains('open'))) {
      closeSearchCompletely();
    }
  }, true);

  window.addEventListener('mousedown', (e) => {
    if (!isHideEnabled() || isProgrammaticClose) return;
    if (wasOpenAtTriggerDown && isSearchTrigger(e.target)) e.preventDefault();
  }, true);

  window.addEventListener('click', (e) => {
    if (!isHideEnabled() || isProgrammaticClose) return;
    const trigger = isSearchTrigger(e.target);
    if (!trigger) return;

    if (wasOpenAtTriggerDown || isOverlaySearchOpen()) {
      clearTimeout(triggerResetTimer);
      wasOpenAtTriggerDown = false;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      closeSearchCompletely();
      return;
    }

    isClosingMobile = false;
    lastOpenTriggerAt = Date.now();
    [30, 100, 220, 380].forEach((ms) => {
      setTimeout(() => {
        if (isClosingMobile) return;
        scanAndEnhance();
        const ovInp = getVisibleOverlayInput();
        if (ovInp) {
          syncMobileTopForInput(ovInp);
          if (document.activeElement !== ovInp && ms <= 120) {
            try { ovInp.focus(); } catch {}
          }
          openPopupFor(ovInp);
        }
      }, ms);
    });
  }, true);

  window.addEventListener('keydown', (e) => {
    if (!isHideEnabled() || e.key !== 'Escape') return;
    if (isOverlaySearchOpen() || (popupEl && popupEl.classList.contains('open'))) {
      closeSearchCompletely();
    }
  }, true);

  window.addEventListener('hashchange', () => {
    if (isOverlaySearchOpen()) closeSearchCompletely();
  });

  document.addEventListener('focusin', () => {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scanAndEnhance, 30);
  }, true);

  window.addEventListener('resize', () => {
    const ov = getVisibleOverlayInput();
    if (ov && !isClosingMobile) syncMobileTopForInput(ov);
    else clearMobileTopClasses();
    positionPopup();
  }, { passive: true });

  window.addEventListener('scroll', (e) => {
    if (popupEl && e.target && popupEl.contains && popupEl.contains(e.target)) return;
    positionPopup();
  }, { passive: true, capture: true });

  if (window.visualViewport) {
    const onVv = () => {
      const ov = getVisibleOverlayInput();
      if (ov && !isClosingMobile && isMobileView()) syncMobileTopForInput(ov);
      positionPopup();
    };
    window.visualViewport.addEventListener('resize', onVv);
    window.visualViewport.addEventListener('scroll', onVv);
  }

  function init() {
    scanAndEnhance();
    ensureCatalog();
    const obs = new MutationObserver((muts) => {
      if (isMutatingSelf) return;
      const relevant = muts.some((m) => {
        const t = m.target;
        if (!m.addedNodes || !m.addedNodes.length) return false;
        if (t && t.closest && (t.closest('.tw-fs-popup') || t.closest('.tw-fs-mobile-scrim') || t.closest('#tw-phone-notice-backdrop') || t.closest('#tw-nav-progress') || t.closest('.tw-cookie-suppressed'))) return false;
        return true;
      });
      if (!relevant) return;
      clearTimeout(scanTimer);
      scanTimer = setTimeout(scanAndEnhance, 220);
    });
    if (document.body) {
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;(function initWebttVvSync() {
  if (window.__webttVvSyncBound) return;
  window.__webttVvSyncBound = true;
  const root = document.documentElement;
  const update = () => {
    const vv = window.visualViewport;
    if (vv) {
      root.style.setProperty('--tw-vv-h', Math.round(vv.height) + 'px');
      if (vv.offsetTop > 1) {
        root.style.setProperty('--tw-search-top', Math.round(vv.offsetTop + 12) + 'px');
      } else {
        root.style.removeProperty('--tw-search-top');
      }
    } else {
      root.style.removeProperty('--tw-vv-h');
      root.style.removeProperty('--tw-search-top');
    }
  };
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', update, { passive: true });
    window.visualViewport.addEventListener('scroll', update, { passive: true });
  }
  window.addEventListener('orientationchange', () => setTimeout(update, 120), { passive: true });
  update();
})();
