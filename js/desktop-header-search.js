(() => {
  'use strict';

  const FINDER_ID = 'tw-hd-finder';
  const INPUT_ID = 'tw-hd-finder-input';
  const SEARCH_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>';

  let finderEl = null;
  let inputEl = null;
  let headerEl = null;
  let cachedNativeInput = null;
  let hiddenOrigBtn = null;
  let isBridging = false;

  function fold(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0111/g, 'd')
      .replace(/\u0110/g, 'D')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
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
      el.getAttribute('title') || '',
      el.getAttribute('data-action') || '',
      el.getAttribute('data-target') || '',
      svg ? (svg.getAttribute('data-lucide') || svg.getAttribute('data-icon') || '') : '',
      useEl ? (useEl.getAttribute('href') || useEl.getAttribute('xlink:href') || '') : ''
    ].join(' ').toLowerCase();
  }

  function findSiteHeader() {
    const candidates = [...document.querySelectorAll('header, .site-header, [role="banner"]')];
    for (const h of candidates) {
      if (h.closest('#tw-auth-backdrop, #tw-portal-backdrop, #tw-phone-notice-backdrop, .tw-fs-popup, footer')) continue;
      const r = h.getBoundingClientRect();
      if (r.width >= Math.min(300, window.innerWidth * 0.6) && r.height >= 36 && r.height <= 160) {
        return h;
      }
    }
    return candidates[0] || null;
  }

  function findLogoElement(header) {
    if (!header) return null;
    const hRect = header.getBoundingClientRect();

    // 1. Ưu tiên link/khối logo chứa ảnh logo.png hoặc chữ THANH WIND
    const imgLogo = [...header.querySelectorAll('img')].find((im) => {
      const s = `${im.getAttribute('src') || ''} ${im.getAttribute('alt') || ''} ${elMeta(im)}`.toLowerCase();
      return /logo|thanh\s*wind|brand/.test(s);
    });
    if (imgLogo) {
      const anchor = imgLogo.closest('a, button, [role="link"]');
      if (anchor && header.contains(anchor) && anchor.getBoundingClientRect().width <= hRect.width * 0.45) {
        return anchor;
      }
      const box = imgLogo.closest('[class*="logo" i], [id*="logo" i], [class*="brand" i]');
      if (box && header.contains(box) && box.getBoundingClientRect().width <= hRect.width * 0.45 && !box.querySelector('nav')) {
        return box;
      }
      return imgLogo.parentElement && imgLogo.parentElement !== header ? imgLogo.parentElement : imgLogo;
    }

    // 2. Fallback theo class/id logo hoặc text "thanh wind"
    const byMeta = [...header.querySelectorAll('a, div, span')].find((el) => {
      if (el === header || el.closest('nav')) return false;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.width > hRect.width * 0.42 || r.height > 100) return false;
      return /(?:^|[-_\s])(logo|brand)(?:$|[-_\s])/i.test(elMeta(el)) || /^thanh\s*wind$/.test(fold(el.textContent || ''));
    });
    if (byMeta) return byMeta;

    // 3. Fallback phần tử liên kết đầu tiên phía trái header
    const firstLink = [...header.querySelectorAll('a')].find((a) => !a.closest('nav'));
    return firstLink || null;
  }

  function findHeaderRow(header, logoEl) {
    let cur = logoEl.parentElement;
    while (cur && cur !== header) {
      const r = cur.getBoundingClientRect();
      const cs = getComputedStyle(cur);
      const isLayoutRow = (cs.display === 'flex' || cs.display === 'inline-flex' || cs.display === 'grid') &&
        r.width >= header.getBoundingClientRect().width * 0.65 &&
        cur.children.length >= 2;
      if (isLayoutRow) return cur;
      cur = cur.parentElement;
    }
    return header;
  }

  function isHeaderSearchButton(btn, logoEl) {
    if (!btn || btn.nodeType !== 1) return false;
    if (btn.closest(`#${FINDER_ID}, .tw-fs-pill, .tw-fs-popup, #tw-auth-backdrop, #tw-portal-backdrop`)) return false;
    if (logoEl && (btn === logoEl || logoEl.contains(btn))) return false;
    if (btn.closest('nav.bottom-nav, .bottom-nav, .mobile-bottom-nav, [class*="bottom-nav"]')) return false;

    const meta = elMeta(btn);
    if (/(account|profile|user|login|signin|sign-in|auth|member|tai[\s_-]*khoan|tài[\s_-]*khoản|dang[\s_-]*nhap|đăng[\s_-]*nhập|login\.html|tw-user-bound|tw-auth-trigger|cookie|consent|\blang\b|\blanguage\b|ngon[\s_-]*ngu|ngôn[\s_-]*ngữ|\btheme\b|\bdark\b|\blight\b|\bhome\b|trang[\s_-]*chu|trang[\s_-]*chủ|dien[\s_-]*thoai|điện[\s_-]*thoại|tin[\s_-]*tuc|tin[\s_-]*tức|cart|giỏ|menu|hamburger|notif|bell|\bclose\b|\bđóng\b|\bclear\b|\bxóa\b|\bmic\b|voice)/i.test(meta)) {
      return false;
    }

    const txt = fold(btn.textContent || '');
    if (/(search|tim[\s_-]*kiem|tìm[\s_-]*kiếm|\btìm\b|magnif)/i.test(meta)) return true;
    if (/^(?:tim kiem|tim|search)$/.test(txt)) return true;

    const svg = btn.querySelector('svg');
    if (svg && txt.length <= 14) {
      const circles = svg.querySelectorAll('circle');
      const lines = svg.querySelectorAll('line');
      const paths = svg.querySelectorAll('path');
      if (circles.length === 1 && paths.length === 0 && lines.length >= 1) return true;
      if (circles.length === 1 && paths.length === 1) {
        const vb = (svg.getAttribute('viewBox') || '0 0 24 24').trim().split(/[\s,]+/).map(Number);
        const vbW = (vb.length === 4 && vb[2] > 0) ? vb[2] : 24;
        const rad = parseFloat(circles[0].getAttribute('r') || '0');
        if (rad > 0 && rad / vbW >= 0.24) return true;
      }
    }
    return false;
  }

  function findNativeSearchInput() {
    if (cachedNativeInput && cachedNativeInput.isConnected && cachedNativeInput.id !== INPUT_ID) {
      return cachedNativeInput;
    }
    const inputs = [...document.querySelectorAll('input')];
    for (const inp of inputs) {
      if (inp.id === INPUT_ID || inp.closest(`#${FINDER_ID}, #tw-portal-backdrop, #tw-auth-backdrop`)) continue;
      const type = String(inp.getAttribute('type') || 'text').toLowerCase();
      if (!['search', 'text', ''].includes(type)) continue;
      if (inp.disabled || inp.readOnly) continue;
      const hint = `${inp.id} ${inp.name} ${inp.className} ${inp.placeholder || ''} ${inp.getAttribute('aria-label') || ''}`.toLowerCase();
      if (type === 'search' || /tim\s*kiem|tìm|search|tra\s*cuu|tra\s*cứu/i.test(hint)) {
        cachedNativeInput = inp;
        return inp;
      }
    }
    return null;
  }

  function getHeaderPlaceholder() {
    const nat = findNativeSearchInput();
    if (window.innerWidth < 1024) return 'Tìm điện thoại...';
    if (nat && nat.placeholder && nat.placeholder.trim().length <= 36) {
      return nat.placeholder.trim();
    }
    return 'Tìm điện thoại, chip, tin tức...';
  }

  function updatePlaceholder() {
    if (inputEl) inputEl.placeholder = getHeaderPlaceholder();
  }

  function hideDesktopSearchButton(header, logoEl) {
    hiddenOrigBtn = null;
    header.querySelectorAll('button, a, [role="button"]').forEach((btn) => {
      if (isHeaderSearchButton(btn, logoEl)) {
        btn.classList.add('tw-hd-orig-search-btn');
        if (!hiddenOrigBtn) hiddenOrigBtn = btn;
      }
    });
  }

  function createFinderElement() {
    const wrap = document.createElement('div');
    wrap.id = FINDER_ID;
    wrap.className = 'tw-hd-finder';

    const pill = document.createElement('div');
    pill.className = 'tw-hd-finder-pill tw-fs-pill';

    const icon = document.createElement('span');
    icon.className = 'tw-fs-icon-left';
    icon.innerHTML = SEARCH_SVG;
    icon.addEventListener('mousedown', (e) => {
      e.preventDefault();
      if (inputEl) inputEl.focus();
    });

    const inp = document.createElement('input');
    inp.id = INPUT_ID;
    inp.type = 'search';
    inp.className = 'tw-hd-finder-input tw-fs-input';
    inp.placeholder = getHeaderPlaceholder();
    inp.setAttribute('aria-label', 'Tìm kiếm điện thoại, chip, tin tức');
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('spellcheck', 'false');
    inp.setAttribute('enterkeyhint', 'search');

    pill.appendChild(icon);
    pill.appendChild(inp);
    wrap.appendChild(pill);

    finderEl = wrap;
    inputEl = inp;
    bindBridgeEvents(inp);
    return wrap;
  }

  function findMatchingClickable(container, foldedQuery) {
    if (!container || !foldedQuery) return null;
    const nodes = [...container.querySelectorAll('a, button, li, [role="option"], [data-id], [data-slug]')];
    let partial = null;
    for (const el of nodes) {
      if (el.closest(`#${FINDER_ID}, .tw-fs-popup`)) continue;
      const t = fold(el.textContent || '');
      if (!t || t.length > 160) continue;
      if (t === foldedQuery) return el;
      if (!partial && (t.includes(foldedQuery) || (foldedQuery.length >= 5 && foldedQuery.includes(t) && t.length >= 4))) {
        partial = el;
      }
    }
    return partial;
  }

  function commitQueryToSite(rawQuery) {
    const q = String(rawQuery || '').trim();
    const fQ = fold(q);
    if (!fQ || isBridging) return;
    isBridging = true;
    try {
      const nat = findNativeSearchInput();
      if (nat) {
        try {
          nat.value = q;
          nat.dispatchEvent(new Event('input', { bubbles: true }));
          nat.dispatchEvent(new Event('change', { bubbles: true }));
        } catch {}

        // Đợi 45ms để bộ lọc gốc của web cập nhật danh sách kết quả rồi kích hoạt item khớp nhất
        setTimeout(() => {
          try {
            let scope = nat.parentElement;
            for (let d = 0; d < 5 && scope && scope.parentElement && !['BODY', 'HTML', 'MAIN'].includes(scope.parentElement.tagName); d++) {
              scope = scope.parentElement;
            }
            const hit = findMatchingClickable(scope, fQ) || findMatchingClickable(document.querySelector('#dien-thoai, main'), fQ);
            if (hit) {
              hit.click();
              return;
            }
            // Fallback cuối: nếu gõ từ khóa tự do (vd: "snapdragon", "tin tức"), gửi Enter vào input gốc
            const form = nat.closest('form');
            if (form) {
              form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
            } else {
              nat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
            }
            // Nếu trang có mục #dien-thoai và chưa có modal mở, chuyển tới #dien-thoai để hiển thị lọc
            if (!hit && document.getElementById('dien-thoai') && !/^#dien-thoai/i.test(window.location.hash || '')) {
              const cardHit = findMatchingClickable(document.getElementById('dien-thoai'), fQ);
              if (cardHit) {
                window.location.hash = '#dien-thoai';
                setTimeout(() => { try { cardHit.click(); } catch {} }, 180);
              }
            }
          } finally {
            isBridging = false;
          }
        }, 45);
      } else {
        const hit = findMatchingClickable(document.querySelector('#dien-thoai, main'), fQ);
        if (hit) hit.click();
        isBridging = false;
      }
    } catch {
      isBridging = false;
    }
  }

  function bindBridgeEvents(inp) {
    // Khi người dùng nhấn Enter trực tiếp hoặc chọn gợi ý từ .tw-fs-popup (triggerSearch phát Enter)
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = String(inp.value || '').trim();
        if (q.length >= 1) {
          commitQueryToSite(q);
        }
      }
    });
  }

  function computeGapLeft(headerRow) {
    const cs = getComputedStyle(headerRow);
    const colGap = parseFloat(cs.columnGap || cs.gap || '0') || 0;
    return Math.max(0, Math.round(12 - colGap));
  }

  function mountHeaderSearch() {
    headerEl = findSiteHeader();
    if (!headerEl) return false;

    const existing = document.getElementById(FINDER_ID);
    if (existing) {
      finderEl = existing;
      inputEl = document.getElementById(INPUT_ID);
      const logoCheck = findLogoElement(headerEl);
      hideDesktopSearchButton(headerEl, logoCheck);
      updatePlaceholder();
      return true;
    }

    const logoEl = findLogoElement(headerEl);
    if (!logoEl) return false;

    const headerRow = findHeaderRow(headerEl, logoEl);
    const rowCs = getComputedStyle(headerRow);
    const isGrid = rowCs.display === 'grid' || rowCs.display === 'inline-grid';

    headerEl.classList.add('tw-hd-has-finder');
    headerRow.classList.add('tw-hd-row-with-finder');
    logoEl.classList.add('tw-hd-logo-keep');

    const finder = createFinderElement();

    // Xác định slot trực tiếp chứa logo trong headerRow
    let logoSlot = logoEl;
    while (logoSlot.parentElement && logoSlot.parentElement !== headerRow) {
      logoSlot = logoSlot.parentElement;
    }

    if (logoSlot !== logoEl && !logoSlot.querySelector('nav') && logoSlot.querySelectorAll('button, a').length <= 3) {
      // Trường hợp header đã có sẵn wrapper trái (vd: .header-left chứa logo)
      logoSlot.classList.add('tw-hd-left-cluster');
      logoSlot.appendChild(finder);
    } else if (isGrid) {
      // Trường hợp header dùng CSS grid: gom logo + finder vào cùng 1 ô lưới trái để không vỡ cột
      const cluster = document.createElement('div');
      cluster.className = 'tw-hd-left-cluster';
      headerRow.insertBefore(cluster, logoEl);
      cluster.appendChild(logoEl);
      cluster.appendChild(finder);
    } else {
      // Trường hợp header flex đặt logo trực tiếp cạnh nav & actions
      finder.classList.add('tw-hd-finder-direct');
      finder.style.setProperty('margin-left', computeGapLeft(headerRow) + 'px', 'important');
      if (logoEl.nextSibling) headerRow.insertBefore(finder, logoEl.nextSibling);
      else headerRow.appendChild(finder);

      // Căn giữa nav nếu có <nav> nằm giữa [Logo + Finder] và khối tiện ích bên phải
      const navSib = [...headerRow.children].find((ch) => ch.tagName === 'NAV' && ch !== finder);
      if (navSib && navSib !== headerRow.lastElementChild) {
        navSib.classList.add('tw-hd-nav-center');
      }
    }

    hideDesktopSearchButton(headerEl, logoEl);

    // Đảm bảo js/frosted-search.js gắn gợi ý popup vào ô nhập mới ngay
    if (inputEl) {
      try { inputEl.dispatchEvent(new Event('focusin', { bubbles: true })); } catch {}
    }
    return true;
  }

  window.WebTTHeaderSearch = {
    status: () => ({
      mounted: Boolean(document.getElementById(FINDER_ID)),
      isDesktop: window.innerWidth >= 768,
      headerFound: Boolean(headerEl),
      hiddenOrigBtn: Boolean(hiddenOrigBtn),
      nativeInputFound: Boolean(findNativeSearchInput()),
      nativeInputId: cachedNativeInput ? (cachedNativeInput.id || '(no-id)') : null,
      rect: finderEl ? finderEl.getBoundingClientRect().toJSON() : null
    }),
    focus: () => {
      if (inputEl && window.innerWidth >= 768) {
        inputEl.focus();
        return 'focused';
      }
      return 'not-desktop-or-unmounted';
    }
  };

  function boot() {
    mountHeaderSearch();
    [200, 650, 1200].forEach((ms) => {
      setTimeout(() => {
        if (!document.getElementById(FINDER_ID)) mountHeaderSearch();
        else if (headerEl) hideDesktopSearchButton(headerEl, findLogoElement(headerEl));
      }, ms);
    });
    window.addEventListener('resize', () => {
      updatePlaceholder();
      if (finderEl && finderEl.classList.contains('tw-hd-finder-direct') && finderEl.parentElement) {
        finderEl.style.setProperty('margin-left', computeGapLeft(finderEl.parentElement) + 'px', 'important');
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();