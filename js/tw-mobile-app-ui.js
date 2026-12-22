/* ==========================================================================
   WEB-TT (Thanh Wind) — Mobile Minimalist UI, Bottom Nav Guard & Logo Spin
   - Mobile Browser (tw-is-mobile-web): ALWAYS hides bottom floating nav bar
   - Standalone PWA App (tw-is-standalone-app): KEEPS modern app bottom nav
   - Mobile Header (<= 900px): [Logo] left | [Search] [≡] right
   - Inside ≡ Drawer: [👤] placed right next to [×] close button + VN/EN/CN pills
   - Logo click: spins smoothly into Home icon while navigating to #trang-chu
   - Full VN / EN / CN translation hook via window.twI18n
   ========================================================================== */
(function initTwMobileAppUi() {
  if (window.__TW_MOBILE_APP_UI_V2_READY) return;
  window.__TW_MOBILE_APP_UI_V2_READY = true;

  var BRAND_ORDER = [
    'Apple', 'Samsung', 'Xiaomi', 'OPPO', 'vivo', 'Realme',
    'Honor', 'OnePlus', 'Google', 'ROG Phone', 'Motorola', 'Sony'
  ];

  var BRAND_SLUGS = {
    Apple: 'apple', Samsung: 'samsung', Xiaomi: 'xiaomi', OPPO: 'oppo',
    vivo: 'vivo', Realme: 'realme', Honor: 'honor', OnePlus: 'oneplus',
    Google: 'google', 'ROG Phone': 'rog-phone', Motorola: 'motorola', Sony: 'sony'
  };

  var BRAND_LOGOS = {
    Apple: 'assets/brands/apple-iphone.png',
    Samsung: 'assets/brands/samsung.png',
    Xiaomi: 'assets/brands/xiaomi.png',
    OPPO: 'assets/brands/oppo.png',
    vivo: 'assets/brands/vivo.png',
    Realme: 'assets/brands/realme.jpg',
    Honor: 'assets/brands/honor.png',
    OnePlus: 'assets/brands/one-plus.jpg',
    Google: 'assets/brands/google-pixel.webp',
    'ROG Phone': 'assets/brands/rogphone.jpg',
    Motorola: 'assets/brands/motorola.png',
    Sony: 'assets/brands/sony.webp'
  };

  var SVG_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.2" r="3.8"/><path d="M4.8 19.5c1.5-3.4 4.2-5 7.2-5s5.7 1.6 7.2 5"/></svg>';
  var SVG_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>';
  var SVG_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var SVG_CHEVRON = '<svg class="tw-mi-drawer-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  var SVG_HOME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9.5v9.5a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.5"/><path d="M9.5 20.5v-5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5.5"/></svg>';

  var drawerEl = null;
  var brands2026Set = {};
  var logoSpinBusy = false;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pack() {
    if (window.twI18n && typeof window.twI18n.getPack === 'function') {
      return window.twI18n.getPack();
    }
    return {
      home: 'Trang chủ', mobile: 'Di động', news: 'Tin tức',
      openMenu: 'Mở menu', closeMenu: 'Đóng menu', account: 'Đăng nhập / Tài khoản',
      langLabel: 'Ngôn ngữ', drawerAria: 'Menu điều hướng',
      brands2026: 'Hãng nổi bật 2026 & tất cả hãng', allMobileArrow: 'Xem tất cả Di động →',
      learnMore: 'Tìm hiểu thêm', pauseBanner: 'Tạm dừng chuyển banner', playBanner: 'Tiếp tục chuyển banner',
      accPolicy: 'Các chính sách', accAbout: 'Giới thiệu', accSupport: 'Hỗ trợ', accContact: 'Liên hệ với chúng tôi',
      policyFallback: 'Thanh Wind là trang thông tin tham khảo cấu hình và giá thị trường tại Việt Nam, không trực tiếp bán hàng.',
      aboutFallback: 'Thanh Wind (2022 - 2026) — cập nhật thông số, giá tham khảo và tin tức công nghệ di động.',
      contactFallback: 'Thông tin liên hệ được hiển thị trực tiếp ở chân trang website.',
      supportSearch: 'Tìm kiếm điện thoại nhanh', supportLogin: 'Đăng nhập / Tạo tài khoản',
      copyright: '© 2022 - 2026 Thanh Wind. Đã đăng ký bản quyền.'
    };
  }

  function isStandaloneMode() {
    try {
      if (window.matchMedia && (
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.matchMedia('(display-mode: minimal-ui)').matches
      )) return true;
      if (window.navigator && window.navigator.standalone === true) return true;
      if (document.referrer && document.referrer.indexOf('android-app://') === 0) return true;
    } catch (_) {}
    return false;
  }

  function syncAppModeClass() {
    var appMode = isStandaloneMode();
    document.documentElement.classList.toggle('tw-is-standalone-app', appMode);
    document.documentElement.classList.toggle('tw-is-mobile-web', !appMode);
  }

  // 1. Nhan dien & an triet de thanh dieu huong day khi o trinh duyet dien thoai (giu o PWA Standalone)
  function looksLikeBottomNavText(txt) {
    var t = String(txt || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0111/g, 'd');
    var hits = 0;
    if (/trang chu|\bhome\b|首页/.test(t)) hits++;
    if (/di dong|dien thoai|\bmobile\b|\bphones?\b|手机/.test(t)) hits++;
    if (/tin tuc|\bnews\b|资讯/.test(t)) hits++;
    if (/tim kiem|\bsearch\b|搜索/.test(t)) hits++;
    if (/\bmenu\b|菜单/.test(t)) hits++;
    return hits >= 2;
  }

  function findAndControlBottomNavs() {
    var appMode = isStandaloneMode();
    var isMobileWidth = window.innerWidth <= 900;
    var candidates = document.querySelectorAll(
      '[data-tw-app-bottom-nav="1"], nav, aside, div, section, [role="navigation"], ' +
      '[class*="bottom-nav" i], [class*="bottom_nav" i], [class*="bottom-bar" i], ' +
      '[class*="tab-bar" i], [class*="tabbar" i], [class*="dock" i], ' +
      '[id*="bottom-nav" i], [id*="bottomNav" i], [id*="mobile-nav" i], [id*="dock" i]'
    );

    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el || el.nodeType !== 1) continue;
      if (el.id === 'tw-mi-drawer' || el.id === 'tw-mi-search-overlay' || el.id === 'tw-mi-search-backdrop' || el.id === 'tw-auth-backdrop') continue;
      if (el.closest('header, footer, #tw-mi-drawer, #tw-mi-search-overlay, #tw-auth-backdrop, #filter-panel, #tw-banner-container, #tw-ax-megamenu')) continue;

      var matched = el.getAttribute('data-tw-app-bottom-nav') === '1';

      if (!matched) {
        var cs;
        try { cs = window.getComputedStyle(el); } catch (_) { continue; }
        if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
        var rect = el.getBoundingClientRect();
        if (rect.height < 40 || rect.height > 120) continue;
        if (rect.width < Math.min(window.innerWidth * 0.55, 250)) continue;
        var fromBottom = window.innerHeight - rect.bottom;
        if (fromBottom < -16 || fromBottom > 80) continue;
        var itemsCount = el.querySelectorAll('a, button').length;
        if (itemsCount >= 3 && (looksLikeBottomNavText(el.textContent) || /bottom|dock|tab/i.test((el.id || '') + ' ' + (el.className || '')))) {
          el.setAttribute('data-tw-app-bottom-nav', '1');
          matched = true;
        }
      }

      if (matched) {
        if (isMobileWidth && !appMode) {
          el.style.setProperty('display', 'none', 'important');
          el.style.setProperty('visibility', 'hidden', 'important');
          el.style.setProperty('opacity', '0', 'important');
          el.style.setProperty('pointer-events', 'none', 'important');
          el.setAttribute('aria-hidden', 'true');
        } else {
          el.style.removeProperty('display');
          el.style.removeProperty('visibility');
          el.style.removeProperty('opacity');
          el.style.removeProperty('pointer-events');
          el.removeAttribute('aria-hidden');
        }
      }
    }
  }

  // 2. An icon Hinh nguoi (👤) va nut Ngon ngu (VN/EN/CN) khoi header mobile (de trong menu ≡)
  function hideMobileHeaderExtras() {
    var header = document.querySelector('header');
    if (!header) return;
    var right = header.querySelector('.tw-ax-right') || header;
    var items = right.querySelectorAll('button, a, .tw-ax-lang-wrap');
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      if (el.closest('.tw-ax-left, .tw-ax-center')) continue;
      if (el.id === 'tw-ax-search-trigger' || el.id === 'tw-mi-drawer-trigger' || el.id === 'mobile-menu-toggle' || el.classList.contains('mobile-menu-toggle')) continue;
      var hint = ((el.id || '') + ' ' + (el.className || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || '')).toLowerCase();
      var txt = String(el.textContent || '').trim().toUpperCase();
      if (
        /(account|login|auth|user|lang|tai khoan|tài khoản|dang nhap|đăng nhập|ngon ngu|ngôn ngữ)/.test(hint) ||
        /^(VN|VI|EN|EVN|CN|ZH)$/.test(txt) ||
        el.classList.contains('tw-ax-lang-btn') ||
        el.classList.contains('tw-ax-lang-wrap')
      ) {
        el.classList.add('tw-mi-header-hide-mobile');
      }
    }
  }

  function ensureMobileHeaderIcons() {
    var right = document.querySelector('header.tw-ax-header .tw-ax-right');
    if (!right) return;
    var existingMenu = right.querySelector('#mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]');
    if (!existingMenu && !document.getElementById('tw-mi-drawer-trigger')) {
      var trig = document.createElement('button');
      trig.type = 'button';
      trig.id = 'tw-mi-drawer-trigger';
      trig.className = 'tw-ax-icon-btn';
      trig.setAttribute('aria-label', pack().openMenu);
      trig.innerHTML = SVG_MENU;
      right.appendChild(trig);
    }
    hideMobileHeaderExtras();
  }

  // 3. Hieu ung xoay tron Logo -> Icon Ngoi nha khi tro ve Trang chu
  function navigateHomeCleanly() {
    var isBrandPage = window.location.pathname.toLowerCase().indexOf('brand.html') !== -1;
    if (isBrandPage) {
      window.location.href = 'index.html#trang-chu';
      return;
    }
    var homeBtn = document.querySelector('header .tw-ax-center a[href*="#trang-chu"], header .tw-ax-center button[data-view="home"]');
    if (!homeBtn) {
      var navBtns = document.querySelectorAll('header .tw-ax-center a, header .tw-ax-center button');
      if (navBtns.length) homeBtn = navBtns[0];
    }
    if (homeBtn && typeof homeBtn.click === 'function') {
      try { homeBtn.click(); } catch (_) {}
    } else {
      window.location.hash = '#trang-chu';
    }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) { window.scrollTo(0, 0); }
  }

  function triggerLogoSpinToHome(host) {
    if (logoSpinBusy) return;
    closeDrawer();
    var searchOv = document.getElementById('tw-mi-search-overlay');
    if (searchOv && searchOv.classList.contains('is-open')) {
      var sClose = document.getElementById('tw-mi-search-close');
      if (sClose) sClose.click();
    }
    var mega = document.getElementById('tw-ax-megamenu');
    if (mega) mega.classList.remove('is-open');
    var megaBd = document.getElementById('tw-ax-mega-backdrop');
    if (megaBd) megaBd.classList.remove('is-open');

    var reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) {}
    if (reduced || !host) {
      navigateHomeCleanly();
      return;
    }

    logoSpinBusy = true;
    host.classList.remove('is-spinning-back', 'is-spin-reset');
    void host.offsetWidth;
    host.classList.add('is-spinning-to-home');

    var isBrandPage = window.location.pathname.toLowerCase().indexOf('brand.html') !== -1;
    if (isBrandPage) {
      setTimeout(function () {
        navigateHomeCleanly();
      }, 420);
      return;
    }

    setTimeout(function () {
      navigateHomeCleanly();
    }, 180);

    setTimeout(function () {
      host.classList.remove('is-spinning-to-home');
      host.classList.add('is-spinning-back');
    }, 680);

    setTimeout(function () {
      host.classList.add('is-spin-reset');
      host.classList.remove('is-spinning-back');
      void host.offsetWidth;
      host.classList.remove('is-spin-reset');
      logoSpinBusy = false;
    }, 1100);
  }

  function setupLogoSpinToHome() {
    var left = document.querySelector('header .tw-ax-left');
    if (!left) return;
    var imgs = left.querySelectorAll('img');
    var logoImg = null;
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute('src') || '';
      if (src && !/noel|giangsinh|santa|brands\//i.test(src)) { logoImg = imgs[i]; break; }
    }
    if (!logoImg || logoImg.dataset.twSpinReady === '1') return;
    logoImg.dataset.twSpinReady = '1';

    var rect = logoImg.getBoundingClientRect();
    var size = Math.round(Math.max(26, Math.min(36, rect.height || 30)));

    var host = document.createElement('span');
    host.className = 'tw-logo-spin-host';
    host.style.setProperty('--tw-logo-spin-size', size + 'px');

    var faceBrand = document.createElement('span');
    faceBrand.className = 'tw-logo-face-brand';

    var faceHome = document.createElement('span');
    faceHome.className = 'tw-logo-face-home';
    faceHome.setAttribute('aria-hidden', 'true');
    faceHome.innerHTML = SVG_HOME;

    var parent = logoImg.parentNode;
    parent.insertBefore(host, logoImg);
    faceBrand.appendChild(logoImg);
    host.appendChild(faceBrand);
    host.appendChild(faceHome);

    var clickTarget = host.closest('a, button') || host;
    clickTarget.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
      triggerLogoSpinToHome(host);
    }, true);
  }

  function getLogoSrc() {
    var imgs = document.querySelectorAll('header .tw-ax-left img, header img');
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute('src') || '';
      if (src && !/noel|giangsinh|santa|brands\//i.test(src)) return src;
    }
    return 'assets/images/logo.png';
  }

  function getUiLangBadge() {
    if (window.twI18n && typeof window.twI18n.getBadge === 'function') return window.twI18n.getBadge();
    var l = String(document.documentElement.lang || 'vi').toLowerCase();
    if (l.indexOf('zh') === 0) return 'CN';
    if (l.indexOf('en') === 0) return 'EN';
    return 'VN';
  }

  function normBrand(raw) {
    var b = String(raw || '').trim().toLowerCase();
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

  function triggerAccountLogin() {
    closeDrawer();
    setTimeout(function () {
      var acc = document.querySelector('#account-toggle, .account-toggle, [data-tw-auth-trigger]');
      if (acc && typeof acc.click === 'function') {
        acc.click();
        return;
      }
      var bd = document.getElementById('tw-auth-backdrop');
      if (bd) {
        bd.classList.add('is-open', 'open', 'show');
        bd.style.display = 'flex';
      }
    }, 30);
  }

  function triggerNavTarget(type) {
    closeDrawer();
    var targetHash = type === 'home' ? '#trang-chu' : (type === 'news' ? '#tin-tuc' : '#dien-thoai');
    var headerLink = document.querySelector('header .tw-ax-center a[href*="' + targetHash + '"], header .tw-ax-center button[data-view="' + type + '"]');
    if (headerLink && window.location.pathname.indexOf('brand.html') === -1 && typeof headerLink.click === 'function') {
      headerLink.click();
      return;
    }
    window.location.href = 'index.html' + targetHash;
  }

  function triggerBrandFilter(brand) {
    closeDrawer();
    var slug = BRAND_SLUGS[brand] || brand.toLowerCase();
    if (window.location.pathname.indexOf('brand.html') === -1) {
      var btn = document.querySelector('#brand-filters .brand-btn[data-brand="' + brand + '"]');
      if (btn) {
        triggerNavTarget('phones');
        setTimeout(function () {
          btn.click();
          var target = document.getElementById('dien-thoai') || document.getElementById('filter-panel') || btn;
          if (target && typeof target.scrollIntoView === 'function') target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
    }
    window.location.href = 'brand.html?brand=' + encodeURIComponent(slug);
  }

  function switchLanguage(code) {
    if (window.twI18n && typeof window.twI18n.switchLanguage === 'function') {
      window.twI18n.switchLanguage(code);
      setTimeout(syncDrawerLangPills, 120);
      return;
    }
    var langBtn = document.querySelector('#lang-toggle, .lang-toggle, [data-lang-toggle]');
    if (langBtn) langBtn.click();
    setTimeout(syncDrawerLangPills, 120);
  }

  function syncDrawerLangPills() {
    if (!drawerEl) return;
    var cur = getUiLangBadge();
    drawerEl.querySelectorAll('.tw-mi-lang-pill').forEach(function (pill) {
      pill.classList.toggle('is-active', pill.getAttribute('data-lang') === cur);
    });
  }

  function collectFooterLinks(matchRx) {
    var out = [];
    var seen = {};
    var footer = document.querySelector('footer');
    if (!footer) return out;
    footer.querySelectorAll('a[href], button').forEach(function (el) {
      var txt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!txt || txt.length > 56 || !matchRx.test(txt)) return;
      if (seen[txt]) return;
      seen[txt] = true;
      out.push({ label: txt, el: el, href: el.tagName === 'A' ? el.getAttribute('href') : '' });
    });
    return out.slice(0, 6);
  }

  function buildAccContent(container, items, fallbackI18nKey, fallbackText) {
    if (!items.length) {
      if (fallbackI18nKey) {
        var sp = document.createElement('span');
        sp.setAttribute('data-tw-i18n', fallbackI18nKey);
        sp.textContent = fallbackText;
        container.appendChild(sp);
      }
      return;
    }
    items.forEach(function (it) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tw-mi-acc-link';
      btn.textContent = it.label;
      btn.addEventListener('click', function () {
        closeDrawer();
        if (it.href && !/^#?$/.test(it.href) && !/^javascript:/i.test(it.href)) {
          window.location.href = it.href;
        } else if (it.el && typeof it.el.click === 'function') {
          it.el.click();
        }
      });
      container.appendChild(btn);
    });
  }

  function load2026BrandsForDrawer() {
    var grid = document.getElementById('tw-mi-drawer-brand-grid');
    if (!grid) return;

    function renderGrid() {
      grid.innerHTML = BRAND_ORDER.map(function (b) {
        var isNew = !!brands2026Set[b];
        var disp = b === 'Apple' ? 'iPhone' : b;
        var logo = BRAND_LOGOS[b];
        return '<button type="button" class="tw-mi-drawer-brand-chip' + (isNew ? ' is-new2026' : '') + '" data-brand="' + esc(b) + '">'
          + (logo ? '<img src="' + logo + '" alt="' + esc(disp) + '" loading="lazy" />' : '')
          + '<span>' + esc(disp) + '</span>'
          + '</button>';
      }).join('');
      grid.querySelectorAll('.tw-mi-drawer-brand-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          triggerBrandFilter(chip.getAttribute('data-brand'));
        });
      });
    }
    renderGrid();

    (async function () {
      var list = null;
      try {
        var sb = window.ThanhWindSupabase;
        if (sb && sb.isConfigured && sb.isConfigured() && sb.fetchPublishedProducts) {
          list = await sb.fetchPublishedProducts();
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
      if (Array.isArray(list)) {
        brands2026Set = {};
        list.forEach(function (p) {
          if (!p) return;
          var is26 = p.isNew2026 === true || Number(p.releaseYear) === 2026 || /^2026/.test(String(p.releaseDate || '')) || /2026/.test(String(p.badge || '')) || (p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026));
          if (is26) {
            var nb = normBrand(p.brand);
            if (nb) brands2026Set[nb] = true;
          }
        });
        renderGrid();
      }
    })();
  }

  function ensureDrawerDom() {
    if (drawerEl) return;
    var p = pack();

    drawerEl = document.createElement('aside');
    drawerEl.id = 'tw-mi-drawer';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-modal', 'true');
    drawerEl.setAttribute('aria-label', p.drawerAria);
    drawerEl.setAttribute('aria-hidden', 'true');

    drawerEl.innerHTML = ''
      + '<div class="tw-mi-drawer-top">'
      + '  <a href="index.html#trang-chu" class="tw-mi-drawer-logo" aria-label="Thanh Wind">'
      + '    <img id="tw-mi-drawer-logo-img" src="' + esc(getLogoSrc()) + '" alt="Thanh Wind" />'
      + '  </a>'
      + '  <div class="tw-mi-drawer-top-actions">'
      + '    <button type="button" id="tw-mi-drawer-user" class="tw-mi-drawer-icon-btn" data-tw-i18n-aria="account" aria-label="' + esc(p.account) + '">' + SVG_USER + '</button>'
      + '    <button type="button" id="tw-mi-drawer-close" class="tw-mi-drawer-icon-btn" data-tw-i18n-aria="closeMenu" aria-label="' + esc(p.closeMenu) + '">' + SVG_CLOSE + '</button>'
      + '  </div>'
      + '</div>'
      + '<div class="tw-mi-drawer-scroll">'
      + '  <div class="tw-mi-drawer-primary">'
      + '    <button type="button" class="tw-mi-drawer-row" data-tw-nav="home"><span data-tw-i18n="home">' + esc(p.home) + '</span>' + SVG_CHEVRON + '</button>'
      + '    <button type="button" class="tw-mi-drawer-row" id="tw-mi-drawer-mobile-toggle" aria-expanded="false" aria-controls="tw-mi-drawer-brands-panel"><span data-tw-i18n="mobile">' + esc(p.mobile) + '</span>' + SVG_CHEVRON + '</button>'
      + '    <div class="tw-mi-drawer-subpanel" id="tw-mi-drawer-brands-panel">'
      + '      <div class="tw-mi-drawer-sublabel" data-tw-i18n="brands2026">' + esc(p.brands2026) + '</div>'
      + '      <div class="tw-mi-drawer-brand-grid" id="tw-mi-drawer-brand-grid"></div>'
      + '      <button type="button" class="tw-mi-drawer-viewall" id="tw-mi-drawer-all-phones" data-tw-i18n="allMobileArrow">' + esc(p.allMobileArrow) + '</button>'
      + '    </div>'
      + '    <button type="button" class="tw-mi-drawer-row" data-tw-nav="news"><span data-tw-i18n="news">' + esc(p.news) + '</span>' + SVG_CHEVRON + '</button>'
      + '  </div>'
      + '  <div class="tw-mi-drawer-lang-row">'
      + '    <span class="tw-mi-drawer-lang-title" data-tw-i18n="langLabel">' + esc(p.langLabel) + '</span>'
      + '    <div class="tw-mi-drawer-lang-pills">'
      + '      <button type="button" class="tw-mi-lang-pill" data-lang="VN">VN</button>'
      + '      <button type="button" class="tw-mi-lang-pill" data-lang="EN">EN</button>'
      + '      <button type="button" class="tw-mi-lang-pill" data-lang="CN">CN</button>'
      + '    </div>'
      + '  </div>'
      + '  <hr class="tw-mi-drawer-divider" />'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span data-tw-i18n="accPolicy">' + esc(p.accPolicy) + '</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-policy"></div>'
      + '  </div>'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span data-tw-i18n="accAbout">' + esc(p.accAbout) + '</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-about"></div>'
      + '  </div>'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span data-tw-i18n="accSupport">' + esc(p.accSupport) + '</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-support"></div>'
      + '  </div>'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span data-tw-i18n="accContact">' + esc(p.accContact) + '</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-contact"></div>'
      + '  </div>'
      + '  <div class="tw-mi-drawer-copy" data-tw-i18n="copyright">' + esc(p.copyright) + '</div>'
      + '</div>';

    document.body.appendChild(drawerEl);

    document.getElementById('tw-mi-drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('tw-mi-drawer-user').addEventListener('click', triggerAccountLogin);
    document.getElementById('tw-mi-drawer-all-phones').addEventListener('click', function () {
      triggerNavTarget('phones');
    });

    drawerEl.querySelectorAll('[data-tw-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        triggerNavTarget(btn.getAttribute('data-tw-nav'));
      });
    });

    var mobToggle = document.getElementById('tw-mi-drawer-mobile-toggle');
    var mobPanel = document.getElementById('tw-mi-drawer-brands-panel');
    mobToggle.addEventListener('click', function () {
      var expanded = mobToggle.getAttribute('aria-expanded') === 'true';
      mobToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      mobPanel.classList.toggle('is-open', !expanded);
    });

    drawerEl.querySelectorAll('.tw-mi-lang-pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        switchLanguage(pill.getAttribute('data-lang'));
      });
    });

    drawerEl.querySelectorAll('.tw-mi-acc-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var body = btn.nextElementSibling;
        var plus = btn.querySelector('.tw-mi-acc-plus');
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (body) body.classList.toggle('is-open', !expanded);
        if (plus) plus.textContent = expanded ? '+' : '−';
      });
    });

    buildAccContent(
      document.getElementById('tw-mi-acc-policy'),
      collectFooterLinks(/(chính sách|bảo mật|điều khoản|cookie|pháp lý|policy|privacy|terms|政策|隐私)/i),
      'policyFallback', p.policyFallback
    );
    buildAccContent(
      document.getElementById('tw-mi-acc-about'),
      collectFooterLinks(/(giới thiệu|về chúng tôi|about|thanh wind|关于)/i),
      'aboutFallback', p.aboutFallback
    );
    var supBody = document.getElementById('tw-mi-acc-support');
    buildAccContent(
      supBody,
      collectFooterLinks(/(hỗ trợ|hướng dẫn|câu hỏi|faq|support|help|ứng dụng|pwa|帮助|支持)/i),
      '', ''
    );
    if (!supBody.children.length) {
      var sBtn = document.createElement('button');
      sBtn.type = 'button';
      sBtn.className = 'tw-mi-acc-link';
      sBtn.setAttribute('data-tw-i18n', 'supportSearch');
      sBtn.textContent = p.supportSearch;
      sBtn.addEventListener('click', function () {
        closeDrawer();
        var st = document.getElementById('tw-ax-search-trigger');
        if (st) st.click();
      });
      supBody.appendChild(sBtn);

      var aBtn = document.createElement('button');
      aBtn.type = 'button';
      aBtn.className = 'tw-mi-acc-link';
      aBtn.setAttribute('data-tw-i18n', 'supportLogin');
      aBtn.textContent = p.supportLogin;
      aBtn.addEventListener('click', triggerAccountLogin);
      supBody.appendChild(aBtn);
    }

    buildAccContent(
      document.getElementById('tw-mi-acc-contact'),
      collectFooterLinks(/(liên hệ|email|zalo|facebook|youtube|tiktok|github|contact|@|联系)/i),
      'contactFallback', p.contactFallback
    );

    load2026BrandsForDrawer();
    syncDrawerLangPills();
    if (window.twI18n && typeof window.twI18n.applyAll === 'function') {
      window.twI18n.applyAll();
    }
  }

  function openDrawer() {
    ensureDrawerDom();
    var logoImg = document.getElementById('tw-mi-drawer-logo-img');
    if (logoImg) logoImg.src = getLogoSrc();
    syncDrawerLangPills();
    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('tw-mi-drawer-open');
  }

  function closeDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('tw-mi-drawer-open');
  }

  function enhanceHeroBannerControls() {
    var container = document.getElementById('tw-banner-container');
    var dotsEl = document.getElementById('tw-banner-dots');
    if (!container) return;
    var p = pack();

    container.querySelectorAll('.tw-banner-slide').forEach(function (slide) {
      var content = slide.querySelector('.tw-banner-content');
      if (!content || content.querySelector('.tw-banner-cta')) return;
      var titleEl = content.querySelector('.tw-banner-title');
      var titleText = titleEl ? titleEl.textContent : '';
      var brand = /iphone/i.test(titleText) ? 'Apple'
        : /xiaomi/i.test(titleText) ? 'Xiaomi'
        : /vivo/i.test(titleText) ? 'vivo'
        : /honor/i.test(titleText) ? 'Honor'
        : /sony/i.test(titleText) ? 'Sony'
        : '';
      var cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'tw-banner-cta';
      cta.textContent = p.learnMore;
      cta.addEventListener('click', function (e) {
        e.stopPropagation();
        if (brand) triggerBrandFilter(brand);
        else triggerNavTarget('phones');
      });
      content.appendChild(cta);
    });

    if (dotsEl && !document.getElementById('tw-banner-pause-btn')) {
      var pauseBtn = document.createElement('button');
      pauseBtn.type = 'button';
      pauseBtn.id = 'tw-banner-pause-btn';
      pauseBtn.className = 'tw-banner-pause-btn';
      pauseBtn.setAttribute('aria-label', p.pauseBanner);
      pauseBtn.textContent = 'II';
      pauseBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isPaused = container.classList.toggle('is-tw-paused');
        pauseBtn.textContent = isPaused ? '▶' : 'II';
        pauseBtn.setAttribute('aria-label', isPaused ? pack().playBanner : pack().pauseBanner);
        try {
          container.dispatchEvent(new Event(isPaused ? 'mouseenter' : 'mouseleave'));
        } catch (_) {}
      });
      dotsEl.appendChild(pauseBtn);
    }
  }

  window.addEventListener('click', function (e) {
    if (window.innerWidth > 900) return;
    if (!e.target || typeof e.target.closest !== 'function') return;
    var trig = e.target.closest('#tw-mi-drawer-trigger, #mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]');
    if (!trig) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    if (drawerEl && drawerEl.classList.contains('is-open')) closeDrawer();
    else openDrawer();
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawerEl && drawerEl.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  window.addEventListener('tw:langchange', function () {
    syncDrawerLangPills();
  });

  function runPasses() {
    syncAppModeClass();
    ensureMobileHeaderIcons();
    hideMobileHeaderExtras();
    findAndControlBottomNavs();
    setupLogoSpinToHome();
    enhanceHeroBannerControls();
  }

  function init() {
    runPasses();
    setTimeout(runPasses, 220);
    setTimeout(runPasses, 750);
    setTimeout(findAndControlBottomNavs, 1500);

    // Bat ca thanh bottom nav duoc chen dong sau DOMContentLoaded (vd: liquid-glass.js)
    if (typeof MutationObserver === 'function' && document.body) {
      var timer = null;
      var mo = new MutationObserver(function () {
        if (timer) return;
        timer = setTimeout(function () {
          timer = null;
          findAndControlBottomNavs();
          hideMobileHeaderExtras();
          setupLogoSpinToHome();
        }, 120);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    try {
      if (window.matchMedia) {
        var mq = window.matchMedia('(display-mode: standalone)');
        if (typeof mq.addEventListener === 'function') {
          mq.addEventListener('change', function () {
            syncAppModeClass();
            findAndControlBottomNavs();
          });
        }
      }
    } catch (_) {}
    window.addEventListener('resize', function () {
      hideMobileHeaderExtras();
      findAndControlBottomNavs();
    }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();