/* WEB-TT (Thanh Wind) — Mobile Minimalist UI, Bottom Nav Guard & Logo Spin (Vietnamese-only) */
(function initTwMobileAppUi() {
  if (window.__TW_MOBILE_APP_UI_V3_READY) return;
  window.__TW_MOBILE_APP_UI_V3_READY = true;

  var BRAND_ORDER = [
    'Apple', 'Samsung', 'Xiaomi', 'OPPO', 'vivo', 'Realme',
    'Honor', 'OnePlus', 'Google', 'ROG Phone', 'Motorola', 'Sony', 'REDMAGIC', 'Huawei'
  ];
  var BRAND_SLUGS = {
    Apple: 'apple', Samsung: 'samsung', Xiaomi: 'xiaomi', OPPO: 'oppo',
    vivo: 'vivo', Realme: 'realme', Honor: 'honor', OnePlus: 'oneplus',
    Google: 'google', 'ROG Phone': 'rog-phone', Motorola: 'motorola', Sony: 'sony', REDMAGIC: 'redmagic', Huawei: 'huawei'
  };
  var BRAND_LOGOS = {
    Apple: 'assets/brands/apple-iphone.png', Samsung: 'assets/brands/samsung.png',
    Xiaomi: 'assets/brands/xiaomi.png', OPPO: 'assets/brands/oppo.png',
    vivo: 'assets/brands/vivo.png', Realme: 'assets/brands/realme.jpg',
    Honor: 'assets/brands/honor.png', OnePlus: 'assets/brands/one-plus.jpg',
    Google: 'assets/brands/google-pixel.webp', 'ROG Phone': 'assets/brands/rogphone.jpg',
    Motorola: 'assets/brands/motorola.png', Sony: 'assets/brands/sony.webp',
    REDMAGIC: 'assets/brands/redmagic.webp',
    Huawei: 'assets/brands/huawei.png'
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
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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

  function looksLikeBottomNavText(txt) {
    var t = String(txt || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0111/g, 'd');
    var hits = 0;
    if (/trang chu/.test(t)) hits++;
    if (/di dong|dien thoai/.test(t)) hits++;
    if (/tin tuc/.test(t)) hits++;
    if (/tim kiem/.test(t)) hits++;
    if (/\bmenu\b/.test(t)) hits++;
    return hits >= 2;
  }

  function findAndControlBottomNavs() {
    var appMode = isStandaloneMode();
    var isMobileWidth = window.innerWidth <= 900;
    var nodes = document.querySelectorAll(
      '[data-tw-app-bottom-nav="1"], nav, aside, div, section, [role="navigation"], ' +
      '[class*="bottom-nav" i], [class*="bottom-bar" i], [class*="tab-bar" i], [class*="dock" i], [id*="bottom-nav" i]'
    );
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.nodeType !== 1) continue;
      if (el.id === 'tw-mi-drawer' || el.id === 'tw-mi-search-overlay' || el.id === 'tw-mi-search-backdrop' || el.id === 'tw-auth-backdrop') continue;
      if (el.closest('header, footer, #tw-mi-drawer, #tw-mi-search-overlay, #tw-auth-backdrop, #filter-panel, #tw-banner-container, #tw-ax-megamenu, #product-detail-view')) continue;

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
        if (el.querySelectorAll('a, button').length >= 3 && (looksLikeBottomNavText(el.textContent) || /bottom|dock|tab/i.test((el.id || '') + ' ' + (el.className || '')))) {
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

  function hideMobileUserIcon() {
    var right = document.querySelector('header .tw-ax-right');
    if (!right) return;
    right.querySelectorAll('button, a').forEach(function (el) {
      if (el.id === 'tw-ax-search-trigger' || el.id === 'tw-mi-drawer-trigger' || el.id === 'mobile-menu-toggle' || el.classList.contains('mobile-menu-toggle')) return;
      var hint = ((el.id || '') + ' ' + (el.className || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || '')).toLowerCase();
      if (/(account|login|auth|user|tài khoản|đăng nhập)/.test(hint)) {
        el.classList.add('tw-mi-header-hide-mobile');
      }
    });
  }

  function ensureMobileMenuButton() {
    var right = document.querySelector('header.tw-ax-header .tw-ax-right');
    if (!right) return;
    if (!right.querySelector('#mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]') && !document.getElementById('tw-mi-drawer-trigger')) {
      var trig = document.createElement('button');
      trig.type = 'button';
      trig.id = 'tw-mi-drawer-trigger';
      trig.className = 'tw-ax-icon-btn';
      trig.setAttribute('aria-label', 'Mở menu');
      trig.innerHTML = SVG_MENU;
      right.appendChild(trig);
    }
    hideMobileUserIcon();
  }

  function navigateHomeCleanly() {
    if (window.location.pathname.toLowerCase().indexOf('brand.html') !== -1) {
      window.location.href = 'index.html#trang-chu';
      return;
    }
    var homeBtn = document.querySelector('header .tw-ax-center a[href*="#trang-chu"], header .tw-ax-center button[data-view="home"]') ||
      document.querySelector('header .tw-ax-center a, header .tw-ax-center button');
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
    var sClose = document.getElementById('tw-mi-search-close');
    var sOv = document.getElementById('tw-mi-search-overlay');
    if (sOv && sOv.classList.contains('is-open') && sClose) sClose.click();

    var reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) {}
    if (reduced || !host) { navigateHomeCleanly(); return; }

    logoSpinBusy = true;
    host.classList.remove('is-spinning-back', 'is-spin-reset');
    void host.offsetWidth;
    host.classList.add('is-spinning-to-home');

    if (window.location.pathname.toLowerCase().indexOf('brand.html') !== -1) {
      setTimeout(navigateHomeCleanly, 420);
      return;
    }
    setTimeout(navigateHomeCleanly, 180);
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

    var size = Math.round(Math.max(26, Math.min(36, logoImg.getBoundingClientRect().height || 30)));
    var host = document.createElement('span');
    host.className = 'tw-logo-spin-host';
    host.style.setProperty('--tw-logo-spin-size', size + 'px');
    var faceBrand = document.createElement('span');
    faceBrand.className = 'tw-logo-face-brand';
    var faceHome = document.createElement('span');
    faceHome.className = 'tw-logo-face-home';
    faceHome.setAttribute('aria-hidden', 'true');
    faceHome.innerHTML = SVG_HOME;

    logoImg.parentNode.insertBefore(host, logoImg);
    faceBrand.appendChild(logoImg);
    host.appendChild(faceBrand);
    host.appendChild(faceHome);

    var target = host.closest('a, button') || host;
    target.addEventListener('click', function (e) {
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
    if (b === 'redmagic' || b === 'red magic' || b === 'nubia redmagic' || b === 'nubia') return 'REDMAGIC';
    if (b === 'huawei' || b === 'mate' || b === 'pura') return 'Huawei';
    return '';
  }

  function triggerAccountLogin() {
    closeDrawer();
    setTimeout(function () {
      var acc = document.querySelector('#account-toggle, .account-toggle, [data-tw-auth-trigger]');
      if (acc && typeof acc.click === 'function') { acc.click(); return; }
      var bd = document.getElementById('tw-auth-backdrop');
      if (bd) { bd.classList.add('is-open', 'open', 'show'); bd.style.display = 'flex'; }
    }, 30);
  }

  function triggerNavTarget(type) {
    closeDrawer();
    var targetHash = type === 'home' ? '#trang-chu' : (type === 'news' ? '#tin-tuc' : '#dien-thoai');
    var headerLink = document.querySelector('header .tw-ax-center a[href*="' + targetHash + '"], header .tw-ax-center button[data-view="' + type + '"]');
    if (headerLink && window.location.pathname.indexOf('brand.html') === -1 && typeof headerLink.click === 'function') {
      headerLink.click(); return;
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
          if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
    }
    window.location.href = 'brand.html?brand=' + encodeURIComponent(slug);
  }

  function collectFooterLinks(rx) {
    var out = [], seen = {};
    var footer = document.querySelector('footer');
    if (!footer) return out;
    footer.querySelectorAll('a[href], button').forEach(function (el) {
      var txt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!txt || txt.length > 56 || !rx.test(txt) || seen[txt]) return;
      seen[txt] = true;
      out.push({ label: txt, el: el, href: el.tagName === 'A' ? el.getAttribute('href') : '' });
    });
    return out.slice(0, 6);
  }

  function buildAccContent(container, items, fallbackText) {
    if (!items.length) {
      if (fallbackText) {
        var sp = document.createElement('span');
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
        if (it.href && !/^#?$/.test(it.href) && !/^javascript:/i.test(it.href)) window.location.href = it.href;
        else if (it.el && typeof it.el.click === 'function') it.el.click();
      });
      container.appendChild(btn);
    });
  }

  function load2026BrandsForDrawer() {
    var grid = document.getElementById('tw-mi-drawer-brand-grid');
    if (!grid) return;
    function render() {
      grid.innerHTML = BRAND_ORDER.map(function (b) {
        var disp = b === 'Apple' ? 'iPhone' : b;
        var logo = BRAND_LOGOS[b];
        return '<button type="button" class="tw-mi-drawer-brand-chip' + (brands2026Set[b] ? ' is-new2026' : '') + '" data-brand="' + esc(b) + '">'
          + (logo ? '<img src="' + logo + '" alt="' + esc(disp) + '" loading="lazy" />' : '')
          + '<span>' + esc(disp) + '</span></button>';
      }).join('');
      grid.querySelectorAll('.tw-mi-drawer-brand-chip').forEach(function (chip) {
        chip.addEventListener('click', function () { triggerBrandFilter(chip.getAttribute('data-brand')); });
      });
    }
    render();
    (async function () {
      var list = null;
      try {
        var sb = window.ThanhWindSupabase;
        if (sb && sb.isConfigured && sb.isConfigured() && sb.fetchPublishedProducts) list = await sb.fetchPublishedProducts();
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
          var is26 = p && (p.isNew2026 === true || Number(p.releaseYear) === 2026 || /^2026/.test(String(p.releaseDate || '')) || /2026/.test(String(p.badge || '')) || (p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026)));
          if (is26) { var nb = normBrand(p.brand); if (nb) brands2026Set[nb] = true; }
        });
        render();
      }
    })();
  }

  function ensureDrawerDom() {
    if (drawerEl) return;
    drawerEl = document.createElement('aside');
    drawerEl.id = 'tw-mi-drawer';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-modal', 'true');
    drawerEl.setAttribute('aria-label', 'Menu điều hướng');
    drawerEl.setAttribute('aria-hidden', 'true');
    drawerEl.innerHTML = ''
      + '<div class="tw-mi-drawer-top">'
      + '  <a href="index.html#trang-chu" class="tw-mi-drawer-logo" aria-label="Thanh Wind">'
      + '    <img id="tw-mi-drawer-logo-img" src="' + esc(getLogoSrc()) + '" alt="Thanh Wind" />'
      + '  </a>'
      + '  <div class="tw-mi-drawer-top-actions">'
      + '    <button type="button" id="tw-mi-drawer-user" class="tw-mi-drawer-icon-btn" aria-label="Đăng nhập / Tài khoản">' + SVG_USER + '</button>'
      + '    <button type="button" id="tw-mi-drawer-close" class="tw-mi-drawer-icon-btn" aria-label="Đóng menu">' + SVG_CLOSE + '</button>'
      + '  </div>'
      + '</div>'
      + '<div class="tw-mi-drawer-scroll">'
      + '  <div class="tw-mi-drawer-primary">'
      + '    <button type="button" class="tw-mi-drawer-row" data-tw-nav="home"><span>Trang chủ</span>' + SVG_CHEVRON + '</button>'
      + '    <button type="button" class="tw-mi-drawer-row" id="tw-mi-drawer-mobile-toggle" aria-expanded="false" aria-controls="tw-mi-drawer-brands-panel"><span>Di động</span>' + SVG_CHEVRON + '</button>'
      + '    <div class="tw-mi-drawer-subpanel" id="tw-mi-drawer-brands-panel">'
      + '      <div class="tw-mi-drawer-sublabel">14 hãng điện thoại chính hãng &amp; xách tay</div>'
      + '      <div class="tw-mi-drawer-brand-grid" id="tw-mi-drawer-brand-grid"></div>'
      + '      <button type="button" class="tw-mi-drawer-viewall" id="tw-mi-drawer-all-phones">Xem tất cả Di động →</button>'
      + '    </div>'
      + '    <button type="button" class="tw-mi-drawer-row" id="tw-mi-drawer-compare-btn">'
      + '      <span class="tw-mi-drawer-row-lead"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#0071e3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg><span>So sánh điện thoại</span></span>'
      + '      <span class="tw-mi-drawer-row-trail"><span id="tw-mi-drawer-compare-badge" class="tw-mi-drawer-row-badge is-empty">0</span>' + SVG_CHEVRON + '</span>'
      + '    </button>'
      + '    <button type="button" class="tw-mi-drawer-row" data-tw-nav="news"><span>Tin tức</span>' + SVG_CHEVRON + '</button>'
      + '  </div>'
      + '  <hr class="tw-mi-drawer-divider" />'
      + '  <div class="tw-mi-acc-item"><button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Các chính sách</span><span class="tw-mi-acc-plus">+</span></button><div class="tw-mi-acc-body" id="tw-mi-acc-policy"></div></div>'
      + '  <div class="tw-mi-acc-item"><button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Giới thiệu</span><span class="tw-mi-acc-plus">+</span></button><div class="tw-mi-acc-body" id="tw-mi-acc-about"></div></div>'
      + '  <div class="tw-mi-acc-item"><button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Hỗ trợ</span><span class="tw-mi-acc-plus">+</span></button><div class="tw-mi-acc-body" id="tw-mi-acc-support"></div></div>'
      + '  <div class="tw-mi-acc-item"><button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Liên hệ với chúng tôi</span><span class="tw-mi-acc-plus">+</span></button><div class="tw-mi-acc-body" id="tw-mi-acc-contact"></div></div>'
      + '  <div class="tw-mi-drawer-copy">© 2022 - 2026 Thanh Wind. Đã đăng ký bản quyền.</div>'
      + '</div>';
    document.body.appendChild(drawerEl);

    document.getElementById('tw-mi-drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('tw-mi-drawer-user').addEventListener('click', triggerAccountLogin);
    document.getElementById('tw-mi-drawer-all-phones').addEventListener('click', function () { triggerNavTarget('phones'); });
    drawerEl.querySelectorAll('[data-tw-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () { triggerNavTarget(btn.getAttribute('data-tw-nav')); });
    });

    var mobToggle = document.getElementById('tw-mi-drawer-mobile-toggle');
    var mobPanel = document.getElementById('tw-mi-drawer-brands-panel');
    mobToggle.addEventListener('click', function () {
      if (window.ThanhWindCatalogCompare && typeof window.ThanhWindCatalogCompare.openCatalog === 'function') {
        window.ThanhWindCatalogCompare.openCatalog('catalog');
        return;
      }
      var expanded = mobToggle.getAttribute('aria-expanded') === 'true';
      mobToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      mobPanel.classList.toggle('is-open', !expanded);
    });

    var cmpBtn = document.getElementById('tw-mi-drawer-compare-btn');
    if (cmpBtn) {
      cmpBtn.addEventListener('click', function () {
        if (window.ThanhWindCatalogCompare && typeof window.ThanhWindCatalogCompare.openCatalog === 'function') {
          window.ThanhWindCatalogCompare.openCatalog('compare');
        } else {
          closeDrawer();
          window.location.hash = '#so-sanh';
        }
      });
    }

    drawerEl.querySelectorAll('.tw-mi-acc-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (btn.nextElementSibling) btn.nextElementSibling.classList.toggle('is-open', !expanded);
        var plus = btn.querySelector('.tw-mi-acc-plus');
        if (plus) plus.textContent = expanded ? '+' : '−';
      });
    });

    buildAccContent(document.getElementById('tw-mi-acc-policy'), collectFooterLinks(/(chính sách|bảo mật|điều khoản|cookie|pháp lý)/i), 'Thanh Wind là trang thông tin tham khảo cấu hình và giá thị trường tại Việt Nam, không trực tiếp bán hàng.');
    buildAccContent(document.getElementById('tw-mi-acc-about'), collectFooterLinks(/(giới thiệu|về chúng tôi|thanh wind)/i), 'Thanh Wind (2022 - 2026) — cập nhật thông số, giá tham khảo và tin tức công nghệ di động.');
    var supBody = document.getElementById('tw-mi-acc-support');
    buildAccContent(supBody, collectFooterLinks(/(hỗ trợ|hướng dẫn|câu hỏi|faq|ứng dụng|pwa)/i), '');
    if (!supBody.children.length) {
      var sBtn = document.createElement('button');
      sBtn.type = 'button'; sBtn.className = 'tw-mi-acc-link'; sBtn.textContent = 'Tìm kiếm điện thoại nhanh';
      sBtn.addEventListener('click', function () { closeDrawer(); var st = document.getElementById('tw-ax-search-trigger'); if (st) st.click(); });
      supBody.appendChild(sBtn);
      var aBtn = document.createElement('button');
      aBtn.type = 'button'; aBtn.className = 'tw-mi-acc-link'; aBtn.textContent = 'Đăng nhập / Tạo tài khoản';
      aBtn.addEventListener('click', triggerAccountLogin);
      supBody.appendChild(aBtn);
    }
    buildAccContent(document.getElementById('tw-mi-acc-contact'), collectFooterLinks(/(liên hệ|email|zalo|facebook|youtube|tiktok|github|@)/i), 'Thông tin liên hệ được hiển thị trực tiếp ở chân trang website.');
    load2026BrandsForDrawer();
  }

  function openDrawer() {
    ensureDrawerDom();
    var logoImg = document.getElementById('tw-mi-drawer-logo-img');
    if (logoImg) logoImg.src = getLogoSrc();
    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('tw-mi-drawer-open');
    document.body.classList.add('tw-mi-drawer-open');
    if (window.ThanhWindCatalogCompare && typeof window.ThanhWindCatalogCompare.syncBadges === 'function') {
      window.ThanhWindCatalogCompare.syncBadges();
    }
  }
  function closeDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('tw-mi-drawer-open');
    document.body.classList.remove('tw-mi-drawer-open');
  }

  function enhanceHeroBannerControls() {
    var container = document.getElementById('tw-banner-container');
    var dotsEl = document.getElementById('tw-banner-dots');
    if (!container) return;
    container.querySelectorAll('.tw-banner-slide').forEach(function (slide) {
      var content = slide.querySelector('.tw-banner-content');
      if (!content || content.querySelector('.tw-banner-cta')) return;
      var t = (content.querySelector('.tw-banner-title') || {}).textContent || '';
      var brand = /iphone/i.test(t) ? 'Apple' : /xiaomi/i.test(t) ? 'Xiaomi' : /vivo/i.test(t) ? 'vivo' : /honor/i.test(t) ? 'Honor' : /sony/i.test(t) ? 'Sony' : '';
      var cta = document.createElement('button');
      cta.type = 'button'; cta.className = 'tw-banner-cta'; cta.textContent = 'Tìm hiểu thêm';
      cta.addEventListener('click', function (e) { e.stopPropagation(); if (brand) triggerBrandFilter(brand); else triggerNavTarget('phones'); });
      content.appendChild(cta);
    });
    if (dotsEl && !document.getElementById('tw-banner-pause-btn')) {
      var pb = document.createElement('button');
      pb.type = 'button'; pb.id = 'tw-banner-pause-btn'; pb.className = 'tw-banner-pause-btn';
      pb.setAttribute('aria-label', 'Tạm dừng chuyển banner'); pb.textContent = 'II';
      pb.addEventListener('click', function (e) {
        e.stopPropagation();
        var isPaused = container.classList.toggle('is-tw-paused');
        pb.textContent = isPaused ? '▶' : 'II';
        pb.setAttribute('aria-label', isPaused ? 'Tiếp tục chuyển banner' : 'Tạm dừng chuyển banner');
        try { container.dispatchEvent(new Event(isPaused ? 'mouseenter' : 'mouseleave')); } catch (_) {}
      });
      dotsEl.appendChild(pb);
    }
  }

  window.addEventListener('click', function (e) {
    if (window.innerWidth > 900 || !e.target || !e.target.closest) return;
    var trig = e.target.closest('#tw-mi-drawer-trigger, #mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]');
    if (!trig) return;
    e.preventDefault(); e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (drawerEl && drawerEl.classList.contains('is-open')) closeDrawer(); else openDrawer();
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawerEl && drawerEl.classList.contains('is-open')) closeDrawer();
  });

  function runPasses() {
    syncAppModeClass();
    ensureMobileMenuButton();
    findAndControlBottomNavs();
    setupLogoSpinToHome();
    enhanceHeroBannerControls();
  }

  function init() {
    runPasses();
    setTimeout(runPasses, 220);
    setTimeout(runPasses, 800);
    if (typeof MutationObserver === 'function' && document.body) {
      var timer = null;
      var mo = new MutationObserver(function () {
        if (timer) return;
        timer = setTimeout(function () { timer = null; findAndControlBottomNavs(); hideMobileUserIcon(); setupLogoSpinToHome(); }, 120);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    try {
      if (window.matchMedia) {
        var mq = window.matchMedia('(display-mode: standalone)');
        if (mq.addEventListener) mq.addEventListener('change', function () { syncAppModeClass(); findAndControlBottomNavs(); });
      }
    } catch (_) {}
    window.addEventListener('resize', function () { hideMobileUserIcon(); findAndControlBottomNavs(); }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();