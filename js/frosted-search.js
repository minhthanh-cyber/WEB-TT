(() => {
  'use strict';

  document.documentElement.setAttribute('data-glass-mode', 'frosted');

  const RECENT_KEY = 'webtt_recent_searches_v1';
  const MAX_RECENT = 4;
  const MAX_SUGGEST = 6;
  const SEARCH_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>';
  const CLOCK_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><polyline points="12 7.5 12 12 15 13.8"></polyline></svg>';
  const MIC_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0v-6a3 3 0 0 1 3-3Z"></path><path d="M19 10.5v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="18.5" x2="12" y2="21.5"></line><line x1="9" y1="21.5" x2="15" y2="21.5"></line></svg>';
  const CLEAR_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

  const DEFAULT_POPULAR = [
    { name: 'iPhone 17 Pro Max', brand: 'iPhone' },
    { name: 'iPhone Duo', brand: 'iPhone' },
    { name: 'Samsung Galaxy S26 Ultra', brand: 'Samsung' },
    { name: 'Xiaomi 17T Pro 5G', brand: 'Xiaomi' },
    { name: 'OPPO Find X9 Pro', brand: 'OPPO' },
    { name: 'Honor Magic8 Pro', brand: 'Honor' }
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

  function neutralizeRefraction() {
    document.querySelectorAll('feDisplacementMap').forEach((el) => {
      if (el.getAttribute('scale') !== '0') el.setAttribute('scale', '0');
    });
    document.querySelectorAll('[style*="url(#"]').forEach((el) => {
      const f = el.style.backdropFilter || el.style.webkitBackdropFilter || el.style.filter || '';
      if (/url\(#.*(?:liquid|glass|refract|displace)/i.test(f)) {
        el.style.filter = 'none';
      }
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
            price: String(p.price || p.price_text || (Array.isArray(p.variants) && p.variants[0]?.price) || '').trim(),
            foldName: fold(p.name || p.title),
            foldBrand: fold(p.brand || '')
          }));
      }
    } catch {}
    if (!catalog.length) {
      catalog = DEFAULT_POPULAR.map((p) => ({ ...p, id: '', price: '', foldName: fold(p.name), foldBrand: fold(p.brand) }));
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
    if (/email|password|pass|otp|code|slug|price|comment|nhan\s*xet|nhận\s*xét/i.test(hint)) return false;
    return false;
  }

  function isTightWrapper(parent) {
    if (!parent || !parent.tagName) return false;
    const tag = parent.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'SECTION', 'ARTICLE', 'UL', 'OL'].includes(tag)) return false;
    if (parent.querySelectorAll('input').length !== 1) return false;
    if (parent.querySelectorAll('a, select, textarea').length > 0) return false;
    if (parent.querySelectorAll('button').length > 3) return false;
    const rect = parent.getBoundingClientRect();
    if (rect.height > 78) return false;
    return true;
  }

  function updateClearVisibility(input, wrapper) {
    if (!wrapper) return;
    const clr = wrapper.querySelector('.tw-fs-clear');
    if (clr) clr.classList.toggle('show', String(input.value || '').length > 0);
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
        try {
          const ev = new Event('submit', { bubbles: true, cancelable: true });
          form.dispatchEvent(ev);
        } catch {}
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
    if (recognition) {
      try { recognition.abort(); } catch {}
    }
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
      for (let i = e.resultIndex; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
      }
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
    if (input.dataset.twFsBound === '1') return;
    input.dataset.twFsBound = '1';

    const parent = input.parentElement;
    if (isTightWrapper(parent)) {
      parent.classList.add('tw-fs-pill');
      input.classList.add('tw-fs-input');

      const hasLeftIcon = Boolean(parent.querySelector('svg, .search-icon, [class*="search-icon"]'));
      if (!hasLeftIcon) {
        const icon = document.createElement('span');
        icon.className = 'tw-fs-icon-left';
        icon.innerHTML = SEARCH_SVG;
        parent.insertBefore(icon, input);
        input.classList.add('tw-fs-pad-left');
      } else {
        const padL = parseFloat(getComputedStyle(input).paddingLeft || '0');
        if (padL < 34) input.classList.add('tw-fs-pad-left');
      }

      const hasMic = Boolean(parent.querySelector('.tw-fs-mic, [aria-label*="voice" i], [aria-label*="giọng" i], [aria-label*="mic" i]'));
      if (!hasMic) {
        const clr = document.createElement('button');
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
        parent.appendChild(clr);

        const mic = document.createElement('button');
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
        parent.appendChild(mic);
        input.classList.add('tw-fs-pad-right');
      }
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
      const allMatch = tokens.every((t) => fName.includes(t) || fBrand.includes(t));
      if (!allMatch) return null;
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
    let html = '';
    if (voiceNote) {
      html += `<div class="tw-fs-popup-note">${escHtml(voiceNote)}</div>`;
    }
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
    if (rect.width === 0 && rect.height === 0) {
      closePopup();
      return;
    }
    const vw = window.innerWidth;
    const vh = (window.visualViewport && window.visualViewport.height) ? window.visualViewport.height : window.innerHeight;
    const isMobile = vw < 768;
    const width = isMobile
      ? Math.max(260, Math.min(vw - 24, 460))
      : Math.min(vw - 24, Math.max(rect.width, 340));
    let left = isMobile ? (vw - width) / 2 : rect.left;
    if (left + width > vw - 12) left = vw - width - 12;
    if (left < 12) left = 12;

    const gap = 10;
    let top = rect.bottom + gap;
    const spaceBelow = vh - top - 12;
    if (spaceBelow < 160 && rect.top > 200) {
      popupEl.style.maxHeight = Math.min(340, rect.top - 24) + 'px';
      top = Math.max(12, rect.top - gap - Math.min(popupEl.scrollHeight || 220, rect.top - 24));
    } else {
      popupEl.style.maxHeight = Math.max(140, Math.min(isMobile ? 300 : 360, spaceBelow)) + 'px';
    }

    popupEl.style.width = width + 'px';
    popupEl.style.left = left + 'px';
    popupEl.style.top = top + 'px';
  }

  async function openPopupFor(input) {
    activeInput = input;
    activeWrapper = input.closest('.tw-fs-pill');
    if (activeWrapper) activeWrapper.classList.add('tw-fs-active');
    activeIndex = -1;
    ensurePopup();
    renderSuggestions(input.value);
    popupEl.classList.add('open');
    positionPopup();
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
  }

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
      const relevant = muts.some((m) => {
        const t = m.target;
        return !(t && t.closest && t.closest('.tw-fs-popup'));
      });
      if (!relevant) return;
      clearTimeout(scanTimer);
      scanTimer = setTimeout(scanAndEnhance, 160);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* === TW-LEGACY-HIDE-START === */
(() => {
  'use strict';

  const STATIC_LEGACY_IDS = ["search-suggestions","search-quick-section","search-quick-heading","search-quick-brands","search-suggestion-results","search-suggestion-empty"];
  const PREF_KEY = 'webtt_legacy_search_mode'; // 'show' để bật lại giao diện cũ
  const HIDE_DEFAULT = true;
  const KNOWN_BRANDS = ['google pixel', 'oneplus', 'rog phone', 'honor', 'iphone', 'samsung', 'xiaomi', 'oppo', 'vivo', 'realme', 'huawei', 'sony'];
  let timer = null;

  function isHideEnabled() {
    try {
      if (localStorage.getItem(PREF_KEY) === 'show') return false;
    } catch {}
    return HIDE_DEFAULT;
  }

  function clearLegacyState() {
    document.querySelectorAll('.tw-legacy-search-hidden').forEach((el) => el.classList.remove('tw-legacy-search-hidden'));
    document.querySelectorAll('.tw-legacy-search-btn').forEach((el) => el.classList.remove('tw-legacy-search-btn'));
    document.querySelectorAll('.tw-legacy-search-card').forEach((el) => el.classList.remove('tw-legacy-search-card'));
    document.querySelectorAll('.tw-fs-pill').forEach((pill) => {
      pill.style.removeProperty('--tw-mic-right');
      pill.style.removeProperty('--tw-clear-right');
      pill.style.removeProperty('--tw-input-pad-right');
    });
  }

  function isProtectedEl(el, inp) {
    if (!el || el.nodeType !== 1) return true;
    const tag = el.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'FOOTER'].includes(tag)) return true;
    if (el.classList.contains('tw-fs-popup') || el.classList.contains('tw-fs-pill')) return true;
    if (el.id === 'tw-auth-backdrop' || el.id === 'tw-portal-backdrop') return true;
    if (inp && el.contains(inp)) return true;
    if (el.querySelector && el.querySelector('input.tw-fs-input, input[type="search"], .tw-fs-popup, #tw-auth-backdrop, #tw-portal-backdrop')) return true;
    return false;
  }

  function elMeta(el) {
    return [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('role') || '',
      el.getAttribute('aria-label') || ''
    ].join(' ').toLowerCase();
  }

  function isDedicatedSearchContainer(parent) {
    if (!parent || parent.nodeType !== 1) return false;
    const tag = parent.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'FOOTER'].includes(tag)) return false;
    const meta = elMeta(parent);
    if (/search|tim[-_\s]?kiem|modal|dialog|overlay|popover/.test(meta)) {
      if (parent.querySelectorAll('img').length > 14 && !/search|tim[-_\s]?kiem/.test(meta)) return false;
      return true;
    }
    const cs = getComputedStyle(parent);
    if ((cs.position === 'fixed' || cs.position === 'absolute') && (cs.overflowY === 'auto' || cs.overflowY === 'scroll' || (Number(cs.zIndex) || 0) >= 20)) {
      if (parent.querySelectorAll('img').length > 14) return false;
      return true;
    }
    return false;
  }

  function looksLikeLegacyResults(el, pillRect) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id && STATIC_LEGACY_IDS.includes(el.id)) return true;
    const meta = elMeta(el);
    if (/result|suggest|dropdown|autocomplete|search[-_]?(?:list|body|content|items|panel|brands?|quick|hint|history|popular)|quick[-_]?links?|brand[-_]?list|listbox/.test(meta)) {
      return true;
    }
    const txt = (el.textContent || '').toLowerCase().trim();
    if (!txt || txt.length > 4000) return false;
    const r = el.getBoundingClientRect();
    const isBelow = pillRect && r.width > 0 && r.height > 20 ? r.top >= pillRect.bottom - 18 : true;
    if (!isBelow) return false;

    const brandHits = KNOWN_BRANDS.filter((b) => txt.includes(b)).length;
    const clickables = el.querySelectorAll('a, button, li, [role="option"]').length;
    if (brandHits >= 2 && clickables >= 2) return true;

    const cs = getComputedStyle(el);
    if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && r.width > 160 && r.height > 40 && clickables >= 2) {
      return true;
    }
    return false;
  }

  function fixRightButtonOverlap(pill) {
    const pRect = pill.getBoundingClientRect();
    if (pRect.width < 120 || pRect.height < 28) return;
    const candidates = new Set();
    pill.querySelectorAll('button, a, [role="button"], [onclick]').forEach((b) => candidates.add(b));
    const row = pill.parentElement;
    if (row && row !== document.body && row.getBoundingClientRect().height <= 96) {
      row.querySelectorAll('button, a, [role="button"], [onclick]').forEach((b) => candidates.add(b));
    }

    let maxShiftRight = 0;
    candidates.forEach((b) => {
      if (b.classList.contains('tw-fs-mic') || b.classList.contains('tw-fs-clear') || b.classList.contains('tw-fs-icon-left')) return;
      if (b.classList.contains('tw-legacy-search-btn')) return;
      const cs = getComputedStyle(b);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return;
      const bRect = b.getBoundingClientRect();
      if (bRect.width === 0 || bRect.height === 0) return;
      const overlapsRight =
        bRect.left < pRect.right - 2 &&
        bRect.right > pRect.left + pRect.width * 0.6 &&
        Math.abs((bRect.top + bRect.height / 2) - (pRect.top + pRect.height / 2)) < 28;
      if (!overlapsRight) return;

      const meta = (elMeta(b) + ' ' + (b.getAttribute('title') || '')).toLowerCase();
      const isClearOnly = /(clear|xoa|xóa|reset)/.test(meta) && !/(close|dong|đóng|dismiss|cancel)/.test(meta);
      if (isClearOnly) {
        b.classList.add('tw-legacy-search-btn');
      } else {
        const needed = Math.max(46, Math.round(pRect.right - bRect.left + 8));
        if (needed > maxShiftRight) maxShiftRight = needed;
      }
    });

    if (maxShiftRight > 0) {
      const micR = maxShiftRight + 'px';
      const clrR = (maxShiftRight + 32) + 'px';
      const padR = (maxShiftRight + 66) + 'px';
      if (pill.style.getPropertyValue('--tw-mic-right') !== micR) pill.style.setProperty('--tw-mic-right', micR);
      if (pill.style.getPropertyValue('--tw-clear-right') !== clrR) pill.style.setProperty('--tw-clear-right', clrR);
      if (pill.style.getPropertyValue('--tw-input-pad-right') !== padR) pill.style.setProperty('--tw-input-pad-right', padR);
    } else if (pill.style.getPropertyValue('--tw-mic-right')) {
      pill.style.removeProperty('--tw-mic-right');
      pill.style.removeProperty('--tw-clear-right');
      pill.style.removeProperty('--tw-input-pad-right');
    }
  }

  function applyLegacyPolicy() {
    const hide = isHideEnabled();
    document.documentElement.setAttribute('data-hide-legacy-search', hide ? '1' : '0');
    if (!hide) {
      clearLegacyState();
      return;
    }

    const inputs = [...document.querySelectorAll('input.tw-fs-input, input.tw-fs-input-solo')];
    for (const id of STATIC_LEGACY_IDS) {
      const el = document.getElementById(id);
      if (el && !inputs.some((inp) => el.contains(inp)) && !isProtectedEl(el, null)) {
        el.classList.add('tw-legacy-search-hidden');
      }
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    for (const inp of inputs) {
      const pill = inp.closest('.tw-fs-pill') || inp;
      const pillRect = pill.getBoundingClientRect();
      if (pill.classList.contains('tw-fs-pill') && pillRect.width > 0) {
        fixRightButtonOverlap(pill);
      }

      let cur = pill;
      for (let depth = 0; depth < 3; depth++) {
        const parent = cur.parentElement;
        if (!parent || !isDedicatedSearchContainer(parent)) break;
        let hidAny = false;
        for (const sib of parent.children) {
          if (sib === cur || isProtectedEl(sib, inp)) continue;
          if (looksLikeLegacyResults(sib, pillRect)) {
            sib.classList.add('tw-legacy-search-hidden');
            hidAny = true;
          }
        }
        if (hidAny) {
          const pr = parent.getBoundingClientRect();
          const isCardNotFullBackdrop = pr.width > 0 && pr.height > 0 && (pr.width < vw * 0.96 || pr.height < vh * 0.92);
          if (isCardNotFullBackdrop) {
            parent.classList.add('tw-legacy-search-card');
          }
        }
        cur = parent;
      }
    }
  }

  function scheduleApply(delay = 60) {
    clearTimeout(timer);
    timer = setTimeout(applyLegacyPolicy, delay);
  }

  window.WebTTSearch = Object.assign(window.WebTTSearch || {}, {
    hideLegacy() {
      try { localStorage.removeItem(PREF_KEY); } catch {}
      applyLegacyPolicy();
      return 'legacy-hidden';
    },
    showLegacy() {
      try { localStorage.setItem(PREF_KEY, 'show'); } catch {}
      applyLegacyPolicy();
      return 'legacy-shown';
    },
    status() {
      return {
        hidden: isHideEnabled(),
        hiddenNodes: document.querySelectorAll('.tw-legacy-search-hidden').length,
        hiddenButtons: document.querySelectorAll('.tw-legacy-search-btn').length,
        cardsCleaned: document.querySelectorAll('.tw-legacy-search-card').length,
        staticIds: STATIC_LEGACY_IDS
      };
    }
  });

  function boot() {
    applyLegacyPolicy();
    const obs = new MutationObserver((muts) => {
      const relevant = muts.some((m) => !(m.target && m.target.closest && m.target.closest('.tw-fs-popup')));
      if (relevant) scheduleApply(80);
    });
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('focusin', () => scheduleApply(25), true);
    document.addEventListener('input', () => scheduleApply(25), true);
    document.addEventListener('click', () => scheduleApply(80), true);
    window.addEventListener('resize', () => scheduleApply(100), { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
/* === TW-LEGACY-HIDE-END === */
