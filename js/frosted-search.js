(() => {
  'use strict';

  document.documentElement.setAttribute('data-glass-mode', 'frosted');

  const STATIC_LEGACY_IDS = ["search-suggestions","search-quick-section","search-quick-heading","search-quick-brands","search-suggestion-results","search-suggestion-empty"];
  const STATIC_OVERLAY_SELECTORS = ["#search-modal","#search-panel","#search-modal-title",".apple-search-backdrop",".apple-search-panel"];
  const PREF_KEY = 'webtt_legacy_search_mode'; // 'show' để khôi phục giao diện cũ
  const RECENT_KEY = 'webtt_recent_searches_v1';
  const MAX_RECENT = 4;
  const MAX_SUGGEST = 6;
  const KNOWN_BRANDS = ['google pixel', 'oneplus', 'rog phone', 'honor', 'iphone', 'samsung', 'xiaomi', 'oppo', 'vivo', 'realme', 'huawei', 'sony'];

  const SEARCH_SVG = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>';
  const CLOCK_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><polyline points="12 7.5 12 12 15 13.8"></polyline></svg>';
  const MIC_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0v-6a3 3 0 0 1 3-3Z"></path><path d="M19 10.5v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="18.5" x2="12" y2="21.5"></line><line x1="9" y1="21.5" x2="15" y2="21.5"></line></svg>';
  const CLEAR_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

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
  let activeInput = null;
  let activeWrapper = null;
  let activeIndex = -1;
  let currentItems = [];
  let recognition = null;
  let listeningInput = null;
  let voiceNote = '';
  let scanTimer = null;

  function isHideEnabled() {
    try { return localStorage.getItem(PREF_KEY) !== 'show'; }
    catch { return true; }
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

  function elMeta(el) {
    if (!el || el.nodeType !== 1) return '';
    return [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('role') || '',
      el.getAttribute('aria-label') || '',
      el.getAttribute('title') || ''
    ].join(' ').toLowerCase();
  }

  function isCookieOrAuth(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id === 'tw-auth-backdrop' || el.id === 'tw-portal-backdrop' || el.classList.contains('tw-fs-popup')) return true;
    const m = elMeta(el);
    return /cookie|consent|chinh[-_\s]?sach|tw-auth|tw-portal/.test(m);
  }

  function neutralizeRefraction() {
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

  function isTightWrapper(parent) {
    if (!parent || !parent.tagName) return false;
    const tag = parent.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'SECTION', 'ARTICLE', 'UL', 'OL', 'FOOTER'].includes(tag)) return false;
    if (parent.querySelectorAll('input').length !== 1) return false;
    if (parent.querySelectorAll('a, select, textarea').length > 0) return false;
    if (parent.querySelectorAll('button').length > 4) return false;
    const rect = parent.getBoundingClientRect();
    if (rect.height > 88) return false;
    return true;
  }

  function isCloseOrClearBtn(el) {
    if (!el || el.nodeType !== 1) return null;
    if (el.classList.contains('tw-fs-mic') || el.classList.contains('tw-fs-clear') || el.classList.contains('tw-fs-icon-left')) return null;
    const meta = elMeta(el);
    const txt = (el.textContent || '').trim();
    const isClear = /(clear|xoa|xóa|reset)/.test(meta) && !/(close|dong|đóng|dismiss|cancel)/.test(meta);
    if (isClear) return 'clear';
    const isClose = /(close|dong|đóng|dismiss|cancel)/.test(meta) || /^[×✕✖xX]$/.test(txt);
    if (isClose) return 'close';
    const svg = el.querySelector('svg');
    if (svg && txt === '') {
      const lines = svg.querySelectorAll('line').length;
      const circles = svg.querySelectorAll('circle').length;
      if (lines === 2 && circles === 0) return 'close';
    }
    return null;
  }

  function findExistingLeftIcon(pill, input) {
    for (const child of [...pill.children]) {
      if (child === input || child.classList.contains('tw-fs-actions') || child.classList.contains('tw-fs-icon-left')) continue;
      if (isCloseOrClearBtn(child)) continue;
      if (child.tagName === 'SVG' || child.querySelector?.('svg') || /search-icon|icon-left|magnif/.test(elMeta(child))) {
        if ((child.textContent || '').trim() === '') return child;
      }
    }
    return null;
  }

  function updateClearVisibility(input, pill) {
    if (!pill) return;
    const clr = pill.querySelector('.tw-fs-clear');
    if (clr) clr.classList.toggle('show', String(input.value || '').length > 0);
  }

  function normalizeInputInline(input) {
    input.style.setProperty('padding-left', '0px', 'important');
    input.style.setProperty('padding-right', '6px', 'important');
    input.style.setProperty('margin', '0px', 'important');
    input.style.setProperty('text-indent', '0px', 'important');
    input.style.setProperty('flex', '1 1 auto', 'important');
    input.style.setProperty('min-width', '0px', 'important');
    input.style.setProperty('width', 'auto', 'important');
    input.style.setProperty('height', '100%', 'important');
    input.style.setProperty('border', 'none', 'important');
    input.style.setProperty('background', 'transparent', 'important');
    input.style.setProperty('box-shadow', 'none', 'important');
    input.style.setProperty('outline', 'none', 'important');
  }

  function ensureActions(pill, input) {
    let actions = pill.querySelector(':scope > .tw-fs-actions');
    if (!actions) {
      actions = document.createElement('div');
      actions.className = 'tw-fs-actions';
      pill.appendChild(actions);
    }

    let clr = actions.querySelector('.tw-fs-clear') || pill.querySelector('.tw-fs-clear');
    if (!clr) {
      clr = document.createElement('button');
      clr.type = 'button';
      clr.className = 'tw-fs-clear';
      clr.setAttribute('aria-label', 'Xóa tìm kiếm');
      clr.innerHTML = CLEAR_SVG;
      clr.addEventListener('mousedown', (e) => e.preventDefault());
      clr.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        triggerSearch(input, '', false);
        input.focus();
        openPopupFor(input);
      });
    }
    if (clr.parentElement !== actions) actions.appendChild(clr);

    let mic = actions.querySelector('.tw-fs-mic') || pill.querySelector('.tw-fs-mic');
    if (!mic) {
      mic = document.createElement('button');
      mic.type = 'button';
      mic.className = 'tw-fs-mic';
      mic.setAttribute('aria-label', 'Tìm bằng giọng nói');
      mic.title = 'Tìm bằng giọng nói';
      mic.innerHTML = MIC_SVG;
      mic.addEventListener('mousedown', (e) => e.preventDefault());
      mic.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        startVoiceSearch(input, mic);
      });
    }
    if (mic.parentElement !== actions) actions.appendChild(mic);

    // Gom nút đóng × cũ của modal vào cùng cụm flexbox để thẳng hàng tuyệt đối
    const scanNodes = [...pill.children];
    const row = pill.parentElement;
    if (row && !['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'FOOTER'].includes(row.tagName.toUpperCase()) && row.querySelectorAll('input').length === 1 && row.getBoundingClientRect().height <= 96) {
      scanNodes.push(...row.children);
    }

    for (const el of scanNodes) {
      if (el === pill || el === input || el === actions || el.contains?.(input)) continue;
      if (el.tagName !== 'BUTTON' && el.tagName !== 'A' && el.getAttribute?.('role') !== 'button') continue;
      const kind = isCloseOrClearBtn(el);
      if (kind === 'clear') {
        el.classList.add('tw-legacy-search-btn');
      } else if (kind === 'close') {
        el.classList.remove('tw-legacy-search-btn');
        el.classList.add('tw-fs-orig-close');
        if (!el.dataset.twFsCloseBound) {
          el.dataset.twFsCloseBound = '1';
          el.addEventListener('click', () => closePopup());
        }
        if (el.parentElement !== actions) actions.appendChild(el);
      }
    }
  }

  function triggerSearch(input, query, submitForm) {
    input.value = query;
    updateClearVisibility(input, input.closest('.tw-fs-pill'));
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

  function startVoiceSearch(input, btn) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      voiceNote = 'Trình duyệt hiện tại chưa hỗ trợ tìm kiếm giọng nói.';
      openPopupFor(input);
      setTimeout(() => { voiceNote = ''; }, 3200);
      return;
    }
    if (recognition && listeningInput === input) {
      try { recognition.stop(); } catch {}
      return;
    }
    if (recognition) { try { recognition.abort(); } catch {} }
    recognition = new SR();
    recognition.lang = 'vi-VN';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    listeningInput = input;
    btn.classList.add('is-listening');
    voiceNote = 'Đang nghe... hãy nói tên điện thoại bạn cần tìm.';
    openPopupFor(input);

    recognition.onresult = (e) => {
      let text = '';
      for (let i = e.resultIndex; i < e.results.length; i++) text += e.results[i][0].transcript;
      const clean = text.trim();
      if (clean) {
        triggerSearch(input, clean, Boolean(e.results[e.results.length - 1]?.isFinal));
        renderSuggestions(clean);
        positionPopup();
      }
    };
    recognition.onerror = () => {
      voiceNote = 'Chưa nghe rõ hoặc bị chặn quyền micro.';
      renderSuggestions(input.value);
      setTimeout(() => { voiceNote = ''; }, 2600);
    };
    recognition.onend = () => {
      btn.classList.remove('is-listening');
      if (listeningInput === input) listeningInput = null;
      if (voiceNote.startsWith('Đang nghe')) voiceNote = '';
      if (activeInput === input) renderSuggestions(input.value);
    };
    try { recognition.start(); } catch {
      btn.classList.remove('is-listening');
      listeningInput = null;
    }
  }

  function enhanceInput(input) {
    const parent = input.parentElement;
    if (input.dataset.twFsBound === '1') {
      const pill = input.closest('.tw-fs-pill');
      if (pill) {
        normalizeInputInline(input);
        ensureActions(pill, input);
        updateClearVisibility(input, pill);
      }
      return;
    }
    input.dataset.twFsBound = '1';

    if (isTightWrapper(parent)) {
      parent.classList.add('tw-fs-pill');
      input.classList.add('tw-fs-input');
      input.classList.remove('tw-fs-pad-left', 'tw-fs-pad-right', 'tw-fs-pad-right-mic');
      normalizeInputInline(input);

      const existingLeft = findExistingLeftIcon(parent, input);
      if (existingLeft) {
        existingLeft.classList.add('tw-fs-left-el');
        parent.querySelectorAll(':scope > .tw-fs-icon-left').forEach((n) => n.remove());
      } else if (!parent.querySelector(':scope > .tw-fs-icon-left')) {
        const icon = document.createElement('span');
        icon.className = 'tw-fs-icon-left';
        icon.innerHTML = SEARCH_SVG;
        parent.insertBefore(icon, parent.firstChild);
      }

      ensureActions(parent, input);
      updateClearVisibility(input, parent);
    } else {
      input.classList.add('tw-fs-input-solo');
    }

    input.addEventListener('focus', () => openPopupFor(input));
    input.addEventListener('click', () => openPopupFor(input));
    input.addEventListener('input', () => {
      updateClearVisibility(input, input.closest('.tw-fs-pill'));
      if (activeInput === input) {
        activeIndex = -1;
        renderSuggestions(input.value);
        positionPopup();
      }
    });
    input.addEventListener('keydown', (e) => {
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
      } else if (e.key === 'Escape') {
        closePopup();
      }
    });
    input.addEventListener('blur', () => {
      setTimeout(() => {
        if (document.activeElement !== input && activeInput === input && !listeningInput) {
          closePopup();
        }
      }, 150);
    });
  }

  function isSafeOverlayShell(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'FOOTER'].includes(tag)) return false;
    if (isCookieOrAuth(el)) return false;
    if (el.classList.contains('tw-fs-pill') || el.classList.contains('tw-fs-popup')) return false;
    if (el.querySelector && el.querySelector('main, #dien-thoai')) return false;
    if (el.querySelectorAll && el.querySelectorAll('img').length > 10 && !/search[-_]?(?:overlay|backdrop|modal|sheet)/i.test(elMeta(el))) return false;
    return true;
  }

  function isDedicatedSearchShell(el) {
    if (!isSafeOverlayShell(el)) return false;
    const meta = elMeta(el);
    if (/search|tim[-_\s]?kiem|quick[-_]?search/.test(meta)) return true;
    const cs = getComputedStyle(el);
    if ((cs.position === 'fixed' || cs.position === 'absolute') && el.querySelectorAll('a, article').length < 18) {
      return true;
    }
    return false;
  }

  function looksLikeLegacyResults(el, pillRect) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id && STATIC_LEGACY_IDS.includes(el.id)) return true;
    if (isCookieOrAuth(el)) return false;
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
      document.querySelectorAll('.tw-search-shell-clean, .tw-search-overlay-full, .tw-search-card-clean, .tw-legacy-search-hidden, .tw-legacy-search-btn, .tw-fs-pill-centered').forEach((el) => {
        el.classList.remove('tw-search-shell-clean', 'tw-search-overlay-full', 'tw-search-card-clean', 'tw-legacy-search-hidden', 'tw-legacy-search-btn', 'tw-fs-pill-centered');
      });
      return;
    }

    // 1. Làm trong suốt các overlay/backdrop tĩnh phát hiện từ HTML/CSS
    for (const sel of STATIC_OVERLAY_SELECTORS) {
      try {
        document.querySelectorAll(sel).forEach((el) => {
          if (isSafeOverlayShell(el)) el.classList.add('tw-search-shell-clean');
        });
      } catch {}
    }

    // 2. Ẩn các khung gợi ý tĩnh theo ID
    const inputs = [...document.querySelectorAll('input.tw-fs-input, input.tw-fs-input-solo')];
    for (const id of STATIC_LEGACY_IDS) {
      const el = document.getElementById(id);
      if (el && !inputs.some((inp) => el.contains(inp)) && isSafeOverlayShell(el)) {
        el.classList.add('tw-legacy-search-hidden');
      }
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 3. Quét từ mỗi thanh tìm kiếm ngược lên trên để xóa sạch lớp phủ trắng mờ + thẻ nền to
    for (const inp of inputs) {
      const pill = inp.closest('.tw-fs-pill') || inp;
      const pillRect = pill.getBoundingClientRect();
      let insideOverlay = false;

      let cur = pill;
      for (let depth = 0; depth < 6; depth++) {
        const parent = cur.parentElement;
        if (!parent || ['BODY', 'HTML', 'MAIN', 'FOOTER'].includes(parent.tagName.toUpperCase())) break;
        const pTag = parent.tagName.toUpperCase();
        if ((pTag === 'HEADER' || pTag === 'NAV') && !/search|tim[-_\s]?kiem/.test(elMeta(parent))) break;
        if (!isDedicatedSearchShell(parent)) break;

        insideOverlay = true;
        parent.classList.add('tw-search-shell-clean');
        const pr = parent.getBoundingClientRect();
        if (pr.width >= vw * 0.85 && pr.height >= vh * 0.5) {
          parent.classList.add('tw-search-overlay-full');
        } else if (pr.width > 200) {
          parent.classList.add('tw-search-card-clean');
        }

        // Xử lý các phần tử anh em cùng cấp: ẩn gợi ý cũ & làm trong suốt lớp nền backdrop
        for (const sib of parent.children) {
          if (sib === cur || sib.contains?.(inp) || isCookieOrAuth(sib)) continue;
          if (looksLikeLegacyResults(sib, pillRect)) {
            sib.classList.add('tw-legacy-search-hidden');
          } else {
            const sr = sib.getBoundingClientRect();
            const scs = getComputedStyle(sib);
            const isEmptyBackdrop = (sib.textContent || '').trim() === '' &&
              (scs.position === 'fixed' || scs.position === 'absolute') &&
              sr.width >= vw * 0.5 && sr.height >= vh * 0.5;
            if (isEmptyBackdrop) sib.classList.add('tw-search-shell-clean');
          }
        }
        cur = parent;
      }

      if (insideOverlay && pill.classList.contains('tw-fs-pill')) {
        pill.classList.add('tw-fs-pill-centered');
      }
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
    let html = voiceNote ? `<div class="tw-fs-popup-note">${escHtml(voiceNote)}</div>` : '';
    if (!currentItems.length) {
      html += `<div class="tw-fs-empty">Không tìm thấy mẫu máy khớp “${escHtml(q)}”.</div>`;
    } else {
      html += currentItems.map((it, idx) => `
        <button type="button" class="tw-fs-row${idx === activeIndex ? ' is-active' : ''}" role="option" data-idx="${idx}">
          <span class="tw-fs-row-icon">${it.isRecent ? CLOCK_SVG : SEARCH_SVG}</span>
          <span class="tw-fs-row-text">${formatSplitText(it.name, q)}</span>
          ${it.isRecent
            ? `<span class="tw-fs-del" data-del="${escHtml(it.name)}" title="Xóa lịch sử">×</span>`
            : (it.brand ? `<span class="tw-fs-meta">${escHtml(it.brand)}</span>` : '')}
        </button>
      `).join('');
    }
    box.innerHTML = html;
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
    const anchor = (activeWrapper && activeWrapper.offsetParent !== null) ? activeWrapper : activeInput;
    const rect = anchor.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) { closePopup(); return; }
    const vw = window.innerWidth;
    const vh = (window.visualViewport && window.visualViewport.height) ? window.visualViewport.height : window.innerHeight;
    const isMobile = vw < 768;
    const width = isMobile
      ? Math.max(260, Math.min(vw - 24, 520))
      : Math.min(vw - 24, Math.max(rect.width, 360));
    let left = isMobile ? (vw - width) / 2 : rect.left;
    if (left + width > vw - 12) left = vw - width - 12;
    if (left < 12) left = 12;

    const gap = 12;
    let top = Math.round(rect.bottom + gap);
    const spaceBelow = vh - top - 12;
    if (spaceBelow < 160 && rect.top > 200) {
      const cap = Math.min(340, rect.top - 24);
      popupEl.style.maxHeight = cap + 'px';
      top = Math.max(12, Math.round(rect.top - gap - Math.min(popupEl.scrollHeight || 220, cap)));
    } else {
      popupEl.style.maxHeight = Math.max(140, Math.min(isMobile ? 300 : 340, spaceBelow)) + 'px';
    }

    popupEl.style.width = Math.round(width) + 'px';
    popupEl.style.left = Math.round(left) + 'px';
    popupEl.style.top = Math.round(top) + 'px';
  }

  async function openPopupFor(input) {
    activeInput = input;
    activeWrapper = input.closest('.tw-fs-pill');
    if (activeWrapper) activeWrapper.classList.add('tw-fs-active');
    cleanLegacyAndOverlays();
    activeIndex = -1;
    ensurePopup();
    renderSuggestions(input.value);
    popupEl.classList.add('open');
    positionPopup();
    requestAnimationFrame(positionPopup);
    setTimeout(positionPopup, 80);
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
    activeIndex = -1;
  }

  function scanAndEnhance() {
    neutralizeRefraction();
    document.querySelectorAll('input').forEach((inp) => {
      if (isSearchInput(inp)) enhanceInput(inp);
    });
    cleanLegacyAndOverlays();
    if (popupEl && popupEl.classList.contains('open')) positionPopup();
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
    status() {
      return {
        hidden: isHideEnabled(),
        cleanedShells: document.querySelectorAll('.tw-search-shell-clean').length,
        hiddenNodes: document.querySelectorAll('.tw-legacy-search-hidden').length,
        staticOverlays: STATIC_OVERLAY_SELECTORS,
        staticLegacyIds: STATIC_LEGACY_IDS
      };
    }
  });

  document.addEventListener('pointerdown', (e) => {
    if (!popupEl || !popupEl.classList.contains('open')) return;
    if (popupEl.contains(e.target)) return;
    if (activeWrapper && activeWrapper.contains(e.target)) return;
    if (activeInput && activeInput.contains(e.target)) return;
    closePopup();
  }, true);

  document.addEventListener('click', (e) => {
    const trig = e.target.closest('button, a');
    if (!trig) return;
    const hint = `${trig.getAttribute('aria-label') || ''} ${trig.getAttribute('title') || ''} ${trig.id || ''} ${trig.className || ''}`;
    if (/search|tìm/i.test(hint)) {
      setTimeout(() => {
        scanAndEnhance();
        if (document.activeElement && isSearchInput(document.activeElement)) {
          openPopupFor(document.activeElement);
        }
      }, 90);
    }
  });

  document.addEventListener('focusin', () => {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scanAndEnhance, 30);
  }, true);

  window.addEventListener('resize', positionPopup, { passive: true });
  window.addEventListener('scroll', positionPopup, { passive: true, capture: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', positionPopup);
    window.visualViewport.addEventListener('scroll', positionPopup);
  }

  function init() {
    scanAndEnhance();
    ensureCatalog();
    const obs = new MutationObserver((muts) => {
      if (!muts.some((m) => !(m.target && m.target.closest && m.target.closest('.tw-fs-popup')))) return;
      clearTimeout(scanTimer);
      scanTimer = setTimeout(scanAndEnhance, 100);
    });
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();