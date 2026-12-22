(() => {
  'use strict';

  const STATIC_COOKIE_SELECTORS = ["#webtt-cookie-modal",".cookie-banner",".cookie-banner-inner",".cookie-banner-copy",".cookie-banner-actions",".cookie-modal-backdrop",".cookie-modal-open",".cookie-modal",".cookie-modal-heading",".cookie-modal-description",".cookie-modal-actions"];
  const STATIC_PHONE_NOTICE_SELECTORS = [];

  const COOKIE_DONE_KEY = 'webtt_cookie_policy_seen_v1';
  const COOKIE_SESSION_KEY = 'webtt_cookie_home_shown_v1';
  const PHONE_NOTICE_KEY = 'webtt_phone_notice_seen_v1';

  const detectedCookieEls = new Set();
  const detectedLegacyPhoneEls = new Set();
  const prefetchedUrls = new Set();

  let cookieVisibleOnHome = false;
  let cookieForceOpen = false;
  let activeFirstPhoneNotice = false;
  let phoneNoticeTimer = null;
  let phoneRetryTimer = null;
  let observer = null;
  let obsTimer = null;
  let navLocked = false;
  let navUnlockTimer = null;
  let progressEl = null;
  let progressHideTimer = null;
  let phoneModalEl = null;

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
    return [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('role') || '',
      el.getAttribute('aria-label') || ''
    ].join(' ').toLowerCase();
  }

  function getNormPath(pathname) {
    const p = String(pathname || window.location.pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
    return p;
  }

  function isHomeRoute() {
    const p = getNormPath();
    const isRoot = p === '/' || p === '/index.html' || p.endsWith('/index.html');
    if (!isRoot) return false;
    const h = (window.location.hash || '').toLowerCase().trim();
    return h === '' || h === '#' || h === '#trang-chu' || h === '#home' || h === '#top';
  }

  function isPhonesRoute() {
    const p = getNormPath();
    const h = (window.location.hash || '').toLowerCase().trim();
    if (/^#dien-thoai(?:$|[/?#&=-])/i.test(h)) return true;
    if (/^#phones?(?:$|[/?#&=-])/i.test(h)) return true;
    if (/\/(?:dien-thoai|phones)(?:\/index\.html|\.html)?$/i.test(p)) return true;
    return false;
  }

  function isVisibleEl(el) {
    if (!el || !el.isConnected) return false;
    let cur = el;
    while (cur && cur.nodeType === 1 && cur !== document.documentElement) {
      const cs = getComputedStyle(cur);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') <= 0.04) {
        return false;
      }
      cur = cur.parentElement;
    }
    const r = el.getBoundingClientRect();
    return r.width > 40 && r.height > 20;
  }

  function hasExistingConsentKey() {
    try {
      if (localStorage.getItem(COOKIE_DONE_KEY) === '1') return true;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (k === COOKIE_DONE_KEY) continue;
        if (/cookie.*(?:consent|accept|agree|choice|pref|dismiss|status|done|saved|seen)|(?:consent|privacy).*(?:cookie|choice|accept|reject|saved|done)/i.test(k)) {
          const val = localStorage.getItem(k);
          if (val && val !== '0' && val !== 'false' && val !== 'null') return true;
        }
      }
    } catch {}
    return false;
  }

  function isCookieDonePermanent() {
    try {
      return localStorage.getItem(COOKIE_DONE_KEY) === '1' || hasExistingConsentKey();
    } catch { return false; }
  }

  function isCookieShownSession() {
    try { return sessionStorage.getItem(COOKIE_SESSION_KEY) === '1'; }
    catch { return false; }
  }

  function markCookieDonePermanent() {
    try {
      localStorage.setItem(COOKIE_DONE_KEY, '1');
      sessionStorage.setItem(COOKIE_SESSION_KEY, '1');
    } catch {}
    cookieForceOpen = false;
    document.documentElement.removeAttribute('data-tw-cookie-force');
    document.documentElement.setAttribute('data-tw-cookie-hide', '1');
    suppressCookieElements();
    unlockStuckScrollIfSafe();
    maybeDisconnectObserver();
  }

  function markCookieShownSession() {
    try { sessionStorage.setItem(COOKIE_SESSION_KEY, '1'); } catch {}
  }

  function isPhoneNoticeDone() {
    try { return localStorage.getItem(PHONE_NOTICE_KEY) === '1'; }
    catch { return false; }
  }

  function markPhoneNoticeSeen() {
    try { localStorage.setItem(PHONE_NOTICE_KEY, '1'); } catch {}
  }

  function isProtectedNotCookie(el) {
    if (!el || el.nodeType !== 1) return true;
    const tag = el.tagName.toUpperCase();
    if (['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'FOOTER'].includes(tag)) return true;
    if (el.id === 'tw-auth-backdrop' || el.id === 'tw-portal-backdrop' || el.id === 'tw-phone-notice-backdrop') return true;
    if (el.classList.contains('tw-fs-popup') || el.classList.contains('tw-pwa-popup') || el.classList.contains('tw-pwa-modal-backdrop')) return true;
    if (el.querySelector && el.querySelector('main, #dien-thoai, header, nav')) return true;
    return false;
  }

  function findCookieElements() {
    for (const sel of STATIC_COOKIE_SELECTORS) {
      try {
        document.querySelectorAll(sel).forEach((el) => {
          if (!isProtectedNotCookie(el)) detectedCookieEls.add(el);
        });
      } catch {}
    }

    // Dò bổ sung theo nội dung thực tế của banner chính sách cookie (Thanh Wind)
    const candidates = document.querySelectorAll('div, section, aside, dialog');
    for (const el of candidates) {
      if (detectedCookieEls.has(el) || isProtectedNotCookie(el)) continue;
      const meta = elMeta(el);
      const cs = getComputedStyle(el);
      const isFloating = cs.position === 'fixed' || cs.position === 'sticky' || cs.position === 'absolute' || el.getAttribute('role') === 'dialog';
      const isCookieNamed = /cookie[-_]?(?:banner|modal|popup|dialog|consent|box|card|bar|sheet|notice|panel)|consent[-_]?(?:banner|modal|popup|dialog|box|card|bar|sheet|panel)/i.test(meta);
      if (!isFloating && !isCookieNamed) continue;
      if (el.querySelectorAll('img').length > 10) continue;

      const txt = fold(el.textContent || '');
      if (txt.length < 30 || txt.length > 2600) continue;
      const matchesPolicy =
        txt.includes('ghi nho cai dat va tuy chon ca nhan') ||
        txt.includes('chinh sach thu thap va xu ly du lieu ca nhan') ||
        (txt.includes('dong y tat ca') && txt.includes('tu choi')) ||
        (isCookieNamed && (txt.includes('cookie') || txt.includes('tu choi') || txt.includes('dong y')));
      if (!matchesPolicy) continue;

      // Đảm bảo lấy node ngoài cùng của popup (không lấy wrapper con)
      let root = el;
      let p = el.parentElement;
      for (let d = 0; d < 2 && p && !isProtectedNotCookie(p); d++) {
        const pcs = getComputedStyle(p);
        const pMeta = elMeta(p);
        if ((pcs.position === 'fixed' || /cookie|consent/i.test(pMeta)) && p.textContent.length <= txt.length + 180) {
          root = p;
        }
        p = p.parentElement;
      }
      detectedCookieEls.add(root);
    }
  }

  function suppressCookieElements() {
    detectedCookieEls.forEach((el) => {
      if (el && el.isConnected) el.classList.add('tw-cookie-suppressed');
    });
  }

  function unsuppressCookieElements() {
    detectedCookieEls.forEach((el) => {
      if (el && el.isConnected) el.classList.remove('tw-cookie-suppressed');
    });
  }

  function isCookieActionControl(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName.toUpperCase();
    if (tag === 'INPUT' || tag === 'LABEL') return false;
    if (tag === 'A' && el.getAttribute('href') && !/^#?$/.test((el.getAttribute('href') || '').trim())) {
      return false; // Không coi link đọc chính sách là nút đóng
    }
    const meta = elMeta(el);
    const txt = fold(el.textContent || '');
    if (/(dong y|tu choi|chap nhan|xac nhan|luu lua chon|dong\b|da hieu|accept|reject|decline|dismiss|save|confirm|close)/.test(txt)) return true;
    if (/(accept|reject|decline|dismiss|close|dong|save)/.test(meta)) return true;
    if (/^[×✕✖xX]$/.test((el.textContent || '').trim())) return true;
    return false;
  }

  function syncCookiePolicy() {
    findCookieElements();
    const home = isHomeRoute();
    const done = isCookieDonePermanent();
    const shownSession = isCookieShownSession();

    if (cookieForceOpen) {
      document.documentElement.setAttribute('data-tw-cookie-force', '1');
      document.documentElement.removeAttribute('data-tw-cookie-hide');
      unsuppressCookieElements();
      return;
    }

    if (!home || done || shownSession) {
      // Nếu vừa rời trang chủ sau khi banner đã hiện -> đánh dấu đã xem trong phiên này
      if (!home && cookieVisibleOnHome) {
        markCookieShownSession();
      }
      document.documentElement.setAttribute('data-tw-cookie-hide', '1');
      suppressCookieElements();
      return;
    }

    // Lần đầu tiên ở Trang chủ: cho phép banner hiện bình thường
    document.documentElement.removeAttribute('data-tw-cookie-hide');
    unsuppressCookieElements();
    for (const el of detectedCookieEls) {
      if (isVisibleEl(el)) {
        cookieVisibleOnHome = true;
        break;
      }
    }
  }

  // === PHẦN 2: POPUP THAM KHẢO TRÊN TRANG ĐIỆN THOẠI (CHỈ 1 LẦN) ===
  function isOtherOverlayOpen() {
    const auth = document.querySelector('#tw-auth-backdrop.open, #tw-auth-backdrop.active, #tw-portal-backdrop.open, #tw-portal-backdrop.active');
    if (auth && isVisibleEl(auth)) return true;
    const searchPop = document.querySelector('.tw-fs-popup.open');
    if (searchPop) return true;
    const pwaPop = document.querySelector('.tw-pwa-popup.open, .tw-pwa-modal-backdrop.open');
    if (pwaPop) return true;
    return false;
  }

  function findLegacyPhoneNoticeElements() {
    for (const sel of STATIC_PHONE_NOTICE_SELECTORS) {
      try {
        document.querySelectorAll(sel).forEach((el) => {
          if (!isProtectedNotCookie(el) && !detectedCookieEls.has(el)) {
            detectedLegacyPhoneEls.add(el);
          }
        });
      } catch {}
    }

    const candidates = document.querySelectorAll('[role="dialog"], [aria-modal="true"], div, section');
    for (const el of candidates) {
      if (detectedLegacyPhoneEls.has(el) || detectedCookieEls.has(el) || isProtectedNotCookie(el)) continue;
      if (el.id === 'tw-phone-notice-backdrop' || el.closest('#tw-phone-notice-backdrop')) continue;
      const cs = getComputedStyle(el);
      const isModalLike = cs.position === 'fixed' || el.getAttribute('role') === 'dialog' || el.getAttribute('aria-modal') === 'true';
      if (!isModalLike) continue; // KHÔNG bắt dòng chữ giới thiệu tĩnh trong trang

      const txt = fold(el.textContent || '');
      if (txt.length < 20 || txt.length > 1200) continue;
      const isDisclaimer =
        txt.includes('khong danh de ban') ||
        txt.includes('khong ban hang') ||
        txt.includes('khong de ban') ||
        txt.includes('chi mang tinh tham khao') ||
        (txt.includes('tham khao') && (txt.includes('ban hang') || txt.includes('mua ban') || txt.includes('dat hang') || txt.includes('gia thi truong')));
      if (isDisclaimer) detectedLegacyPhoneEls.add(el);
    }
  }

  function getVisibleLegacyPhoneNotice() {
    findLegacyPhoneNoticeElements();
    for (const el of detectedLegacyPhoneEls) {
      if (isVisibleEl(el)) return el;
    }
    return null;
  }

  function suppressLegacyPhoneNotices() {
    detectedLegacyPhoneEls.forEach((el) => {
      if (el && el.isConnected) el.classList.add('tw-phone-notice-suppressed');
    });
  }

  function ensurePhoneNoticeModal() {
    if (phoneModalEl) return phoneModalEl;
    phoneModalEl = document.createElement('div');
    phoneModalEl.id = 'tw-phone-notice-backdrop';
    phoneModalEl.className = 'tw-phone-notice-backdrop';
    phoneModalEl.setAttribute('role', 'dialog');
    phoneModalEl.setAttribute('aria-modal', 'true');
    phoneModalEl.setAttribute('aria-label', 'Thông báo tham khảo sản phẩm');
    phoneModalEl.innerHTML = `
      <div class="tw-phone-notice-card">
        <button type="button" class="tw-phone-notice-x" data-tw-pn-close="1" aria-label="Đóng thông báo">×</button>
        <span class="tw-phone-notice-badge">Lưu ý</span>
        <h3 class="tw-phone-notice-title">Sản phẩm chỉ để xem tham khảo</h3>
        <p class="tw-phone-notice-text">Thông tin, thông số và mức giá trên trang Điện thoại chỉ dùng để xem tham khảo và cập nhật thị trường tại Việt Nam, không dành cho mục đích bán hàng hay đặt mua.</p>
        <button type="button" class="tw-phone-notice-btn" data-tw-pn-close="1">Đã hiểu</button>
      </div>
    `;
    phoneModalEl.addEventListener('click', (e) => {
      if (e.target === phoneModalEl || e.target.closest('[data-tw-pn-close="1"]')) {
        closePhoneNoticeModal();
      }
    });
    document.body.appendChild(phoneModalEl);
    return phoneModalEl;
  }

  function closePhoneNoticeModal() {
    activeFirstPhoneNotice = false;
    document.documentElement.removeAttribute('data-tw-phone-force');
    document.documentElement.setAttribute('data-tw-phone-notice-done', '1');
    if (phoneModalEl) phoneModalEl.classList.remove('open');
    suppressLegacyPhoneNotices();
    unlockStuckScrollIfSafe();
    maybeDisconnectObserver();
  }

  function openPhoneNoticeModal(force) {
    if (force) {
      document.documentElement.setAttribute('data-tw-phone-force', '1');
      document.documentElement.removeAttribute('data-tw-phone-notice-done');
    } else {
      activeFirstPhoneNotice = true;
      markPhoneNoticeSeen();
    }
    ensurePhoneNoticeModal().classList.add('open');
  }

  function schedulePhoneNoticeCheck() {
    clearTimeout(phoneNoticeTimer);
    clearTimeout(phoneRetryTimer);
    findLegacyPhoneNoticeElements();

    if (!isPhonesRoute()) {
      if (activeFirstPhoneNotice) {
        closePhoneNoticeModal();
      }
      return;
    }

    // Nếu đã xem trước đây rồi thì ẩn ngay mọi popup cũ bị lặp lại
    if (isPhoneNoticeDone() && !activeFirstPhoneNotice) {
      document.documentElement.setAttribute('data-tw-phone-notice-done', '1');
      suppressLegacyPhoneNotices();
      return;
    }

    if (activeFirstPhoneNotice) return;

    phoneNoticeTimer = setTimeout(() => {
      if (!isPhonesRoute() || isPhoneNoticeDone() || activeFirstPhoneNotice) return;
      if (isOtherOverlayOpen()) {
        phoneRetryTimer = setTimeout(schedulePhoneNoticeCheck, 1100);
        return;
      }

      const legacy = getVisibleLegacyPhoneNotice();
      if (legacy) {
        // Có popup cũ đang hiện: chỉ để nó hiện đúng 1 lần này rồi không lặp lại nữa
        activeFirstPhoneNotice = true;
        markPhoneNoticeSeen();
        return;
      }

      // Không thấy popup cũ tự mở -> hiện modal Frosted Glass 1 lần duy nhất
      openPhoneNoticeModal(false);
    }, 420);
  }

  // === PHẦN 3: ỔN ĐỊNH THANH ĐIỀU HƯỚNG DƯỚI & CHUYỂN TRANG MOBILE ===
  function ensureProgressBar() {
    if (progressEl) return progressEl;
    progressEl = document.createElement('div');
    progressEl.id = 'tw-nav-progress';
    progressEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressEl);
    return progressEl;
  }

  function startNavProgress() {
    clearTimeout(progressHideTimer);
    const bar = ensureProgressBar();
    bar.classList.remove('done');
    void bar.offsetWidth;
    bar.classList.add('active');
    progressHideTimer = setTimeout(finishNavProgress, 2600);
  }

  function finishNavProgress() {
    clearTimeout(progressHideTimer);
    if (!progressEl) return;
    progressEl.classList.remove('active');
    progressEl.classList.add('done');
    setTimeout(() => {
      if (progressEl) progressEl.classList.remove('done');
    }, 260);
  }

  function unlockStuckScrollIfSafe() {
    const hasOpenModal =
      (phoneModalEl && phoneModalEl.classList.contains('open')) ||
      document.querySelector('#tw-auth-backdrop.open, #tw-auth-backdrop.active, #tw-portal-backdrop.open, #tw-portal-backdrop.active, .tw-pwa-modal-backdrop.open');
    if (hasOpenModal) return;

    const bcs = getComputedStyle(document.body);
    if (bcs.overflow === 'hidden' || bcs.overflowY === 'hidden') {
      const anyDialog = [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')].some((d) => isVisibleEl(d));
      if (!anyDialog) {
        document.body.style.removeProperty('overflow');
        document.body.style.removeProperty('overflow-y');
        document.documentElement.style.removeProperty('overflow');
      }
    }
    if (bcs.pointerEvents === 'none') {
      document.body.style.removeProperty('pointer-events');
    }
  }

  function prefetchHref(href) {
    if (!href || prefetchedUrls.size >= 8) return;
    try {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (/logout|admin|portal|api\//i.test(url.pathname)) return;
      const key = url.origin + url.pathname;
      if (prefetchedUrls.has(key)) return;
      prefetchedUrls.add(key);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.as = 'document';
      link.href = key;
      document.head.appendChild(link);
    } catch {}
  }

  function isNavAreaElement(el) {
    if (!el || !el.closest) return false;
    return Boolean(el.closest('header, nav, .bottom-nav, .mobile-bottom-nav, [class*="bottom-nav"], [class*="tabbar"], [class*="tab-bar"], [role="navigation"], [role="tablist"]'));
  }

  function isSearchControl(el) {
    if (!el) return false;
    const hint = fold(`${elMeta(el)} ${el.textContent || ''}`);
    return /(^|\s)(search|tim kiem|tim)(\s|$)/.test(hint) && !/dien thoai|tin tuc|trang chu|menu/.test(hint);
  }

  function syncRouteState() {
    const home = isHomeRoute();
    const phones = isPhonesRoute();
    document.documentElement.setAttribute('data-tw-route', home ? 'home' : (phones ? 'phones' : 'other'));
    syncCookiePolicy();
    schedulePhoneNoticeCheck();
    unlockStuckScrollIfSafe();
    finishNavProgress();
  }

  function maybeDisconnectObserver() {
    if (observer && isCookieDonePermanent() && isPhoneNoticeDone() && !activeFirstPhoneNotice) {
      observer.disconnect();
      observer = null;
    }
  }

  function bindEvents() {
    // 1. Đóng banner chính sách cookie hoặc popup tham khảo cũ khi user bấm nút
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || target.nodeType !== 1) return;

      // Check click nút trong banner cookie
      const btn = target.closest('button, [role="button"], a');
      if (btn) {
        for (const cEl of detectedCookieEls) {
          if (cEl.contains(btn) && isCookieActionControl(btn)) {
            markCookieDonePermanent();
            break;
          }
        }
        // Check click nút đóng trong popup tham khảo cũ
        if (activeFirstPhoneNotice) {
          for (const pEl of detectedLegacyPhoneEls) {
            if (pEl.contains(btn) && isCookieActionControl(btn)) {
              closePhoneNoticeModal();
              break;
            }
          }
        }
      } else if (activeFirstPhoneNotice) {
        // Chạm nền tối bên ngoài popup tham khảo cũ
        for (const pEl of detectedLegacyPhoneEls) {
          if (target === pEl) {
            closePhoneNoticeModal();
            break;
          }
        }
      }

      // 2. Ổn định chuyển trang thanh điều hướng đáy / header: chặn reset trang & double-tap
      const anchor = target.closest('a[href]');
      if (!anchor || !isNavAreaElement(anchor) || isSearchControl(anchor)) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (/^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

      let dest;
      try { dest = new URL(rawHref, window.location.href); }
      catch { return; }
      if (dest.origin !== window.location.origin) return;

      const samePath = getNormPath(dest.pathname) === getNormPath(window.location.pathname) && dest.search === window.location.search;
      if (samePath) {
        e.preventDefault();
        const targetHash = dest.hash || '';
        const curHash = window.location.hash || '';
        if (targetHash === curHash) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (targetHash) {
          window.location.hash = targetHash;
        } else {
          const oldURL = window.location.href;
          try {
            history.pushState(null, '', dest.pathname + dest.search);
            window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: window.location.href }));
          } catch {
            window.location.hash = '';
          }
        }
        return;
      }

      // Chuyển sang file/thư mục HTML khác: khóa double-tap 450ms + bật thanh tiến trình
      if (navLocked) {
        e.preventDefault();
        return;
      }
      navLocked = true;
      clearTimeout(navUnlockTimer);
      navUnlockTimer = setTimeout(() => { navLocked = false; }, 1200);
      startNavProgress();
    }, true);

    // Prefetch trước các trang thư mục khác ngay khi người dùng vừa chạm tay vào nav
    document.addEventListener('pointerdown', (e) => {
      const anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (anchor && isNavAreaElement(anchor) && !isSearchControl(anchor)) {
        prefetchHref(anchor.getAttribute('href'));
      }
    }, { passive: true, capture: true });

    window.addEventListener('hashchange', syncRouteState);
    window.addEventListener('popstate', syncRouteState);
    window.addEventListener('pageshow', () => {
      navLocked = false;
      clearTimeout(navUnlockTimer);
      syncRouteState();
    });
    window.addEventListener('pagehide', () => {
      navLocked = false;
      finishNavProgress();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeFirstPhoneNotice) {
        closePhoneNoticeModal();
      }
    });
  }

  window.WebTTUX = {
    openPhoneNotice: () => openPhoneNoticeModal(true),
    openCookiePolicy: () => {
      cookieForceOpen = true;
      document.documentElement.setAttribute('data-tw-cookie-force', '1');
      document.documentElement.removeAttribute('data-tw-cookie-hide');
      findCookieElements();
      unsuppressCookieElements();
      return 'cookie-opened';
    },
    resetNotices: () => {
      try {
        localStorage.removeItem(COOKIE_DONE_KEY);
        sessionStorage.removeItem(COOKIE_SESSION_KEY);
        localStorage.removeItem(PHONE_NOTICE_KEY);
      } catch {}
      cookieVisibleOnHome = false;
      activeFirstPhoneNotice = false;
      cookieForceOpen = false;
      document.documentElement.removeAttribute('data-tw-cookie-hide');
      document.documentElement.removeAttribute('data-tw-cookie-force');
      document.documentElement.removeAttribute('data-tw-phone-notice-done');
      document.documentElement.removeAttribute('data-tw-phone-force');
      unsuppressCookieElements();
      detectedLegacyPhoneEls.forEach((el) => el.classList.remove('tw-phone-notice-suppressed'));
      syncRouteState();
      return 'notices-reset';
    },
    status: () => ({
      route: isHomeRoute() ? 'home' : (isPhonesRoute() ? 'phones' : 'other'),
      cookieDonePermanent: isCookieDonePermanent(),
      cookieShownSession: isCookieShownSession(),
      cookieHiddenAttr: document.documentElement.getAttribute('data-tw-cookie-hide'),
      cookieDetectedCount: detectedCookieEls.size,
      phoneNoticeDone: isPhoneNoticeDone(),
      phoneNoticeActiveNow: activeFirstPhoneNotice,
      legacyPhoneNoticeCount: detectedLegacyPhoneEls.size,
      observerActive: Boolean(observer),
      prefetchedCount: prefetchedUrls.size
    })
  };

  function boot() {
    syncRouteState();
    bindEvents();

    // Observer nhẹ (chỉ childList, KHÔNG theo dõi attributes) & tự tắt khi xong cả 2 notice
    if (!isCookieDonePermanent() || !isPhoneNoticeDone()) {
      observer = new MutationObserver((muts) => {
        if (!muts.some((m) => m.addedNodes && m.addedNodes.length > 0)) return;
        clearTimeout(obsTimer);
        obsTimer = setTimeout(() => {
          syncCookiePolicy();
          if (isPhonesRoute()) {
            if (isPhoneNoticeDone() && !activeFirstPhoneNotice) {
              findLegacyPhoneNoticeElements();
              suppressLegacyPhoneNotices();
            }
          }
          maybeDisconnectObserver();
        }, 240);
      });
      if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();