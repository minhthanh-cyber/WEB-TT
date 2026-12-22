/* ==========================================================================
   WEB-TT (Thanh Wind) — Apple & Xiaomi Header, Mega-Menu 2026 & Banner 3s
   - Giu nguyen event listener goc (tim kiem, dang nhap, chuyen ngon ngu)
   - Doi "Dien thoai" -> "Di dong" + hover mo bang hang 2026 kieu Xiaomi
   - Banner hinh chu nhat lon 9 anh, zoom nhe 3s, vuot tren dien thoai
   ========================================================================== */
(function initTwAppleXiaomi() {
  if (window.__TW_AX_READY) return;
  window.__TW_AX_READY = true;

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

  var BANNERS = [
    { url: 'assets/images/banner/hero_iphone_18_pro.jpg', badge: 'Mới 2026', title: 'iPhone 18 Pro Series', desc: 'Camera Pro 48 MP, Apple A20 Pro bứt phá' },
    { url: 'assets/images/banner/iPhone Duo.jpg', badge: 'Nổi bật', title: 'iPhone Duo', desc: 'Thiết kế đột phá, trải nghiệm hai màn hình' },
    { url: 'assets/images/banner/Xiaomi 18 Pro.webp', badge: 'Leica Optics', title: 'Xiaomi 18 Pro', desc: 'Ống kính Leica thế hệ mới, hiệu năng đỉnh cao' },
    { url: 'assets/images/banner/xiaomi.webp', badge: 'Flagship', title: 'Xiaomi Flagship', desc: 'Cấu hình mạnh mẽ, hoàn thiện tối giản' },
    { url: 'assets/images/banner/Vivo X500 series.jpg', badge: 'Nhiếp ảnh', title: 'vivo X500 Series', desc: 'Cảm biến lớn, bắt nét chân dung sắc sảo' },
    { url: 'assets/images/banner/honorx9e-kv-bg.avif', badge: 'Mỏng nhẹ 5G', title: 'HONOR X9e 5G', desc: 'Thiết kế mỏng bền bỉ, pin dùng dài ngày' },
    { url: 'assets/images/banner/honorx9e-highlights-card1.avif', badge: 'Điểm nhấn', title: 'HONOR X9e Highlights', desc: 'Màn hình cong tràn viền, hiển thị rực rỡ' },
    { url: 'assets/images/banner/color-en_main-color-ti-2.pc.png', badge: 'Titanium', title: 'Bản sắc Titanium mới', desc: 'Tùy chọn màu tinh tế, hoàn thiện sắc sảo' },
    { url: 'assets/images/banner/ksp-en_main-card-4.pc.png', badge: 'Công nghệ', title: 'Tính năng tiên phong', desc: 'Trải nghiệm nâng cấp toàn diện năm 2026' }
  ];

  var SVG_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.2"/><path d="m20 20-3.5-3.5"/></svg>';
  var SVG_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.2" r="3.8"/><path d="M4.8 19.5c1.5-3.4 4.2-5 7.2-5s5.7 1.6 7.2 5"/></svg>';
  var SVG_GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>';

  var productsCache = null;
  var loadingPromise = null;
  var megaCloseTimer = null;
  var activeMegaBrand = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  function isModel2026(p) {
    if (!p || typeof p !== 'object') return false;
    if (p.isNew2026 === true) return true;
    if (Number(p.releaseYear) === 2026) return true;
    if (/^2026/.test(String(p.releaseDate || ''))) return true;
    if (/2026/.test(String(p.badge || ''))) return true;
    if (p.meta && (p.meta.isNew2026 === true || Number(p.meta.releaseYear) === 2026)) return true;
    return false;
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
    if (!n) return '';
    return Number(n).toLocaleString('vi-VN') + '₫';
  }

  function getCurrentUiLang() {
    var htmlLang = String(document.documentElement.lang || 'vi').toLowerCase();
    if (htmlLang.indexOf('zh') === 0) return 'CN';
    if (htmlLang.indexOf('en') === 0) return 'EN';
    return 'VN';
  }

  function getMobileLabel() {
    var l = getCurrentUiLang();
    if (l === 'CN') return '手机';
    if (l === 'EN') return 'Mobile';
    return 'Di động';
  }

  function loadCatalogOnce() {
    if (productsCache && productsCache.length) return Promise.resolve(productsCache);
    if (loadingPromise) return loadingPromise;

    loadingPromise = (async function () {
      var list = null;
      try {
        if (window.ThanhWindSupabase && typeof window.ThanhWindSupabase.isConfigured === 'function' && window.ThanhWindSupabase.isConfigured() && typeof window.ThanhWindSupabase.fetchPublishedProducts === 'function') {
          var sbRows = await window.ThanhWindSupabase.fetchPublishedProducts();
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

  function removeNoelArtifacts() {
    var nodes = document.querySelectorAll('[class*="noel" i], [id*="noel" i], [class*="giangsinh" i], [id*="giangsinh" i], [class*="santa" i], [id*="santa" i], [class*="snowflake" i], img[src*="noel" i], img[src*="giangsinh" i], img[src*="santa" i]');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i] && nodes[i].parentNode) {
        nodes[i].parentNode.removeChild(nodes[i]);
      }
    }
  }

  function renamePhonesToMobile(el) {
    if (!el) return;
    var targetLabel = getMobileLabel();
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    var node;
    var replaced = false;
    while ((node = walker.nextNode())) {
      var txt = (node.nodeValue || '').trim();
      if (/^(điện\s*thoại|phones?)$/i.test(txt)) {
        node.nodeValue = targetLabel;
        replaced = true;
      }
    }
    if (!replaced && !el.querySelector('img, svg') && /^(điện\s*thoại|phones?)$/i.test((el.textContent || '').trim())) {
      el.textContent = targetLabel;
    }
  }

  function findLanguageCode(el) {
    var t = String((el && el.textContent) || '').trim().toUpperCase();
    if (/^(VN|VI|VIỆT)/.test(t)) return 'VN';
    if (/^(EN|EVN|ENG)/.test(t)) return 'EN';
    if (/^(CN|ZH|中文)/.test(t)) return 'CN';
    return getCurrentUiLang();
  }

  function applyLangBadgeText(btn) {
    if (!btn) return;
    var code = findLanguageCode(btn);
    btn.classList.add('tw-ax-icon-btn', 'tw-ax-lang-btn');
    btn.setAttribute('aria-label', 'Đổi ngôn ngữ (' + code + ')');
    btn.innerHTML = SVG_GLOBE + '<span class="tw-ax-lang-code-label">' + code + '</span>';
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
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }
    window.location.href = 'brand.html?brand=' + encodeURIComponent(slug);
  }

  function triggerProductOpen(product) {
    if (!product) return;
    var brand = normBrand(product.brand) || product.brand;
    var card = document.querySelector('[data-product-id="' + product.id + '"], [data-id="' + product.id + '"]');
    if (card && typeof card.click === 'function') {
      card.click();
      return;
    }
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

    backdrop.addEventListener('click', function () { closeMegaMenu(); });
    menu.addEventListener('mouseenter', function () {
      if (megaCloseTimer) { clearTimeout(megaCloseTimer); megaCloseTimer = null; }
    });
    menu.addEventListener('mouseleave', function () { scheduleCloseMegaMenu(); });

    return { backdrop: backdrop, menu: menu };
  }

  function renderMegaBrandGrid(brand, groups2026, allProductsByBrand) {
    activeMegaBrand = brand;
    var grid = document.getElementById('tw-ax-mega-grid');
    var viewBrandBtn = document.getElementById('tw-ax-mega-view-brand');
    var brandListEl = document.getElementById('tw-ax-mega-brand-list');
    if (!grid) return;

    if (brandListEl) {
      var btns = brandListEl.querySelectorAll('.tw-ax-mega-brand-btn');
      for (var b = 0; b < btns.length; b++) {
        btns[b].classList.toggle('is-active', btns[b].getAttribute('data-brand') === brand);
      }
    }

    var models = (groups2026[brand] && groups2026[brand].length)
      ? groups2026[brand]
      : (allProductsByBrand[brand] || []);
    models = models.slice().sort(function (x, y) {
      var dy = String(y.releaseDate || '').localeCompare(String(x.releaseDate || ''));
      if (dy !== 0) return dy;
      return (getMinPrice(y) || 0) - (getMinPrice(x) || 0);
    }).slice(0, 5);

    if (!models.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;padding:36px;text-align:center;color:#6e6e73;font-size:13.5px;">Đang cập nhật sản phẩm ' + esc(brand) + ' 2026.</div>';
    } else {
      grid.innerHTML = models.map(function (p) {
        var isNew = isModel2026(p);
        var minP = getMinPrice(p);
        var safeImg = encodeURI(String(p.image || ''));
        return ''
          + '<button type="button" class="tw-ax-mega-card" data-pid="' + esc(p.id) + '" data-brand="' + esc(brand) + '">'
          + (isNew ? '<span class="tw-ax-mega-new">Mới</span>' : '')
          + '  <div class="tw-ax-mega-img-wrap">'
          + '    <img src="' + safeImg + '" alt="' + esc(p.name) + '" class="tw-ax-mega-img" loading="lazy" />'
          + '  </div>'
          + '  <span class="tw-ax-mega-name">' + esc(p.name) + '</span>'
          + (minP ? '<span class="tw-ax-mega-price">' + esc(formatVnd(minP)) + '</span>' : '')
          + '</button>';
      }).join('');

      var cards = grid.querySelectorAll('.tw-ax-mega-card');
      cards.forEach(function (card, idx) {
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
          return '<button type="button" class="tw-ax-mega-brand-btn" data-brand="' + esc(b) + '">'
            + '<span>' + esc(disp) + '</span>'
            + '<span class="tw-ax-mega-brand-count">' + cnt + '</span>'
            + '</button>';
        }).join('');

        listEl.querySelectorAll('.tw-ax-mega-brand-btn').forEach(function (btn) {
          var br = btn.getAttribute('data-brand');
          btn.addEventListener('mouseenter', function () {
            renderMegaBrandGrid(br, groups2026, allByBrand);
          });
          btn.addEventListener('focus', function () {
            renderMegaBrandGrid(br, groups2026, allByBrand);
          });
          btn.addEventListener('click', function () {
            closeMegaMenu();
            triggerBrandNavigation(br);
          });
        });
      }

      var allBrandsEl = document.getElementById('tw-ax-mega-all-brands');
      if (allBrandsEl) {
        allBrandsEl.innerHTML = BRAND_ORDER.map(function (b) {
          var logo = BRAND_LOGOS[b];
          var disp = b === 'Apple' ? 'iPhone' : b;
          return '<button type="button" class="tw-ax-brand-chip" data-brand="' + esc(b) + '" title="' + esc(disp) + '">'
            + (logo ? '<img src="' + logo + '" alt="' + esc(disp) + '" loading="lazy" />' : '')
            + '<span>' + esc(disp) + '</span>'
            + '</button>';
        }).join('');

        allBrandsEl.querySelectorAll('.tw-ax-brand-chip').forEach(function (chip) {
          chip.addEventListener('click', function () {
            closeMegaMenu();
            triggerBrandNavigation(chip.getAttribute('data-brand'));
          });
        });
      }

      var viewAllLink = document.getElementById('tw-ax-mega-view-all');
      if (viewAllLink) {
        viewAllLink.addEventListener('click', function () {
          closeMegaMenu();
        });
      }

      var initialBrand = (activeMegaBrand && brands2026.indexOf(activeMegaBrand) !== -1) ? activeMegaBrand : brands2026[0];
      if (initialBrand) renderMegaBrandGrid(initialBrand, groups2026, allByBrand);
    });
  }

  function openMegaMenu() {
    if (window.innerWidth <= 900) return;
    if (megaCloseTimer) { clearTimeout(megaCloseTimer); megaCloseTimer = null; }
    closeSearchDrawer();
    var els = buildMegaMenuDom();
    els.backdrop.classList.add('is-open');
    els.menu.classList.add('is-open');
    els.menu.setAttribute('aria-hidden', 'false');
    var trig = document.querySelector('[data-tw-ax-mobile-trigger]');
    if (trig) trig.classList.add('is-mega-open');
    populateMegaMenuContent();
  }

  function closeMegaMenu() {
    if (megaCloseTimer) { clearTimeout(megaCloseTimer); megaCloseTimer = null; }
    var backdrop = document.getElementById('tw-ax-mega-backdrop');
    var menu = document.getElementById('tw-ax-megamenu');
    if (backdrop) backdrop.classList.remove('is-open');
    if (menu) {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
    }
    var trig = document.querySelector('[data-tw-ax-mobile-trigger]');
    if (trig) trig.classList.remove('is-mega-open');
  }

  function scheduleCloseMegaMenu() {
    if (megaCloseTimer) clearTimeout(megaCloseTimer);
    megaCloseTimer = setTimeout(closeMegaMenu, 220);
  }

  var searchDrawerEl = null;
  var searchBackdropEl = null;

  function ensureSearchDrawer(sourceSearchWrap) {
    if (searchDrawerEl) return;
    searchBackdropEl = document.createElement('div');
    searchBackdropEl.className = 'tw-ax-search-backdrop';
    document.body.appendChild(searchBackdropEl);

    searchDrawerEl = document.createElement('div');
    searchDrawerEl.id = 'tw-ax-search-drawer';
    searchDrawerEl.className = 'tw-ax-search-drawer';
    var inner = document.createElement('div');
    inner.className = 'tw-ax-search-drawer-inner';
    if (sourceSearchWrap) {
      sourceSearchWrap.classList.remove('tw-ax-hidden-source');
      sourceSearchWrap.style.display = '';
      inner.appendChild(sourceSearchWrap);
    }
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'tw-ax-search-close';
    closeBtn.setAttribute('aria-label', 'Đóng tìm kiếm');
    closeBtn.innerHTML = '×';
    closeBtn.addEventListener('click', closeSearchDrawer);
    inner.appendChild(closeBtn);
    searchDrawerEl.appendChild(inner);
    document.body.appendChild(searchDrawerEl);

    searchBackdropEl.addEventListener('click', closeSearchDrawer);
  }

  function toggleSearchDrawer() {
    if (!searchDrawerEl) return;
    var isOpen = searchDrawerEl.classList.contains('is-open');
    if (isOpen) {
      closeSearchDrawer();
      return;
    }
    closeMegaMenu();
    searchDrawerEl.classList.add('is-open');
    if (searchBackdropEl) searchBackdropEl.classList.add('is-open');
    setTimeout(function () {
      var input = searchDrawerEl.querySelector('#search-input, input[type="search"], input[type="text"]');
      if (input) {
        try { input.focus({ preventScroll: true }); } catch (_) { input.focus(); }
      }
    }, 60);
  }

  function closeSearchDrawer() {
    if (searchDrawerEl) searchDrawerEl.classList.remove('is-open');
    if (searchBackdropEl) searchBackdropEl.classList.remove('is-open');
  }

  function setupHeader() {
    var header = document.querySelector('header');
    if (!header || header.dataset.twAxBuilt === '1') return;
    header.dataset.twAxBuilt = '1';
    header.classList.add('tw-ax-header');

    // Bo mui/noel con sot trong header
    removeNoelArtifacts();

    // Tim logo ben trai
    var logoEl =
      header.querySelector('.brand-logo, .site-logo, a[href="#trang-chu"]:has(img), a[href="index.html"]:has(img)') ||
      (function () {
        var imgs = header.querySelectorAll('img');
        for (var i = 0; i < imgs.length; i++) {
          var src = imgs[i].getAttribute('src') || '';
          if (/logo/i.test(src) || !/brands\//i.test(src)) {
            return imgs[i].closest('a, button') || imgs[i];
          }
        }
        return null;
      })();

    // Tim 3 muc dieu huong: Trang chu, Dien thoai -> Di dong, Tin tuc
    var allClickables = Array.prototype.slice.call(header.querySelectorAll('a, button'));
    var homeEl = null, phonesEl = null, newsEl = null;
    allClickables.forEach(function (el) {
      if (el === logoEl || (logoEl && logoEl.contains(el))) return;
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!txt || txt.length > 26) return;
      if (!homeEl && /^(trang\s*chủ|home|首页)$/i.test(txt)) homeEl = el;
      else if (!phonesEl && /^(điện\s*thoại|di\s*động|phones?|mobile|手机)$/i.test(txt)) phonesEl = el;
      else if (!newsEl && /^(tin\s*tức|news|资讯)$/i.test(txt)) newsEl = el;
    });

    if (phonesEl) {
      renamePhonesToMobile(phonesEl);
      phonesEl.setAttribute('data-tw-ax-mobile-trigger', '1');
      phonesEl.addEventListener('mouseenter', openMegaMenu);
      phonesEl.addEventListener('mouseleave', scheduleCloseMegaMenu);
      phonesEl.addEventListener('focus', openMegaMenu);
      phonesEl.addEventListener('click', function () { closeMegaMenu(); });
    }

    // Tim search wrapper goc (giu nguyen toan bo listener)
    var searchInput = header.querySelector('#search-input, input[type="search"]');
    var searchWrap = null;
    if (searchInput) {
      searchWrap = searchInput.closest('.search-wrap, .search-box, .header-search, form, [class*="search-container" i], [class*="search-bar" i]') || searchInput.parentElement;
      if (searchWrap && searchWrap !== header && searchWrap.contains(logoEl)) searchWrap = searchInput.parentElement;
    }

    // Tim nut tai khoan / dang nhap goc
    var accountBtn = header.querySelector('#account-toggle, .account-toggle, [data-tw-auth-trigger]');
    if (!accountBtn) {
      allClickables.forEach(function (el) {
        if (el === homeEl || el === phonesEl || el === newsEl || el === logoEl) return;
        var hint = ((el.id || '') + ' ' + (el.className || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.title || '')).toLowerCase();
        if (/(account|login|auth|user|tài khoản|đăng nhập)/.test(hint)) accountBtn = el;
      });
    }

    // Tim nut ngon ngu goc (VN/EN/CN)
    var langBtn = header.querySelector('#lang-toggle, .lang-toggle, [data-lang-toggle]');
    if (!langBtn) {
      allClickables.forEach(function (el) {
        if (el === homeEl || el === phonesEl || el === newsEl || el === logoEl || el === accountBtn) return;
        var t = (el.textContent || '').trim().toUpperCase();
        if (/^(VN|VI|EN|EVN|CN|ZH)$/.test(t)) langBtn = el;
      });
    }

    var mobileMenuBtn = header.querySelector('#mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]');

    // Tao khung 3 vung Apple trong header (di chuyen node goc de giu nguyen event!)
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

    // 1. Icon Kinh lup (mo o tim kiem that ben duoi header)
    var searchIconBtn = document.createElement('button');
    searchIconBtn.type = 'button';
    searchIconBtn.id = 'tw-ax-search-trigger';
    searchIconBtn.className = 'tw-ax-icon-btn';
    searchIconBtn.setAttribute('aria-label', 'Tìm kiếm');
    searchIconBtn.title = 'Tìm kiếm';
    searchIconBtn.innerHTML = SVG_SEARCH;
    ensureSearchDrawer(searchWrap);
    searchIconBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (searchWrap) {
        toggleSearchDrawer();
      } else {
        var oldToggle = document.getElementById('search-toggle') || document.getElementById('mobile-search-toggle');
        if (oldToggle) oldToggle.click();
      }
    });
    right.appendChild(searchIconBtn);

    // 2. Icon Hinh nguoi (giu nguyen nut dang nhap goc & #tw-auth-backdrop)
    if (accountBtn) {
      accountBtn.classList.add('tw-ax-icon-btn');
      accountBtn.setAttribute('aria-label', 'Tài khoản');
      accountBtn.title = 'Đăng nhập / Tài khoản';
      if (!accountBtn.querySelector('svg')) {
        accountBtn.innerHTML = SVG_USER;
      }
      right.appendChild(accountBtn);
    }

    // 3. Icon ngon ngu VN / EN / CN
    if (langBtn) {
      applyLangBadgeText(langBtn);
      right.appendChild(langBtn);
      langBtn.addEventListener('click', function () {
        setTimeout(function () {
          applyLangBadgeText(langBtn);
          if (phonesEl) renamePhonesToMobile(phonesEl);
        }, 80);
      });
    } else {
      // Fallback dropdown neu trang khong gan san nut lang trong header
      var lw = document.createElement('div');
      lw.className = 'tw-ax-lang-wrap';
      var lb = document.createElement('button');
      lb.type = 'button';
      lb.className = 'tw-ax-icon-btn tw-ax-lang-btn';
      lb.innerHTML = SVG_GLOBE + '<span>' + getCurrentUiLang() + '</span>';
      lw.appendChild(lb);
      right.appendChild(lw);
    }

    // 4. Nut menu 3 gach (chi hien tren mobile)
    if (mobileMenuBtn) {
      right.appendChild(mobileMenuBtn);
    }

    // An nhung phan tu thua cu trong header sau khi da di chuyen du 3 vung
    Array.prototype.slice.call(header.children).forEach(function (ch) {
      if (ch !== bar) ch.classList.add('tw-ax-hidden-source');
    });

    bar.appendChild(left);
    bar.appendChild(center);
    bar.appendChild(right);
    header.insertBefore(bar, header.firstChild);

    // Dong bo ten "Di dong" ben trong menu mobile neu co
    var mPanel = document.getElementById('mobile-menu-panel');
    if (mPanel) {
      mPanel.querySelectorAll('a, button').forEach(function (el) {
        var t = (el.textContent || '').trim();
        if (/^(điện\s*thoại|phones?)$/i.test(t)) renamePhonesToMobile(el);
      });
    }

    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMegaMenu();
        closeSearchDrawer();
      }
    });

    // Tai truoc du lieu san pham cho mega-menu sau khi trang on dinh
    setTimeout(loadCatalogOnce, 600);
  }

  function setupBannerCarousel() {
    var slidesEl = document.getElementById('tw-banner-slides');
    var dotsEl = document.getElementById('tw-banner-dots');
    var container = document.getElementById('tw-banner-container');
    if (!slidesEl || !dotsEl || !container || container.dataset.twAxBanner === '1') return;
    container.dataset.twAxBanner = '1';

    var INTERVAL_MS = 3000;
    var currentIndex = 0;
    var timerId = null;
    var paused = false;
    var touchStartX = 0;

    slidesEl.innerHTML = BANNERS.map(function (b, i) {
      var safeSrc = encodeURI(b.url);
      return '<div class="tw-banner-slide ' + (i === 0 ? 'is-active' : '') + '" data-index="' + i + '">'
        + '<img src="' + safeSrc + '" alt="' + esc(b.title) + '" class="tw-banner-img" decoding="async" loading="' + (i <= 1 ? 'eager' : 'lazy') + '" fetchpriority="' + (i === 0 ? 'high' : 'auto') + '" />'
        + '<div class="tw-banner-overlay"></div>'
        + '<div class="tw-banner-content">'
        + '<span class="tw-banner-badge">' + esc(b.badge) + '</span>'
        + '<h2 class="tw-banner-title">' + esc(b.title) + '</h2>'
        + '<p class="tw-banner-desc">' + esc(b.desc) + '</p>'
        + '</div></div>';
    }).join('');

    dotsEl.innerHTML = BANNERS.map(function (_, i) {
      return '<button type="button" class="tw-banner-dot ' + (i === 0 ? 'is-active' : '') + '" data-index="' + i + '" aria-label="Banner ' + (i + 1) + '"></button>';
    }).join('');

    function showSlide(nextIdx) {
      var slides = slidesEl.querySelectorAll('.tw-banner-slide');
      var dots = dotsEl.querySelectorAll('.tw-banner-dot');
      if (!slides.length) return;
      currentIndex = (nextIdx + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === currentIndex); });
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === currentIndex); });
    }

    function stopAuto() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function startAuto() {
      stopAuto();
      if (paused || document.hidden || BANNERS.length < 2) return;
      timerId = setInterval(function () { showSlide(currentIndex + 1); }, INTERVAL_MS);
    }

    var prevBtn = document.getElementById('tw-banner-prev');
    var nextBtn = document.getElementById('tw-banner-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { showSlide(currentIndex - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showSlide(currentIndex + 1); startAuto(); });
    dotsEl.addEventListener('click', function (e) {
      var dot = e.target.closest('.tw-banner-dot');
      if (!dot) return;
      var idx = parseInt(dot.getAttribute('data-index'), 10);
      if (!Number.isNaN(idx)) { showSlide(idx); startAuto(); }
    });

    container.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      stopAuto();
    }, { passive: true });
    container.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 36) showSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
      startAuto();
    }, { passive: true });

    container.addEventListener('mouseenter', function () { paused = true; stopAuto(); });
    container.addEventListener('mouseleave', function () { paused = false; startAuto(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    startAuto();
  }

  function init() {
    removeNoelArtifacts();
    setupHeader();
    setupBannerCarousel();
    // Don them neu script khac co tao noel sau DOMContentLoaded
    setTimeout(removeNoelArtifacts, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();