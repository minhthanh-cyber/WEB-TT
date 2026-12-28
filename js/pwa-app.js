(() => {
  'use strict';

  // Đổi 2 URL này khi bạn đóng gói thêm file .apk / .ipa hoặc đưa lên Store
  const ANDROID_APP_URL = 'https://techconghe.vercel.app/?install=android';
  const IOS_APP_URL = 'https://techconghe.vercel.app/?install=ios';
  const APP_NAME = "Thanh Wind";
  const APP_ICON = "./assets/icons/icon-192.png";

  const DISMISS_KEY = 'webtt_pwa_dismissed_v1';
  const INSTALLED_KEY = 'webtt_pwa_installed_v1';
  const SHARE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><path d="m7 8 5-5 5 5"></path><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"></path></svg>';
  const PLUS_BOX_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>';
  const DOTS_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="12" cy="19" r="2"></circle></svg>';

  let deferredPrompt = null;
  let popupEl = null;
  let modalEl = null;
  let showTimer = null;

  // Đăng ký service worker nếu chưa đăng ký
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.getRegistration('./sw.js').then((reg) => {
        if (!reg) {
          navigator.serviceWorker.register('./sw.js', { updateViaCache: "none" }).catch(() => {});
        }
      }).catch(() => {});
    });
  }

  // Bắt sớm sự kiện cài đặt gốc của Chrome/Edge trên Android
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    try { localStorage.setItem(INSTALLED_KEY, '1'); } catch {}
    hidePopup();
    closeGuideModal();
  });

  function isStandaloneApp() {
    try {
      return window.matchMedia('(display-mode: standalone)').matches ||
             window.matchMedia('(display-mode: fullscreen)').matches ||
             window.matchMedia('(display-mode: minimal-ui)').matches ||
             window.navigator.standalone === true ||
             document.referrer.startsWith('android-app://');
    } catch { return false; }
  }

  function isIOS() {
    const ua = navigator.userAgent || '';
    return /iphone|ipod|ipad/i.test(ua);
  }

  function isAndroid() {
    return /android/i.test(navigator.userAgent || '');
  }

  function isInAppBrowser() {
    const ua = navigator.userAgent || '';
    return /fbav|fban|zalo|tiktok|bytedance|instagram|line\/|messenger/i.test(ua);
  }

  // Kiểm tra chính xác thiết bị điện thoại (KHÔNG dựa vào IP vì IP không phân biệt PC vs phone)
  function isMobilePhone() {
    const ua = navigator.userAgent || '';
    const isPhoneUA = /android.*mobile|iphone|ipod|windows phone|blackberry|iemobile|opera mini/i.test(ua);
    const isUADataMobile = Boolean(navigator.userAgentData && navigator.userAgentData.mobile);
    const isCoarseNarrow = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches) &&
                           Math.min(window.screen.width || 9999, window.innerWidth || 9999) <= 767;
    return isPhoneUA || isUADataMobile || isCoarseNarrow;
  }

  function isHomePage() {
    const p = (window.location.pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
    const isRootPath = p === '/' || p === '/index.html' || p.endsWith('/index.html');
    if (!isRootPath) return false;
    const h = (window.location.hash || '').toLowerCase().trim();
    return h === '' || h === '#' || h === '#trang-chu' || h === '#home' || h === '#top';
  }

  function isDismissedOrInstalled() {
    try {
      return localStorage.getItem(DISMISS_KEY) === '1' || localStorage.getItem(INSTALLED_KEY) === '1';
    } catch { return false; }
  }

  function markDismissed() {
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch {}
  }

  function hasBlockingOverlay() {
    const selectors = ['#tw-auth-backdrop.open', '#tw-portal-backdrop.open', '#tw-auth-backdrop.active', '#tw-portal-backdrop.active'];
    return selectors.some((s) => {
      const el = document.querySelector(s);
      return el && getComputedStyle(el).display !== 'none';
    });
  }

  function ensurePopup() {
    if (popupEl) return popupEl;
    popupEl = document.createElement('div');
    popupEl.className = 'tw-pwa-popup';
    popupEl.setAttribute('role', 'dialog');
    popupEl.setAttribute('aria-label', 'Tải ứng dụng ' + APP_NAME);
    popupEl.innerHTML = `
      <button type="button" class="tw-pwa-popup-x" aria-label="Đóng thông báo">×</button>
      <div class="tw-pwa-popup-head">
        <img class="tw-pwa-popup-icon" src="${APP_ICON}" alt="${APP_NAME}" />
        <div>
          <p class="tw-pwa-popup-title">Tải ứng dụng ${APP_NAME}?</p>
          <p class="tw-pwa-popup-text">Cài lên màn hình chính để mở nhanh, mượt hơn và không vướng thanh trình duyệt.</p>
        </div>
      </div>
      <div class="tw-pwa-popup-actions">
        <button type="button" class="tw-pwa-btn-ghost" data-act="dismiss">Để sau</button>
        <button type="button" class="tw-pwa-btn-primary" data-act="install">Tải ứng dụng</button>
      </div>
    `;
    popupEl.querySelector('.tw-pwa-popup-x').addEventListener('click', () => {
      markDismissed();
      hidePopup();
    });
    popupEl.querySelector('[data-act="dismiss"]').addEventListener('click', () => {
      markDismissed();
      hidePopup();
    });
    popupEl.querySelector('[data-act="install"]').addEventListener('click', () => {
      hidePopup();
      handleInstallFlow(isIOS() ? 'ios' : 'android');
    });
    document.body.appendChild(popupEl);
    return popupEl;
  }

  function showPopup() {
    if (!isMobilePhone() || !isHomePage() || isStandaloneApp() || isDismissedOrInstalled()) return;
    if (hasBlockingOverlay()) {
      clearTimeout(showTimer);
      showTimer = setTimeout(showPopup, 3000);
      return;
    }
    ensurePopup().classList.add('open');
  }

  function hidePopup() {
    clearTimeout(showTimer);
    if (popupEl) popupEl.classList.remove('open');
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.className = 'tw-pwa-modal-backdrop';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.innerHTML = `<div class="tw-pwa-modal-card"></div>`;
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeGuideModal();
    });
    document.body.appendChild(modalEl);
    return modalEl;
  }

  function closeGuideModal() {
    if (modalEl) modalEl.classList.remove('open');
  }

  function openGuideModal(platform) {
    const isApple = platform === 'ios';
    const card = ensureModal().querySelector('.tw-pwa-modal-card');
    const inAppHint = isInAppBrowser()
      ? `<li class="tw-pwa-step"><span class="tw-pwa-step-num">!</span><span>Bạn đang mở bằng trình duyệt trong ứng dụng (Zalo/Facebook/TikTok). Hãy bấm nút menu để chọn <strong>Mở bằng ${isApple ? 'Safari' : 'Chrome'}</strong> trước nhé.</span></li>`
      : '';

    const stepsHtml = isApple
      ? `${inAppHint}
         <li class="tw-pwa-step"><span class="tw-pwa-step-num">1</span><span>Mở trang bằng <strong>Safari</strong>, sau đó nhấn biểu tượng <strong>Chia sẻ</strong> <span class="tw-pwa-step-icon">${SHARE_SVG}</span> ở cạnh dưới màn hình.</span></li>
         <li class="tw-pwa-step"><span class="tw-pwa-step-num">2</span><span>Cuộn xuống và chọn <strong>Thêm vào MH chính</strong> <span class="tw-pwa-step-icon">${PLUS_BOX_SVG}</span>.</span></li>
         <li class="tw-pwa-step"><span class="tw-pwa-step-num">3</span><span>Nhấn <strong>Thêm</strong> ở góc trên phải để đặt biểu tượng <strong>${APP_NAME}</strong> lên màn hình chính.</span></li>`
      : `${inAppHint}
         <li class="tw-pwa-step"><span class="tw-pwa-step-num">1</span><span>Mở trang bằng <strong>Google Chrome</strong>, nhấn biểu tượng <strong>Menu 3 chấm</strong> <span class="tw-pwa-step-icon">${DOTS_SVG}</span> ở góc trên phải.</span></li>
         <li class="tw-pwa-step"><span class="tw-pwa-step-num">2</span><span>Chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào màn hình chính</strong>.</span></li>
         <li class="tw-pwa-step"><span class="tw-pwa-step-num">3</span><span>Nhấn <strong>Cài đặt</strong> để hoàn tất. Ứng dụng sẽ mở toàn màn hình như app thật.</span></li>`;

    card.innerHTML = `
      <button type="button" class="tw-pwa-popup-x" data-close="1" aria-label="Đóng">×</button>
      <h3 class="tw-pwa-modal-title">Cài ${APP_NAME} cho ${isApple ? 'iOS' : 'Android'}</h3>
      <p class="tw-pwa-modal-sub">Chỉ mất 10 giây, miễn phí, không chiếm nhiều bộ nhớ và luôn tự cập nhật dữ liệu mới nhất.</p>
      <ul class="tw-pwa-steps">${stepsHtml}</ul>
      <div class="tw-pwa-modal-actions">
        ${(!isApple && deferredPrompt) ? `<button type="button" class="tw-pwa-btn-primary" data-native="1">Cài đặt ngay</button>` : ''}
        <button type="button" class="tw-pwa-btn-ghost" data-close="1">Đã hiểu</button>
      </div>
    `;
    card.querySelectorAll('[data-close="1"]').forEach((b) => b.addEventListener('click', closeGuideModal));
    const nativeBtn = card.querySelector('[data-native="1"]');
    if (nativeBtn) {
      nativeBtn.addEventListener('click', () => triggerNativeInstall());
    }
    ensureModal().classList.add('open');
  }

  async function triggerNativeInstall() {
    if (!deferredPrompt) return false;
    try {
      const promptEvent = deferredPrompt;
      deferredPrompt = null;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') {
        try { localStorage.setItem(INSTALLED_KEY, '1'); } catch {}
        closeGuideModal();
      } else {
        markDismissed();
      }
      return true;
    } catch { return false; }
  }

  async function handleInstallFlow(preferredPlatform) {
    if (preferredPlatform === 'ios') {
      openGuideModal('ios');
      return;
    }
    if (preferredPlatform === 'android' && deferredPrompt) {
      const used = await triggerNativeInstall();
      if (used) return;
    }
    openGuideModal(preferredPlatform || (isIOS() ? 'ios' : 'android'));
  }

  function bindFooterButtons() {
    document.querySelectorAll('[data-tw-install-btn]').forEach((btn) => {
      if (btn.dataset.twBound === '1') return;
      btn.dataset.twBound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const pf = btn.getAttribute('data-tw-install-btn');
        handleInstallFlow(pf === 'ios' ? 'ios' : 'android');
      });
    });
  }

  function scheduleHomepagePrompt() {
    clearTimeout(showTimer);
    if (!isMobilePhone() || !isHomePage() || isStandaloneApp() || isDismissedOrInstalled()) {
      hidePopup();
      return;
    }
    showTimer = setTimeout(showPopup, 2200);
  }

  function handleQueryInstall() {
    const params = new URLSearchParams(window.location.search);
    const req = (params.get('install') || '').toLowerCase();
    if (req !== 'android' && req !== 'ios') return false;
    params.delete('install');
    const cleanSearch = params.toString();
    const nextUrl = window.location.pathname + (cleanSearch ? '?' + cleanSearch : '') + window.location.hash;
    try { window.history.replaceState({}, document.title, nextUrl); } catch {}
    setTimeout(() => handleInstallFlow(req), 400);
    return true;
  }

  window.WebTTApp = {
    openAndroidGuide: () => handleInstallFlow('android'),
    openIOSGuide: () => openGuideModal('ios'),
    resetPrompt: () => {
      try {
        localStorage.removeItem(DISMISS_KEY);
        localStorage.removeItem(INSTALLED_KEY);
      } catch {}
      scheduleHomepagePrompt();
      return 'reset-done';
    },
    status: () => ({
      isMobilePhone: isMobilePhone(),
      isHomePage: isHomePage(),
      isStandalone: isStandaloneApp(),
      isDismissedOrInstalled: isDismissedOrInstalled(),
      hasNativePrompt: Boolean(deferredPrompt),
      isIOS: isIOS(),
      isAndroid: isAndroid(),
      androidQrUrl: ANDROID_APP_URL,
      iosQrUrl: IOS_APP_URL
    })
  };

  function boot() {
    bindFooterButtons();
    const openedFromQr = handleQueryInstall();
    if (!openedFromQr) {
      scheduleHomepagePrompt();
    }
    window.addEventListener('hashchange', scheduleHomepagePrompt);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeGuideModal();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();