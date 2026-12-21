(() => {
  'use strict';

  const LANG_KEY = 'thanhwind_lang_v1';
  const CONFIG = {
    vi: { label: 'VN', tz: 'Asia/Ho_Chi_Minh', tag: 'GMT+7', locale: 'vi-VN', htmlLang: 'vi' },
    en: { label: 'EN', tz: 'America/New_York', tag: 'EST', locale: 'en-US', htmlLang: 'en' },
    cn: { label: 'CN', tz: 'Asia/Shanghai', tag: 'GMT+8', locale: 'zh-CN', htmlLang: 'zh-CN' }
  };

  function normalizeLang(raw) {
    const v = String(raw || '').toLowerCase();
    if (v.startsWith('zh') || v === 'cn') return 'cn';
    if (v.startsWith('en')) return 'en';
    return 'vi';
  }

  let currentLang = normalizeLang(localStorage.getItem(LANG_KEY) || document.documentElement.lang || 'vi');

  function formatClock(lang) {
    const cfg = CONFIG[lang] || CONFIG.vi;
    try {
      const timeStr = new Intl.DateTimeFormat(cfg.locale, {
        timeZone: cfg.tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: lang === 'en'
      }).format(new Date());
      return `${cfg.label} · ${timeStr} (${cfg.tag})`;
    } catch {
      return `${cfg.label} · ${cfg.tag}`;
    }
  }

  function syncAppLanguage(lang) {
    document.documentElement.setAttribute('lang', CONFIG[lang].htmlLang);
    // Kích hoạt nút ngôn ngữ sẵn có của WEB-TT nếu tồn tại (tránh đệ quy)
    const targetCode = lang === 'cn' ? 'zh' : lang;
    const candidates = document.querySelectorAll('[data-lang], [data-i18n-lang], button, a');
    for (const el of candidates) {
      if (el.closest('.tw-lang-clock-wrap')) continue;
      const dl = (el.getAttribute('data-lang') || el.getAttribute('data-i18n-lang') || '').toLowerCase();
      const txt = el.textContent.trim().toUpperCase();
      if (dl === targetCode || dl === lang || (txt.length <= 3 && (txt === targetCode.toUpperCase() || (lang === 'cn' && (txt === 'ZH' || txt === 'CN'))))) {
        if (typeof el.click === 'function') {
          el.dataset.twSilentLang = '1';
          el.click();
          delete el.dataset.twSilentLang;
          break;
        }
      }
    }
  }

  function updateUI(triggerApp = false) {
    localStorage.setItem(LANG_KEY, currentLang);
    document.querySelectorAll('.tw-lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.twLang === currentLang);
    });
    document.querySelectorAll('.tw-clock-pill').forEach((pill) => {
      pill.textContent = formatClock(currentLang);
    });
    if (triggerApp) syncAppLanguage(currentLang);
  }

  function findVnAnchor() {
    const all = [...document.querySelectorAll('header button, header a, nav button, nav a, [role="banner"] button, [role="banner"] a')];
    return all.find((el) => {
      if (el.closest('.tw-lang-clock-wrap')) return false;
      const t = el.textContent.trim().toUpperCase();
      return t === 'VN' || t === 'VI';
    }) || null;
  }

  function mountSwitcher() {
    if (document.querySelector('.tw-lang-clock-wrap')) {
      updateUI(false);
      return;
    }
    const anchor = findVnAnchor();
    const header = anchor?.parentElement || document.querySelector('header, nav');
    if (!header) return;

    const wrap = document.createElement('div');
    wrap.className = 'tw-lang-clock-wrap';
    wrap.innerHTML = `
      <div class="tw-lang-pills" role="group" aria-label="Language">
        <button type="button" class="tw-lang-btn" data-tw-lang="vi">VN</button>
        <button type="button" class="tw-lang-btn" data-tw-lang="en">EN</button>
        <button type="button" class="tw-lang-btn" data-tw-lang="cn">CN</button>
      </div>
      <span class="tw-clock-pill" aria-live="polite"></span>
    `;

    wrap.querySelectorAll('.tw-lang-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        currentLang = normalizeLang(btn.dataset.twLang);
        updateUI(true);
      });
    });

    if (anchor && anchor.parentElement) {
      anchor.insertAdjacentElement('afterend', wrap);
    } else {
      header.appendChild(wrap);
    }
    updateUI(false);
  }

  // Gỡ / chặn modal stub "Tính năng tài khoản đang được cập nhật" nếu app.js mở nhầm
  function guardAuthModal() {
    const observer = new MutationObserver(() => {
      const text = document.body?.innerText || '';
      if (!text.includes('Tính năng tài khoản đang được cập nhật')) return;
      const dialogs = [...document.querySelectorAll('[role="dialog"], .modal, .fixed')];
      for (const d of dialogs) {
        if (d.id === 'tw-auth-backdrop') continue;
        if (d.textContent && d.textContent.includes('Tính năng tài khoản đang được cập nhật')) {
          d.remove();
          if (window.ThanhWindAuth && typeof window.ThanhWindAuth.open === 'function') {
            window.ThanhWindAuth.open('login');
          }
        }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  function init() {
    guardAuthModal();
    mountSwitcher();
    setTimeout(mountSwitcher, 350);
    setTimeout(mountSwitcher, 1200);
    setInterval(() => updateUI(false), 30000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();