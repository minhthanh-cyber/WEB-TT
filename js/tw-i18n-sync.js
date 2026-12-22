/* ==========================================================================
   WEB-TT (Thanh Wind) — Unified 3-Language Sync Engine (VN / EN / CN)
   - Keeps Vietnamese as default (avoids wrongly switching VN users on ENG OS)
   - Persists chosen language across index.html <-> brand.html in localStorage
   - Losslessly syncs static & dynamic UI labels (Header, 9 Banners, Mega-Menu,
     Mobile Drawer, Search Overlay, Hero Tagline, Disclaimers, Copyright)
   ========================================================================== */
(function initTwI18nSync() {
  if (window.__TW_I18N_SYNC_READY) return;
  window.__TW_I18N_SYNC_READY = true;

  var STORAGE_KEY = 'tw_ui_lang';
  var isApplying = false;
  var origTextMap = typeof WeakMap === 'function' ? new WeakMap() : null;

  var UI_STRINGS = {
    vi: {
      home: 'Trang chủ',
      mobile: 'Di động',
      news: 'Tin tức',
      search: 'Tìm kiếm',
      menu: 'Menu',
      openMenu: 'Mở menu',
      closeMenu: 'Đóng menu',
      account: 'Đăng nhập / Tài khoản',
      langLabel: 'Ngôn ngữ',
      drawerAria: 'Menu điều hướng',
      brands2026: 'Hãng nổi bật 2026 & tất cả hãng',
      allMobileArrow: 'Xem tất cả Di động →',
      allMobile: 'Tất cả Di động',
      viewBrandPrefix: 'Xem tất cả ',
      newTag: 'Mới',
      learnMore: 'Tìm hiểu thêm',
      pauseBanner: 'Tạm dừng chuyển banner',
      playBanner: 'Tiếp tục chuyển banner',
      prevBanner: 'Banner trước',
      nextBanner: 'Banner sau',
      selectBanner: 'Chọn banner',
      accPolicy: 'Các chính sách',
      accAbout: 'Giới thiệu',
      accSupport: 'Hỗ trợ',
      accContact: 'Liên hệ với chúng tôi',
      policyFallback: 'Thanh Wind là trang thông tin tham khảo cấu hình và giá thị trường tại Việt Nam, không trực tiếp bán hàng.',
      aboutFallback: 'Thanh Wind (2022 - 2026) — cập nhật thông số, giá tham khảo và tin tức công nghệ di động.',
      contactFallback: 'Thông tin liên hệ được hiển thị trực tiếp ở chân trang website.',
      supportSearch: 'Tìm kiếm điện thoại nhanh',
      supportLogin: 'Đăng nhập / Tạo tài khoản',
      copyright: '© 2022 - 2026 Thanh Wind. Đã đăng ký bản quyền.',
      searchQuickTitle: 'Liên kết nhanh',
      searchResultTitle: 'Kết quả phù hợp',
      searchNoResult: 'Không tìm thấy sản phẩm phù hợp.',
      searchViewAll: 'Xem tất cả kết quả cho ',
      searchClose: 'Đóng tìm kiếm',
      searchClear: 'Xóa',
      searchPlaceholder: 'Tìm điện thoại, chip, hãng...',
      megaEmpty: 'Đang cập nhật sản phẩm '
    },
    en: {
      home: 'Home',
      mobile: 'Mobile',
      news: 'News',
      search: 'Search',
      menu: 'Menu',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      account: 'Sign in / Account',
      langLabel: 'Language',
      drawerAria: 'Navigation menu',
      brands2026: '2026 featured & all brands',
      allMobileArrow: 'View all Mobile →',
      allMobile: 'All Mobile',
      viewBrandPrefix: 'All ',
      newTag: 'New',
      learnMore: 'Learn more',
      pauseBanner: 'Pause slideshow',
      playBanner: 'Resume slideshow',
      prevBanner: 'Previous slide',
      nextBanner: 'Next slide',
      selectBanner: 'Choose slide',
      accPolicy: 'Policies',
      accAbout: 'About',
      accSupport: 'Support',
      accContact: 'Contact us',
      policyFallback: 'Thanh Wind is an informational tech showcase featuring market reference prices in Vietnam, not a retail store.',
      aboutFallback: 'Thanh Wind (2022 - 2026) — mobile specs, reference pricing, and tech news.',
      contactFallback: 'Contact details are available in the website footer.',
      supportSearch: 'Quick phone search',
      supportLogin: 'Sign in / Create account',
      copyright: '© 2022 - 2026 Thanh Wind. All rights reserved.',
      searchQuickTitle: 'Quick Links',
      searchResultTitle: 'Results',
      searchNoResult: 'No matching phones found.',
      searchViewAll: 'View all results for ',
      searchClose: 'Close search',
      searchClear: 'Clear',
      searchPlaceholder: 'Search phones, chips, brands...',
      megaEmpty: 'Updating lineup for '
    },
    zh: {
      home: '首页',
      mobile: '手机',
      news: '资讯',
      search: '搜索',
      menu: '菜单',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
      account: '登录 / 账户',
      langLabel: '语言',
      drawerAria: '导航菜单',
      brands2026: '2026 热门品牌与全部品牌',
      allMobileArrow: '查看全部手机 →',
      allMobile: '全部手机',
      viewBrandPrefix: '查看全部 ',
      newTag: '新品',
      learnMore: '了解更多',
      pauseBanner: '暂停轮播',
      playBanner: '继续轮播',
      prevBanner: '上一张',
      nextBanner: '下一张',
      selectBanner: '选择轮播图',
      accPolicy: '政策与条款',
      accAbout: '关于我们',
      accSupport: '支持与帮助',
      accContact: '联系我们',
      policyFallback: 'Thanh Wind 是提供越南市场参考价格与规格的科技展示站，不直接销售商品。',
      aboutFallback: 'Thanh Wind（2022 - 2026）— 更新手机参数、市场参考价与科技资讯。',
      contactFallback: '联系方式请见网站页脚。',
      supportSearch: '快速搜索手机',
      supportLogin: '登录 / 注册账户',
      copyright: '© 2022 - 2026 Thanh Wind。保留所有权利。',
      searchQuickTitle: '快速链接',
      searchResultTitle: '搜索结果',
      searchNoResult: '未找到相关产品。',
      searchViewAll: '查看全部结果：',
      searchClose: '关闭搜索',
      searchClear: '清除',
      searchPlaceholder: '搜索手机、芯片、品牌...',
      megaEmpty: '正在更新产品：'
    }
  };

  var BANNER_TRANSLATIONS = [
    {
      vi: { badge: 'Mới 2026', title: 'iPhone 18 Pro Series', desc: 'Camera Pro 48 MP, Apple A20 Pro bứt phá' },
      en: { badge: 'New 2026', title: 'iPhone 18 Pro Series', desc: '48 MP Pro camera system powered by Apple A20 Pro' },
      zh: { badge: '2026 新品', title: 'iPhone 18 Pro 系列', desc: '4800 万像素 Pro 影像系统，搭载 Apple A20 Pro' }
    },
    {
      vi: { badge: 'Nổi bật', title: 'iPhone Duo', desc: 'Thiết kế đột phá, trải nghiệm hai màn hình' },
      en: { badge: 'Featured', title: 'iPhone Duo', desc: 'Breakthrough dual-display design and experience' },
      zh: { badge: '焦点旗舰', title: 'iPhone Duo', desc: '突破性双屏设计，开启全新移动体验' }
    },
    {
      vi: { badge: 'Leica Optics', title: 'Xiaomi 18 Pro', desc: 'Ống kính Leica thế hệ mới, hiệu năng đỉnh cao' },
      en: { badge: 'Leica Optics', title: 'Xiaomi 18 Pro', desc: 'Next-gen Leica optics with flagship performance' },
      zh: { badge: '徕卡光学', title: 'Xiaomi 18 Pro', desc: '新一代徕卡光学系统，旗舰性能释放' }
    },
    {
      vi: { badge: 'Flagship', title: 'Xiaomi Flagship', desc: 'Cấu hình mạnh mẽ, hoàn thiện tối giản' },
      en: { badge: 'Flagship', title: 'Xiaomi Flagship', desc: 'Powerful specs wrapped in minimalist craft' },
      zh: { badge: '旗舰系列', title: 'Xiaomi 旗舰系列', desc: '强劲性能配置，极简质感工艺' }
    },
    {
      vi: { badge: 'Nhiếp ảnh', title: 'vivo X500 Series', desc: 'Cảm biến lớn, bắt nét chân dung sắc sảo' },
      en: { badge: 'Photography', title: 'vivo X500 Series', desc: 'Large sensor engineered for sharp portrait shots' },
      zh: { badge: '影像旗舰', title: 'vivo X500 系列', desc: '大底传感器，人像抓拍清晰细腻' }
    },
    {
      vi: { badge: 'Mỏng nhẹ 5G', title: 'HONOR X9e 5G', desc: 'Thiết kế mỏng bền bỉ, pin dùng dài ngày' },
      en: { badge: 'Slim 5G', title: 'HONOR X9e 5G', desc: 'Durable ultra-slim build with all-day battery' },
      zh: { badge: '轻薄 5G', title: 'HONOR X9e 5G', desc: '轻薄耐用机身，长续航无忧体验' }
    },
    {
      vi: { badge: 'Điểm nhấn', title: 'HONOR X9e Highlights', desc: 'Màn hình cong tràn viền, hiển thị rực rỡ' },
      en: { badge: 'Highlights', title: 'HONOR X9e Highlights', desc: 'Vibrant edge-to-edge curved display' },
      zh: { badge: '核心亮点', title: 'HONOR X9e 亮点', desc: '微曲全面屏，色彩通透鲜明' }
    },
    {
      vi: { badge: 'Titanium', title: 'Bản sắc Titanium mới', desc: 'Tùy chọn màu tinh tế, hoàn thiện sắc sảo' },
      en: { badge: 'Titanium', title: 'New Titanium Finishes', desc: 'Refined colorways with precision craftsmanship' },
      zh: { badge: '钛金属', title: '全新钛金属配色', desc: '精致色彩选择，精湛工艺打磨' }
    },
    {
      vi: { badge: 'Công nghệ', title: 'Tính năng tiên phong', desc: 'Trải nghiệm nâng cấp toàn diện năm 2026' },
      en: { badge: 'Innovation', title: 'Next-Gen Features', desc: 'Comprehensive upgrades crafted for 2026' },
      zh: { badge: '前沿科技', title: '先锋科技特性', desc: '面向 2026 的全方位体验升级' }
    }
  ];

  // Bang dich chinh xac cac cum chu pho bien tren website (giu nguyen ten may/hang)
  var EXACT_MAP = {
    'trang chu': { vi: 'Trang chủ', en: 'Home', zh: '首页' },
    'di dong': { vi: 'Di động', en: 'Mobile', zh: '手机' },
    'dien thoai': { vi: 'Di động', en: 'Mobile', zh: '手机' },
    'tin tuc': { vi: 'Tin tức', en: 'News', zh: '资讯' },
    'tim kiem': { vi: 'Tìm kiếm', en: 'Search', zh: '搜索' },
    'menu': { vi: 'Menu', en: 'Menu', zh: '菜单' },
    'tat ca model': { vi: 'Tất cả model', en: 'All models', zh: '全部机型' },
    '← tat ca model': { vi: '← Tất cả model', en: '← All models', zh: '← 全部机型' },
    'xem tat ca →': { vi: 'Xem tất cả →', en: 'View all →', zh: '查看全部 →' },
    'xem tat ca': { vi: 'Xem tất cả', en: 'View all', zh: '查看全部' },
    'sap xep:': { vi: 'Sắp xếp:', en: 'Sort:', zh: '排序：' },
    'noi bat nhat': { vi: 'Nổi bật nhất', en: 'Featured', zh: '综合排序' },
    'dat lai': { vi: 'Đặt lại', en: 'Reset', zh: '重置' },
    'moi 2026': { vi: 'Mới 2026', en: 'New 2026', zh: '2026 新品' },
    'moi': { vi: 'Mới', en: 'New', zh: '新品' },
    'danh muc dang duoc cap nhat. vui long quay lai sau.': {
      vi: 'Danh mục đang được cập nhật. Vui lòng quay lại sau.',
      en: 'This catalog is being updated. Please check back soon.',
      zh: '该分类正在更新中，请稍后再访。'
    },
    'day la trang thong tin dung de cap nhat gia thi truong tai viet nam, khong phai trang ban hang. tran trong cam on quy khach.': {
      vi: 'Đây là trang thông tin dùng để cập nhật giá thị trường tại Việt Nam, không phải trang bán hàng. Trân trọng cảm ơn quý khách.',
      en: 'This website provides reference market prices in Vietnam for informational purposes only and does not sell products directly.',
      zh: '本网站仅用于更新越南市场参考价格信息，不直接销售商品，感谢您的访问。'
    },
    'thanh wind mang den thong tin cong nghe, dien thoai noi bat va trai nghiem lua chon san pham truc quan, de dang.': {
      vi: 'Thanh Wind mang đến thông tin công nghệ, điện thoại nổi bật và trải nghiệm lựa chọn sản phẩm trực quan, dễ dàng.',
      en: 'Thanh Wind delivers tech news, flagship smartphones, and a clean, intuitive way to compare devices.',
      zh: 'Thanh Wind 为您带来前沿科技资讯、热门手机信息与简洁直观的选购体验。'
    },
    '© 2022 - 2026 thanh wind. da dang ky ban quyen.': {
      vi: '© 2022 - 2026 Thanh Wind. Đã đăng ký bản quyền.',
      en: '© 2022 - 2026 Thanh Wind. All rights reserved.',
      zh: '© 2022 - 2026 Thanh Wind。保留所有权利。'
    },
    '© 2026 thanh wind. da dang ky ban quyen.': {
      vi: '© 2022 - 2026 Thanh Wind. Đã đăng ký bản quyền.',
      en: '© 2022 - 2026 Thanh Wind. All rights reserved.',
      zh: '© 2022 - 2026 Thanh Wind。保留所有权利。'
    }
  };

  function normKey(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0111/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeLang(code) {
    var c = String(code || '').trim().toLowerCase();
    if (c === 'cn' || c === 'zh' || c.indexOf('zh-') === 0) return 'zh';
    if (c === 'en' || c === 'evn' || c.indexOf('en-') === 0) return 'en';
    return 'vi';
  }

  function codeToBadge(lang) {
    if (lang === 'zh') return 'CN';
    if (lang === 'en') return 'EN';
    return 'VN';
  }

  function getActiveLang() {
    var htmlLang = String(document.documentElement.lang || '').trim().toLowerCase();
    if (htmlLang) return normalizeLang(htmlLang);
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeLang(saved);
    } catch (_) {}
    return 'vi';
  }

  function getPack(lang) {
    return UI_STRINGS[normalizeLang(lang || getActiveLang())] || UI_STRINGS.vi;
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, normalizeLang(lang)); } catch (_) {}
  }

  function applyBannerI18n(lang) {
    var pack = getPack(lang);
    document.querySelectorAll('#tw-banner-slides .tw-banner-slide').forEach(function (slide) {
      var idx = parseInt(slide.getAttribute('data-index'), 10);
      var item = BANNER_TRANSLATIONS[idx] && BANNER_TRANSLATIONS[idx][lang];
      if (item) {
        var b = slide.querySelector('.tw-banner-badge');
        var t = slide.querySelector('.tw-banner-title');
        var d = slide.querySelector('.tw-banner-desc');
        if (b) b.textContent = item.badge;
        if (t) t.textContent = item.title;
        if (d) d.textContent = item.desc;
      }
      var cta = slide.querySelector('.tw-banner-cta');
      if (cta) cta.textContent = pack.learnMore;
    });

    var prevBtn = document.getElementById('tw-banner-prev');
    var nextBtn = document.getElementById('tw-banner-next');
    var dotsEl = document.getElementById('tw-banner-dots');
    var pauseBtn = document.getElementById('tw-banner-pause-btn');
    var container = document.getElementById('tw-banner-container');
    if (prevBtn) prevBtn.setAttribute('aria-label', pack.prevBanner);
    if (nextBtn) nextBtn.setAttribute('aria-label', pack.nextBanner);
    if (dotsEl) dotsEl.setAttribute('aria-label', pack.selectBanner);
    if (pauseBtn && container) {
      var paused = container.classList.contains('is-tw-paused');
      pauseBtn.setAttribute('aria-label', paused ? pack.playBanner : pack.pauseBanner);
    }
  }

  function applyHeaderAndMegaI18n(lang) {
    var pack = getPack(lang);
    var badge = codeToBadge(lang);

    var searchTrig = document.getElementById('tw-ax-search-trigger');
    if (searchTrig) {
      searchTrig.setAttribute('aria-label', pack.search);
      searchTrig.setAttribute('title', pack.search);
    }
    var accTrig = document.querySelector('header #account-toggle, header .account-toggle, header [data-tw-auth-trigger]');
    if (accTrig) {
      accTrig.setAttribute('aria-label', pack.account);
      accTrig.setAttribute('title', pack.account);
    }
    var langBtn = document.querySelector('header .tw-ax-lang-btn');
    if (langBtn) {
      var lbl = langBtn.querySelector('.tw-ax-lang-code-label');
      if (lbl) lbl.textContent = badge;
      langBtn.setAttribute('aria-label', pack.langLabel + ' (' + badge + ')');
    }
    var mobTrig = document.getElementById('tw-mi-drawer-trigger');
    if (mobTrig) mobTrig.setAttribute('aria-label', pack.openMenu);

    // Header center 3 links
    var center = document.querySelector('header .tw-ax-center');
    if (center) {
      center.querySelectorAll('a, button').forEach(function (el) {
        var href = el.getAttribute('href') || '';
        var dv = el.getAttribute('data-view') || '';
        var k = normKey(el.textContent);
        if (el.hasAttribute('data-tw-ax-mobile-trigger') || /dien-thoai|phone|mobile/i.test(href + ' ' + dv) || k === 'di dong' || k === 'dien thoai' || k === 'mobile' || el.textContent.trim() === '手机') {
          el.textContent = pack.mobile;
        } else if (/tin-tuc|news/i.test(href + ' ' + dv) || k === 'tin tuc' || k === 'news' || el.textContent.trim() === '资讯') {
          el.textContent = pack.news;
        } else if (/trang-chu|home/i.test(href + ' ' + dv) || k === 'trang chu' || k === 'home' || el.textContent.trim() === '首页') {
          el.textContent = pack.home;
        }
      });
    }

    // Mega-menu Xiaomi
    var mega = document.getElementById('tw-ax-megamenu');
    if (mega) {
      var sideTitle = mega.querySelector('.tw-ax-mega-side-title > span:first-child');
      if (sideTitle) sideTitle.textContent = pack.mobile;
      var viewAll = document.getElementById('tw-ax-mega-view-all');
      if (viewAll) viewAll.textContent = pack.allMobile;
      mega.querySelectorAll('.tw-ax-mega-new').forEach(function (n) { n.textContent = pack.newTag; });
      var viewBrand = document.getElementById('tw-ax-mega-view-brand');
      if (viewBrand) {
        var m = (viewBrand.textContent || '').match(/(?:Xem tất cả|All|查看全部)\s+(.+?)\s*→?$/i);
        if (m && m[1]) viewBrand.textContent = pack.viewBrandPrefix + m[1].trim() + ' →';
      }
    }
  }

  function applyDrawerI18n(lang) {
    var drawer = document.getElementById('tw-mi-drawer');
    if (!drawer) return;
    var pack = getPack(lang);
    drawer.setAttribute('aria-label', pack.drawerAria);

    drawer.querySelectorAll('[data-tw-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-tw-i18n');
      if (key && pack[key]) el.textContent = pack[key];
    });
    drawer.querySelectorAll('[data-tw-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-tw-i18n-aria');
      if (key && pack[key]) el.setAttribute('aria-label', pack[key]);
    });

    var badge = codeToBadge(lang);
    drawer.querySelectorAll('.tw-mi-lang-pill').forEach(function (pill) {
      pill.classList.toggle('is-active', pill.getAttribute('data-lang') === badge);
    });
  }

  function applySearchOverlayI18n(lang) {
    var ov = document.getElementById('tw-mi-search-overlay');
    if (!ov) return;
    var pack = getPack(lang);
    ov.setAttribute('aria-label', pack.searchResultTitle);
    var closeBtn = document.getElementById('tw-mi-search-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', pack.searchClose);
    var clearBtn = document.getElementById('tw-mi-search-clear');
    if (clearBtn) clearBtn.setAttribute('aria-label', pack.searchClear);
    var input = document.getElementById('tw-mi-search-input');
    if (input && (!input.value || !input.value.trim())) {
      input.setAttribute('placeholder', pack.searchPlaceholder);
    }
    var heading = ov.querySelector('.tw-mi-search-heading');
    if (heading) {
      var ht = heading.textContent || '';
      if (/^(Liên kết nhanh|Quick Links|快速链接)$/i.test(ht.trim())) heading.textContent = pack.searchQuickTitle;
      else if (/\(\d+\)/.test(ht)) {
        var cm = ht.match(/\((\d+)\)/);
        if (cm) heading.textContent = pack.searchResultTitle + ' (' + cm[1] + ')';
      }
    }
    var empty = ov.querySelector('.tw-mi-empty');
    if (empty) empty.textContent = pack.searchNoResult;
  }

  function applyTextNodeTranslations(lang) {
    if (!document.body || !origTextMap) return;
    var skipTags = { SCRIPT: 1, STYLE: 1, SVG: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1 };
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || skipTags[parent.tagName]) continue;
      if (parent.closest('#tw-mi-drawer, #tw-mi-search-overlay, #tw-banner-slides, #tw-ax-megamenu, script, style, svg')) continue;

      var raw = node.nodeValue || '';
      var trimmed = raw.trim();
      if (!trimmed || trimmed.length > 220) continue;

      var orig = origTextMap.has(node) ? origTextMap.get(node) : raw;
      var origTrim = orig.trim();
      var key = normKey(origTrim);

      var mapped = EXACT_MAP[key];
      if (mapped && mapped[lang]) {
        if (!origTextMap.has(node)) origTextMap.set(node, orig);
        var lead = (orig.match(/^\s*/) || [''])[0];
        var trail = (orig.match(/\s*$/) || [''])[0];
        var targetVal = lead + mapped[lang] + trail;
        if (node.nodeValue !== targetVal) node.nodeValue = targetVal;
        continue;
      }

      // Bo dem so mau may: "11 mẫu máy" / "218 mẫu"
      var cntM = origTrim.match(/^(\d+)\s*(mẫu máy|mẫu)$/i);
      if (cntM) {
        if (!origTextMap.has(node)) origTextMap.set(node, orig);
        var num = cntM[1];
        var isDevice = /mẫu máy/i.test(cntM[2]);
        var unit = lang === 'zh' ? (isDevice ? ' 款机型' : ' 款') : (lang === 'en' ? ' models' : (' ' + cntM[2].toLowerCase()));
        var nextCnt = (orig.match(/^\s*/) || [''])[0] + num + unit + (orig.match(/\s*$/) || [''])[0];
        if (node.nodeValue !== nextCnt) node.nodeValue = nextCnt;
        continue;
      }

      // Chuyen ve ban goc neu dang o VI va truoc do da bi dich
      if (lang === 'vi' && origTextMap.has(node) && node.nodeValue !== orig) {
        node.nodeValue = orig;
      }
    }
  }

  function applyAll(targetLang) {
    if (isApplying) return;
    isApplying = true;
    try {
      var lang = normalizeLang(targetLang || getActiveLang());
      applyBannerI18n(lang);
      applyHeaderAndMegaI18n(lang);
      applyDrawerI18n(lang);
      applySearchOverlayI18n(lang);
      applyTextNodeTranslations(lang);
      try {
        window.dispatchEvent(new CustomEvent('tw:langchange', { detail: { lang: lang, code: codeToBadge(lang) } }));
      } catch (_) {}
    } finally {
      isApplying = false;
    }
  }

  function switchLanguage(targetInput) {
    var target = normalizeLang(targetInput);
    saveLang(target);

    var langBtn = document.querySelector('#lang-toggle, .lang-toggle, [data-lang-toggle]');
    if (!langBtn) {
      document.documentElement.lang = target;
      applyAll(target);
      return;
    }

    var current = normalizeLang(document.documentElement.lang || 'vi');
    if (current === target) {
      applyAll(target);
      return;
    }

    // Thu bam nut ngon ngu goc de js/app.js cap nhat currentLang noi bo (toi da 3 lan)
    var tries = 0;
    function step() {
      var now = normalizeLang(document.documentElement.lang || 'vi');
      if (now === target || tries >= 3) {
        if (normalizeLang(document.documentElement.lang || 'vi') !== target) {
          document.documentElement.lang = target;
        }
        applyAll(target);
        return;
      }
      tries++;
      try { langBtn.click(); } catch (_) {}
      setTimeout(step, 85);
    }
    step();
  }

  // API cong khai de menu mobile & mega-menu goi truc tiep
  window.twI18n = {
    getLang: getActiveLang,
    getBadge: function () { return codeToBadge(getActiveLang()); },
    getPack: getPack,
    applyAll: applyAll,
    switchLanguage: switchLanguage
  };

  function boot() {
    // Khoi phuc ngon ngu da chon o trang truoc (neu co luu trong localStorage)
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (saved) {
      var normSaved = normalizeLang(saved);
      if (normSaved !== normalizeLang(document.documentElement.lang || 'vi')) {
        switchLanguage(normSaved);
      } else {
        applyAll(normSaved);
      }
    } else {
      applyAll(getActiveLang());
    }

    // Theo doi thay doi thuoc tinh <html lang="..."> tu js/app.js
    if (typeof MutationObserver === 'function') {
      var moLang = new MutationObserver(function () {
        if (isApplying) return;
        var cur = normalizeLang(document.documentElement.lang || 'vi');
        saveLang(cur);
        setTimeout(function () { applyAll(cur); }, 40);
      });
      moLang.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    // Theo doi click nut #lang-toggle tren desktop de luon dong bo ngay lap tuc
    document.addEventListener('click', function (e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      if (e.target.closest('#lang-toggle, .lang-toggle, [data-lang-toggle]')) {
        setTimeout(function () {
          var cur = normalizeLang(document.documentElement.lang || 'vi');
          saveLang(cur);
          applyAll(cur);
        }, 120);
      }
    }, true);

    // Chay lai sau khi banner / mega-menu / product list render dong
    setTimeout(function () { applyAll(getActiveLang()); }, 450);
    setTimeout(function () { applyAll(getActiveLang()); }, 1300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();