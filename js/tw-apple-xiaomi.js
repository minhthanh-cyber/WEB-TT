/* WEB-TT (Thanh Wind) — Apple & Xiaomi Header, 2026 Mega-Menu & 9-Banner 3s Carousel (Vietnamese-only) */
(function initTwAppleXiaomi() {
  if (window.__TW_AX_READY) return;
  window.__TW_AX_READY = true;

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
    Sony: 'assets/brands/sony.webp',
    REDMAGIC: 'assets/brands/redmagic.webp',
    Huawei: 'assets/brands/huawei.png'
  };
  var BANNERS = [
    {
      title: 'Vivo X300 Ultra (ZEISS 400mm)',
      href: '#dien-thoai/vivo-x300-ultra',
      pc: 'assets/images/banner/pc-vv-3.jpg',
      mob: 'assets/images/banner/mob-vv-3.jpg',
      bg: '#f4f4f4',
      theme: 'light',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center 68%'
    },
    {
      title: 'iPhone 18 Pro',
      href: '#dien-thoai/iphone-18-pro',
      pc: 'assets/images/banner/iphone-18-pro-pc.jpg',
      mob: 'assets/images/banner/iphone-18-pro-mob.jpg',
      bg: '#000000',
      theme: 'dark',
      pcFit: 'contain',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center center'
    },
    {
      title: 'Huawei Mate X8',
      href: '#dien-thoai/huawei-mate-x8',
      pc: 'assets/images/banner/mate-x8-pc.webp',
      pad: 'assets/images/banner/mate-x8-pad.webp',
      mob: 'assets/images/banner/mate-x8-mob.webp',
      bg: '#ffffff',
      theme: 'light',
      pcFit: 'contain',
      pcPos: 'center bottom',
      mobFit: 'cover',
      mobPos: 'center bottom'
    },
    {
      title: 'Huawei Pura X Max',
      href: '#dien-thoai/huawei-pura-x-max',
      pc: 'assets/images/banner/pura-x-max-pc-v1.webp',
      pad: 'assets/images/banner/pura-x-max-pad-v1.webp',
      mob: 'assets/images/banner/pura-x-max-mob-v1.webp',
      bg: '#efefef',
      theme: 'light',
      pcFit: 'contain',
      pcPos: 'center bottom',
      mobFit: 'cover',
      mobPos: 'center bottom'
    },
    {
      title: 'iPhone Duo',
      href: '#dien-thoai/iphone-duo',
      pc: 'assets/images/banner/iphone-duo-pc.jpg',
      mob: 'assets/images/banner/iphone-duo-mob.jpg',
      bg: '#f5f5f7',
      theme: 'light',
      pcFit: 'contain',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center center'
    },
    {
      title: 'OPPO Find X9 Ultra',
      href: '#dien-thoai/oppo-find-x9-ultra',
      pc: 'assets/images/banner/5120-1280-pc.jpg',
      mob: 'assets/images/banner/720-1060-mo (1).jpg',
      bg: '#1a242d',
      theme: 'dark',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center center'
    },
    {
      title: 'OPPO Find X10 Pro Max',
      href: '#dien-thoai/oppo-find-x10-pro-max',
      pc: 'assets/images/banner/2624-920.jpg',
      mob: 'assets/images/banner/656-900.jpg',
      bg: '#f5f5f5',
      theme: 'light',
      pcFit: 'cover',
      pcPos: '65% center',
      mobFit: 'cover',
      mobPos: 'center center'
    },
    {
      title: 'OPPO Find X9s',
      href: '#dien-thoai/oppo-find-x9s',
      pc: 'assets/images/banner/2624-920-white-tai-v1.jpg',
      mob: 'assets/images/banner/656-900-white-tai.jpg',
      bg: '#f7efe7',
      theme: 'light',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center center'
    },
    {
      title: 'Vivo S70 Series',
      href: '#dien-thoai/vivo-s70-5g',
      pc: 'assets/images/banner/pc-vv.jpg',
      mob: 'assets/images/banner/mob-vv.jpg',
      bg: '#f6f6f6',
      theme: 'light',
      pcFit: 'contain',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center 72%'
    },
    {
      title: 'OPPO Reno16 Series',
      href: '#dien-thoai/oppo-reno16-5g',
      pc: 'assets/images/banner/5120-1280.jpg',
      mob: 'assets/images/banner/720-1060.jpg',
      bg: '#c7dcff',
      theme: 'light',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center 78%'
    },
    {
      title: 'OPPO Reno16 Pro',
      href: '#dien-thoai/oppo-reno16-pro-5g',
      pc: 'assets/images/banner/5120-1280-pc-v1.jpg',
      mob: 'assets/images/banner/720-1060-mo.jpg',
      bg: '#f5f5f5',
      theme: 'light',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center 76%'
    },
    {
      title: 'OPPO A7 Pro 5G (12000mAh)',
      href: '#dien-thoai/oppo-a7-pro-5g',
      pc: 'assets/images/banner/pc-v3.jpg',
      mob: 'assets/images/banner/mob-v3.jpg',
      bg: '#f5f5f5',
      theme: 'light',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center 78%'
    },
    {
      title: 'Xiaomi 18 Pro',
      href: '#dien-thoai/xiaomi-18-pro',
      pc: 'assets/images/banner/pc-x-1.jpg',
      bg: '#f2f3f5',
      theme: 'light',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: '73% center',
      pcOnly: true
    },
    {
      title: 'Điện thoại Vivo chính hãng',
      href: '#dien-thoai',
      pc: 'assets/images/banner/pc-vv-2.jpg',
      mob: 'assets/images/banner/mob-vv-2.jpg',
      bg: '#08113b',
      theme: 'dark',
      pcFit: 'cover',
      pcPos: 'center center',
      mobFit: 'cover',
      mobPos: 'center center'
    }
  ];

  var SVG_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.2"/><path d="m20 20-3.5-3.5"/></svg>';
  var SVG_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.2" r="3.8"/><path d="M4.8 19.5c1.5-3.4 4.2-5 7.2-5s5.7 1.6 7.2 5"/></svg>';

  var productsCache = null;
  var loadingPromise = null;
  var megaCloseTimer = null;
  var activeMegaBrand = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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

  function isModel2026(p) {
    if (!p || typeof p !== 'object') return false;
    return p.isNew2026 === true ||
      Number(p.releaseYear) === 2026 ||
      /^2026/.test(String(p.releaseDate || '')) ||
      /2026/.test(String(p.badge || '')) ||
      !!(p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026));
  }

  function getMinPrice(p) {
    if (!p || !Array.isArray(p.variants)) return null;
    var best = null;
    for (var i = 0; i < p.variants.length; i++) {
      var pr = Number(p.variants[i] && p.variants[i].price);
      if (Number.isFinite(pr) && pr > 100000 && (best === null || pr < best)) best = pr;
    }
    return best;
  }

  function formatVnd(n) {
    return n ? Number(n).toLocaleString('vi-VN') + '₫' : '';
  }

  function loadCatalogOnce() {
    if (productsCache && productsCache.length) return Promise.resolve(productsCache);
    if (loadingPromise) return loadingPromise;
    loadingPromise = (async function () {
      var list = null;
      try {
        var sb = window.ThanhWindSupabase;
        if (sb && sb.isConfigured && sb.isConfigured() && sb.fetchPublishedProducts) {
          var sbRows = await sb.fetchPublishedProducts();
          if (Array.isArray(sbRows) && sbRows.length) list = sbRows;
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
      productsCache = Array.isArray(list) ? list : [];
      return productsCache;
    })();
    return loadingPromise;
  }

  function triggerBrandNavigation(brand) {
    var slug = BRAND_SLUGS[brand] || brand.toLowerCase();
    var filterBtn = document.querySelector('#brand-filters .brand-btn[data-brand="' + brand + '"]');
    if (filterBtn && window.location.pathname.indexOf('brand.html') === -1) {
      var mobileNavBtn = document.querySelector('[data-tw-ax-mobile-trigger]');
      if (mobileNavBtn && typeof mobileNavBtn.click === 'function') {
        try { mobileNavBtn.click(); } catch (_) {}
      }
      setTimeout(function () {
        filterBtn.click();
        var target = document.getElementById('dien-thoai') || document.getElementById('filter-panel') || filterBtn;
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    window.location.href = 'brand.html?brand=' + encodeURIComponent(slug);
  }

  function triggerProductOpen(product) {
    if (!product) return;
    var brand = normBrand(product.brand) || product.brand;
    var card = document.querySelector('[data-product-id="' + product.id + '"], [data-id="' + product.id + '"]');
    if (card && typeof card.click === 'function') { card.click(); return; }
    var slug = BRAND_SLUGS[brand] || 'apple';
    window.location.href = 'brand.html?brand=' + encodeURIComponent(slug) + '#' + encodeURIComponent(product.id || '');
  }

  function buildMegaMenuDom() {
    var backdrop = document.getElementById('tw-ax-mega-backdrop');
    var menu = document.getElementById('tw-ax-megamenu');
    if (menu && backdrop) return { backdrop: backdrop, menu: menu };

    backdrop = document.createElement('div');
    backdrop.id = 'tw-ax-mega-backdrop';
    backdrop.className = 'tw-ax-mega-backdrop';
    document.body.appendChild(backdrop);

    menu = document.createElement('div');
    menu.id = 'tw-ax-megamenu';
    menu.className = 'tw-ax-megamenu';
    menu.setAttribute('aria-hidden', 'true');
    menu.innerHTML = ''
      + '<div class="tw-ax-mega-inner">'
      + '  <div class="tw-ax-mega-sidebar">'
      + '    <div class="tw-ax-mega-side-title"><span>Di động</span><span class="tw-ax-mega-side-badge">2026</span></div>'
      + '    <div id="tw-ax-mega-brand-list"></div>'
      + '  </div>'
      + '  <div class="tw-ax-mega-main">'
      + '    <div id="tw-ax-mega-grid" class="tw-ax-mega-grid"></div>'
      + '    <div class="tw-ax-mega-footer">'
      + '      <div id="tw-ax-mega-all-brands" class="tw-ax-mega-all-brands"></div>'
      + '      <div class="tw-ax-mega-actions">'
      + '        <button type="button" id="tw-ax-mega-view-brand" class="tw-ax-mega-action-link">Xem hãng này →</button>'
      + '        <a href="index.html#dien-thoai" id="tw-ax-mega-view-all" class="tw-ax-mega-action-link">Tất cả Di động</a>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>';
    document.body.appendChild(menu);

    backdrop.addEventListener('click', closeMegaMenu);
    menu.addEventListener('mouseenter', function () {
      if (megaCloseTimer) { clearTimeout(megaCloseTimer); megaCloseTimer = null; }
    });
    menu.addEventListener('mouseleave', scheduleCloseMegaMenu);
    return { backdrop: backdrop, menu: menu };
  }

  function renderMegaBrandGrid(brand, groups2026, allProductsByBrand) {
    activeMegaBrand = brand;
    var grid = document.getElementById('tw-ax-mega-grid');
    var viewBrandBtn = document.getElementById('tw-ax-mega-view-brand');
    var brandListEl = document.getElementById('tw-ax-mega-brand-list');
    if (!grid) return;

    if (brandListEl) {
      brandListEl.querySelectorAll('.tw-ax-mega-brand-btn').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-brand') === brand);
      });
    }

    var models = (groups2026[brand] && groups2026[brand].length) ? groups2026[brand] : (allProductsByBrand[brand] || []);
    models = models.slice().sort(function (x, y) {
      var dy = String(y.releaseDate || '').localeCompare(String(x.releaseDate || ''));
      return dy !== 0 ? dy : (getMinPrice(y) || 0) - (getMinPrice(x) || 0);
    }).slice(0, 5);

    if (!models.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;padding:36px;text-align:center;color:#6e6e73;font-size:13.5px;">Đang cập nhật sản phẩm ' + esc(brand) + ' 2026.</div>';
    } else {
      grid.innerHTML = models.map(function (p) {
        var minP = getMinPrice(p);
        return '<button type="button" class="tw-ax-mega-card" data-pid="' + esc(p.id) + '">'
          + (isModel2026(p) ? '<span class="tw-ax-mega-new">Mới</span>' : '')
          + '  <div class="tw-ax-mega-img-wrap"><img src="' + encodeURI(String(p.image || '')) + '" alt="' + esc(p.name) + '" class="tw-ax-mega-img" loading="lazy" /></div>'
          + '  <span class="tw-ax-mega-name">' + esc(p.name) + '</span>'
          + (minP ? '<span class="tw-ax-mega-price">' + esc(formatVnd(minP)) + '</span>' : '')
          + '</button>';
      }).join('');
      grid.querySelectorAll('.tw-ax-mega-card').forEach(function (card, idx) {
        card.addEventListener('click', function () {
          closeMegaMenu();
          triggerProductOpen(models[idx]);
        });
      });
    }

    if (viewBrandBtn) {
      viewBrandBtn.textContent = 'Xem tất cả ' + (brand === 'Apple' ? 'iPhone' : brand) + ' →';
      viewBrandBtn.onclick = function () {
        closeMegaMenu();
        triggerBrandNavigation(brand);
      };
    }
  }

  function populateMegaMenuContent() {
    loadCatalogOnce().then(function (list) {
      var groups2026 = {};
      var allByBrand = {};
      BRAND_ORDER.forEach(function (b) { groups2026[b] = []; allByBrand[b] = []; });

      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        var b = normBrand(p && p.brand);
        if (!b || !allByBrand[b]) continue;
        allByBrand[b].push(p);
        if (isModel2026(p)) groups2026[b].push(p);
      }

      var brands2026 = BRAND_ORDER.filter(function (b) { return groups2026[b].length > 0; });
      if (!brands2026.length) brands2026 = BRAND_ORDER.filter(function (b) { return allByBrand[b].length > 0; });

      var listEl = document.getElementById('tw-ax-mega-brand-list');
      if (listEl) {
        listEl.innerHTML = brands2026.map(function (b) {
          var disp = b === 'Apple' ? 'iPhone' : b;
          var cnt = groups2026[b].length || allByBrand[b].length;
          return '<button type="button" class="tw-ax-mega-brand-btn" data-brand="' + esc(b) + '"><span>' + esc(disp) + '</span><span class="tw-ax-mega-brand-count">' + cnt + '</span></button>';
        }).join('');
        listEl.querySelectorAll('.tw-ax-mega-brand-btn').forEach(function (btn) {
          var br = btn.getAttribute('data-brand');
          btn.addEventListener('mouseenter', function () { renderMegaBrandGrid(br, groups2026, allByBrand); });
          btn.addEventListener('focus', function () { renderMegaBrandGrid(br, groups2026, allByBrand); });
          btn.addEventListener('click', function () { closeMegaMenu(); triggerBrandNavigation(br); });
        });
      }

      var allBrandsEl = document.getElementById('tw-ax-mega-all-brands');
      if (allBrandsEl) {
        allBrandsEl.innerHTML = BRAND_ORDER.map(function (b) {
          var disp = b === 'Apple' ? 'iPhone' : b;
          var logo = BRAND_LOGOS[b];
          return '<button type="button" class="tw-ax-brand-chip" data-brand="' + esc(b) + '" title="' + esc(disp) + '">'
            + (logo ? '<img src="' + logo + '" alt="' + esc(disp) + '" loading="lazy" />' : '')
            + '<span>' + esc(disp) + '</span></button>';
        }).join('');
        allBrandsEl.querySelectorAll('.tw-ax-brand-chip').forEach(function (chip) {
          chip.addEventListener('click', function () { closeMegaMenu(); triggerBrandNavigation(chip.getAttribute('data-brand')); });
        });
      }

      var viewAllLink = document.getElementById('tw-ax-mega-view-all');
      if (viewAllLink) viewAllLink.addEventListener('click', closeMegaMenu);

      var initialBrand = (activeMegaBrand && brands2026.indexOf(activeMegaBrand) !== -1) ? activeMegaBrand : brands2026[0];
      if (initialBrand) renderMegaBrandGrid(initialBrand, groups2026, allByBrand);
    });
  }

  function openMegaMenu() {
    /* Vô hiệu hóa mega-menu cũ để nhường cho js/desktop-di-dong-mega.js */
    return;
  }

  function closeMegaMenu() {
    if (megaCloseTimer) { clearTimeout(megaCloseTimer); megaCloseTimer = null; }
    var backdrop = document.getElementById('tw-ax-mega-backdrop');
    var menu = document.getElementById('tw-ax-megamenu');
    if (backdrop) backdrop.classList.remove('is-open');
    if (menu) { menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true'); }
    var trig = document.querySelector('[data-tw-ax-mobile-trigger]');
    if (trig) trig.classList.remove('is-mega-open');
  }

  function scheduleCloseMegaMenu() {
    if (megaCloseTimer) clearTimeout(megaCloseTimer);
    megaCloseTimer = setTimeout(closeMegaMenu, 220);
  }

  function setupHeader() {
    var header = document.querySelector('header');
    if (!header || header.dataset.twAxBuilt === '1') return;
    header.dataset.twAxBuilt = '1';
    header.classList.add('tw-ax-header');

    // Khoa cung tieng Viet & xoa khoa luu ngon ngu cu
    document.documentElement.lang = 'vi';
    try { localStorage.removeItem('tw_ui_lang'); } catch (_) {}

    var logoEl = header.querySelector('.brand-logo, .site-logo, a[href="#trang-chu"]:has(img), a[href="index.html"]:has(img)');
    if (!logoEl) {
      var imgs = header.querySelectorAll('img');
      for (var i = 0; i < imgs.length; i++) {
        var src = imgs[i].getAttribute('src') || '';
        if (!/brands\/|noel|giangsinh/i.test(src)) { logoEl = imgs[i].closest('a, button') || imgs[i]; break; }
      }
    }

    var allClickables = Array.prototype.slice.call(header.querySelectorAll('a, button'));
    var homeEl = null, phonesEl = null, newsEl = null, accountBtn = null;

    allClickables.forEach(function (el) {
      if (el === logoEl || (logoEl && logoEl.contains(el))) return;
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt && txt.length <= 26) {
        if (!homeEl && /^(trang\s*chủ|home|首页)$/i.test(txt)) homeEl = el;
        else if (!phonesEl && /^(điện\s*thoại|di\s*động|phones?|mobile|手机)$/i.test(txt)) phonesEl = el;
        else if (!newsEl && /^(tin\s*tức|news|资讯)$/i.test(txt)) newsEl = el;
      }
      var hint = ((el.id || '') + ' ' + (el.className || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.title || '')).toLowerCase();
      if (!accountBtn && /(account|login|auth|user|tài khoản|đăng nhập)/.test(hint)) accountBtn = el;
    });

    if (homeEl) homeEl.textContent = 'Trang chủ';
    if (newsEl) newsEl.textContent = 'Tin tức';
    if (phonesEl) {
      phonesEl.textContent = 'Di động';
      phonesEl.setAttribute('data-tw-ax-mobile-trigger', '1');
      /* Mega-menu "Di động" kiểu vivo trên desktop (>=1024px) đã chuyển sang js/desktop-di-dong-mega.js */
    }

    var mobileMenuBtn = header.querySelector('#mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]');

    var bar = document.createElement('div');
    bar.className = 'tw-ax-bar';

    var left = document.createElement('div');
    left.className = 'tw-ax-left';
    if (logoEl) left.appendChild(logoEl);

    var center = document.createElement('nav');
    center.className = 'tw-ax-center';
    center.setAttribute('aria-label', 'Điều hướng chính');
    if (homeEl) center.appendChild(homeEl);
    if (phonesEl) center.appendChild(phonesEl);
    if (newsEl) center.appendChild(newsEl);

    var right = document.createElement('div');
    right.className = 'tw-ax-right';

    var searchIconBtn = document.createElement('button');
    searchIconBtn.type = 'button';
    searchIconBtn.id = 'tw-ax-search-trigger';
    searchIconBtn.className = 'tw-ax-icon-btn';
    searchIconBtn.setAttribute('aria-label', 'Tìm kiếm');
    searchIconBtn.title = 'Tìm kiếm';
    searchIconBtn.innerHTML = SVG_SEARCH;
    right.appendChild(searchIconBtn);

    if (accountBtn) {
      accountBtn.classList.add('tw-ax-icon-btn');
      accountBtn.setAttribute('aria-label', 'Đăng nhập / Tài khoản');
      accountBtn.title = 'Đăng nhập / Tài khoản';
      if (!accountBtn.querySelector('svg')) accountBtn.innerHTML = SVG_USER;
      right.appendChild(accountBtn);
    }

    if (mobileMenuBtn) right.appendChild(mobileMenuBtn);

    Array.prototype.slice.call(header.children).forEach(function (ch) {
      if (ch !== bar) ch.classList.add('tw-ax-hidden-source');
    });

    bar.appendChild(left);
    bar.appendChild(center);
    bar.appendChild(right);
    header.insertBefore(bar, header.firstChild);

    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMegaMenu();
    });

    setTimeout(loadCatalogOnce, 600);
  }

  function syncHeaderHeight() {
    var header = document.querySelector('header');
    var h = header ? Math.round(header.getBoundingClientRect().height) : 0;
    if (!h || h < 32 || h > 160) h = window.innerWidth < 768 ? 52 : 64;
    document.documentElement.style.setProperty('--tw-header-h', h + 'px');
  }

  function setupBannerCarousel() {
    var slidesEl = document.getElementById('tw-banner-slides');
    var dotsEl = document.getElementById('tw-banner-dots');
    var container = document.getElementById('tw-banner-container');
    if (!slidesEl || !container || container.dataset.twAxBanner === '1') return;
    container.dataset.twAxBanner = '1';

    syncHeaderHeight();
    window.addEventListener('resize', syncHeaderHeight, { passive: true });
    if ('ResizeObserver' in window) {
      var hdr = document.querySelector('header');
      if (hdr) {
        try { new ResizeObserver(syncHeaderHeight).observe(hdr); } catch (_) {}
      }
    }

    var currentIndex = 0;
    var timerId = null;
    var cleanupTimerId = null;
    var enterDoneTimerId = null;
    var pausedByHover = false;
    var heroInView = true;
    var modalBlocking = false;
    var touchStartX = 0;
    var touchStartY = 0;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isTouchOrMobile = function () {
      if (window.innerWidth < 768) return true;
      return !!(window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches);
    };
    var AUTO_MS = 5000;
    var getTransMs = function () { return isTouchOrMobile() ? 800 : 1050; };

    function isAnyModalOpen() {
      return !!document.querySelector(
        '#tw-cc-sheet.is-open, #tw-cmp-sheet.is-open, #tw-mi-drawer.is-open, ' +
        '.tw-mi-search-overlay.is-open, #tw-auth-backdrop.is-open, #tw-zeiss-qr-modal.is-open, ' +
        '[role="dialog"].open'
      );
    }

    function canRunAuto() {
      return !reducedMotion && !pausedByHover && heroInView && !modalBlocking && !document.hidden && BANNERS.length >= 2;
    }

    function syncPauseState() {
      modalBlocking = isAnyModalOpen();
      var shouldPause = !canRunAuto();
      container.classList.toggle('is-tw-paused', shouldPause);
      if (shouldPause) stopAuto();
      else if (!timerId) startAuto();
    }

    function encSrc(path) {
      return encodeURI(String(path || ''));
    }

    /* Ẩn hoàn toàn điều khiển đè lên banner (giữ DOM tối thiểu cho tương thích) */
    var prevBtn = document.getElementById('tw-banner-prev');
    var nextBtn = document.getElementById('tw-banner-next');
    [dotsEl, prevBtn, nextBtn].forEach(function (ctrl) {
      if (!ctrl) return;
      ctrl.setAttribute('aria-hidden', 'true');
      ctrl.setAttribute('tabindex', '-1');
    });
    if (dotsEl) dotsEl.innerHTML = '';

    slidesEl.innerHTML = BANNERS.map(function (b, i) {
      var mobSource = b.mob
        ? '<source media="(max-width: 767px)" srcset="' + encSrc(b.mob) + '" />'
        : '';
      var padSource = b.pad
        ? '<source media="(min-width: 768px) and (max-width: 1023px)" srcset="' + encSrc(b.pad) + '" />'
        : '';
      var isFirst = i === 0;
      var styleVars = [
        'background-color:' + (b.bg || '#f5f5f7'),
        '--tw-pc-fit:' + (b.pcFit || 'cover'),
        '--tw-pc-pos:' + (b.pcPos || 'center center'),
        '--tw-mob-fit:' + (b.mobFit || 'cover'),
        '--tw-mob-pos:' + (b.mobPos || 'center center')
      ].join(';');
      return '<a class="tw-banner-slide ' + (isFirst ? 'is-active' : '') + (b.pcOnly ? ' is-pc-only' : '') + '" '
        + 'href="' + esc(b.href || '#dien-thoai') + '" '
        + 'data-index="' + i + '" '
        + 'data-theme="' + esc(b.theme || 'light') + '" '
        + 'aria-label="Xem ' + esc(b.title) + '" '
        + 'aria-hidden="' + (isFirst ? 'false' : 'true') + '" '
        + 'tabindex="' + (isFirst ? '0' : '-1') + '" '
        + 'style="' + styleVars + '">'
        + '<picture class="tw-banner-picture">'
        + mobSource
        + padSource
        + '<img src="' + encSrc(b.pc) + '" alt="' + esc(b.title) + '" class="tw-banner-img" '
        + 'decoding="async" '
        + 'loading="' + (isFirst ? 'eager' : 'lazy') + '" '
        + 'fetchpriority="' + (isFirst ? 'high' : 'auto') + '" />'
        + '</picture>'
        + '</a>';
    }).join('');

    function syncThemeControls(idx) {
      var item = BANNERS[idx];
      var isDark = item && item.theme === 'dark';
      container.classList.toggle('is-dark-slide', isDark);
      container.classList.toggle('is-light-slide', !isDark);
    }

    function preloadNextSlide(idx) {
      var slides = slidesEl.querySelectorAll('.tw-banner-slide');
      if (slides.length < 2) return;
      var nextSlide = slides[(idx + 1) % slides.length];
      if (!nextSlide) return;
      var img = nextSlide.querySelector('img');
      if (!img) return;
      if (img.getAttribute('loading') !== 'eager') {
        img.setAttribute('loading', 'eager');
      }
      if (typeof img.decode === 'function') {
        try {
          var p = img.decode();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (_) {}
      }
    }

    function readCurrentScale(slide) {
      if (!slide || !window.getComputedStyle) return '1.045';
      var pic = slide.querySelector('.tw-banner-picture');
      if (!pic) return '1.045';
      var tr = window.getComputedStyle(pic).transform;
      if (tr && tr.indexOf('matrix(') === 0) {
        var vals = tr.slice(7, -1).split(',');
        var a = parseFloat(vals[0]);
        if (isFinite(a) && a >= 0.99 && a <= 1.2) return a.toFixed(4);
      }
      return '1.045';
    }

    function clearTransitionTimers() {
      if (cleanupTimerId) { clearTimeout(cleanupTimerId); cleanupTimerId = null; }
      if (enterDoneTimerId) { clearTimeout(enterDoneTimerId); enterDoneTimerId = null; }
    }

    function cleanupInactiveSlides(activeIdx) {
      var slides = slidesEl.querySelectorAll('.tw-banner-slide');
      slides.forEach(function (s, i) {
        if (i !== activeIdx) {
          s.classList.remove('is-active', 'is-entering', 'is-exiting');
          s.style.removeProperty('--tw-exit-scale');
          s.style.removeProperty('--tw-hero-hold-ms');
          s.setAttribute('aria-hidden', 'true');
          s.setAttribute('tabindex', '-1');
        }
      });
    }

    function showSlide(nextIdx) {
      var slides = slidesEl.querySelectorAll('.tw-banner-slide');
      if (!slides.length) return;
      var targetIdx = (nextIdx + slides.length) % slides.length;
      if (targetIdx === currentIndex) return;

      clearTransitionTimers();

      var prevSlide = slides[currentIndex];
      var nextSlide = slides[targetIdx];
      currentIndex = targetIdx;

      if (reducedMotion) {
        cleanupInactiveSlides(currentIndex);
        nextSlide.classList.remove('is-entering', 'is-exiting');
        nextSlide.classList.add('is-active');
        nextSlide.setAttribute('aria-hidden', 'false');
        nextSlide.setAttribute('tabindex', '0');
        syncThemeControls(currentIndex);
        preloadNextSlide(currentIndex);
        return;
      }

      /* Dọn ngay mọi slide thừa khác để chỉ 2 slide giao nhau dùng filter/will-change */
      slides.forEach(function (s, i) {
        if (i !== currentIndex && s !== prevSlide) {
          s.classList.remove('is-active', 'is-entering', 'is-exiting');
          s.style.removeProperty('--tw-exit-scale');
          s.setAttribute('aria-hidden', 'true');
          s.setAttribute('tabindex', '-1');
        }
      });

      if (prevSlide) {
        var exitScale = readCurrentScale(prevSlide);
        prevSlide.style.setProperty('--tw-exit-scale', exitScale);
        prevSlide.classList.remove('is-active', 'is-entering');
        prevSlide.classList.add('is-exiting');
        prevSlide.setAttribute('aria-hidden', 'true');
        prevSlide.setAttribute('tabindex', '-1');
      }

      nextSlide.classList.remove('is-active', 'is-exiting', 'is-entering');
      nextSlide.setAttribute('aria-hidden', 'false');
      nextSlide.setAttribute('tabindex', '0');
      nextSlide.classList.add('is-entering');

      syncThemeControls(currentIndex);
      preloadNextSlide(currentIndex);

      var transMs = getTransMs();
      var holdAfterMs = Math.max(2500, AUTO_MS - transMs);

      enterDoneTimerId = setTimeout(function () {
        enterDoneTimerId = null;
        if (currentIndex === targetIdx) {
          nextSlide.style.setProperty('--tw-hero-hold-ms', holdAfterMs + 'ms');
          nextSlide.classList.remove('is-entering');
          nextSlide.classList.add('is-active');
        }
      }, transMs + 20);

      cleanupTimerId = setTimeout(function () {
        cleanupTimerId = null;
        cleanupInactiveSlides(currentIndex);
      }, transMs + 80);
    }

    function stopAuto() { if (timerId) { clearInterval(timerId); timerId = null; } }
    function startAuto() {
      stopAuto();
      if (!canRunAuto()) return;
      timerId = setInterval(function () { showSlide(currentIndex + 1); }, AUTO_MS);
    }

    container.addEventListener('touchstart', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
      stopAuto();
    }, { passive: true });
    container.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var dx = touchStartX - e.changedTouches[0].screenX;
      var dy = touchStartY - e.changedTouches[0].screenY;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        showSlide(dx > 0 ? currentIndex + 1 : currentIndex - 1);
      }
      startAuto();
    }, { passive: true });
    container.addEventListener('mouseenter', function () {
      pausedByHover = true;
      syncPauseState();
    });
    container.addEventListener('mouseleave', function () {
      pausedByHover = false;
      syncPauseState();
    });

    /* Tạm dừng hoàn toàn khi cuộn qua khỏi Hero */
    if ('IntersectionObserver' in window) {
      try {
        var heroIO = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            heroInView = entries[i].isIntersecting && entries[i].intersectionRatio >= 0.12;
          }
          syncPauseState();
        }, { threshold: [0, 0.12] });
        heroIO.observe(container);
      } catch (_) {}
    }

    /* Tạm dừng khi mở bất kỳ modal/popup nào (click/hashchange/esc, không polling) */
    document.addEventListener('click', function () { setTimeout(syncPauseState, 80); }, { passive: true });
    document.addEventListener('keyup', function (e) { if (e.key === 'Escape') setTimeout(syncPauseState, 80); });
    window.addEventListener('hashchange', function () { setTimeout(syncPauseState, 100); });

    /* Hỗ trợ phím ← / → trên desktop khi đang xem #trang-chu */
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      var home = document.getElementById('home-view-container');
      if (!home || home.classList.contains('hidden') || window.getComputedStyle(home).display === 'none') return;
      if (document.querySelector('[role="dialog"]:not(.hidden), #tw-auth-backdrop.is-open, .tw-mi-search-overlay.is-open')) return;
      var rect = container.getBoundingClientRect();
      if (rect.bottom <= 80 || rect.top >= window.innerHeight) return;
      showSlide(e.key === 'ArrowRight' ? currentIndex + 1 : currentIndex - 1);
      startAuto();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        document.documentElement.classList.add('tw-tab-hidden');
        stopAuto();
      } else {
        document.documentElement.classList.remove('tw-tab-hidden');
        startAuto();
      }
    });

    /* Khởi động slide đầu tiên: sắc nét ngay lập tức, preload đúng 1 slide kế tiếp */
    var firstSlide = slidesEl.querySelector('.tw-banner-slide[data-index="0"]');
    if (firstSlide) firstSlide.style.setProperty('--tw-hero-hold-ms', AUTO_MS + 'ms');
    syncThemeControls(0);
    setTimeout(function () { preloadNextSlide(0); }, 250);
    startAuto();
  }

  function init() {
    setupHeader();
    setupBannerCarousel();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();