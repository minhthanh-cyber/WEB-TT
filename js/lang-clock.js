(() => {
  'use strict';

  const LANG_KEY = 'thanhwind_lang_v1';
  const CONFIG = {
    vi: { label: 'VN', tz: 'Asia/Ho_Chi_Minh', fallbackTag: 'GMT+7', locale: 'vi-VN', htmlLang: 'vi' },
    en: { label: 'UK', tz: 'Europe/London', fallbackTag: 'GMT', locale: 'en-GB', htmlLang: 'en' },
    cn: { label: 'CN', tz: 'Asia/Shanghai', fallbackTag: 'GMT+8', locale: 'zh-CN', htmlLang: 'zh-CN' }
  };

  function normalizeLang(raw) {
    const v = String(raw || '').toLowerCase();
    if (v.startsWith('zh') || v === 'cn') return 'cn';
    if (v.startsWith('en') || v === 'uk') return 'en';
    return 'vi';
  }

  let currentLang = normalizeLang(localStorage.getItem(LANG_KEY) || document.documentElement.lang || 'vi');

  function getOffsetTag(tz, fallbackTag) {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, timeZoneName: 'shortOffset' }).formatToParts(new Date());
      const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value || '';
      if (/^GMT/i.test(tzPart)) return tzPart.toUpperCase();
      return fallbackTag;
    } catch {
      return fallbackTag;
    }
  }

  function formatClock(lang) {
    const cfg = CONFIG[lang] || CONFIG.vi;
    const offset = getOffsetTag(cfg.tz, cfg.fallbackTag);
    try {
      const timeStr = new Intl.DateTimeFormat(cfg.locale, {
        timeZone: cfg.tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      return `${cfg.label} · ${timeStr} (${offset})`;
    } catch {
      return `${cfg.label} · ${offset}`;
    }
  }

  function syncAppLanguage(lang) {
    document.documentElement.setAttribute('lang', CONFIG[lang].htmlLang);
    const targetCode = lang === 'cn' ? 'zh' : lang;
    const candidates = document.querySelectorAll('header button, header a, nav button, nav a, [role="banner"] button, [role="banner"] a');
    for (const el of candidates) {
      if (el.closest('.tw-lang-clock-wrap') || el.classList.contains('tw-legacy-lang-hidden')) continue;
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

  function findLegacyVnButton() {
    const all = [...document.querySelectorAll('header button, header a, nav button, nav a, [role="banner"] button, [role="banner"] a')];
    return all.find((el) => {
      if (el.closest('.tw-lang-clock-wrap')) return false;
      const t = el.textContent.trim().toUpperCase();
      return t === 'VN' || t === 'VI';
    }) || null;
  }

  function mountMergedPill() {
    const legacyBtn = findLegacyVnButton();
    if (legacyBtn) legacyBtn.classList.add('tw-legacy-lang-hidden');

    let wrap = document.querySelector('.tw-lang-clock-wrap');
    if (!wrap) {
      const parent = legacyBtn?.parentElement || document.querySelector('header, nav');
      if (!parent) return;

      wrap = document.createElement('div');
      wrap.className = 'tw-lang-clock-wrap';
      // Thứ tự đúng: [Đồng hồ bên trái] -> [VN | EN | CN]
      wrap.innerHTML = `
        <span class="tw-clock-pill" aria-live="polite"></span>
        <div class="tw-lang-pills" role="group" aria-label="Language">
          <button type="button" class="tw-lang-btn" data-tw-lang="vi">VN</button>
          <button type="button" class="tw-lang-btn" data-tw-lang="en">EN</button>
          <button type="button" class="tw-lang-btn" data-tw-lang="cn">CN</button>
        </div>
      `;

      wrap.querySelectorAll('.tw-lang-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          currentLang = normalizeLang(btn.dataset.twLang);
          updateUI(true);
        });
      });

      if (legacyBtn && legacyBtn.parentElement) {
        legacyBtn.insertAdjacentElement('afterend', wrap);
      } else {
        parent.appendChild(wrap);
      }
    }
    updateUI(false);
  }

  function init() {
    mountMergedPill();
    setTimeout(mountMergedPill, 300);
    setTimeout(mountMergedPill, 1200);
    setInterval(() => updateUI(false), 30000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();