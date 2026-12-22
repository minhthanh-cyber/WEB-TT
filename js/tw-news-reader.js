/* ==========================================================================
   WEB-TT (Thanh Wind) — News Reader Paper Switcher (Light / Sepia / Dark)
   - Tu gan lop .tw-news-reader / .tw-news-card / .tw-news-section neu khop
   - Chen thanh chon 3 che do giay doc trong khung doc bao va luu localStorage
   ========================================================================== */
(function initTwNewsReader() {
  if (window.__TW_NEWS_READER_READY) return;
  window.__TW_NEWS_READER_READY = true;

  var STORAGE_KEY = 'tw_news_reader_theme';
  var VALID_THEMES = { light: true, sepia: true, dark: true };
  var READER_SELECTORS = [
    '#news-modal .modal-content',
    '#news-modal .modal-box',
    '#news-detail-modal .modal-content',
    '#article-modal .modal-content',
    '#article-modal .modal-box',
    '.news-modal-content',
    '.news-reader',
    '.news-detail-content',
    '.article-reader',
    '.article-modal-content',
    '.article-detail',
    '.article-container',
    '[data-news-reader]'
  ].join(', ');

  function getSavedTheme() {
    try {
      var val = localStorage.getItem(STORAGE_KEY);
      if (val && VALID_THEMES[val]) return val;
    } catch (_) {}
    if (document.body && (document.body.classList.contains('dark-mode') || document.documentElement.getAttribute('data-theme') === 'dark')) {
      return 'dark';
    }
    return 'light';
  }

  function saveTheme(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (_) {}
  }

  function applyThemeToAll(theme) {
    var safe = VALID_THEMES[theme] ? theme : 'light';
    var readers = document.querySelectorAll('.tw-news-reader, ' + READER_SELECTORS);
    for (var i = 0; i < readers.length; i++) {
      readers[i].setAttribute('data-tw-read-theme', safe);
    }
    var chips = document.querySelectorAll('.tw-reader-chip');
    for (var j = 0; j < chips.length; j++) {
      var active = chips[j].getAttribute('data-theme') === safe;
      chips[j].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function buildToolbar(theme) {
    var bar = document.createElement('div');
    bar.className = 'tw-reader-toolbar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Chế độ nền đọc báo');

    var label = document.createElement('span');
    label.className = 'tw-reader-toolbar-label';
    label.textContent = 'Nền đọc';
    bar.appendChild(label);

    var options = [
      { id: 'light', text: 'Sáng' },
      { id: 'sepia', text: 'Giấy ấm' },
      { id: 'dark',  text: 'Đêm' }
    ];

    options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tw-reader-chip';
      btn.setAttribute('data-theme', opt.id);
      btn.setAttribute('aria-pressed', opt.id === theme ? 'true' : 'false');

      var sw = document.createElement('span');
      sw.className = 'tw-swatch';
      sw.setAttribute('aria-hidden', 'true');
      btn.appendChild(sw);

      var txt = document.createElement('span');
      txt.textContent = opt.text;
      btn.appendChild(txt);

      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        saveTheme(opt.id);
        applyThemeToAll(opt.id);
      });

      bar.appendChild(btn);
    });

    return bar;
  }

  function enhanceReader(el, theme) {
    if (!el || el.nodeType !== 1) return;
    if (el.id === 'mobile-menu-panel' || el.id === 'tw-auth-backdrop') return;
    el.classList.add('tw-news-reader');
    if (!el.getAttribute('data-tw-read-theme')) {
      el.setAttribute('data-tw-read-theme', theme);
    }
    if (!el.querySelector('.tw-reader-toolbar')) {
      var bodyTarget = el.querySelector('.modal-body, .news-detail-body, .article-body, .news-reader-body, article') || el;
      var bar = buildToolbar(theme);
      bodyTarget.insertBefore(bar, bodyTarget.firstChild);
    }
  }

  function enhanceAll() {
    var theme = getSavedTheme();
    var readers = document.querySelectorAll(READER_SELECTORS);
    for (var i = 0; i < readers.length; i++) {
      enhanceReader(readers[i], theme);
    }

    // Gan class nhe cho cac muc section tin tuc ro rang theo ID/class
    var sections = document.querySelectorAll('section[id*="news" i], section[id*="tin-tuc" i], section[class*="news" i], .news-section');
    for (var s = 0; s < sections.length; s++) {
      sections[s].classList.add('tw-news-section');
    }

    var cards = document.querySelectorAll('.news-card, .news-item, .article-card, .tin-tuc-card, [class*="news-card" i]');
    for (var c = 0; c < cards.length; c++) {
      cards[c].classList.add('tw-news-card');
    }

    applyThemeToAll(theme);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceAll);
  } else {
    enhanceAll();
  }

  if (typeof MutationObserver === 'function') {
    var debounceTimer = null;
    var mo = new MutationObserver(function (mutations) {
      var hasNewNode = false;
      for (var i = 0; i < mutations.length; i++) {
        if (mutations[i].addedNodes && mutations[i].addedNodes.length > 0) {
          hasNewNode = true;
          break;
        }
      }
      if (!hasNewNode) return;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(enhanceAll, 120);
    });
    if (document.body) {
      mo.observe(document.body, { childList: true, subtree: true });
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        mo.observe(document.body, { childList: true, subtree: true });
      });
    }
  }
})();
