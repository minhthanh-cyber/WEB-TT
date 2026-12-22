/* ==========================================================================
   WEB-TT (Thanh Wind) — Mobile Minimalist UI & Full-Screen Drawer Controller
   - Sets tw-is-standalone-app vs tw-is-mobile-web accurately
   - Reserves bottom tab bar for installed PWA app; hides it on mobile browser
   - Mobile header (<= 900px): Logo | Search + User (replaces cart) + ≡
   - Full-screen Xiaomi-style drawer with 2026 brands & "+" info accordions
   - Adds sleek "Tim hieu them" CTA + Pause/Play (||) toggle on hero banner
   ========================================================================== */
(function initTwMobileAppUi() {
  if (window.__TW_MOBILE_APP_UI_READY) return;
  window.__TW_MOBILE_APP_UI_READY = true;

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

  var drawerEl = null;
  var brands2026Set = {};

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  function tagBottomAppNavs() {
    if (window.innerWidth > 900) return;
    var nodes = document.querySelectorAll('nav, [role="navigation"], [class*="bottom-nav" i], [class*="tab-bar" i], [id*="bottom-nav" i]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.id === 'tw-mi-drawer' || el.id === 'tw-mi-search-overlay' || el.id === 'tw-auth-backdrop') continue;
      if (el.closest('header, footer, #tw-mi-drawer, #tw-mi-search-overlay, #tw-auth-backdrop, #filter-panel')) continue;
      var cs;
      try { cs = window.getComputedStyle(el); } catch (_) { continue; }
      if (cs.position !== 'fixed') continue;
      var rect = el.getBoundingClientRect();
      var fromBottom = window.innerHeight - rect.bottom;
      if (fromBottom >= -8 && fromBottom <= 28 && rect.height >= 40 && rect.height <= 112 && rect.width >= window.innerWidth * 0.65) {
        if (el.querySelectorAll('a, button').length >= 2) {
          el.setAttribute('data-tw-app-bottom-nav', '1');
        }
      }
    }
  }

  function getLogoSrc() {
    var imgs = document.querySelectorAll('header .tw-ax-left img, header a[href*="index"] img, header img');
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute('src') || '';
      if (src && !/noel|giangsinh|santa|brands\//i.test(src)) return src;
    }
    return 'assets/images/logo.png';
  }

  function getUiLangCode() {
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

  function switchLanguageTo(targetCode) {
    var langBtn = document.querySelector('#lang-toggle, .lang-toggle, [data-lang-toggle]');
    if (!langBtn) return;
    var tries = 0;
    function step() {
      if (getUiLangCode() === targetCode || tries >= 3) {
        syncDrawerLangPills();
        return;
      }
      tries++;
      langBtn.click();
      setTimeout(step, 90);
    }
    step();
  }

  function syncDrawerLangPills() {
    if (!drawerEl) return;
    var cur = getUiLangCode();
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

  function buildAccContent(container, items, fallbackHtml) {
    if (!items.length) {
      container.innerHTML = fallbackHtml;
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

    drawerEl = document.createElement('aside');
    drawerEl.id = 'tw-mi-drawer';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-modal', 'true');
    drawerEl.setAttribute('aria-label', 'Menu điều hướng');
    drawerEl.setAttribute('aria-hidden', 'true');

    drawerEl.innerHTML = ''
      + '<div class="tw-mi-drawer-top">'
      + '  <a href="index.html" class="tw-mi-drawer-logo" aria-label="Thanh Wind">'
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
      + '      <div class="tw-mi-drawer-sublabel">Hãng nổi bật 2026 &amp; tất cả hãng</div>'
      + '      <div class="tw-mi-drawer-brand-grid" id="tw-mi-drawer-brand-grid"></div>'
      + '      <button type="button" class="tw-mi-drawer-viewall" id="tw-mi-drawer-all-phones">Xem tất cả Di động →</button>'
      + '    </div>'
      + '    <button type="button" class="tw-mi-drawer-row" data-tw-nav="news"><span>Tin tức</span>' + SVG_CHEVRON + '</button>'
      + '  </div>'
      + '  <div class="tw-mi-drawer-lang-row">'
      + '    <span class="tw-mi-drawer-lang-title">Ngôn ngữ</span>'
      + '    <div class="tw-mi-drawer-lang-pills">'
      + '      <button type="button" class="tw-mi-lang-pill" data-lang="VN">VN</button>'
      + '      <button type="button" class="tw-mi-lang-pill" data-lang="EN">EN</button>'
      + '      <button type="button" class="tw-mi-lang-pill" data-lang="CN">CN</button>'
      + '    </div>'
      + '  </div>'
      + '  <hr class="tw-mi-drawer-divider" />'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Các chính sách</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-policy"></div>'
      + '  </div>'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Giới thiệu</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-about"></div>'
      + '  </div>'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Hỗ trợ</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-support"></div>'
      + '  </div>'
      + '  <div class="tw-mi-acc-item">'
      + '    <button type="button" class="tw-mi-acc-btn" aria-expanded="false"><span>Liên hệ với chúng tôi</span><span class="tw-mi-acc-plus">+</span></button>'
      + '    <div class="tw-mi-acc-body" id="tw-mi-acc-contact"></div>'
      + '  </div>'
      + '  <div class="tw-mi-drawer-copy">© 2022 - 2026 Thanh Wind. Đã đăng ký bản quyền.</div>'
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
        switchLanguageTo(pill.getAttribute('data-lang'));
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
      collectFooterLinks(/(chính sách|bảo mật|điều khoản|cookie|pháp lý|policy|privacy|terms)/i),
      '<span>Thanh Wind là trang thông tin tham khảo cấu hình và giá thị trường tại Việt Nam, không trực tiếp bán hàng.</span>'
    );
    buildAccContent(
      document.getElementById('tw-mi-acc-about'),
      collectFooterLinks(/(giới thiệu|về chúng tôi|about|thanh wind)/i),
      '<span>Thanh Wind (2022 - 2026) — cập nhật thông số, giá tham khảo và tin tức công nghệ di động.</span>'
    );
    var supportItems = collectFooterLinks(/(hỗ trợ|hướng dẫn|câu hỏi|faq|support|help|ứng dụng|pwa)/i);
    var supBody = document.getElementById('tw-mi-acc-support');
    buildAccContent(supBody, supportItems, '');
    if (!supBody.children.length) {
      var sBtn = document.createElement('button');
      sBtn.type = 'button';
      sBtn.className = 'tw-mi-acc-link';
      sBtn.textContent = 'Tìm kiếm điện thoại nhanh';
      sBtn.addEventListener('click', function () {
        closeDrawer();
        var st = document.getElementById('tw-ax-search-trigger');
        if (st) st.click();
      });
      supBody.appendChild(sBtn);
      var aBtn = document.createElement('button');
      aBtn.type = 'button';
      aBtn.className = 'tw-mi-acc-link';
      aBtn.textContent = 'Đăng nhập / Tạo tài khoản';
      aBtn.addEventListener('click', triggerAccountLogin);
      supBody.appendChild(aBtn);
    }

    buildAccContent(
      document.getElementById('tw-mi-acc-contact'),
      collectFooterLinks(/(liên hệ|email|zalo|facebook|youtube|tiktok|github|contact|@)/i),
      '<span>Thông tin liên hệ được hiển thị trực tiếp ở chân trang website.</span>'
    );

    load2026BrandsForDrawer();
    syncDrawerLangPills();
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

  function ensureMobileHeaderIcons() {
    var right = document.querySelector('header.tw-ax-header .tw-ax-right');
    if (!right) return;

    // Dam bao co icon Hinh nguoi ro rang (thay vi chu hay trong)
    var accBtn = right.querySelector('#account-toggle, .account-toggle, [data-tw-auth-trigger]');
    if (!accBtn && !document.getElementById('tw-mi-header-user-fallback')) {
      accBtn = document.createElement('button');
      accBtn.type = 'button';
      accBtn.id = 'tw-mi-header-user-fallback';
      accBtn.className = 'tw-ax-icon-btn';
      accBtn.setAttribute('aria-label', 'Đăng nhập / Tài khoản');
      accBtn.innerHTML = SVG_USER;
      accBtn.addEventListener('click', triggerAccountLogin);
      right.appendChild(accBtn);
    } else if (accBtn && !accBtn.querySelector('svg')) {
      accBtn.innerHTML = SVG_USER;
    }

    // Dam bao co nut menu 3 gach ben phai cung
    var existingMenu = right.querySelector('#mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]');
    if (!existingMenu && !document.getElementById('tw-mi-drawer-trigger')) {
      var trig = document.createElement('button');
      trig.type = 'button';
      trig.id = 'tw-mi-drawer-trigger';
      trig.className = 'tw-ax-icon-btn';
      trig.setAttribute('aria-label', 'Mở menu');
      trig.innerHTML = SVG_MENU;
      right.appendChild(trig);
    }
  }

  function enhanceHeroBannerControls() {
    var container = document.getElementById('tw-banner-container');
    var dotsEl = document.getElementById('tw-banner-dots');
    if (!container) return;

    // Them nut CTA "Tim hieu them" ben duoi tieu de slide (giong mi.com)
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
      cta.textContent = 'Tìm hiểu thêm';
      cta.addEventListener('click', function (e) {
        e.stopPropagation();
        if (brand) triggerBrandFilter(brand);
        else triggerNavTarget('phones');
      });
      content.appendChild(cta);
    });

    // Them nut Pause / Play (||) canh thanh gach ngang giong mi.com
    if (dotsEl && !document.getElementById('tw-banner-pause-btn')) {
      var pauseBtn = document.createElement('button');
      pauseBtn.type = 'button';
      pauseBtn.id = 'tw-banner-pause-btn';
      pauseBtn.className = 'tw-banner-pause-btn';
      pauseBtn.setAttribute('aria-label', 'Tạm dừng chuyển banner');
      pauseBtn.textContent = 'II';
      pauseBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isPaused = container.classList.toggle('is-tw-paused');
        pauseBtn.textContent = isPaused ? '▶' : 'II';
        pauseBtn.setAttribute('aria-label', isPaused ? 'Tiếp tục chuyển banner' : 'Tạm dừng chuyển banner');
        try {
          container.dispatchEvent(new Event(isPaused ? 'mouseenter' : 'mouseleave'));
        } catch (_) {}
      });
      dotsEl.appendChild(pauseBtn);
    }
  }

  // Bat su kien nut 3 gach o che do capture de luon mo menu kieu Xiaomi tren mobile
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

  function init() {
    syncAppModeClass();
    ensureMobileHeaderIcons();
    tagBottomAppNavs();
    enhanceHeroBannerControls();

    // Thu lai sau khi tw-apple-xiaomi.js & app.js render xong DOM dong
    setTimeout(function () {
      ensureMobileHeaderIcons();
      tagBottomAppNavs();
      enhanceHeroBannerControls();
    }, 350);
    setTimeout(tagBottomAppNavs, 1100);

    try {
      if (window.matchMedia) {
        var mq = window.matchMedia('(display-mode: standalone)');
        if (typeof mq.addEventListener === 'function') {
          mq.addEventListener('change', syncAppModeClass);
        }
      }
    } catch (_) {}
    window.addEventListener('resize', tagBottomAppNavs, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();