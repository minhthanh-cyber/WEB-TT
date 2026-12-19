// ============================================================
// THANH WIND - DỮ LIỆU & LOGIC HIỂN THỊ DANH MỤC ĐIỆN THOẠI
// ============================================================

const EXCHANGE_RATES = { USD: 26088, CNY: 3906 };

let allProducts = [];
let selectedBrand = "ALL";
let selectedSamsungSeries = "all";
let selectedXiaomiSeries = "all";
let selectedOppoSeries = "all";
let selectedVivoSeries = "all";
let selectedGoogleSeries = "all";
let selectedOnePlusSeries = "all";
let selectedSort = "featured";
let searchQuery = "";
const selectedVariantIndex = {};
const selectedColorIndex = {};
let currentView = "home";
let currentBlankTitle = "";
let currentDetailProductId = null;
let activeNewsArticleId = null;
let newsModalTrigger = null;
let viewTransitionElement = null;
let viewTransitionHandler = null;
let currentLanguage = "vi";
let themePreference = "light";
let searchDebounceTimer = null;
let searchCloseTimer = null;
let detailModalCloseTimer = null;
let mobileMenuCloseTimer = null;
let activeDetailTabKey = "config";
let searchProductIndex = [];
let activeSearchSuggestionIndex = -1;
let heroSlides = [];
let heroIndex = 0;
let heroTimer = null;
const HERO_AUTOPLAY_MS = 4000;

const TRANSLATIONS = {
  vi: {
    "brand.homeLabel": "Về trang chủ Thanh Wind",
    "site.title": "Thanh Wind - Danh mục Công nghệ",
    "nav.mainLabel": "Điều hướng chính",
    "nav.home": "Trang chủ",
    "nav.phones": "Điện thoại",
    "nav.news": "Tin tức",
    "nav.openMenu": "Mở menu điều hướng",
    "nav.closeMenu": "Đóng menu điều hướng",
    "nav.mobileMenuLabel": "Menu điều hướng trên điện thoại",
    "nav.bottomNavLabel": "Điều hướng nhanh dưới đáy",
    "nav.brandsShort": "Hãng",
    "nav.menuShort": "Menu",
    "nav.drawerSubtitle": "Danh mục điện thoại",
    "nav.brandsHeading": "Hãng điện thoại",
    "nav.backHome": "← Quay lại Trang chủ",
    "drawer.quickSearch": "Tìm kiếm nhanh",
    "drawer.themeLight": "Giao diện: Sáng",
    "drawer.themeDark": "Giao diện: Tối",
    "featured.badge": "Mới cập nhật",
    "featured.title": "Nổi bật gần đây",
    "featured.prev": "Mẫu trước",
    "featured.next": "Mẫu tiếp theo",
    "home.gotoPhones": "Xem tất cả điện thoại",
    "home.gotoNews": "Xem tin tức công nghệ",
    "pwa.install": "Cài đặt ứng dụng",
    "pwa.iosGuideHtml": "Trên Safari: nhấn <strong>Chia sẻ</strong> → chọn <strong>Thêm vào MH chính</strong> → nhấn <strong>Thêm</strong>.",
    "pwa.browserGuideHtml": "Mở menu trình duyệt <strong>(⋮)</strong> → chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào Màn hình chính</strong>.",
    "brands.iphone": "iPhone",
    "brands.samsung": "Samsung",
    "brands.xiaomi": "Xiaomi",
    "brands.vivo": "vivo",
    "brands.oppo": "OPPO",
    "brands.google": "Google Pixel",
    "brands.oneplus": "OnePlus",
    "pages.generic": "Thông tin",
    "theme.toggle": "Chuyển giao diện sáng hoặc tối",
    "theme.toDark": "Chuyển sang giao diện tối",
    "theme.toLight": "Chuyển sang giao diện sáng",
    "language.toggle": "Đổi ngôn ngữ",
    "language.label": "Ngôn ngữ",
    "language.menuLabel": "Chọn ngôn ngữ",
    "account.label": "Đăng nhập",
    "account.updating": "Tính năng tài khoản đang được cập nhật.",
    "account.close": "Đóng",
    "search.open": "Mở tìm kiếm",
    "search.close": "Đóng tìm kiếm",
    "search.clear": "Xóa từ khóa tìm kiếm",
    "search.title": "Tìm kiếm",
    "search.placeholder": "Tìm kiếm điện thoại, hãng sản xuất...",
    "search.hint": "Kết quả được lọc trực tiếp trên danh sách sản phẩm.",
    "search.quickLinks": "Liên kết nhanh",
    "search.quickBrands": "Liên kết nhanh",
    "search.suggestions": "Kết quả tìm kiếm",
    "search.viewAll": "Xem tất cả {count} sản phẩm phù hợp",
    "search.noSuggestions": "Không tìm thấy sản phẩm phù hợp.",
    "hero.sectionLabel": "Sản phẩm nổi bật Thanh Wind",
    "hero.explore": "Khám phá ngay",
    "hero.gotoSlide": "Chuyển tới slide {number}",
    "hero.badge.xiaomi18": "Xiaomi cao cấp",
    "hero.description.xiaomi18": "Thiết kế cao cấp, cụm camera nổi bật và trải nghiệm đỉnh cao thế hệ mới.",
    "hero.badge.iphoneDuo": "Thiết kế gập thế hệ mới",
    "hero.description.iphoneDuo": "Khám phá thiết kế màn hình gập và trải nghiệm iPhone Duo.",
    "hero.badge.oppo": "Diện mạo cao cấp",
    "hero.description.oppo": "Khám phá dòng OPPO Find X10 với thiết kế nổi bật và trải nghiệm cao cấp.",
    "hero.badge.oppoX9s": "Thiết kế nổi bật",
    "hero.description.oppoX9s": "Khám phá diện mạo mới của dòng OPPO Find X9s.",
    "hero.badge.vivo": "Nhiếp ảnh ZEISS",
    "hero.description.vivo": "Khám phá dòng Vivo X500 với thiết kế camera lấy cảm hứng từ máy ảnh.",
    "phones.title": "Điện thoại di động",
    "phones.noticeTitle": "Thông báo",
    "phones.notice": "Đây là trang thông tin dùng để cập nhật giá thị trường tại Việt Nam, không phải trang bán hàng. Trân trọng cảm ơn quý khách.",
    "phones.noticeConfirm": "Đã hiểu",
    "phones.noticeClose": "Đóng thông báo",
    "phones.brandCount": "{count} mẫu máy",
    "phones.viewBrandAll": "Xem tất cả →",
    "filters.allBrands": "Tất cả Model",
    "filters.samsungSeriesGroup": "Lọc dòng Samsung",
    "filters.samsungSeriesAll": "Tất cả Samsung",
    "filters.samsungSeriesS": "Galaxy S",
    "filters.samsungSeriesA": "Galaxy A",
    "filters.samsungSeriesFold": "Galaxy Fold",
    "filters.xiaomiSeriesGroup": "Lọc dòng Xiaomi",
    "filters.xiaomiSeriesAll": "Tất cả",
    "filters.oppoSeriesGroup": "Lọc dòng OPPO",
    "filters.oppoSeriesAll": "Tất cả",
    "filters.vivoSeriesGroup": "Lọc dòng Vivo",
    "filters.vivoSeriesAll": "Tất cả",
    "filters.googleSeriesGroup": "Lọc dòng Google Pixel",
    "filters.googleSeriesAll": "Tất cả",
    "filters.oneplusSeriesGroup": "Lọc dòng OnePlus",
    "filters.oneplusSeriesAll": "Tất cả",
    "filters.sort": "Sắp xếp:",
    "filters.featured": "Nổi bật nhất",
    "filters.priceLowHigh": "Giá thấp → cao",
    "filters.priceHighLow": "Giá cao → thấp",
    "status.updating": "Trang đang được cập nhật. Vui lòng quay lại sau.",
    "search.noResults": "Danh mục đang được cập nhật. Vui lòng quay lại sau.",
    "news.badge": "Tin công nghệ",
    "news.sectionTitle": "Tin tức nổi bật",
    "news.viewAll": "Xem tất cả tin tức",
    "news.category": "Danh mục",
    "news.latest": "Mới nhất",
    "news.published": "Ngày đăng",
    "news.source": "Nguồn",
    "news.readArticle": "Đọc bài viết",
    "news.close": "Đóng bài viết",
    "news.modalLabel": "Bài viết tin tức",
    "modal.title": "Thông số kỹ thuật",
    "modal.tabsLabel": "Nhóm thông số kỹ thuật",
    "modal.close": "Đóng bảng thông số",
    "modal.version": "Phiên bản",
    "modal.storageLabel": "Dung lượng",
    "modal.colorLabel": "Màu sắc",
    "modal.color": "Màu sắc:",
    "modal.chooseColor": "Chọn màu sản phẩm",
    "modal.priceNote": "Giá tham khảo tại Việt Nam",
    "modal.screen": "Màn hình",
    "modal.camera": "Camera",
    "modal.chip": "Vi xử lý",
    "modal.battery": "Pin & Sạc",
    "modal.brand": "Hãng",
    "modal.updating": "Đang cập nhật",
    "modal.tabUpdating": "Thông tin chi tiết cho mục này đang được cập nhật.",
    "modal.notSupported": "Không hỗ trợ",
    "modal.group.config": "Cấu hình & Bộ nhớ",
    "modal.group.cameraDisplay": "Camera & Màn hình",
    "modal.group.battery": "Pin & Sạc",
    "modal.group.utilities": "Tiện ích",
    "modal.group.connectivity": "Kết nối",
    "modal.group.design": "Thiết kế & Chất liệu",
    "modal.spec.os": "Hệ điều hành",
    "modal.spec.chipset": "Chip xử lý (CPU)",
    "modal.spec.cpu": "Tốc độ CPU",
    "modal.spec.gpu": "Chip đồ họa (GPU)",
    "modal.spec.ram": "RAM",
    "modal.spec.storage": "Dung lượng lưu trữ",
    "modal.spec.sdCard": "Thẻ nhớ",
    "modal.spec.contacts": "Danh bạ",
    "modal.spec.rearCamera": "Camera sau",
    "modal.spec.rearVideo": "Quay video sau",
    "modal.spec.frontCamera": "Camera trước",
    "modal.spec.secondaryCamera": "Camera phụ",
    "modal.spec.frontVideo": "Quay video trước",
    "modal.spec.screenTech": "Công nghệ màn hình",
    "modal.spec.screenResolution": "Độ phân giải",
    "modal.spec.screenSize": "Màn hình rộng",
    "modal.spec.refreshRate": "Tần số quét",
    "modal.spec.maxBrightness": "Độ sáng tối đa",
    "modal.spec.screenGlass": "Mặt kính cảm ứng",
    "modal.spec.batteryCapacity": "Dung lượng pin",
    "modal.spec.batteryType": "Loại pin",
    "modal.spec.chargingPort": "Cổng sạc",
    "modal.spec.chargingTech": "Công nghệ sạc",
    "modal.spec.security": "Bảo mật nâng cao",
    "modal.spec.waterResistance": "Kháng nước, bụi",
    "modal.spec.specialFeatures": "Tính năng đặc biệt",
    "modal.spec.sensors": "Cảm biến",
    "modal.spec.audio": "Ghi âm / Loa / Âm thanh",
    "modal.spec.network": "Mạng di động",
    "modal.spec.sim": "SIM",
    "modal.spec.wifi": "Wi-Fi",
    "modal.spec.gps": "GPS",
    "modal.spec.bluetooth": "Bluetooth",
    "modal.spec.nfc": "NFC",
    "modal.spec.ports": "Cổng kết nối / Tai nghe",
    "modal.spec.designStyle": "Thiết kế",
    "modal.spec.material": "Chất liệu",
    "modal.spec.dimensions": "Kích thước",
    "modal.spec.weight": "Khối lượng",
    "modal.spec.releaseDate": "Thời điểm ra mắt",
    "product.official": "Chính hãng",
    "product.specs": "Thông số kỹ thuật →",
    "product.colors": "Các màu sắc",
    "footer.about": "Thanh Wind mang đến thông tin công nghệ, điện thoại nổi bật và trải nghiệm lựa chọn sản phẩm trực quan, dễ dàng.",
    "footer.connect": "KẾT NỐI",
    "footer.follow": "Theo dõi các kênh chính thức của Thanh Wind.",
    "footer.contactEmail": "Email liên hệ:",
    "footer.facebook": "Facebook",
    "footer.tiktok": "TikTok",
    "footer.youtube": "YouTube",
    "footer.email": "Email",
    "footer.copyright": "© 2026 Thanh Wind. Đã đăng ký bản quyền.",
    "footer.privacy": "CHÍNH SÁCH BẢO MẬT",
    "footer.terms": "ĐIỀU KHOẢN SỬ DỤNG",
    "footer.cookies": "CHÍNH SÁCH COOKIE",
    "footer.backToTop": "Cuộn lên đầu trang",
  },
  en: {
    "brand.homeLabel": "Go to Thanh Wind home",
    "site.title": "Thanh Wind - Technology Catalog",
    "nav.mainLabel": "Main navigation",
    "nav.home": "Home",
    "nav.phones": "Phones",
    "nav.news": "News",
    "nav.openMenu": "Open navigation menu",
    "nav.closeMenu": "Close navigation menu",
    "nav.mobileMenuLabel": "Mobile navigation menu",
    "nav.bottomNavLabel": "Bottom quick navigation",
    "nav.brandsShort": "Brands",
    "nav.menuShort": "Menu",
    "nav.drawerSubtitle": "Phone Catalog",
    "nav.brandsHeading": "Phone Brands",
    "nav.backHome": "← Back to Home",
    "drawer.quickSearch": "Quick search",
    "drawer.themeLight": "Theme: Light",
    "drawer.themeDark": "Theme: Dark",
    "featured.badge": "Just updated",
    "featured.title": "Recently featured",
    "featured.prev": "Previous model",
    "featured.next": "Next model",
    "home.gotoPhones": "View all phones",
    "home.gotoNews": "View tech news",
    "pwa.install": "Install App",
    "pwa.iosGuideHtml": "In Safari: tap <strong>Share</strong> → select <strong>Add to Home Screen</strong> → tap <strong>Add</strong>.",
    "pwa.browserGuideHtml": "Open the browser menu <strong>(⋮)</strong> → select <strong>Install app</strong> or <strong>Add to Home screen</strong>.",
    "brands.iphone": "iPhone",
    "brands.samsung": "Samsung",
    "brands.xiaomi": "Xiaomi",
    "brands.vivo": "vivo",
    "brands.oppo": "OPPO",
    "brands.google": "Google Pixel",
    "brands.oneplus": "OnePlus",
    "pages.generic": "Information",
    "theme.toggle": "Toggle light or dark mode",
    "theme.toDark": "Switch to dark mode",
    "theme.toLight": "Switch to light mode",
    "language.toggle": "Change language",
    "language.label": "Language",
    "language.menuLabel": "Choose a language",
    "account.label": "Login",
    "account.updating": "Account features are being updated.",
    "account.close": "Close",
    "search.open": "Open search",
    "search.close": "Close search",
    "search.clear": "Clear search",
    "search.title": "Search",
    "search.placeholder": "Search phones, brands...",
    "search.hint": "Results are filtered directly in the product list.",
    "search.quickLinks": "Quick Links",
    "search.quickBrands": "Quick Links",
    "search.suggestions": "Search results",
    "search.viewAll": "View all {count} matching products",
    "search.noSuggestions": "No matching products found.",
    "hero.sectionLabel": "Featured Thanh Wind products",
    "hero.explore": "Explore Now",
    "hero.gotoSlide": "Go to slide {number}",
    "hero.badge.xiaomi18": "Xiaomi Flagship",
    "hero.description.xiaomi18": "Premium design, a distinctive camera system, and a new-generation flagship experience.",
    "hero.badge.iphoneDuo": "Next-Generation Foldable",
    "hero.description.iphoneDuo": "Explore the foldable design and experience of iPhone Duo.",
    "hero.badge.oppo": "Flagship Design",
    "hero.description.oppo": "Discover the OPPO Find X10 series, with a distinctive design and premium feel.",
    "hero.badge.oppoX9s": "Distinctive Design",
    "hero.description.oppoX9s": "Discover the refreshed look of the OPPO Find X9s series.",
    "hero.badge.vivo": "ZEISS Imaging",
    "hero.description.vivo": "Discover the Vivo X500 Series and its camera-inspired design.",
    "phones.title": "Mobile Phones",
    "phones.noticeTitle": "Notice",
    "phones.notice": "This is an informational page for updating market prices in Vietnam, not an online store. Thank you very much.",
    "phones.noticeConfirm": "Got it",
    "phones.noticeClose": "Close notice",
    "phones.brandCount": "{count} models",
    "phones.viewBrandAll": "View all →",
    "filters.allBrands": "All Models",
    "filters.samsungSeriesGroup": "Filter Samsung series",
    "filters.samsungSeriesAll": "All Samsung",
    "filters.samsungSeriesS": "Galaxy S",
    "filters.samsungSeriesA": "Galaxy A",
    "filters.samsungSeriesFold": "Galaxy Fold",
    "filters.xiaomiSeriesGroup": "Filter Xiaomi lineup",
    "filters.xiaomiSeriesAll": "All",
    "filters.oppoSeriesGroup": "Filter OPPO lineup",
    "filters.oppoSeriesAll": "All",
    "filters.vivoSeriesGroup": "Filter Vivo lineup",
    "filters.vivoSeriesAll": "All",
    "filters.googleSeriesGroup": "Filter Google Pixel lineup",
    "filters.googleSeriesAll": "All",
    "filters.oneplusSeriesGroup": "Filter OnePlus lineup",
    "filters.oneplusSeriesAll": "All",
    "filters.sort": "Sort by:",
    "filters.featured": "Featured",
    "filters.priceLowHigh": "Price: low to high",
    "filters.priceHighLow": "Price: high to low",
    "status.updating": "This page is being updated. Please check back later.",
    "search.noResults": "This category is being updated. Please check back later.",
    "news.badge": "Tech News",
    "news.sectionTitle": "Featured News",
    "news.viewAll": "View all news",
    "news.category": "Category",
    "news.latest": "Latest",
    "news.published": "Published",
    "news.source": "Source",
    "news.readArticle": "Read article",
    "news.close": "Close article",
    "news.modalLabel": "News article",
    "modal.title": "Specifications",
    "modal.tabsLabel": "Specification categories",
    "modal.close": "Close",
    "modal.version": "Version",
    "modal.storageLabel": "Storage",
    "modal.colorLabel": "Color",
    "modal.color": "Color:",
    "modal.chooseColor": "Choose a product color",
    "modal.priceNote": "Reference price in Vietnam",
    "modal.screen": "Display",
    "modal.camera": "Camera",
    "modal.chip": "Processor",
    "modal.battery": "Battery & Charging",
    "modal.brand": "Brand",
    "modal.updating": "Updating",
    "modal.tabUpdating": "Detailed specifications for this section are being updated.",
    "modal.notSupported": "Not supported",
    "modal.group.config": "Performance & Memory",
    "modal.group.cameraDisplay": "Camera & Display",
    "modal.group.battery": "Battery & Charging",
    "modal.group.utilities": "Utilities",
    "modal.group.connectivity": "Connectivity",
    "modal.group.design": "Design & Materials",
    "modal.spec.os": "Operating System",
    "modal.spec.chipset": "Processor (CPU)",
    "modal.spec.cpu": "CPU Speed",
    "modal.spec.gpu": "Graphics (GPU)",
    "modal.spec.ram": "RAM",
    "modal.spec.storage": "Internal Storage",
    "modal.spec.sdCard": "Memory Card",
    "modal.spec.contacts": "Contacts",
    "modal.spec.rearCamera": "Rear Camera",
    "modal.spec.rearVideo": "Rear Video",
    "modal.spec.frontCamera": "Front Camera",
    "modal.spec.secondaryCamera": "Secondary Camera",
    "modal.spec.frontVideo": "Front Video",
    "modal.spec.screenTech": "Display Technology",
    "modal.spec.screenResolution": "Resolution",
    "modal.spec.screenSize": "Screen Size",
    "modal.spec.refreshRate": "Refresh Rate",
    "modal.spec.maxBrightness": "Peak Brightness",
    "modal.spec.screenGlass": "Display Glass",
    "modal.spec.batteryCapacity": "Battery Capacity",
    "modal.spec.batteryType": "Battery Type",
    "modal.spec.chargingPort": "Charging Port",
    "modal.spec.chargingTech": "Charging Technology",
    "modal.spec.security": "Security",
    "modal.spec.waterResistance": "Water & Dust Resistance",
    "modal.spec.specialFeatures": "Special Features",
    "modal.spec.sensors": "Sensors",
    "modal.spec.audio": "Audio & Recording",
    "modal.spec.network": "Mobile Network",
    "modal.spec.sim": "SIM",
    "modal.spec.wifi": "Wi-Fi",
    "modal.spec.gps": "GPS",
    "modal.spec.bluetooth": "Bluetooth",
    "modal.spec.nfc": "NFC",
    "modal.spec.ports": "Ports / Audio Jack",
    "modal.spec.designStyle": "Design",
    "modal.spec.material": "Materials",
    "modal.spec.dimensions": "Dimensions",
    "modal.spec.weight": "Weight",
    "modal.spec.releaseDate": "Release Date",
    "product.official": "Official",
    "product.specs": "Specifications →",
    "product.colors": "Available colors",
    "footer.about": "Thanh Wind brings you technology news, standout phones, and an intuitive, easy product discovery experience.",
    "footer.connect": "CONNECT",
    "footer.follow": "Follow Thanh Wind's official channels.",
    "footer.contactEmail": "Contact email:",
    "footer.facebook": "Facebook",
    "footer.tiktok": "TikTok",
    "footer.youtube": "YouTube",
    "footer.email": "Email",
    "footer.copyright": "© 2026 Thanh Wind. All rights reserved.",
    "footer.privacy": "PRIVACY POLICY",
    "footer.terms": "TERMS OF USE",
    "footer.cookies": "COOKIE POLICY",
    "footer.backToTop": "Back to top",
  },
  zh: {
    "brand.homeLabel": "返回 Thanh Wind 首页",
    "site.title": "Thanh Wind - 科技产品目录",
    "nav.mainLabel": "主导航",
    "nav.home": "首页",
    "nav.phones": "手机",
    "nav.news": "资讯",
    "nav.openMenu": "打开导航菜单",
    "nav.closeMenu": "关闭导航菜单",
    "nav.mobileMenuLabel": "移动端导航菜单",
    "nav.bottomNavLabel": "底部快捷导航",
    "nav.brandsShort": "品牌",
    "nav.menuShort": "菜单",
    "nav.drawerSubtitle": "手机目录",
    "nav.brandsHeading": "手机品牌",
    "nav.backHome": "← 返回首页",
    "drawer.quickSearch": "快速搜索",
    "drawer.themeLight": "外观：浅色",
    "drawer.themeDark": "外观：深色",
    "featured.badge": "最新更新",
    "featured.title": "近期精选",
    "featured.prev": "上一款",
    "featured.next": "下一款",
    "home.gotoPhones": "查看全部手机",
    "home.gotoNews": "查看科技资讯",
    "pwa.install": "安装应用",
    "pwa.iosGuideHtml": "在 Safari 中：点击<strong>分享</strong> → 选择<strong>添加到主屏幕</strong> → 点击<strong>添加</strong>。",
    "pwa.browserGuideHtml": "打开浏览器菜单 <strong>(⋮)</strong> → 选择<strong>安装应用</strong>或<strong>添加到主屏幕</strong>。",
    "brands.iphone": "iPhone",
    "brands.samsung": "三星",
    "brands.xiaomi": "小米",
    "brands.vivo": "vivo",
    "brands.oppo": "OPPO",
    "brands.google": "Google Pixel",
    "brands.oneplus": "OnePlus",
    "pages.generic": "信息",
    "theme.toggle": "切换浅色或深色模式",
    "theme.toDark": "切换到深色模式",
    "theme.toLight": "切换到浅色模式",
    "language.toggle": "切换语言",
    "language.label": "语言",
    "language.menuLabel": "选择语言",
    "account.label": "登录",
    "account.updating": "账户功能正在更新中。",
    "account.close": "关闭",
    "search.open": "打开搜索",
    "search.close": "关闭搜索",
    "search.clear": "清除搜索内容",
    "search.title": "搜索",
    "search.placeholder": "搜索手机、品牌...",
    "search.hint": "搜索结果会直接在产品列表中筛选。",
    "search.quickLinks": "快速链接",
    "search.quickBrands": "快速链接",
    "search.suggestions": "搜索结果",
    "search.viewAll": "查看全部 {count} 个匹配产品",
    "search.noSuggestions": "未找到匹配的产品。",
    "hero.sectionLabel": "Thanh Wind 热门产品",
    "hero.explore": "立即探索",
    "hero.gotoSlide": "跳转到第 {number} 张幻灯片",
    "hero.badge.xiaomi18": "小米旗舰",
    "hero.description.xiaomi18": "高端设计、醒目的影像系统与新一代旗舰体验。",
    "hero.badge.iphoneDuo": "新一代折叠设计",
    "hero.description.iphoneDuo": "探索 iPhone Duo 的折叠设计与使用体验。",
    "hero.badge.oppo": "旗舰设计",
    "hero.description.oppo": "探索 OPPO Find X10 系列的独特设计与高端体验。",
    "hero.badge.oppoX9s": "独特设计",
    "hero.description.oppoX9s": "了解 OPPO Find X9s 系列焕新的外观设计。",
    "hero.badge.vivo": "蔡司影像",
    "hero.description.vivo": "探索 Vivo X500 系列的相机灵感设计。",
    "phones.title": "智能手机",
    "phones.noticeTitle": "通知",
    "phones.notice": "本页面仅用于更新越南市场参考价格，并非销售网站。衷心感谢您的关注与支持。",
    "phones.noticeConfirm": "知道了",
    "phones.noticeClose": "关闭通知",
    "phones.brandCount": "{count} 款机型",
    "phones.viewBrandAll": "查看全部 →",
    "filters.allBrands": "全部机型",
    "filters.samsungSeriesGroup": "筛选三星系列",
    "filters.samsungSeriesAll": "全部三星",
    "filters.samsungSeriesS": "Galaxy S",
    "filters.samsungSeriesA": "Galaxy A",
    "filters.samsungSeriesFold": "Galaxy Fold",
    "filters.xiaomiSeriesGroup": "筛选小米系列",
    "filters.xiaomiSeriesAll": "全部",
    "filters.oppoSeriesGroup": "筛选 OPPO 系列",
    "filters.oppoSeriesAll": "全部",
    "filters.vivoSeriesGroup": "筛选 vivo 系列",
    "filters.vivoSeriesAll": "全部",
    "filters.googleSeriesGroup": "筛选 Google Pixel 系列",
    "filters.googleSeriesAll": "全部",
    "filters.oneplusSeriesGroup": "筛选 OnePlus 系列",
    "filters.oneplusSeriesAll": "全部",
    "filters.sort": "排序：",
    "filters.featured": "综合推荐",
    "filters.priceLowHigh": "价格从低到高",
    "filters.priceHighLow": "价格从高到低",
    "status.updating": "页面正在更新，请稍后再来。",
    "search.noResults": "该分类正在更新，请稍后再来。",
    "news.badge": "科技资讯",
    "news.sectionTitle": "热门资讯",
    "news.viewAll": "查看全部资讯",
    "news.category": "类别",
    "news.latest": "最新",
    "news.published": "发布日期",
    "news.source": "来源",
    "news.readArticle": "阅读文章",
    "news.close": "关闭文章",
    "news.modalLabel": "新闻文章",
    "modal.title": "参数配置",
    "modal.tabsLabel": "参数分类",
    "modal.close": "关闭",
    "modal.version": "版本",
    "modal.storageLabel": "存储容量",
    "modal.colorLabel": "颜色",
    "modal.color": "颜色：",
    "modal.chooseColor": "选择产品颜色",
    "modal.priceNote": "越南市场参考价格",
    "modal.screen": "屏幕",
    "modal.camera": "影像",
    "modal.chip": "处理器",
    "modal.battery": "电池与充电",
    "modal.brand": "品牌",
    "modal.updating": "更新中",
    "modal.tabUpdating": "该分类的详细参数正在更新中。",
    "modal.notSupported": "不支持",
    "modal.group.config": "性能与存储",
    "modal.group.cameraDisplay": "影像与屏幕",
    "modal.group.battery": "电池与充电",
    "modal.group.utilities": "实用功能",
    "modal.group.connectivity": "连接与网络",
    "modal.group.design": "设计与材质",
    "modal.spec.os": "操作系统",
    "modal.spec.chipset": "处理器 (CPU)",
    "modal.spec.cpu": "CPU 主频",
    "modal.spec.gpu": "图形处理器 (GPU)",
    "modal.spec.ram": "运行内存 (RAM)",
    "modal.spec.storage": "机身存储",
    "modal.spec.sdCard": "扩展存储卡",
    "modal.spec.contacts": "通讯录容量",
    "modal.spec.rearCamera": "后置摄像头",
    "modal.spec.rearVideo": "后置视频录制",
    "modal.spec.frontCamera": "前置摄像头",
    "modal.spec.secondaryCamera": "副屏摄像头",
    "modal.spec.frontVideo": "前置视频录制",
    "modal.spec.screenTech": "屏幕技术",
    "modal.spec.screenResolution": "屏幕分辨率",
    "modal.spec.screenSize": "屏幕尺寸",
    "modal.spec.refreshRate": "刷新率",
    "modal.spec.maxBrightness": "峰值亮度",
    "modal.spec.screenGlass": "屏幕玻璃",
    "modal.spec.batteryCapacity": "电池容量",
    "modal.spec.batteryType": "电池类型",
    "modal.spec.chargingPort": "充电接口",
    "modal.spec.chargingTech": "充电技术",
    "modal.spec.security": "生物识别",
    "modal.spec.waterResistance": "防尘防水",
    "modal.spec.specialFeatures": "特色功能",
    "modal.spec.sensors": "传感器",
    "modal.spec.audio": "录音 / 扬声器 / 音频",
    "modal.spec.network": "移动网络",
    "modal.spec.sim": "SIM 卡",
    "modal.spec.wifi": "Wi-Fi",
    "modal.spec.gps": "定位导航 (GPS)",
    "modal.spec.bluetooth": "蓝牙",
    "modal.spec.nfc": "NFC",
    "modal.spec.ports": "接口 / 耳机孔",
    "modal.spec.designStyle": "机身设计",
    "modal.spec.material": "机身材质",
    "modal.spec.dimensions": "机身尺寸",
    "modal.spec.weight": "机身重量",
    "modal.spec.releaseDate": "发布时间",
    "product.official": "正品",
    "product.specs": "参数配置 →",
    "product.colors": "可选颜色",
    "footer.about": "Thanh Wind 为您带来科技资讯、热门手机，以及直观便捷的产品选购体验。",
    "footer.connect": "关注我们",
    "footer.follow": "关注 Thanh Wind 官方社交平台。",
    "footer.contactEmail": "联系邮箱：",
    "footer.facebook": "Facebook",
    "footer.tiktok": "TikTok",
    "footer.youtube": "YouTube",
    "footer.email": "电子邮件",
    "footer.copyright": "© 2026 Thanh Wind。保留所有权利。",
    "footer.privacy": "隐私政策",
    "footer.terms": "使用条款",
    "footer.cookies": "网站数据使用政策",
    "footer.backToTop": "返回顶部",
  },
};

const PAGE_TITLE_KEYS = {
  "Tin tức": "nav.news",
  "Facebook Thanh Wind": "footer.facebook",
  "TikTok Thanh Wind": "footer.tiktok",
  "YouTube Thanh Wind": "footer.youtube",
  "Email Thanh Wind": "footer.email",
  "Chính sách bảo mật": "footer.privacy",
  "Điều khoản sử dụng": "footer.terms",
  "Chính sách cookie": "footer.cookies",
};

const NEWS_ARTICLES = [
  {
    id: "siri-ai-10-cach-dung-dang-thu",
    isLatest: true,
    thumbnail:
      "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-1-1797301581672-497xgu639329235818253872.jpg",
    introImage: "cover",
    date: "15/12/2026",
    source: "Thanh Wind Official • Tổng hợp từ TopZone",
    category: {
      vi: "Apple / iOS",
      en: "Apple / iOS",
      zh: "Apple / iOS",
    },
    title: {
      vi: "Tính năng Siri AI hỗ trợ tiếng Việt với 10 cách dùng đáng thử",
      en: "Vietnamese Siri AI: 10 Useful Features Worth Trying",
      zh: "支持越南语的 Siri AI：10 个值得尝试的实用功能",
    },
    summary: {
      vi: "Siri AI chính thức hỗ trợ tiếng Việt từ iOS 27.3, mở ra loạt tác vụ thông minh từ dọn hộp thư, tìm giờ trống trên Lịch, tra cứu dinh dưỡng món ăn đến tìm kiếm hình ảnh và hỏi đáp trực tiếp trên màn hình.",
      en: "Siri AI officially supports Vietnamese starting with iOS 27.3, unlocking smart workflows from inbox cleanup, calendar scheduling, and meal nutrition lookup to visual search and on-screen Q&A.",
      zh: "从 iOS 27.3 开始，Siri AI 正式支持越南语，解锁批量整理邮件、日历空闲时段建议、食物营养查询、视觉搜索以及屏幕内容直接问答等智慧体验。",
    },
    images: {
      cover:
        "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-1-1797301581672-497xgu639329235818253872.jpg",
      calendar:
        "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-2-1797301583483-thqki2639329235836302229.jpg",
      nutrition:
        "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-3-1797304759637-kwq2td639329267597326595.jpg",
      readPage:
        "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-4-1797303455773-mhxjpl639329254558940264.jpg",
      poster:
        "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-5-1797301630415-jq95t7639329236305944129.jpg",
      ecosystem:
        "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-6-1797301701894-2spfyo639329237020797144.jpg",
      visualSearch:
        "assets/images/news/4/tinh-nang-dang-thu-voi-siri-ai-tz-7-1797303460951-gmvckv639329254610418454.jpg",
    },
    content: {
      vi: {
        intro:
          "Từ bản cập nhật iOS 27.3, Siri AI tích hợp Apple Intelligence đã hiểu và phản hồi tiếng Việt tự nhiên hơn hẳn thế hệ cũ. Dưới đây là 10 cách sử dụng thực tế giúp bạn khai thác tối đa trợ lý thông minh này trên iPhone, iPad và Mac.",
        sections: [
          {
            heading: "1. Dọn hộp thư đến hàng loạt trong ứng dụng Mail",
            paragraphs: [
              "Khi liên kết tài khoản email vào ứng dụng Mail mặc định, bạn có thể ra lệnh cho Siri AI lọc, gom nhóm hoặc di chuyển tối đa 1.000 thư cùng lúc theo chủ đề công việc, học tập hoặc thư quảng cáo.",
            ],
          },
          {
            heading: "2. Chọn ảnh đẹp và tạo album nhanh trong Ảnh",
            paragraphs: [
              "Thay vì tự lướt hàng trăm tấm hình sau mỗi chuyến đi hoặc buổi tiệc, bạn chỉ cần nhờ Siri chọn những bức ảnh nổi bật nhất và gom tự động vào một album kỷ niệm mới.",
            ],
          },
          {
            heading: "3. Tìm khung giờ trống và dời lịch họp thông minh",
            paragraphs: [
              "Khi lịch làm việc bị chồng chéo, Siri AI có thể kiểm tra trực tiếp ứng dụng Lịch, tìm khung giờ rảnh tiếp theo và đề xuất dời cuộc hẹn phù hợp chỉ bằng một câu lệnh.",
            ],
            image: "calendar",
          },
          {
            heading: "4. Quản lý tab Safari và hỏi đáp nội dung tài liệu",
            paragraphs: [
              "Siri có thể phân loại, đóng hoặc sắp xếp nhiều tab Safari cùng lúc. Đáng chú ý hơn, trợ lý đọc hiểu toàn bộ trang web hoặc tài liệu đang mở trên màn hình để trả lời ngay câu hỏi chi tiết của bạn.",
            ],
            image: "readPage",
          },
          {
            heading: "5. Tra cứu dữ liệu giấc ngủ và ghi nhanh chỉ số sức khỏe",
            paragraphs: [
              "Bạn có thể hỏi nhanh điểm giấc ngủ trung bình, quãng đường chạy bộ dài nhất trong năm hoặc yêu cầu Siri ghi lại thời điểm uống thuốc, triệu chứng hằng ngày vào ứng dụng Sức Khỏe.",
            ],
          },
          {
            heading: "6. Nhận diện món ăn và tra cứu giá trị dinh dưỡng",
            paragraphs: [
              "Kết hợp Trí tuệ thị giác (Visual Intelligence), chỉ cần hướng camera hoặc chọn ảnh món ăn, hệ thống sẽ nhận diện tên món và hiển thị thông tin dinh dưỡng trực quan ngay trên màn hình.",
            ],
            image: "nutrition",
          },
          {
            heading: "7. Quét áp phích sự kiện để thêm vào Lịch",
            paragraphs: [
              "Khi chụp hoặc xem tờ rơi, poster sự kiện trên iPhone và iPad, Siri AI tự động trích xuất ngày giờ, lịch trình chi tiết và hiện nút Thêm vào Lịch (Add to Calendar) nhanh chóng.",
            ],
            image: "poster",
          },
          {
            heading: "8. Tìm kiếm hình ảnh sản phẩm trực quan từ màn hình",
            paragraphs: [
              "Khi bắt gặp món đồ ưng ý trên ảnh hoặc trình duyệt, bạn có thể khoanh chọn để tìm kiếm hình ảnh tương tự và đối chiếu giá trên các nền tảng mua sắm quen thuộc.",
            ],
            image: "visualSearch",
          },
          {
            heading: "9. Soạn thảo, tóm tắt văn bản và lọc thông tin từ Spotlight",
            paragraphs: [
              "Từ thanh tìm kiếm Spotlight hoặc giao diện Hỏi Siri, người dùng có thể yêu cầu viết nháp email theo lịch rảnh, tóm tắt ghi chú dài hoặc trích xuất lịch hẹn từ tin nhắn, thư thoại.",
            ],
          },
          {
            heading: "10. Phối hợp đa ứng dụng & thiết bị Apple đồng bộ",
            paragraphs: [
              "Siri AI hoạt động xuyên suốt giữa iPhone, iPad, Mac và hệ thống Smart Home, cho phép thực hiện chuỗi thao tác nhiều bước chỉ trong một câu nói tiếng Việt tự nhiên.",
              "Lưu ý: Để sử dụng Siri AI tiếng Việt, thiết bị cần thuộc dòng máy hỗ trợ Apple Intelligence (từ iPhone 15 Pro trở lên, iPad/Mac chip M-series) và đã nâng cấp lên iOS/iPadOS/macOS 27.3 trở lên.",
            ],
            image: "ecosystem",
          },
        ],
      },
      en: {
        intro:
          "Starting with iOS 27.3, Siri AI powered by Apple Intelligence understands and responds in Vietnamese much more naturally. Here are 10 practical ways to get the most out of this smarter assistant across iPhone, iPad, and Mac.",
        sections: [
          {
            heading: "1. Bulk-clean your inbox in Apple Mail",
            paragraphs: [
              "Once your email account is connected to Mail, you can ask Siri AI to sort, group, or move up to 1,000 emails at once into folders for work, school, or newsletters.",
            ],
          },
          {
            heading: "2. Pick top photos and create albums automatically",
            paragraphs: [
              "Instead of scrolling through hundreds of shots after an event, ask Siri to select the best moments and organize them into a new memory album.",
            ],
          },
          {
            heading: "3. Find open slots and reschedule conflicting meetings",
            paragraphs: [
              "When meetings overlap, Siri AI checks your Calendar availability, identifies the next open slot, and proposes a clean reschedule in seconds.",
            ],
            image: "calendar",
          },
          {
            heading: "4. Manage Safari tabs and ask about on-screen pages",
            paragraphs: [
              "Siri can group, move, or close multiple Safari tabs together and read the full web page or document on screen to answer specific questions.",
            ],
            image: "readPage",
          },
          {
            heading: "5. Check sleep metrics and log health notes",
            paragraphs: [
              "Ask for your average sleep score or longest run of the year, or have Siri quickly log medication times and daily health notes in the Health app.",
            ],
          },
          {
            heading: "6. Recognize dishes and look up nutrition facts",
            paragraphs: [
              "With Visual Intelligence, pointing your camera or selecting a food photo lets you identify the dish and view clear nutritional insights on screen.",
            ],
            image: "nutrition",
          },
          {
            heading: "7. Scan event posters and add them to Calendar",
            paragraphs: [
              "When viewing a flyer or event schedule on iPhone or iPad, Siri AI extracts dates and times automatically and surfaces an instant Add to Calendar action.",
            ],
            image: "poster",
          },
          {
            heading: "8. Search visually for products directly from your screen",
            paragraphs: [
              "Spot an item you like in a photo or webpage and trigger visual search to find matching products across popular shopping platforms.",
            ],
            image: "visualSearch",
          },
          {
            heading: "9. Draft text, summarize notes, and query via Spotlight",
            paragraphs: [
              "From Spotlight or Type to Siri, ask Siri to draft emails based on your free calendar slots, summarize long notes, or extract reminders from voicemails and messages.",
            ],
          },
          {
            heading: "10. Cross-app workflows across the Apple ecosystem",
            paragraphs: [
              "Siri AI works seamlessly across iPhone, iPad, Mac, and Smart Home accessories, handling multi-step requests from a single natural command.",
              "Note: Vietnamese Siri AI requires an Apple Intelligence-compatible device (iPhone 15 Pro or newer, or Apple silicon iPad/Mac) running version 27.3 or later.",
            ],
            image: "ecosystem",
          },
        ],
      },
      zh: {
        intro:
          "自 iOS 27.3 起，结合 Apple Intelligence 的 Siri AI 正式支持越南语，语义理解和对话响应更加自然。以下是在 iPhone、iPad 和 Mac 上最值得体验的 10 种实用方式。",
        sections: [
          {
            heading: "1. 在邮件应用中批量整理收件箱",
            paragraphs: [
              "将邮箱绑定到系统“邮件”应用后，可让 Siri AI 一次性分类、归档或移动多达 1,000 封邮件，轻松区分工作、学习与推广信息。",
            ],
          },
          {
            heading: "2. 自动挑选照片并生成相册",
            paragraphs: [
              "聚会或旅行结束后，无需手动翻找数百张照片，让 Siri 筛选出精彩瞬间并自动创建新的回忆相册。",
            ],
          },
          {
            heading: "3. 查找空闲时段并重新安排冲突日程",
            paragraphs: [
              "遇到会议时间重叠时，Siri AI 会查看“日历”中的空档，并快速给出新的会议时间建议。",
            ],
            image: "calendar",
          },
          {
            heading: "4. 管理 Safari 标签页并针对页面内容提问",
            paragraphs: [
              "Siri 支持批量整理或关闭 Safari 标签页，还能读取当前网页或文档的完整内容，直接回答你的细节问题。",
            ],
            image: "readPage",
          },
          {
            heading: "5. 查询睡眠数据并记录健康信息",
            paragraphs: [
              "随时询问平均睡眠评分、年度最长跑步记录，或让 Siri 快速在“健康”应用中记录服药时间与日常体征。",
            ],
          },
          {
            heading: "6. 识别餐食并查询营养成分",
            paragraphs: [
              "结合视觉智能，对准食物拍照或选取美食图片即可识别菜品并展示营养价值评估。",
            ],
            image: "nutrition",
          },
          {
            heading: "7. 扫描活动海报并一键添加到日历",
            paragraphs: [
              "在 iPhone 或 iPad 上查看活动海报或日程表时，Siri AI 可自动识别日期与时间并提供“添加到日历”快捷按钮。",
            ],
            image: "poster",
          },
          {
            heading: "8. 屏幕内直接进行商品视觉搜索",
            paragraphs: [
              "在图片或网页中看到心仪物品时，可直接使用图像搜索在常见购物平台查找同款商品。",
            ],
            image: "visualSearch",
          },
          {
            heading: "9. 结合聚焦搜索撰写邮件、总结笔记",
            paragraphs: [
              "在聚焦搜索或文字输入 Siri 界面中，可根据日历空闲时间自动起草邮件、提炼长笔记重点，或从语音留言中提取待办提醒。",
            ],
          },
          {
            heading: "10. 跨应用与跨设备的 Apple 生态协同",
            paragraphs: [
              "Siri AI 贯通 iPhone、iPad、Mac 及智能家居设备，一条自然指令即可串联多项操作。",
              "提示：体验越南语 Siri AI 需使用支持 Apple Intelligence 的机型（iPhone 15 Pro 及以上、搭载 M 系列芯片的 iPad/Mac）并升级至 27.3 及以上系统。",
            ],
            image: "ecosystem",
          },
        ],
      },
    },
  },
  {
    id: "ios-27-3-ra-mat-co-gi-moi",
    isLatest: true,
    thumbnail:
      "assets/images/news/3/ios-27-3-ra-mat-co-gi-moi-tz-1-1797301550321-xzof7p639329235506356975.jpg",
    introImage: "siriCalendar",
    date: "15/12/2026",
    source: "Thanh Wind Official • Tổng hợp từ TopZone",
    category: {
      vi: "Apple / iOS",
      en: "Apple / iOS",
      zh: "Apple / iOS",
    },
    title: {
      vi: "iOS 27.3 có gì mới: Siri AI tiếng Việt, Sức Khỏe và iPhone Duo",
      en: "What's New in iOS 27.3: Vietnamese Siri AI, Health, and iPhone Duo",
      zh: "iOS 27.3 有哪些新变化：越南语 Siri AI、健康与 iPhone Duo",
    },
    summary: {
      vi: "iOS 27.3 mang đến bước tiến lớn cho Siri AI tiếng Việt, làm mới hoàn toàn ứng dụng Sức Khỏe với 3 tab thông minh, bổ sung Tab Dọc cho Safari cùng loạt tối ưu chuyên biệt cho iPhone Duo.",
      en: "iOS 27.3 introduces Vietnamese Siri AI with deeper context awareness, a redesigned Health app with three smart tabs, Vertical Tabs in Safari, and dedicated enhancements for iPhone Duo.",
      zh: "iOS 27.3 正式带来支持越南语的 Siri AI、全新改版的三大标签“健康”应用、Safari 垂直标签页以及针对 iPhone Duo 折叠屏的专属优化。",
    },
    images: {
      siriCalendar:
        "assets/images/news/3/ios-27-3-ra-mat-co-gi-moi-tz-1-1797301550321-xzof7p639329235506356975.jpg",
      healthApp:
        "assets/images/news/3/ios-27-3-ra-mat-co-gi-moi-tz-2-1797301552248-spabt1639329235525673226.jpg",
      iphoneDuo:
        "assets/images/news/3/ios-27-3-ra-mat-co-gi-moi-tz-3-1797301553797-iu5rf8639329235539660643.jpg",
      safariEcosystem:
        "assets/images/news/3/ios-27-3-ra-mat-co-gi-moi-tz-4-1797301555344-llir80639329235555300089.jpg",
    },
    content: {
      vi: {
        intro:
          "iOS 27.3 đánh dấu bản nâng cấp giàu tính năng nhất trong chu kỳ iOS 27 khi kết hợp đồng thời Siri AI tiếng Việt, giao diện Sức Khỏe thế hệ mới, Safari Tab Dọc và khả năng tối ưu riêng cho dòng máy gập iPhone Duo.",
        sections: [
          {
            heading: "1. Siri AI tiếng Việt hiểu ngữ cảnh và xử lý liên ứng dụng",
            paragraphs: [
              "Siri AI trên iOS 27.3 chính thức bổ sung tiếng Việt, hỗ trợ truy xuất ngữ cảnh giữa Lịch, Mail, Tin nhắn, Ghi chú và Safari để tự động sắp xếp lại lịch họp hoặc trả lời câu hỏi phức tạp.",
              "Hệ thống cũng áp dụng hạn mức xử lý máy chủ linh hoạt hơn cho người dùng các gói iCloud+ dung lượng cao.",
            ],
            image: "siriCalendar",
          },
          {
            heading: "2. Ứng dụng Sức Khỏe làm mới với 3 tab thông minh",
            paragraphs: [
              "Ứng dụng Sức Khỏe được tái thiết kế xoay quanh 3 khu vực: Insights (Thông tin chuyên sâu phân tích bằng AI), Longevity (theo dõi xu hướng dài hạn và Tuổi sức khỏe khi kết nối Apple Watch) và Browse (tra cứu danh mục y tế).",
              "Các thẻ chỉ số giấc ngủ (Sleep Score) và mức độ sẵn sàng tập luyện (Readiness) được trình bày trực quan hơn ngay từ màn hình chính.",
            ],
            image: "healthApp",
          },
          {
            heading: "3. Safari bổ sung Tab Dọc và Chế độ tối thích ứng",
            paragraphs: [
              "Trên cả iOS, iPadOS và macOS 27.3, Safari cho phép chuyển thanh tab sang dạng cột dọc gọn gàng, thuận tiện quản lý hàng chục trang web đang mở cùng lúc.",
              "Chế độ tối thích ứng (Adaptive Dark Mode) giúp điều chỉnh tông nền các trang web sáng màu về giao diện dịu mắt hơn khi hệ thống bật Dark Mode.",
            ],
            image: "safariEcosystem",
          },
          {
            heading: "4. Tối ưu cho iPhone Duo và Chế độ chờ StandBy",
            paragraphs: [
              "Người dùng iPhone Duo được bổ sung tùy chọn mở khóa nhanh bằng camera trước ngay trên màn hình ngoài, tính năng Tầm với (Reachability) cho màn hình phụ và cơ chế tự động khóa khi gập máy.",
              "Ngoài ra, Chế độ chờ (StandBy) cũng có thêm các mặt đồng hồ mới và khả năng tùy biến widget linh hoạt hơn.",
            ],
            image: "iphoneDuo",
          },
        ],
      },
      en: {
        intro:
          "iOS 27.3 arrives as one of the richest updates in the iOS 27 cycle, uniting Vietnamese Siri AI, a redesigned Health app, Safari Vertical Tabs, and tailored improvements for iPhone Duo.",
        sections: [
          {
            heading: "1. Vietnamese Siri AI with deeper cross-app context",
            paragraphs: [
              "iOS 27.3 officially brings Vietnamese language support to Siri AI, enabling cross-app actions across Calendar, Mail, Messages, Notes, and Safari to reschedule meetings or answer multi-part requests.",
              "Apple also introduces tiered server request allowances with higher limits for larger iCloud+ storage plans.",
            ],
            image: "siriCalendar",
          },
          {
            heading: "2. Redesigned Health app with three smart tabs",
            paragraphs: [
              "The Health app adopts a cleaner structure built around Insights (AI-assisted long-term trends), Longevity (long-term metrics and Health Age with Apple Watch), and Browse.",
              "Sleep Score and Readiness cards are easier to scan at a glance on both iPhone and Apple Watch.",
            ],
            image: "healthApp",
          },
          {
            heading: "3. Vertical Tabs and Adaptive Dark Mode in Safari",
            paragraphs: [
              "Safari adds an optional Vertical Tabs sidebar that makes navigating dozens of open tabs far cleaner across Apple devices.",
              "Adaptive Dark Mode softens bright websites automatically whenever system Dark Mode is active.",
            ],
            image: "safariEcosystem",
          },
          {
            heading: "4. Dedicated upgrades for iPhone Duo and StandBy",
            paragraphs: [
              "iPhone Duo gains front-camera cover-screen unlock, Reachability on the external display, and automatic lock when folded.",
              "StandBy also receives additional clock styles and more flexible widget customization.",
            ],
            image: "iphoneDuo",
          },
        ],
      },
      zh: {
        intro:
          "iOS 27.3 是 iOS 27 周期中内容最丰富的版本之一，集成了越南语 Siri AI、全新设计的健康应用、Safari 垂直标签页以及专为 iPhone Duo 打造的折叠体验优化。",
        sections: [
          {
            heading: "1. 越南语 Siri AI 上下文理解与跨应用协同",
            paragraphs: [
              "iOS 27.3 正式为 Siri AI 加入越南语支持，可在日历、邮件、信息、备忘录和 Safari 之间串联操作，快速调整会议日程或解答复杂问题。",
              "系统同时为更高容量的 iCloud+ 订阅用户提供更充裕的云端请求配额。",
            ],
            image: "siriCalendar",
          },
          {
            heading: "2. 健康应用全面改版，新增三大智能板块",
            paragraphs: [
              "新版健康应用围绕 Insights（AI 深度趋势洞察）、Longevity（配合 Apple Watch 追踪长期指标与健康年龄）和 Browse 重新设计。",
              "睡眠评分（Sleep Score）与准备度（Readiness）卡片在 iPhone 与 Apple Watch 上一目了然。",
            ],
            image: "healthApp",
          },
          {
            heading: "3. Safari 新增垂直标签页与自适应深色模式",
            paragraphs: [
              "Safari 带来可切换的左侧垂直标签栏，在同时浏览大量网页时管理更高效。",
              "开启系统深色模式时，自适应深色模式会自动优化浅色网页的视觉呈现。",
            ],
            image: "safariEcosystem",
          },
          {
            heading: "4. iPhone Duo 专属优化与待机显示升级",
            paragraphs: [
              "iPhone Duo 新增外屏前置摄像头快速解锁、外屏单手便捷访问（Reachability）以及合盖自动锁屏功能。",
              "此外，待机显示（StandBy）也增加了更多时钟样式与组件自定义选项。",
            ],
            image: "iphoneDuo",
          },
        ],
      },
    },
  },
  {
    id: "siri-ai-da-ho-tro-tieng-viet-27-3",
    isLatest: true,
    thumbnail:
      "assets/images/news/2/79952cf02e64f4b5ad9164259de12f1e.jpg",
    introImage: "cover",
    date: "15/12/2026",
    source: "Thanh Wind Official • Tổng hợp từ TopZone",
    category: {
      vi: "Apple / iOS",
      en: "Apple / iOS",
      zh: "Apple / iOS",
    },
    title: {
      vi: "Siri AI đã hỗ trợ tiếng Việt từ bản cập nhật 27.3",
      en: "Siri AI Officially Supports Vietnamese Starting in Update 27.3",
      zh: "Siri AI 自 27.3 更新起正式支持越南语",
    },
    summary: {
      vi: "Từ iOS 27.3, iPadOS 27.3 và macOS 27.3, người dùng Việt Nam đã có thể giao tiếp, soạn thảo, hỏi đáp nội dung màn hình và tra cứu trực quan cùng Siri AI hoàn toàn bằng tiếng Việt.",
      en: "Starting with iOS 27.3, iPadOS 27.3, and macOS 27.3, users in Vietnam can converse, draft content, ask about on-screen material, and run visual lookups with Siri AI in natural Vietnamese.",
      zh: "自 iOS 27.3、iPadOS 27.3 和 macOS 27.3 起，用户已可使用纯正自然的越南语与 Siri AI 进行对话、内容撰写、屏幕问答和视觉识别。",
    },
    images: {
      cover:
        "assets/images/news/2/79952cf02e64f4b5ad9164259de12f1e.jpg",
      ipadQa:
        "assets/images/news/2/siri-ai-tieng-viet-tz-1-1797303411236-v7inud639329254115041750.jpg",
      composeEmail:
        "assets/images/news/2/siri-ai-tieng-viet-tz-2-1797300986757-sh3xio639329229870077446.jpg",
      writingAssist:
        "assets/images/news/2/siri-ai-tieng-viet-tz-3-1797300988341-0kgcs0639329229885400009.jpg",
      visualMenu:
        "assets/images/news/2/siri-ai-tieng-viet-tz-4-1797300989916-sd98pv639329229901050097.jpg",
      askSiriBar:
        "assets/images/news/2/siri-ai-tieng-viet-tz-5-1797300991481-f534pw639329229916329028.jpg",
    },
    content: {
      vi: {
        intro:
          "Sau giai đoạn Apple Intelligence hỗ trợ ngôn ngữ hệ thống, bản cập nhật 27.3 chính thức đánh dấu cột mốc Siri AI thế hệ mới giao tiếp mượt mà bằng tiếng Việt trên iPhone, iPad và máy Mac.",
        sections: [
          {
            heading: "1. Giao diện mới và khả năng trả lời tiếng Việt tự nhiên",
            paragraphs: [
              "Trên iOS/iPadOS 27.3, Siri AI không còn trả lời rời rạc theo mẫu câu cố định mà hiểu trọn vẹn mạch hội thoại, phân tích tài liệu đang mở trên màn hình và trình bày câu trả lời tiếng Việt rõ ràng, có cấu trúc.",
            ],
            image: "ipadQa",
          },
          {
            heading: "2. Kết nối ngữ cảnh cá nhân để soạn email và lịch trình",
            paragraphs: [
              "Siri AI có thể đọc hiểu dữ liệu Lịch, danh bạ và yêu cầu nhiều điều kiện trong một câu tiếng Việt — ví dụ liệt kê các khung giờ rảnh trong tháng để soạn sẵn email mời hẹn kèm gợi ý phù hợp.",
            ],
            image: "composeEmail",
          },
          {
            heading: "3. Hỗ trợ viết lách và xử lý văn bản ngay trên mọi ứng dụng",
            paragraphs: [
              "Từ việc viết hướng dẫn công việc, chỉnh sửa văn phong cho đến tóm tắt nội dung dài, người dùng có thể gõ hoặc nói tiếng Việt trực tiếp qua khung Hỏi Siri trên iPad và Mac.",
            ],
            image: "writingAssist",
          },
          {
            heading: "4. Nhận diện ngữ cảnh hình ảnh với bộ công cụ tiếng Việt",
            paragraphs: [
              "Khi chọn vùng ảnh hoặc đối tượng trên màn hình, menu tác vụ thông minh hiển thị đầy đủ các lựa chọn tiếng Việt như Hỏi Siri, Tìm kiếm hình ảnh và Tra cứu dinh dưỡng.",
            ],
            image: "visualMenu",
          },
          {
            heading: "5. Thiết bị hỗ trợ và cách kích hoạt nhanh",
            paragraphs: [
              "Khung Hỏi Siri mới cho phép gõ lệnh tiếng Việt nhanh ở bất kỳ đâu và hiển thị kết quả tức thì mà không làm gián đoạn ứng dụng đang mở.",
              "Tính năng hiện khả dụng trên các thiết bị hỗ trợ Apple Intelligence (iPhone 15 Pro series, iPhone 16/17/18 series, iPhone Air, iPhone Duo và iPad/Mac dùng chip Apple Silicon) sau khi cập nhật lên phiên bản 27.3 trong Cài đặt > Cài đặt chung > Cập nhật phần mềm.",
            ],
            image: "askSiriBar",
          },
        ],
      },
      en: {
        intro:
          "Following earlier Apple Intelligence language rollouts, the 27.3 update marks the official arrival of next-generation Siri AI in natural Vietnamese across iPhone, iPad, and Mac.",
        sections: [
          {
            heading: "1. Refreshed interface with natural Vietnamese responses",
            paragraphs: [
              "In 27.3, Siri AI moves beyond rigid templates to maintain conversational context, analyze documents open on screen, and deliver structured Vietnamese answers.",
            ],
            image: "ipadQa",
          },
          {
            heading: "2. Personal context awareness for emails and schedules",
            paragraphs: [
              "Siri AI understands multi-part Vietnamese prompts tied to your Calendar and contacts—such as checking free afternoon slots and drafting a complete email automatically.",
            ],
            image: "composeEmail",
          },
          {
            heading: "3. Writing assistance across apps on iPad and Mac",
            paragraphs: [
              "Whether drafting guides, refining tone, or summarizing long text, users can type or speak in Vietnamese directly through the Ask Siri prompt.",
            ],
            image: "writingAssist",
          },
          {
            heading: "4. Visual context actions localized in Vietnamese",
            paragraphs: [
              "Selecting an image or object on screen surfaces localized actions including Ask Siri, Visual Search, and Nutrition Lookup.",
            ],
            image: "visualMenu",
          },
          {
            heading: "5. Compatible devices and how to enable",
            paragraphs: [
              "The floating Ask Siri bar lets you enter Vietnamese queries anywhere and view inline results without leaving your current app.",
              "Vietnamese Siri AI is available on Apple Intelligence-supported devices (iPhone 15 Pro series, iPhone 16/17/18 series, iPhone Air, iPhone Duo, and Apple silicon iPads/Macs) updated to version 27.3 via Settings > General > Software Update.",
            ],
            image: "askSiriBar",
          },
        ],
      },
      zh: {
        intro:
          "在 Apple Intelligence 逐步支持多语言之后，27.3 更新正式让新一代 Siri AI 在 iPhone、iPad 和 Mac 上实现流畅自然的越南语交互。",
        sections: [
          {
            heading: "1. 全新界面与自然流畅的越南语问答",
            paragraphs: [
              "在 27.3 版本中，Siri AI 突破传统固定句式，能够理解上下文并读取屏幕上打开的文档内容，以清晰结构化的越南语作答。",
            ],
            image: "ipadQa",
          },
          {
            heading: "2. 结合个人日程与上下文自动撰写邮件",
            paragraphs: [
              "Siri AI 可理解包含多个条件的越南语指令，例如自动查询本月空闲时段并起草包含相关建议的完整邮件。",
            ],
            image: "composeEmail",
          },
          {
            heading: "3. 跨应用的文本创作与辅助写作",
            paragraphs: [
              "无论是撰写工作指南、润色语气还是提炼摘要，用户都可在 iPad 和 Mac 上直接用越南语向 Siri 下达指令。",
            ],
            image: "writingAssist",
          },
          {
            heading: "4. 本地化的屏幕图像智能识别菜单",
            paragraphs: [
              "圈选屏幕中的图片或物体时，可直接使用越南语本地化菜单中的“询问 Siri”“图像搜索”与“营养成分查询”等功能。",
            ],
            image: "visualMenu",
          },
          {
            heading: "5. 支持机型与升级开启方式",
            paragraphs: [
              "全新的悬浮式“询问 Siri”输入框支持在任意界面快速输入越南语问题并即时展示结果，不打断当前应用操作。",
              "该功能支持已升级至 27.3 系统的 Apple Intelligence 兼容设备（iPhone 15 Pro 系列、iPhone 16/17/18 系列、iPhone Air、iPhone Duo 及搭载 Apple 芯片的 iPad/Mac），可在“设置”>“通用”>“软件更新”中获取。",
            ],
            image: "askSiriBar",
          },
        ],
      },
    },
  },
  {
    id: "ios-27-3-rc",
    isLatest: false,
    thumbnail:
      "assets/images/news/ios-27-3-rc-co-gi-moi-tz-thumbnail-techconghe.jpg",
    date: "14/12/2026",
    source: "TopZone • TekZone",
    category: {
      vi: "iOS & Thủ thuật",
      en: "iOS & Tips",
      zh: "iOS 与技巧",
    },
    title: {
      vi: "iOS 27.3 RC nâng cấp iPhone Duo, Safari và Sức Khỏe thế nào?",
      en: "What does iOS 27.3 RC bring to iPhone Duo, Safari, and Health?",
      zh: "iOS 27.3 RC 为 iPhone Duo、Safari 和健康带来哪些升级？",
    },
    summary: {
      vi: "Apple tung bản iOS 27.3 RC bổ sung 4 nâng cấp lớn cho iPhone Duo (mở khóa khuôn mặt, Tầm với màn hình ngoài, khóa khi gập), Safari thêm tab dọc, chế độ tối thích ứng cùng cải tiến Sức khỏe và Siri AI tiếng Việt.",
      en: "Apple's iOS 27.3 RC adds four major iPhone Duo upgrades (Face ID unlock, external-display Reachability, fold-to-lock, and multitasking), vertical tabs and adaptive dark mode in Safari, plus Health refinements and Vietnamese-language Siri AI.",
      zh: "Apple 发布 iOS 27.3 RC，为 iPhone Duo 带来四项重要升级（面容解锁、将单手操作功能扩展至外屏、合盖锁定和多任务优化）；Safari 新增垂直标签页与自适应深色模式，健康应用和越南语 Siri 智能助手也有所改进。",
    },
    images: {
      iphoneDuo: "assets/images/news/ios-27-3-rc-co-gi-moi-tc-1.jpg",
      safari: "assets/images/news/ios-27-3-rc-co-gi-moi-tc-2.jpg",
      health: "assets/images/news/ios-27-3-rc-co-gi-moi-tc-3.jpg",
      siri: "assets/images/news/ios-27-3-rc-co-gi-moi-tc-4.jpg",
      compatibility: "assets/images/news/ios-27-3-rc-co-gi-moi-tc-5.jpg",
      updateSettings: "assets/images/news/ios-27-3-beta-3-cap-nhat-6.jpg",
      updateBeta: "assets/images/news/ios-27-3-beta-3-cap-nhat-7.jpg",
      updateNow: "assets/images/news/ios-27-3-beta-3-cap-nhat-8.jpg",
    },
    content: {
      vi: {
        intro:
          "Apple vừa phát hành iOS 27.3 RC (bản ứng viên phát hành), thường xuất hiện ngay trước phiên bản chính thức. Bản cập nhật tập trung vào trải nghiệm iPhone Duo, Safari, Sức khỏe và Siri AI tiếng Việt.",
        sections: [
          {
            heading: "1. iPhone Duo nhận 4 tính năng mới",
            paragraphs: [
              "iOS 27.3 RC bổ sung mở khóa bằng khuôn mặt ngay trên màn hình phụ, mở rộng tính năng Tầm với ra màn hình ngoài và tự động khóa thiết bị khi gập máy.",
              "Khả năng đa nhiệm cũng được tối ưu để chuyển đổi giữa ứng dụng và cửa sổ linh hoạt hơn trên màn hình gập.",
            ],
            image: "iphoneDuo",
          },
          {
            heading: "2. Safari có tab dọc và chế độ tối thích ứng",
            paragraphs: [
              "Thanh tab dọc mới giúp quản lý nhiều trang đang mở thuận tiện hơn, đặc biệt khi danh sách tab dài.",
              "Chế độ tối thích ứng có thể điều chỉnh cách hiển thị theo nội dung trang web, giúp trải nghiệm đọc đồng nhất hơn trong môi trường thiếu sáng.",
            ],
            image: "safari",
          },
          {
            heading: "3. Ứng dụng Sức khỏe được làm mới",
            paragraphs: [
              "Ứng dụng Sức khỏe có giao diện trực quan hơn, giúp người dùng xem nhanh các nhóm dữ liệu và tiến trình theo dõi.",
              "Bản cập nhật cũng bổ sung các chỉ số theo dõi thông minh để việc quan sát thói quen sức khỏe hằng ngày rõ ràng hơn.",
            ],
            image: "health",
          },
          {
            heading: "4. Siri AI tiếng Việt và ứng dụng Lịch",
            paragraphs: [
              "Siri AI tiếng Việt được cải thiện khả năng hiểu ngữ cảnh và phản hồi tự nhiên hơn trong các yêu cầu thường ngày.",
              "Ứng dụng Lịch cũng được tinh chỉnh để việc xem lịch trình, quản lý sự kiện và theo dõi các cuộc hẹn thuận tiện hơn.",
            ],
            image: "siri",
          },
          {
            heading: "5. Hiệu năng, bảo mật và thiết bị tương thích",
            paragraphs: [
              "iOS 27.3 RC tập trung tối ưu độ ổn định, hiệu năng và sửa các lỗi bảo mật trước khi phát hành rộng rãi.",
              "Danh sách dự kiến gồm các dòng iPhone 13, 14, 15, 16, 17 và 18, iPhone SE (thế hệ 3) cùng iPhone Duo. Khả năng cài đặt và một số tính năng có thể khác theo thiết bị hoặc khu vực; hãy kiểm tra mục Cập nhật phần mềm để xác nhận.",
            ],
            image: "compatibility",
          },
          {
            heading: "6. Cách cập nhật iOS 27.3 RC trên iPhone",
            steps: [
              {
                heading: "Bước 1: Mở Cập nhật phần mềm",
                text: "Vào Cài đặt > Cài đặt chung > Cập nhật phần mềm để kiểm tra các bản cập nhật khả dụng.",
                image: "updateSettings",
              },
              {
                heading: "Bước 2: Chọn Bản cập nhật beta",
                text: "Mở mục Bản cập nhật beta và kích hoạt hồ sơ iOS 27 beta/RC cho thiết bị.",
                image: "updateBeta",
              },
              {
                heading: "Bước 3: Bắt đầu cài đặt",
                text: "Nhấn Cập nhật bây giờ hoặc Cập nhật đêm nay, sau đó chờ iPhone tải về và hoàn tất cài đặt.",
                image: "updateNow",
              },
            ],
          },
        ],
      },
      en: {
        intro:
          "Apple has released iOS 27.3 Release Candidate (RC), a pre-release build that typically arrives shortly before the public version. The update focuses on iPhone Duo, Safari, Health, and Vietnamese-language Siri AI.",
        sections: [
          {
            heading: "1. Four new features for iPhone Duo",
            paragraphs: [
              "iOS 27.3 RC adds Face ID on the cover display, extends Reachability to the external screen, and automatically locks the device when it is folded.",
              "Multitasking is also optimized to make switching between apps and windows more flexible on the foldable display.",
            ],
            image: "iphoneDuo",
          },
          {
            heading: "2. Safari adds Vertical Tabs and adaptive dark mode",
            paragraphs: [
              "The new vertical tab bar makes it easier to manage open pages, especially when working with a long list of tabs.",
              "Adaptive dark mode can adjust page presentation to website content for a more consistent reading experience in low light.",
            ],
            image: "safari",
          },
          {
            heading: "3. A refreshed Health app",
            paragraphs: [
              "The Health app gets a clearer interface that helps users scan data categories and tracking progress at a glance.",
              "The update also adds smart tracking metrics to make daily health patterns easier to follow.",
            ],
            image: "health",
          },
          {
            heading: "4. Vietnamese Siri AI and Calendar updates",
            paragraphs: [
              "Vietnamese-language Siri AI is improved to understand context and respond more naturally to everyday requests.",
              "Calendar is also refined to make schedules, events, and appointments easier to review and manage.",
            ],
            image: "siri",
          },
          {
            heading: "5. Performance, security, and compatible iPhones",
            paragraphs: [
              "iOS 27.3 RC focuses on stability and performance improvements and fixes security issues ahead of wider release.",
              "The expected list includes the iPhone 13, 14, 15, 16, 17, and 18 families, iPhone SE (3rd generation), and iPhone Duo. Availability and some features may vary by device or region; check Software Update to confirm eligibility.",
            ],
            image: "compatibility",
          },
          {
            heading: "6. How to install iOS 27.3 RC on iPhone",
            steps: [
              {
                heading: "Step 1: Open Software Update",
                text: "Go to Settings > General > Software Update to check for available updates.",
                image: "updateSettings",
              },
              {
                heading: "Step 2: Select Beta Updates",
                text: "Open Beta Updates and activate the iOS 27 Beta/RC profile for your device.",
                image: "updateBeta",
              },
              {
                heading: "Step 3: Start the installation",
                text: "Tap Update Now or Update Tonight, then wait for iPhone to download and finish installing the update.",
                image: "updateNow",
              },
            ],
          },
        ],
      },
      zh: {
        intro:
          "Apple 已发布 iOS 27.3 候选发布版（RC），通常会在正式版推出前发布。本次更新重点涵盖 iPhone Duo、Safari、健康应用以及越南语 Siri 智能助手。",
        sections: [
          {
            heading: "1. iPhone Duo 新增四项功能",
            paragraphs: [
              "iOS 27.3 RC 支持在外屏使用面容解锁，将单手操作功能扩展到外屏，并可在合上设备时自动锁定。",
              "多任务处理也经过优化，在折叠屏上切换应用和窗口更加灵活。",
            ],
            image: "iphoneDuo",
          },
          {
            heading: "2. Safari 新增垂直标签页和自适应深色模式",
            paragraphs: [
              "新的垂直标签栏便于管理已打开的网页，尤其适合同时打开多个标签页的情况。",
              "自适应深色模式可根据网页内容调整显示效果，让暗光环境下的阅读体验更加一致。",
            ],
            image: "safari",
          },
          {
            heading: "3. 健康应用界面焕新",
            paragraphs: [
              "健康应用采用更直观的界面，用户可以更快查看数据类别和追踪进度。",
              "更新还加入智能追踪指标，让日常健康趋势更容易查看。",
            ],
            image: "health",
          },
          {
            heading: "4. 越南语 Siri 智能助手与日历应用升级",
            paragraphs: [
              "越南语 Siri 智能助手增强了上下文理解能力，处理日常请求时的回答更加自然。",
              "日历应用也经过调整，查看日程、管理事件和跟进预约更加方便。",
            ],
            image: "siri",
          },
          {
            heading: "5. 性能、安全性与兼容 iPhone",
            paragraphs: [
              "iOS 27.3 RC 着重提升稳定性和性能，并在正式推送前修复安全问题。",
              "预计支持 iPhone 13、14、15、16、17 和 18 系列、第三代 iPhone SE 以及 iPhone Duo。实际可用性及部分功能可能因设备或地区而异，请前往“软件更新”确认设备是否符合条件。",
            ],
            image: "compatibility",
          },
          {
            heading: "6. 在 iPhone 上安装 iOS 27.3 RC 的步骤",
            steps: [
              {
                heading: "步骤 1：打开软件更新",
                text: "前往“设置”>“通用”>“软件更新”，检查可用更新。",
                image: "updateSettings",
              },
              {
                heading: "步骤 2：选择测试版更新",
                text: "打开“测试版更新”，并为设备启用 iOS 27 测试版/候选发布版配置。",
                image: "updateBeta",
              },
              {
                heading: "步骤 3：开始安装",
                text: "轻点“立即更新”或“今晚更新”，然后等待 iPhone 下载并完成安装。",
                image: "updateNow",
              },
            ],
          },
        ],
      },
    },
  },
];

const PRODUCT_COLOR_TRANSLATIONS = {
  en: {
    "Titan Tự Nhiên": "Natural Titanium",
    "Đỏ Ánh Kim": "Metallic Red",
    "Đen Không Gian": "Space Black",
    "Bạc Ánh Sao": "Starlight Silver",
    "Cam Vũ Trụ": "Cosmic Orange",
    "Xanh Đậm": "Deep Blue",
    "Bạc": "Silver",
    "Hồng Phai": "Soft Pink",
    "Đen": "Black",
    "Trắng": "White",
    "Trắng Mây": "Cloud White",
    "Vàng Nhạt": "Light Gold",
    "Xanh Da Trời": "Sky Blue",
    "Xanh Lá Xô Thơm": "Sage Green",
    "Xanh Lam Khói": "Smoky Blue",
    "Tím Oải Hương": "Lavender",
    "Đen Titan": "Titanium Black",
    "Xám Titan": "Titanium Gray",
    "Xanh Băng": "Ice Blue",
    "Bạc Ánh Trăng": "Moonlight Silver",
    "Xanh Mint": "Mint Green",
    "Đen Đá": "Stone Black",
    "Trắng Sứ": "Porcelain White",
    "Xanh Lục Bảo": "Emerald Green",
    "Xanh Ánh Sao": "Starlight Green",
    "Hồng Cát": "Sand Pink",
    "Đen Thiên Thạch": "Meteorite Black",
    "Bạc Ánh Kim": "Metallic Silver",
    "Xanh Bạc Hà": "Mint Green",
    "Trắng Ngọc Trai": "Pearl White",
    "Xanh Bầu Trời": "Sky Blue",
    "Xanh Thiên Thanh": "Azure Blue",
    "Hồng Phấn": "Powder Pink",
    "Xanh Biển Sâu": "Deep Ocean Blue",
    "Xanh Obsidian": "Obsidian Blue",
    "Bạc Tuyết": "Snow Silver",
    "Trắng Phấn": "Chalk White",
    "Ghi": "Hazel Gray",
    "Trắng sứ": "Porcelain",
    "Xanh Pistachio": "Pistachio Green",
    "Cam Canyon": "Canyon Orange",
    "Xanh nhạt Fog": "Fog Light Blue",
    "Xanh Olive": "Olive Green",
    "Đen Obsidian": "Obsidian Black",
    "Tím Iris": "Iris Purple",
    "Xanh Băng Sương": "Frost Blue",
    "Xám Moonstone": "Moonstone Gray",
    "Đen Nửa Đêm": "Midnight Black",
    "Bạc Tinh Vân": "Nebula Silver",
    "Xanh Rừng Sâu": "Forest Green",
    "Cam Sao Hỏa": "Mars Orange",
    "Vàng Cát": "Sand Gold",
    "Xanh Đại Dương": "Ocean Blue",
    "Đỏ Burgundy": "Burgundy Red",
    "Đỏ Velvet": "Velvet Red",
    "Đỏ": "Red",
    "Băng Thanh": "Ice Blue",
    "Cam": "Orange",
    "Cam Nhạt": "Light Orange",
    "Cam Sa Mạc": "Desert Orange",
    "Hồng": "Pink",
    "Hồng Nhạt": "Light Pink",
    "Kem": "Cream",
    "Nâu": "Brown",
    "Tím": "Purple",
    "Tím Nhạt": "Light Purple",
    "Tím Titan": "Titanium Purple",
    "Titan": "Titanium",
    "Trời Đêm": "Midnight",
    "Trắng Tinh Khôi": "Pure White",
    "Trắng Vân Mây": "Marble White",
    "Vàng": "Gold",
    "Vàng Đen": "Black and Gold",
    "Vàng Hồng": "Rose Gold",
    "Xám": "Gray",
    "Xanh": "Blue",
    "Xanh Dương": "Blue",
    "Xanh Lá": "Green",
    "Xanh Lưu Ly": "Lapis Blue",
    "Xanh Mòng Két": "Teal",
    "Xanh Navy": "Navy Blue",
    "Xanh Ngọc": "Jade Green",
    "Xanh Nhạt": "Light Blue",
    "Xanh Thiên Hà": "Galaxy Blue",
    "Xanh Titan": "Titanium Blue",
    "Xanh Tím": "Blue Violet",
    "Xanh dương": "Blue",
    "Xanh lá": "Green",
    "Xanh Đen": "Blue Black",
    "Xanh đen": "Blue Black",
  },
  zh: {
    "Titan Tự Nhiên": "原色钛金属",
    "Đỏ Ánh Kim": "金属红",
    "Đen Không Gian": "深空黑",
    "Bạc Ánh Sao": "星光银",
    "Cam Vũ Trụ": "宇宙橙",
    "Xanh Đậm": "深蓝色",
    "Bạc": "银色",
    "Hồng Phai": "淡粉色",
    "Đen": "黑色",
    "Trắng": "白色",
    "Trắng Mây": "云白色",
    "Vàng Nhạt": "浅金色",
    "Xanh Da Trời": "天蓝色",
    "Xanh Lá Xô Thơm": "鼠尾草绿",
    "Xanh Lam Khói": "烟蓝色",
    "Tím Oải Hương": "薰衣草紫",
    "Đen Titan": "钛黑色",
    "Xám Titan": "钛灰色",
    "Xanh Băng": "冰蓝色",
    "Bạc Ánh Trăng": "月光银",
    "Xanh Mint": "薄荷绿",
    "Đen Đá": "岩石黑",
    "Trắng Sứ": "瓷白色",
    "Xanh Lục Bảo": "翡翠绿",
    "Xanh Ánh Sao": "星光绿",
    "Hồng Cát": "沙粉色",
    "Đen Thiên Thạch": "陨石黑",
    "Bạc Ánh Kim": "金属银",
    "Xanh Bạc Hà": "薄荷绿",
    "Trắng Ngọc Trai": "珍珠白",
    "Xanh Bầu Trời": "天空蓝",
    "Xanh Thiên Thanh": "天青色",
    "Hồng Phấn": "粉色",
    "Xanh Biển Sâu": "深海蓝",
    "Xanh Obsidian": "黑曜蓝",
    "Bạc Tuyết": "雪银色",
    "Trắng Phấn": "粉笔白",
    "Ghi": "雾灰色",
    "Trắng sứ": "陶瓷白",
    "Xanh Pistachio": "开心果绿",
    "Cam Canyon": "峡谷橙",
    "Xanh nhạt Fog": "雾浅蓝",
    "Xanh Olive": "橄榄绿",
    "Đen Obsidian": "曜石黑",
    "Tím Iris": "鸢尾紫",
    "Xanh Băng Sương": "冰霜蓝",
    "Xám Moonstone": "月光石灰",
    "Đen Nửa Đêm": "午夜黑",
    "Bạc Tinh Vân": "星云银",
    "Xanh Rừng Sâu": "深林绿",
    "Cam Sao Hỏa": "火星橙",
    "Vàng Cát": "沙金色",
    "Xanh Đại Dương": "深海蓝",
    "Đỏ Burgundy": "勃艮第红",
    "Đỏ Velvet": "天鹅绒红",
    "Đỏ": "红色",
    "Băng Thanh": "冰蓝色",
    "Cam": "橙色",
    "Cam Nhạt": "浅橙色",
    "Cam Sa Mạc": "沙漠橙",
    "Hồng": "粉色",
    "Hồng Nhạt": "浅粉色",
    "Kem": "奶油色",
    "Nâu": "棕色",
    "Tím": "紫色",
    "Tím Nhạt": "浅紫色",
    "Tím Titan": "钛紫色",
    "Titan": "钛色",
    "Trời Đêm": "夜空色",
    "Trắng Tinh Khôi": "纯白色",
    "Trắng Vân Mây": "云纹白",
    "Vàng": "金色",
    "Vàng Đen": "黑金色",
    "Vàng Hồng": "玫瑰金",
    "Xám": "灰色",
    "Xanh": "蓝色",
    "Xanh Dương": "蓝色",
    "Xanh Lá": "绿色",
    "Xanh Lưu Ly": "青金石蓝",
    "Xanh Mòng Két": "蓝绿色",
    "Xanh Navy": "藏青色",
    "Xanh Ngọc": "玉绿色",
    "Xanh Nhạt": "浅蓝色",
    "Xanh Thiên Hà": "银河蓝",
    "Xanh Titan": "钛蓝色",
    "Xanh Tím": "蓝紫色",
    "Xanh dương": "蓝色",
    "Xanh lá": "绿色",
    "Xanh Đen": "蓝黑色",
    "Xanh đen": "蓝黑色",
  },
};

const PRODUCT_BADGE_TRANSLATIONS = {
  vi: {},
  en: {
    "Mới 2026": "New for 2026",
    "Chính hãng": "Official",
    "Chip A19 Pro": "A19 Pro Chip",
    "Trả góp 0%": "0% Financing",
    "Màn hình gập": "Foldable Display",
    "Siêu mỏng nhẹ": "Ultra-thin & Lightweight",
    "Bán chạy": "Best Seller",
    "Galaxy AI": "Galaxy AI",
    "Gập cao cấp": "Premium Foldable",
    "Gập thời trang": "Fashionable Foldable",
    "Ống kính Leica": "Leica Lens",
    "Màn hình 144Hz": "144 Hz Display",
    "Màn hình 144 Hz": "144 Hz Display",
    "Camera Leica": "Leica Camera",
    "Flagship Leica 1\"": "Leica 1-inch Flagship",
    "Flagship Leica 1 inch": "Leica 1-inch Flagship",
    "Camera Hasselblad": "Hasselblad Camera",
    "Ống kính ZEISS": "ZEISS Optics",
    "Vòng sáng Aura": "Aura Light Ring",
    "Camera AI": "AI Camera",
    "Siêu bền IP69K": "IP69K-Rated Durability",
    "Gemini AI": "Gemini AI",
    "Camera 1-inch": "1-inch Camera",
    "Camera 1 inch": "1-inch Camera",
    "Flagship nhỏ gọn": "Compact Flagship",
    "Pin 9.000mAh": "9000 mAh Battery",
    "Pin 9000 mAh": "9000 mAh Battery",
    "Pin 8.600mAh": "8600 mAh Battery",
    "Pin 8600 mAh": "8600 mAh Battery",
    "Pin 8.300mAh": "8300 mAh Battery",
    "Pin 8300 mAh": "8300 mAh Battery",
    "Pin 8.000mAh": "8000 mAh Battery",
    "Pin 8000 mAh": "8000 mAh Battery",
    "Pin 7.800mAh": "7800 mAh Battery",
    "Pin 7800 mAh": "7800 mAh Battery",
    "Pin 7.500mAh": "7500 mAh Battery",
    "Pin 7500 mAh": "7500 mAh Battery",
    "Pin 7.300mAh": "7300 mAh Battery",
    "Pin 7300 mAh": "7300 mAh Battery",
    "Pin 7.100mAh": "7100 mAh Battery",
    "Pin 7100 mAh": "7100 mAh Battery",
    "Pin 7.000mAh": "7000 mAh Battery",
    "Pin 7000 mAh": "7000 mAh Battery",
    "Màn hình 165Hz": "165 Hz Display",
    "Màn hình 165 Hz": "165 Hz Display",
    "Màn hình 185Hz": "185 Hz Display",
    "Màn hình 185 Hz": "185 Hz Display",
    "Quạt tản nhiệt": "Active Cooling Fan",
    "Sạc nhanh 100W": "100 W Fast Charge",
    "Sạc nhanh 100 W": "100 W Fast Charge",
    "Sạc nhanh 120W": "120 W Fast Charge",
    "Sạc nhanh 120 W": "120 W Fast Charge",
    "Tầm trung bền bỉ": "Durable Mid-range",
  },
  zh: {
    "Mới 2026": "2026 新品",
    "Chính hãng": "官方正品",
    "Chip A19 Pro": "A19 Pro 芯片",
    "Trả góp 0%": "0% 分期",
    "Màn hình gập": "折叠屏",
    "Siêu mỏng nhẹ": "超薄轻巧",
    "Bán chạy": "热销",
    "Galaxy AI": "Galaxy AI",
    "Gập cao cấp": "高端折叠屏",
    "Gập thời trang": "时尚折叠屏",
    "Ống kính Leica": "徕卡镜头",
    "Màn hình 144Hz": "144 Hz 屏幕",
    "Màn hình 144 Hz": "144 Hz 屏幕",
    "Camera Leica": "徕卡相机",
    "Flagship Leica 1\"": "徕卡 1 英寸旗舰",
    "Flagship Leica 1 inch": "徕卡 1 英寸旗舰",
    "Camera Hasselblad": "哈苏相机",
    "Ống kính ZEISS": "蔡司镜头",
    "Vòng sáng Aura": "Aura 环形补光灯",
    "Camera AI": "AI 相机",
    "Siêu bền IP69K": "IP69K 超强防护",
    "Gemini AI": "Gemini AI",
    "Camera 1-inch": "1 英寸相机",
    "Camera 1 inch": "1 英寸相机",
    "Flagship nhỏ gọn": "小屏旗舰",
    "Pin 9.000mAh": "9000 mAh 大电池",
    "Pin 9000 mAh": "9000 mAh 大电池",
    "Pin 8.600mAh": "8600 mAh 大电池",
    "Pin 8600 mAh": "8600 mAh 大电池",
    "Pin 8.300mAh": "8300 mAh 大电池",
    "Pin 8300 mAh": "8300 mAh 大电池",
    "Pin 8.000mAh": "8000 mAh 大电池",
    "Pin 8000 mAh": "8000 mAh 大电池",
    "Pin 7.800mAh": "7800 mAh 大电池",
    "Pin 7800 mAh": "7800 mAh 大电池",
    "Pin 7.500mAh": "7500 mAh 大电池",
    "Pin 7500 mAh": "7500 mAh 大电池",
    "Pin 7.300mAh": "7300 mAh 大电池",
    "Pin 7300 mAh": "7300 mAh 大电池",
    "Pin 7.100mAh": "7100 mAh 大电池",
    "Pin 7100 mAh": "7100 mAh 大电池",
    "Pin 7.000mAh": "7000 mAh 大电池",
    "Pin 7000 mAh": "7000 mAh 大电池",
    "Màn hình 165Hz": "165 Hz 屏幕",
    "Màn hình 165 Hz": "165 Hz 屏幕",
    "Màn hình 185Hz": "185 Hz 屏幕",
    "Màn hình 185 Hz": "185 Hz 屏幕",
    "Quạt tản nhiệt": "主动散热风扇",
    "Sạc nhanh 100W": "100 W 快充",
    "Sạc nhanh 100 W": "100 W 快充",
    "Sạc nhanh 120W": "120 W 快充",
    "Sạc nhanh 120 W": "120 W 快充",
    "Tầm trung bền bỉ": "耐用中端",
  },
};

const PRODUCT_TERM_TRANSLATIONS = {
  en: {
    "tản nhiệt buồng hơi": "vapor chamber cooling",
    "khung nhôm nguyên khối": "unibody aluminum frame",
    "pin dung lượng lớn": "large-capacity battery",
    "pin lớn dùng cả ngày": "all-day battery",
    "camera ois sắc nét": "sharp OIS camera",
    "nhiều bộ lọc màu nghệ thuật": "a range of artistic color filters",
    "sạc nhanh có dây": "wired fast charging",
    "sạc không dây": "wireless charging",
    "sạc ngược": "reverse charging",
    "sạc nhánh": "bypass charging",
    "quạt tản nhiệt chủ động": "active cooling fan",
    "màn hình trong gập": "inner foldable display",
    "màn hình ngoài": "outer display",
    "chống rung OIS": "OIS",
    "tele tiềm vọng": "periscope telephoto",
    "dự kiến / tham khảo": "estimated / reference",
    "Màn chính:": "Main screen:",
    "Màn phụ:": "Cover screen:",
    "Mở ra:": "Unfolded:",
    "Gập lại:": "Folded:",
    "Khung:": "Frame:",
    "Mặt kính:": "Front glass:",
    "Mặt lưng:": "Back glass:",
    "Sạc không dây ngược": "Reverse wireless charging",
    "Có dây": "Wired",
    "Không dây": "Wireless",
    "tối đa 7 bản cập nhật Android lớn": "up to 7 major Android upgrades",
    "8 nhân": "Octa-core",
    "Cảm biến vân tay (gắn bên hông)": "Side-mounted fingerprint sensor",
    "gia tốc kế": "accelerometer",
    "con quay hồi chuyển": "gyroscope",
    "cảm biến tiệm cận": "proximity sensor",
    "la bàn": "compass",
    "khí áp kế": "barometer",
    "sạc USB-C": "USB-C charging",
    "màn hình gập": "foldable display",
    "hệ thống camera": "camera system",
    "hệ thống 3 camera": "triple-camera system",
    "camera chính": "main camera",
    "selfie": "front-facing camera",
    "camera Leica": "Leica camera",
    "camera chân dung AI": "AI portrait camera",
    "camera kép": "dual camera",
    "cụm camera": "camera module",
    "cụm 3 camera": "triple-camera system",
    "góc siêu rộng": "ultra-wide",
    "siêu rộng": "ultra-wide",
    "góc rộng": "wide-angle",
    "tele kép": "dual telephoto",
    "kép": "dual",
    "zoom quang": "optical zoom",
    "tiềm vọng": "periscope telephoto",
    "tần số quét": "refresh rate",
    "độ sáng tối đa": "peak brightness",
    "hiển thị sắc nét": "crisp display",
    "kháng nước bụi": "dust and water resistance",
    "chống rơi vỡ": "drop resistance",
    "hiệu năng đầu bảng": "top-tier performance",
    "khởi điểm": "starting at",
    "thiết kế siêu mỏng": "ultra-thin design",
    "thiết kế mỏng nhẹ": "slim and lightweight design",
    "trải nghiệm sống động": "vivid experience",
    "chuẩn kháng nước": "water-resistance rating",
    "silicon-carbon": "Silicon-Carbon",
    "sạc siêu nhanh": "ultra-fast charging",
    "sạc nhanh": "fast charging",
    "sạc": "charging",
    "không dây": "wireless",
    "đến": "up to",
    "pin đôi đến": "dual battery lasting up to",
    "đôi": "dual",
    "giờ xem video": "hours of video playback",
    "khẩu độ tùy chỉnh": "adjustable aperture",
    "màn chính gập": "main foldable display",
    "màn chính": "main display",
    "màn trong gập": "inner foldable display",
    "màn trong": "inner display",
    "màn ngoài": "outer display",
    "màn hình phụ AI": "AI auxiliary display",
    "màn hình": "display",
    "phụ": "secondary",
    "siêu mỏng": "ultra-thin",
    "hệ thống": "system",
    "khung viền": "frame",
    "cảm biến": "sensor",
    "ống kính": "lens",
    "thế hệ mới": "next-generation",
    "công nghệ": "technology",
    "thiết kế": "design",
    "hiệu năng": "performance",
    "chân dung": "portrait",
    "độ sáng": "brightness",
    "camera": "camera",
    "chip": "chip",
    "pin lớn": "large battery",
    "pin": "battery",
    "kháng nước": "water resistance",
    "bền bỉ": "durable",
    "sắc nét": "sharp",
    "mỏng nhẹ": "slim and lightweight",
    "trong": "inner",
    "ngoài": "outer",
    "quay": "video recording",
    "sau:": "Rear:",
    "trước:": "Front:",
    "chính": "main",
    "tele": "telephoto",
    "và": "and",
    "hỗ trợ": "supports",
    "Không hỗ trợ": "Not supported",
  },
  zh: {
    "tản nhiệt buồng hơi": "VC液冷散热",
    "khung nhôm nguyên khối": "一体式铝金属机身",
    "pin dung lượng lớn": "大容量电池",
    "pin lớn dùng cả ngày": "全天续航",
    "camera ois sắc nét": "清晰 OIS 相机",
    "nhiều bộ lọc màu nghệ thuật": "多种艺术风格滤镜",
    "sạc nhanh có dây": "有线快充",
    "sạc không dây": "无线充电",
    "sạc ngược": "反向充电",
    "sạc nhánh": "旁路供电",
    "quạt tản nhiệt chủ động": "主动散热风扇",
    "màn hình trong gập": "折叠内屏",
    "màn hình ngoài": "外屏",
    "chống rung OIS": "OIS 光学防抖",
    "tele tiềm vọng": "潜望长焦",
    "dự kiến / tham khảo": "预计 / 参考",
    "Màn chính:": "主屏：",
    "Màn phụ:": "外屏：",
    "Mở ra:": "展开：",
    "Gập lại:": "折叠：",
    "Khung:": "中框：",
    "Mặt kính:": "正面玻璃：",
    "Mặt lưng:": "背面材质：",
    "Sạc không dây ngược": "无线反向充电",
    "Có dây": "有线",
    "Không dây": "无线",
    "tối đa 7 bản cập nhật Android lớn": "最高支持 7 次 Android 大版本更新",
    "8 nhân": "八核",
    "Cảm biến vân tay (gắn bên hông)": "侧边指纹识别",
    "gia tốc kế": "加速度计",
    "con quay hồi chuyển": "陀螺仪",
    "cảm biến tiệm cận": "距离传感器",
    "la bàn": "指南针",
    "khí áp kế": "气压计",
    "sạc USB-C": "USB-C 充电",
    "màn hình gập": "折叠屏",
    "hệ thống camera": "影像系统",
    "hệ thống 3 camera": "三摄系统",
    "camera chính": "主摄",
    "selfie": "前置摄像头",
    "camera Leica": "徕卡相机",
    "camera chân dung AI": "AI 人像相机",
    "camera kép": "双摄",
    "cụm camera": "摄像头模组",
    "cụm 3 camera": "三摄系统",
    "góc siêu rộng": "超广角",
    "siêu rộng": "超广角",
    "góc rộng": "广角",
    "tele kép": "双长焦",
    "kép": "双摄",
    "zoom quang": "光学变焦",
    "tiềm vọng": "潜望式长焦",
    "tần số quét": "刷新率",
    "độ sáng tối đa": "峰值亮度",
    "hiển thị sắc nét": "显示清晰",
    "kháng nước bụi": "防尘防水",
    "chống rơi vỡ": "抗摔",
    "hiệu năng đầu bảng": "顶级性能",
    "khởi điểm": "起步",
    "thiết kế siêu mỏng": "超薄设计",
    "thiết kế mỏng nhẹ": "轻薄设计",
    "trải nghiệm sống động": "鲜活体验",
    "chuẩn kháng nước": "防水等级",
    "silicon-carbon": "硅碳",
    "sạc siêu nhanh": "超级快充",
    "sạc nhanh": "快充",
    "sạc": "充电",
    "không dây": "无线",
    "đến": "可达",
    "pin đôi đến": "双电池续航最长",
    "đôi": "双",
    "giờ xem video": "小时视频播放",
    "khẩu độ tùy chỉnh": "可调光圈",
    "màn chính gập": "折叠主屏",
    "màn chính": "主屏",
    "màn trong gập": "折叠内屏",
    "màn trong": "内屏",
    "màn ngoài": "外屏",
    "màn hình phụ AI": "AI副屏",
    "màn hình": "屏幕",
    "phụ": "副屏",
    "siêu mỏng": "超薄",
    "hệ thống": "系统",
    "khung viền": "边框",
    "cảm biến": "传感器",
    "ống kính": "镜头",
    "thế hệ mới": "新一代",
    "công nghệ": "技术",
    "thiết kế": "设计",
    "hiệu năng": "性能",
    "chân dung": "人像",
    "độ sáng": "亮度",
    "camera": "相机",
    "chip": "芯片",
    "pin lớn": "大电池",
    "pin": "电池",
    "kháng nước": "防水",
    "bền bỉ": "耐用",
    "sắc nét": "清晰",
    "mỏng nhẹ": "轻薄",
    "trong": "内屏",
    "ngoài": "外屏",
    "quay": "视频录制",
    "sau:": "后置：",
    "trước:": "前置：",
    "chính": "主摄",
    "tele": "长焦",
    "và": "和",
    "hỗ trợ": "支持",
    "Không hỗ trợ": "不支持",
  },
};

const SORTED_PRODUCT_TERMS = Object.fromEntries(
  Object.entries(PRODUCT_TERM_TRANSLATIONS).map(([language, terms]) => [
    language,
    Object.entries(terms).sort(([a], [b]) => b.length - a.length),
  ]),
);

function translateProductText(value) {
  const text = String(value ?? "");
  if (currentLanguage === "vi") {
    return PRODUCT_BADGE_TRANSLATIONS.vi?.[text] || text;
  }

  const badgeTranslation = PRODUCT_BADGE_TRANSLATIONS[currentLanguage]?.[text];
  if (badgeTranslation) return badgeTranslation;

  const terms = SORTED_PRODUCT_TERMS[currentLanguage] || [];
  return terms.reduce(
    (translated, [source, target]) =>
      translated.replace(
        new RegExp(
          `(^|[^\\p{L}\\p{N}])${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}\\p{N}])`,
          "giu",
        ),
        (_, prefix) => `${prefix}${target}`,
      ),
    text,
  );
}

function translateProductColorName(name) {
  if (currentLanguage === "vi") return name;
  return PRODUCT_COLOR_TRANSLATIONS[currentLanguage]?.[name] || name;
}

function t(key, values = {}) {
  const message =
    TRANSLATIONS[currentLanguage]?.[key] || TRANSLATIONS.vi[key] || key;
  return message.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

function syncBackgroundEffectsPause() {
  const modalOpen = Array.from(
    document.querySelectorAll("[data-pause-background-effects]"),
  ).some((modal) => !modal.classList.contains("hidden"));
  document.documentElement.classList.toggle(
    "effects-paused",
    document.hidden || modalOpen,
  );
}

function formatNewsIsoDate(dateStr) {
  const parts = String(dateStr || "").split("/");
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
  }
  return "2026-12-15";
}

function renderNewsImage(article, imageKey, alt) {
  const imagePath = article.images?.[imageKey];
  if (!imagePath) return "";
  return `<img src="${escapeHtml(imagePath)}" alt="${escapeHtml(alt)}" loading="lazy" class="w-full h-auto rounded-2xl my-4 object-cover border border-zinc-200/70 dark:border-blue-500/20 shadow-sm" />`;
}

function renderNewsArticleContent(article) {
  const content = article.content[currentLanguage] || article.content.vi;
  const title = article.title[currentLanguage] || article.title.vi;
  const coverImageHtml = article.introImage
    ? renderNewsImage(article, article.introImage, title)
    : "";

  return `
    ${coverImageHtml}
    <p class="mb-6 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">${escapeHtml(content.intro)}</p>
    ${content.sections
      .map((section) => {
        const paragraphs = (section.paragraphs || [])
          .map(
            (paragraph) =>
              `<p class="mt-3 leading-relaxed text-zinc-700 dark:text-zinc-300">${escapeHtml(paragraph)}</p>`,
          )
          .join("");

        if (section.steps) {
          return `
            <section class="mt-8">
              <h3 class="text-xl font-extrabold">${escapeHtml(section.heading)}</h3>
              <div class="mt-4 space-y-6">
                ${section.steps
                  .map(
                    (step) => `
                      <div>
                        <h4 class="font-bold">${escapeHtml(step.heading)}</h4>
                        <p class="mt-2 leading-relaxed text-zinc-700 dark:text-zinc-300">${escapeHtml(step.text)}</p>
                        ${renderNewsImage(article, step.image, step.heading)}
                      </div>
                    `,
                  )
                  .join("")}
              </div>
            </section>
          `;
        }

        return `
          <section class="mt-8">
            <h3 class="text-xl font-extrabold">${escapeHtml(section.heading)}</h3>
            ${paragraphs}
            ${renderNewsImage(article, section.image, section.heading)}
          </section>
        `;
      })
      .join("")}
  `;
}

function ensureNewsModal() {
  let modal = document.getElementById("news-modal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "news-modal";
  modal.setAttribute("data-pause-background-effects", "");
  modal.className =
    "fixed inset-0 z-[80] hidden items-center justify-center bg-black/70 p-2 backdrop-blur-sm sm:p-4";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "news-modal-title");
  modal.innerHTML = `
    <div class="animate-modal modal-glass-panel relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] p-4 shadow-2xl sm:p-6">
      <header class="relative z-10 flex shrink-0 items-start justify-between gap-4 border-b border-zinc-100/80 pb-3 dark:border-blue-500/20 sm:pb-4">
        <div class="min-w-0">
          <p id="news-modal-category" class="text-xs font-bold tracking-wide text-blue-600"></p>
          <h2 id="news-modal-title" class="mt-1 text-xl font-extrabold sm:text-2xl"></h2>
        </div>
        <button type="button" data-news-close class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100/80 font-bold hover:bg-zinc-200 dark:bg-slate-900/80 dark:hover:bg-blue-950/80" aria-label="${escapeHtml(t("news.close"))}">
          ✕
        </button>
      </header>
      <div id="news-modal-content" class="relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain py-4 pr-1 sm:py-5"></div>
    </div>
  `;
  document.body.appendChild(modal);
  document.addEventListener("visibilitychange", syncBackgroundEffectsPause);
  new MutationObserver(() => {
    if (!modal.classList.contains("hidden")) syncBackgroundEffectsPause();
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  modal.querySelector("[data-news-close]")?.addEventListener("click", () => {
    closeNewsModal();
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeNewsModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeNewsModal();
    }
  });

  return modal;
}

function renderNewsModalContent(articleId) {
  const article = NEWS_ARTICLES.find((item) => item.id === articleId);
  const modal = document.getElementById("news-modal");
  if (!article || !modal) return;

  const content = article.content[currentLanguage] || article.content.vi;
  const category = article.category[currentLanguage] || article.category.vi;
  const title = article.title[currentLanguage] || article.title.vi;
  const categoryElement = modal.querySelector("#news-modal-category");
  const titleElement = modal.querySelector("#news-modal-title");
  const body = modal.querySelector("#news-modal-content");
  const closeButton = modal.querySelector("[data-news-close]");

  if (categoryElement) categoryElement.textContent = category;
  if (titleElement) titleElement.textContent = title;
  if (closeButton) closeButton.setAttribute("aria-label", t("news.close"));
  if (body) {
    const isoDate = formatNewsIsoDate(article.date);
    body.innerHTML = `
      <div class="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
        <span>${t("news.published")}: <time datetime="${escapeHtml(isoDate)}">${escapeHtml(article.date)}</time></span>
        <span>${t("news.source")}: ${escapeHtml(article.source)}</span>
      </div>
      ${renderNewsArticleContent(article)}
    `;
    body.scrollTop = 0;
  }
}

function closeNewsModal(restoreFocus = true) {
  const modal = document.getElementById("news-modal");
  if (!modal) return;

  modal.classList.add("hidden");
  modal.classList.remove("flex");
  activeNewsArticleId = null;
  syncOverlayScrollLock();
  syncBackgroundEffectsPause();

  if (restoreFocus && newsModalTrigger?.isConnected) {
    newsModalTrigger.focus();
  }
  newsModalTrigger = null;
}

function openNewsModal(articleId, trigger = null) {
  const article = NEWS_ARTICLES.find((item) => item.id === articleId);
  if (!article) return;

  const modal = ensureNewsModal();
  closeTransientLayers("news");
  activeNewsArticleId = articleId;
  newsModalTrigger = trigger;
  renderNewsModalContent(articleId);
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  syncOverlayScrollLock();
  syncBackgroundEffectsPause();
  modal.querySelector("[data-news-close]")?.focus();
}

function buildNewsCardsHtml() {
  return NEWS_ARTICLES.map((article) => {
    const category = article.category[currentLanguage] || article.category.vi;
    const title = article.title[currentLanguage] || article.title.vi;
    const summary = article.summary[currentLanguage] || article.summary.vi;
    const isoDate = formatNewsIsoDate(article.date);
    const latestBadge = article.isLatest
      ? `<span class="inline-flex rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">${escapeHtml(t("news.latest"))}</span>`
      : "";
    return `
      <article class="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/85 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-blue-500/25 dark:bg-slate-950/80 flex flex-col">
        <button type="button" data-news-open="${escapeHtml(article.id)}" aria-label="${escapeHtml(t("news.readArticle"))}: ${escapeHtml(title)}" class="flex flex-1 flex-col w-full text-left cursor-pointer">
          <img src="${escapeHtml(article.thumbnail)}" alt="${escapeHtml(title)}" loading="lazy" class="w-full h-auto aspect-[16/9] object-cover" />
          <div class="p-5 flex flex-1 flex-col justify-between">
            <div>
              <div class="flex flex-wrap gap-2">
                ${latestBadge}
                <span class="inline-flex rounded-full bg-blue-600/10 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">${escapeHtml(category)}</span>
              </div>
              <h3 class="mt-3 text-lg sm:text-xl font-extrabold leading-snug text-slate-900 dark:text-white">${escapeHtml(title)}</h3>
              <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">${escapeHtml(summary)}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 dark:border-blue-500/15">
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>${t("news.published")}: <time datetime="${escapeHtml(isoDate)}">${escapeHtml(article.date)}</time></span>
              </div>
              <span class="mt-2.5 inline-flex text-sm font-bold text-blue-600 dark:text-blue-400">${escapeHtml(t("news.readArticle"))} →</span>
            </div>
          </div>
        </button>
      </article>
    `;
  }).join("");
}

function bindNewsOpenButtons(container) {
  if (!container) return;
  container.querySelectorAll("[data-news-open]").forEach((button) => {
    button.addEventListener("click", () => {
      openNewsModal(button.dataset.newsOpen, button);
    });
  });
}

function renderNewsPage() {
  const cardsHtml = buildNewsCardsHtml();
  const homeNewsGrid = document.getElementById("home-news-grid");
  if (homeNewsGrid) {
    homeNewsGrid.innerHTML = cardsHtml;
    bindNewsOpenButtons(homeNewsGrid);
  }

  const blankPage = document.getElementById("blank-page-section");
  const content = blankPage?.querySelector(".mt-6");
  if (blankPage && content) {
    const placeholder = content.querySelector(".my-12");
    let newsList = content.querySelector("#news-list");
    if (!newsList) {
      newsList = document.createElement("div");
      newsList.id = "news-list";
      newsList.className = "grid grid-cols-1 gap-5 lg:grid-cols-2";
      content.appendChild(newsList);
    }

    const isNewsPage = currentView === "blank" && currentBlankTitle === "Tin tức";
    placeholder?.classList.toggle("hidden", isNewsPage);
    newsList.classList.toggle("hidden", !isNewsPage);
    if (isNewsPage) {
      newsList.innerHTML = cardsHtml;
      bindNewsOpenButtons(newsList);
    }
  }

  if (activeNewsArticleId) renderNewsModalContent(activeNewsArticleId);
}

function setDetailModalScrollLock(locked) {
  const root = document.documentElement;
  if (locked) {
    if (root.classList.contains("detail-modal-open")) return;
    root.style.setProperty(
      "--modal-scrollbar-width",
      `${Math.max(0, window.innerWidth - root.clientWidth)}px`,
    );
    root.classList.add("detail-modal-open");
    document.body.classList.add("detail-modal-open");
    return;
  }

  root.classList.remove("detail-modal-open");
  root.style.removeProperty("--modal-scrollbar-width");
  document.body.classList.remove("detail-modal-open");
}

function syncOverlayScrollLock() {
  const overlayIds = [
    "detail-modal",
    "search-modal",
    "mobile-menu-panel",
    "account-modal",
    "news-modal",
    "phones-notice-modal",
    "pwa-install-guide-modal",
  ];
  const anyOpen = overlayIds.some((id) => {
    const el = document.getElementById(id);
    return el && !el.classList.contains("hidden");
  });
  setDetailModalScrollLock(anyOpen);
  document
    .getElementById("liquidDockWrapper")
    ?.classList.toggle("is-dock-hidden", anyOpen);
}

let dockScrollLockUntil = 0;

function isViewportInProductsZone() {
  if (currentView === "blank") return false;
  const phonesEl = document.getElementById("phones-section");
  if (!phonesEl || phonesEl.classList.contains("hidden")) return false;
  const rect = phonesEl.getBoundingClientRect();
  return rect.top <= window.innerHeight * 0.42;
}

function isAppModeActive() {
  return (
    document.documentElement.classList.contains("is-app") ||
    window.__WEB_TT_IS_APP__ === true
  );
}

function syncMobileBottomNav(overrideKey = "") {
  if (!isAppModeActive()) return;

  const keyToIndex = {
    home: 0,
    products: 1,
    phones: 1,
    brands: 1,
    search: 2,
    menu: 3,
    news: 3,
  };

  let activeKey = overrideKey;
  if (!activeKey) {
    const searchOpen =
      !document.getElementById("search-modal")?.classList.contains("hidden");
    const menuOpen =
      !document.getElementById("mobile-menu-panel")?.classList.contains("hidden");
    if (menuOpen) activeKey = "menu";
    else if (searchOpen) activeKey = "search";
    else if (currentView === "phones") activeKey = "products";
    else if (currentView === "news") activeKey = "menu";
    else activeKey = "home";
  }

  const targetIndex = Object.prototype.hasOwnProperty.call(
    keyToIndex,
    activeKey,
  )
    ? keyToIndex[activeKey]
    : 0;

  if (typeof window.setLiquidNavActive === "function") {
    window.setLiquidNavActive(targetIndex, { triggerAction: false });
  }
}

function closeTransientLayers(except = "") {
  const languageMenu = document.getElementById("lang-menu");
  const languageToggle = document.getElementById("lang-toggle-btn");
  if (except !== "language") {
    languageMenu?.classList.add("hidden");
    languageToggle?.setAttribute("aria-expanded", "false");
  }

  const mobileMenu = document.getElementById("mobile-menu-panel");
  const mobileBackdrop = document.getElementById("mobile-menu-backdrop");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  if (except !== "mobile-menu") {
    if (mobileMenuCloseTimer !== null) {
      window.clearTimeout(mobileMenuCloseTimer);
      mobileMenuCloseTimer = null;
    }
    mobileMenu?.classList.remove("is-open", "is-closing");
    mobileMenu?.classList.add("hidden");
    mobileBackdrop?.classList.remove("is-open", "is-closing");
    mobileBackdrop?.classList.add("hidden");
    mobileMenuToggle?.setAttribute("aria-expanded", "false");
    mobileMenuToggle?.setAttribute("aria-label", t("nav.openMenu"));
  }

  const searchModal = document.getElementById("search-modal");
  const searchToggle = document.getElementById("search-toggle");
  if (except !== "search") {
    if (searchCloseTimer !== null) {
      window.clearTimeout(searchCloseTimer);
      searchCloseTimer = null;
    }
    searchModal?.classList.remove("is-open", "is-closing", "flex");
    searchModal?.classList.add("hidden");
    searchToggle?.setAttribute("aria-expanded", "false");
  }

  const accountModal = document.getElementById("account-modal");
  if (except !== "account") {
    accountModal?.classList.add("hidden");
    accountModal?.classList.remove("flex");
    document
      .querySelectorAll("#account-toggle, #mobile-account-toggle")
      .forEach((button) => button.setAttribute("aria-expanded", "false"));
  }

  const newsModal = document.getElementById("news-modal");
  if (except !== "news") {
    newsModal?.classList.add("hidden");
    newsModal?.classList.remove("flex");
    activeNewsArticleId = null;
    newsModalTrigger = null;
  }

  const detailModal = document.getElementById("detail-modal");
  if (except !== "detail") {
    if (detailModalCloseTimer !== null) {
      window.clearTimeout(detailModalCloseTimer);
      detailModalCloseTimer = null;
    }
    detailModal?.classList.remove("is-open", "is-closing", "flex");
    detailModal?.classList.add("hidden");
  }

  const pwaGuideModal = document.getElementById("pwa-install-guide-modal");
  if (except !== "pwa-guide") {
    pwaGuideModal?.classList.remove("is-open", "is-closing", "flex");
    pwaGuideModal?.classList.add("hidden");
  }

  syncOverlayScrollLock();
  syncBackgroundEffectsPause();
  syncMobileBottomNav();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute(
      "placeholder",
      t(element.dataset.i18nPlaceholder),
    );
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute(
      "aria-label",
      t(element.dataset.i18nAriaLabel),
    );
  });
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  if (mobileMenuToggle) {
    const isOpen = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    mobileMenuToggle.setAttribute(
      "aria-label",
      t(isOpen ? "nav.closeMenu" : "nav.openMenu"),
    );
  }
  document.querySelectorAll("[data-i18n-count]").forEach((element) => {
    element.textContent = t(element.dataset.i18nCount, {
      count: allProducts.length,
    });
  });
  const phonesNoticeText = document.querySelector(
    "#phones-notice-modal p",
  );
  if (phonesNoticeText) phonesNoticeText.textContent = t("phones.notice");
  updateThemeButton();

  const langButton = document.getElementById("lang-toggle-btn");
  if (langButton) {
    langButton.textContent = {
      vi: "VN",
      en: "EN",
      zh: "CN",
    }[currentLanguage];
  }
  document.querySelectorAll("[data-language-choice]").forEach((option) => {
    const isCurrent = option.dataset.languageChoice === currentLanguage;
    option.classList.toggle("is-current", isCurrent);
    option.setAttribute("aria-current", isCurrent ? "true" : "false");
  });
  const blankTitle = document.getElementById("blank-page-title");
  if (blankTitle && currentView === "blank") {
    blankTitle.textContent = t(
      PAGE_TITLE_KEYS[currentBlankTitle] || "pages.generic",
    );
  }
}

function setLanguage(language) {
  currentLanguage = Object.prototype.hasOwnProperty.call(
    TRANSLATIONS,
    language,
  )
    ? language
    : "vi";
  document.documentElement.lang =
    currentLanguage === "zh" ? "zh-CN" : currentLanguage;
  localStorage.setItem("site_lang", currentLanguage);
  applyTranslations();
  renderBrandButtons();
  renderMobileDrawerBrands();
  renderProducts();
  syncMobileBottomNav();
  renderSearchSuggestions(
    document.getElementById("search-input")?.value || "",
  );
  renderHero();
  renderNewsPage();
  if (
    currentDetailProductId &&
    !document.getElementById("detail-modal")?.classList.contains("hidden")
  ) {
    openDetailModal(currentDetailProductId, false, true);
  }
}

function initLanguageControl() {
  const toggle = document.getElementById("lang-toggle-btn");
  const menu = document.getElementById("lang-menu");
  if (!toggle || !menu) return;

  const storedLanguage = localStorage.getItem("site_lang");
  currentLanguage = Object.prototype.hasOwnProperty.call(
    TRANSLATIONS,
    storedLanguage,
  )
    ? storedLanguage
    : "vi";
  localStorage.setItem("site_lang", currentLanguage);
  document.documentElement.lang =
    currentLanguage === "zh" ? "zh-CN" : currentLanguage;
  applyTranslations();

  const closeMenu = () => {
    menu.classList.add("hidden");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      closeTransientLayers("language");
      menu.classList.remove("hidden");
      toggle.setAttribute("aria-expanded", "true");
    }
  });

  document.querySelectorAll("[data-language-choice]").forEach((option) => {
    option.addEventListener("click", () => {
      setLanguage(option.dataset.languageChoice);
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.classList.contains("hidden")) {
      closeMenu();
      toggle.focus();
    }
  });
}

// 7 hãng hiển thị trên bộ lọc theo đúng thứ tự
const ALLOWED_BRANDS = [
  "Apple",
  "Samsung",
  "Xiaomi",
  "vivo",
  "OPPO",
  "Google",
  "OnePlus",
];

// Chuẩn hóa tên hãng (hỗ trợ cả "iPhone" lẫn "Apple", "Google Pixel" lẫn "Google")
function normalizeBrand(brand) {
  const b = String(brand || "")
    .trim()
    .toLowerCase();
  if (b === "apple" || b === "iphone") return "Apple";
  if (b === "samsung") return "Samsung";
  if (b === "xiaomi") return "Xiaomi";
  if (b === "vivo") return "vivo";
  if (b === "oppo") return "OPPO";
  if (b === "google" || b === "google pixel" || b === "pixel") return "Google";
  if (b === "oneplus" || b === "one plus" || b === "1+") return "OnePlus";
  return "";
}

// Ảnh dự phòng nếu tệp ảnh chưa tồn tại
const fallbackPhoneSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none">
    <rect width="240" height="240" rx="24" fill="#f8fafc"/>
    <rect x="76" y="28" width="88" height="184" rx="18" fill="#1e293b" stroke="#3b82f6" stroke-width="2"/>
    <circle cx="102" cy="54" r="8" fill="#0f172a" stroke="#60a5fa" stroke-width="1.5"/>
    <circle cx="102" cy="76" r="8" fill="#0f172a" stroke="#60a5fa" stroke-width="1.5"/>
    <circle cx="122" cy="65" r="8" fill="#0f172a" stroke="#60a5fa" stroke-width="1.5"/>
    <text x="120" y="135" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="10">Chưa có ảnh</text>
  </svg>
`);

// Logo 7 hãng điện thoại (nhỏ gọn đều hàng, bỏ chữ & số thừa bên ngoài nút hãng)
const BRAND_LOGO_IMAGES = {
  Apple: "assets/brands/apple-iphone.png",
  Samsung: "assets/brands/samsung.png",
  Xiaomi: "assets/brands/xiaomi.png",
  vivo: "assets/brands/vivo.png",
  OPPO: "assets/brands/oppo.png",
  Google: "assets/brands/google-pixel.webp",
  OnePlus: "assets/brands/one-plus.jpg",
};

const BRAND_FALLBACK_SVGS = {
  ALL: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  Apple: `<svg class="h-4 w-auto max-w-[48px] shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.15 1.86-1.02 2.97 1.07.08 2.17-.53 2.84-1.34"/></svg>`,
  Samsung: `<svg class="h-3.5 w-auto max-w-[54px] shrink-0" viewBox="0 0 72 20" fill="none"><text x="36" y="14" text-anchor="middle" fill="currentColor" font-size="10" font-weight="800" letter-spacing="1.2">SAMSUNG</text></svg>`,
  Xiaomi: `<svg class="h-4 w-auto max-w-[48px] shrink-0" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" fill-opacity="0.16"/><path d="M6.5 16V9.8c0-1 .8-1.8 1.8-1.8h4.4c1 0 1.8.8 1.8 1.8V16h-2v-5.7c0-.3-.2-.5-.5-.5H8.8c-.3 0-.5.2-.5.5V16H6.5zm3.2-4.2h1.6V16H9.7v-4.2zM16 8h2v8h-2V8z"/></svg>`,
  vivo: `<svg class="h-3.5 w-auto max-w-[44px] shrink-0" viewBox="0 0 48 20" fill="none"><text x="24" y="14" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">vivo</text></svg>`,
  OPPO: `<svg class="h-3.5 w-auto max-w-[48px] shrink-0" viewBox="0 0 56 20" fill="none"><text x="28" y="14" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800" letter-spacing="1.2">OPPO</text></svg>`,
  Google: `<svg class="h-3.5 w-auto max-w-[58px] shrink-0" viewBox="0 0 72 20" fill="none"><text x="36" y="14" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">Pixel</text></svg>`,
  OnePlus: `<svg class="h-3.5 w-auto max-w-[58px] shrink-0" viewBox="0 0 76 20" fill="none"><text x="38" y="14" text-anchor="middle" fill="currentColor" font-size="10" font-weight="800" letter-spacing="0.8">ONEPLUS</text></svg>`,
};

const BRAND_LOGOS = Object.fromEntries(
  Object.keys(BRAND_FALLBACK_SVGS).map((key) => {
    if (key === "ALL" || !BRAND_LOGO_IMAGES[key]) {
      return [key, BRAND_FALLBACK_SVGS[key]];
    }
    const imgSrc = BRAND_LOGO_IMAGES[key];
    const fallbackSvg = BRAND_FALLBACK_SVGS[key].replace(/"/g, "&quot;");
    const html = `<span class="brand-logo-fill inline-flex items-center justify-center h-5 max-w-[54px] overflow-hidden shrink-0"><img src="${imgSrc}" alt="${key}" loading="lazy" class="h-[15px] w-auto max-w-[52px] object-contain block" onerror="this.parentElement.outerHTML='${fallbackSvg}'" /></span>`;
    return [key, html];
  }),
);

function getBrandLogo(brand) {
  if (!brand) return BRAND_LOGOS.ALL;
  if (String(brand).trim().toUpperCase() === "ALL") return BRAND_LOGOS.ALL;
  const norm = normalizeBrand(brand);
  return norm && BRAND_LOGOS[norm] ? BRAND_LOGOS[norm] : BRAND_LOGOS.ALL;
}

function getBrandDisplayName(brand) {
  const norm = normalizeBrand(brand);
  const translationKey = {
    Apple: "brands.iphone",
    Samsung: "brands.samsung",
    Xiaomi: "brands.xiaomi",
    vivo: "brands.vivo",
    OPPO: "brands.oppo",
    Google: "brands.google",
    OnePlus: "brands.oneplus",
  }[norm];
  if (translationKey) return t(translationKey);
  return norm || brand;
}

function formatPriceByLang(price) {
  const digits = String(price ?? "").replace(/[^\d]/g, "");
  if (!digits) throw new TypeError(`Invalid product price: ${price}`);

  const vndAmount = Number(digits);
  if (!Number.isSafeInteger(vndAmount)) {
    throw new RangeError(
      `Product price is outside the safe integer range: ${price}`,
    );
  }

  if (currentLanguage === "vi") {
    return `${new Intl.NumberFormat("vi-VN").format(vndAmount)}đ`;
  }

  const currency =
    currentLanguage === "en"
      ? { rate: EXCHANGE_RATES.USD, symbol: "$" }
      : { rate: EXCHANGE_RATES.CNY, symbol: "¥" };
  const convertedAmount = Math.round(vndAmount / currency.rate);
  return `${currency.symbol}${new Intl.NumberFormat("en-US").format(convertedAmount)}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function getBrandSearchAliases(brand) {
  const normalizedBrand = normalizeBrand(brand);
  const aliases = {
    Apple: ["apple", "iphone"],
    Samsung: ["samsung", "galaxy"],
    Xiaomi: ["xiaomi"],
    vivo: ["vivo"],
    OPPO: ["oppo"],
    Google: ["google", "pixel", "google pixel"],
    OnePlus: ["oneplus", "one plus", "1+", "ace", "nord", "turbo"],
  }[normalizedBrand] || [];

  return [...new Set(
    [...aliases, getBrandDisplayName(brand)].map(normalizeSearchText),
  )];
}

function createProductSearchEntry(product, card = null) {
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const selectedVariant =
    variants[selectedVariantIndex[product.id] || 0] || variants[0] || {};
  const highlights = Array.isArray(product.highlights)
    ? product.highlights
    : [];
  const mergedSpecs = {
    ...(product.specs && typeof product.specs === "object" ? product.specs : {}),
    ...(product.detailedSpecs && typeof product.detailedSpecs === "object"
      ? product.detailedSpecs
      : {}),
  };
  const specEntries = Object.entries(mergedSpecs);
  const formatSpecSearchValue = (value) =>
    Array.isArray(value) ? value.join(" ") : String(value ?? "");
  const specs = specEntries.map(([, value]) => formatSpecSearchValue(value));
  const specSearchTerms = specEntries.flatMap(([key, value]) => [
    key,
    t(`modal.${key}`),
    t(`modal.spec.${key}`),
    formatSpecSearchValue(value),
  ]);
  const colorNames = Array.isArray(product.colors)
    ? product.colors.map((color) => color?.name || "")
    : [];
  const brand = getBrandDisplayName(product.brand);
  const aliases = getBrandSearchAliases(product.brand);
  const storage = variants.map((variant) => String(variant.storage || ""));
  const searchText = normalizeSearchText(
    [
      product.name,
      product.brand,
      brand,
      product.series,
      product.badge,
      ...aliases,
      ...storage,
      ...highlights,
      ...specSearchTerms,
      ...colorNames,
    ].join(" "),
  );

  return {
    id: String(product.id),
    product,
    card,
    name: String(product.name || ""),
    brand,
    image: String(product.image || fallbackPhoneSvg),
    price: selectedVariant.price,
    storage,
    description: String(highlights[0] || specs[0] || ""),
    normalizedName: normalizeSearchText(product.name),
    aliases,
    searchText,
  };
}

function getProductSearchScore(entry, query) {
  if (!query) return 0;
  if (entry.normalizedName === query) return 1200;
  if (entry.normalizedName.startsWith(query)) return 1000;
  if (entry.aliases.includes(query)) return 900;
  if (entry.normalizedName.includes(query)) return 750;
  if (entry.searchText.includes(query)) return 600;

  const terms = query.split(" ").filter(Boolean);
  return terms.length > 1 &&
    terms.every((term) => entry.searchText.includes(term))
    ? 400
    : -1;
}

function refreshSearchProductIndex() {
  const cardsById = new Map(
    Array.from(
      document.querySelectorAll("#product-grid [data-product-id]"),
    ).map((card) => [card.dataset.productId, card]),
  );

  searchProductIndex = allProducts.map((product) =>
    createProductSearchEntry(
      product,
      cardsById.get(String(product.id)) || null,
    ),
  );
}

function renderSearchHighlight(value, query) {
  const text = String(value ?? "");
  const normalizedText = normalizeSearchText(text);
  const normalizedQuery = normalizeSearchText(query);
  const matchIndex = normalizedQuery
    ? normalizedText.indexOf(normalizedQuery)
    : -1;

  if (matchIndex < 0) return escapeHtml(text);

  const matchEnd = matchIndex + normalizedQuery.length;
  return `${escapeHtml(text.slice(0, matchIndex))}<mark>${escapeHtml(
    text.slice(matchIndex, matchEnd),
  )}</mark>${escapeHtml(text.slice(matchEnd))}`;
}

const SEARCH_QUICK_LINKS = [
  { brand: "Apple", label: { vi: "iPhone", en: "iPhone", zh: "iPhone" } },
  {
    brand: "Samsung",
    label: {
      vi: "Samsung Galaxy",
      en: "Samsung Galaxy",
      zh: "三星 Galaxy",
    },
  },
  { brand: "Xiaomi", label: { vi: "Xiaomi", en: "Xiaomi", zh: "小米" } },
  { brand: "OPPO", label: { vi: "OPPO", en: "OPPO", zh: "OPPO" } },
  { brand: "vivo", label: { vi: "Vivo", en: "Vivo", zh: "vivo" } },
  {
    brand: "Google",
    label: {
      vi: "Google Pixel",
      en: "Google Pixel",
      zh: "Google Pixel",
    },
  },
  { brand: "OnePlus", label: { vi: "OnePlus", en: "OnePlus", zh: "OnePlus" } },
];

function renderSearchSuggestions(query = "") {
  const quickSection = document.getElementById("search-quick-section");
  const quickBrands = document.getElementById("search-quick-brands");
  const results = document.getElementById("search-suggestion-results");
  const emptyState = document.getElementById("search-suggestion-empty");
  const viewAllButton = document.getElementById("search-view-all");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  if (!quickBrands || !results || !emptyState || !viewAllButton) {
    return;
  }

  if (searchClear) {
    const hasValue = String(query || "").length > 0;
    searchClear.classList.toggle("hidden", !hasValue);
    searchClear.classList.toggle("inline-flex", hasValue);
  }

  if (searchProductIndex.length !== allProducts.length) {
    refreshSearchProductIndex();
  }

  const normalizedQuery = normalizeSearchText(query);
  activeSearchSuggestionIndex = -1;
  searchInput?.removeAttribute("aria-activedescendant");

  if (!normalizedQuery) {
    quickBrands.innerHTML = SEARCH_QUICK_LINKS.map((item) => {
      const label = item.label[currentLanguage] || item.label.vi;
      return `
        <button
          type="button"
          class="apple-search-quick-item"
          data-search-quick-brand="${escapeHtml(item.brand)}"
        >
          <span class="apple-search-quick-arrow" aria-hidden="true">→</span>
          <span>${escapeHtml(label)}</span>
        </button>
      `;
    }).join("");
    quickSection?.classList.remove("hidden");
    quickBrands.classList.remove("hidden");
    results.classList.add("hidden");
    results.innerHTML = "";
    emptyState.classList.add("hidden");
    viewAllButton.classList.add("hidden");
    searchInput?.setAttribute("aria-expanded", "false");
    return;
  }

  const matches = searchProductIndex
    .map((entry) => ({
      entry,
      score: getProductSearchScore(entry, normalizedQuery),
    }))
    .filter((match) => match.score >= 0)
    .sort((a, b) => b.score - a.score);
  const visibleMatches = matches.slice(0, 10);

  quickSection?.classList.add("hidden");
  quickBrands.classList.add("hidden");
  results.classList.toggle("hidden", visibleMatches.length === 0);
  emptyState.classList.toggle("hidden", matches.length > 0);
  viewAllButton.classList.toggle("hidden", matches.length === 0);
  searchInput?.setAttribute(
    "aria-expanded",
    visibleMatches.length > 0 ? "true" : "false",
  );

  results.innerHTML = visibleMatches
    .map(({ entry }, index) => {
      const specText = entry.description
        ? translateProductText(entry.description)
        : entry.storage.join(" / ");
      const price = entry.price ? formatPriceByLang(entry.price) : "";
      const nameHighlightQuery = entry.normalizedName.includes(
        normalizedQuery,
      )
        ? query
        : entry.aliases.find((alias) =>
            entry.normalizedName.includes(alias),
          ) || query;
      const subText = [
        entry.brand,
        entry.storage.join(" / "),
        specText,
      ]
        .filter(Boolean)
        .join(" • ");

      return `
        <button
          id="search-suggestion-${index}"
          type="button"
          role="option"
          aria-selected="false"
          tabindex="-1"
          data-search-suggestion-id="${escapeHtml(entry.id)}"
          class="apple-search-result-item"
        >
          <img
            src="${escapeHtml(entry.image)}"
            alt=""
            loading="lazy"
            onerror="this.onerror=null;this.src='${escapeHtml(fallbackPhoneSvg)}'"
            class="apple-search-result-thumb"
          />
          <span class="min-w-0 flex flex-col">
            <span class="apple-search-result-name truncate">${renderSearchHighlight(
              entry.name,
              nameHighlightQuery,
            )}</span>
            <span class="apple-search-result-sub">${renderSearchHighlight(
              subText,
              query,
            )}</span>
          </span>
          <span class="apple-search-result-price">${escapeHtml(price)}</span>
        </button>
      `;
    })
    .join("");

  viewAllButton.textContent = t("search.viewAll", {
    count: matches.length,
  });
}

function updateSearchSuggestionViewport() {
  const suggestions = document.getElementById("search-suggestions");
  if (!suggestions) return;
  const viewportHeight =
    window.visualViewport?.height ?? window.innerHeight;
  suggestions.style.maxHeight = `${Math.max(
    180,
    Math.round(viewportHeight * 0.68),
  )}px`;
}

function setActiveSearchSuggestion(index) {
  const searchInput = document.getElementById("search-input");
  const suggestions = Array.from(
    document.querySelectorAll(
      "#search-suggestion-results [data-search-suggestion-id]",
    ),
  );
  if (!searchInput || suggestions.length === 0) return;

  activeSearchSuggestionIndex =
    (index + suggestions.length) % suggestions.length;
  suggestions.forEach((suggestion, suggestionIndex) => {
    const isActive = suggestionIndex === activeSearchSuggestionIndex;
    suggestion.classList.toggle("is-active", isActive);
    suggestion.setAttribute("aria-selected", String(isActive));
  });
  searchInput.setAttribute(
    "aria-activedescendant",
    suggestions[activeSearchSuggestionIndex].id,
  );
  suggestions[activeSearchSuggestionIndex].scrollIntoView({
    block: "nearest",
  });
}

function getProductColors(product) {
  return (Array.isArray(product.colors) ? product.colors : [])
    .map((color, index) => {
      const hex = String(color?.hex || "");
      if (!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex) || !color?.name) {
        return null;
      }
      return { ...color, hex, index };
    })
    .filter(Boolean);
}

function getColorRgba(hex, alpha) {
  const normalizedHex =
    hex.length === 4
      ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
      : hex;
  const red = parseInt(normalizedHex.slice(1, 3), 16);
  const green = parseInt(normalizedHex.slice(3, 5), 16);
  const blue = parseInt(normalizedHex.slice(5, 7), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

const SPEC_ICONS = {
  screen: `
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect x="9" y="4" width="18" height="28" rx="4" fill="#e2e8f0" class="spec-icon-fill"></rect>
      <rect x="11.5" y="7" width="13" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"></rect>
      <circle cx="18" cy="5.8" r="1" fill="currentColor"></circle>
      <path d="M15.5 30h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
    </svg>
  `,
  camera: `
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect x="5" y="7" width="26" height="22" rx="5" fill="#dbeafe" class="spec-icon-fill"></rect>
      <rect x="8" y="10" width="20" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"></rect>
      <circle cx="14" cy="18" r="4" fill="none" stroke="currentColor" stroke-width="2"></circle>
      <circle cx="23" cy="18" r="4" fill="none" stroke="currentColor" stroke-width="2"></circle>
      <circle cx="25" cy="12.5" r="1.2" fill="currentColor"></circle>
    </svg>
  `,
  chip: `
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect x="9" y="9" width="18" height="18" rx="4" fill="#e2e8f0" class="spec-icon-fill"></rect>
      <rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"></rect>
      <path d="M13 5v4M18 5v4M23 5v4M13 27v4M18 27v4M23 27v4M5 13h4M5 18h4M5 23h4M27 13h4M27 18h4M27 23h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
    </svg>
  `,
  battery: `
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect x="4" y="10" width="26" height="16" rx="4" fill="#dbeafe" class="spec-icon-fill"></rect>
      <path d="M30 15h3v6h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path>
      <rect x="7" y="13" width="20" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"></rect>
      <path d="m18.5 13-4 7h4l-1 3 5-8h-4l1-2Z" fill="currentColor"></path>
    </svg>
  `,
};

function splitSpecLines(value) {
  return String(value || "Đang cập nhật")
    .split(/\s*(?:[,+])\s*/)
    .filter(Boolean);
}

function renderSpecColumn(iconKey, label, value) {
  const lines = splitSpecLines(value || t("status.updating"));
  return `
    <div class="spec-column flex flex-col items-start text-left">
      <span class="spec-icon">${SPEC_ICONS[iconKey]}</span>
      <span class="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">${label}</span>
      <div class="mt-1.5 space-y-1 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
        ${lines
          .map((line) => `<p>${escapeHtml(translateProductText(line))}</p>`)
          .join("")}
      </div>
    </div>
  `;
}

function statusMessage(message) {
  return `
    <div class="my-12 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-slate-950/60 p-6 shadow-sm">
      <p class="text-sm text-left text-zinc-500 dark:text-zinc-400">${message}</p>
    </div>
  `;
}

// ============================================================
// 1. GIAO DIỆN SÁNG / TỐI & HIỆU ỨNG NỀN THEO THEME
// ============================================================
const sunIconSvg = `
  <svg aria-hidden="true" class="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
  </svg>
`;

const moonIconSvg = `
  <svg aria-hidden="true" class="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
  </svg>
`;

function updateThemeButton() {
  const isDark = document.documentElement.classList.contains("dark");
  const label = t(isDark ? "theme.toLight" : "theme.toDark");

  const btn = document.getElementById("theme-toggle-btn");
  if (btn) {
    btn.innerHTML = isDark ? sunIconSvg : moonIconSvg;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", String(isDark));
  }

  const drawerBtn = document.getElementById("drawer-theme-btn");
  const drawerIcon = document.getElementById("drawer-theme-icon");
  const drawerLabel = document.getElementById("drawer-theme-label");
  if (drawerBtn) {
    drawerBtn.setAttribute("aria-pressed", String(isDark));
    drawerBtn.setAttribute("aria-label", label);
  }
  if (drawerIcon) {
    drawerIcon.innerHTML = isDark ? moonIconSvg : sunIconSvg;
  }
  if (drawerLabel) {
    const key = isDark ? "drawer.themeDark" : "drawer.themeLight";
    const translated = t(key);
    drawerLabel.textContent =
      translated && translated !== key
        ? translated
        : isDark
          ? "Giao diện: Tối"
          : "Giao diện: Sáng";
  }
}

function applyThemePreference() {
  const isDark = themePreference === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  const metaThemeColor = document.getElementById("meta-theme-color");
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", isDark ? "#020617" : "#f8fafc");
  }
  updateThemeButton();
}

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("theme");
  } catch (error) {
    savedTheme = null;
  }
  themePreference = savedTheme === "dark" ? "dark" : "light";
  try {
    localStorage.setItem("theme", themePreference);
  } catch (error) {
    // Ignore storage write errors in restricted contexts
  }

  applyThemePreference();
  const themeButton = document.getElementById("theme-toggle-btn");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const isDark = document.documentElement.classList.contains("dark");
      themePreference = isDark ? "light" : "dark";
      try {
        localStorage.setItem("theme", themePreference);
      } catch (error) {
        // Ignore storage write errors in restricted contexts
      }
      applyThemePreference();
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === "theme") {
      themePreference = event.newValue === "dark" ? "dark" : "light";
      applyThemePreference();
    }
  });
}

function resetAllSeriesFilters() {
  selectedSamsungSeries = "all";
  selectedXiaomiSeries = "all";
  selectedOppoSeries = "all";
  selectedVivoSeries = "all";
  selectedGoogleSeries = "all";
  selectedOnePlusSeries = "all";
}

function renderMobileDrawerBrands() {
  const container = document.getElementById("mobile-menu-brands");
  if (!container) return;

  container.innerHTML = ALLOWED_BRANDS.map((brand) => {
    const label = getBrandDisplayName(brand);
    const count = allProducts.filter(
      (p) => normalizeBrand(p.brand) === brand,
    ).length;
    const isActive = normalizeBrand(selectedBrand) === brand;
    return `
      <button
        type="button"
        data-mobile-brand="${escapeHtml(brand)}"
        aria-label="${escapeHtml(label)}"
        class="mobile-menu-brand-item${isActive ? " is-active" : ""}"
      >
        <span class="inline-flex items-center gap-2.5 min-w-0">
          ${getBrandLogo(brand)}
        </span>
        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-400 shrink-0">
          <span>${count}</span>
          <span aria-hidden="true">→</span>
        </span>
      </button>
    `;
  }).join("");
}

function selectBrandWithNotice(brand, options = {}) {
  const { scrollToPhones = false } = options;
  const targetBrand =
    String(brand || "").toUpperCase() === "ALL"
      ? "ALL"
      : normalizeBrand(brand) || "ALL";

  if (searchDebounceTimer !== null) {
    window.clearTimeout(searchDebounceTimer);
    searchDebounceTimer = null;
  }
  searchQuery = "";
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  resetAllSeriesFilters();
  selectedBrand = targetBrand;

  if (currentView === "blank") {
    switchView("home", false);
  }

  renderBrandButtons();
  renderMobileDrawerBrands();
  renderProducts();
  syncMobileBottomNav();

  if (scrollToPhones) {
    document
      .getElementById("phones-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (targetBrand !== "ALL") {
    openPhonesNoticeModal();
  }
}

let phonesNoticeCloseTimer = null;
let phonesNoticeReturnFocus = null;

function openPhonesNoticeModal() {
  const modal = document.getElementById("phones-notice-modal");
  const titleEl = document.getElementById("phones-notice-title");
  const messageEl = document.getElementById("phones-notice-text") || modal?.querySelector("p");
  const confirmBtn = document.getElementById("confirm-phones-notice-btn");
  const closeButton = document.getElementById("close-phones-notice-btn");
  if (!modal || !messageEl || !closeButton) {
    console.error("Phones notice modal markup is incomplete.");
    return;
  }

  if (phonesNoticeCloseTimer !== null) {
    window.clearTimeout(phonesNoticeCloseTimer);
    phonesNoticeCloseTimer = null;
  }

  if (
    document.activeElement instanceof HTMLElement &&
    !modal.contains(document.activeElement)
  ) {
    phonesNoticeReturnFocus = document.activeElement;
  }

  if (titleEl) titleEl.textContent = t("phones.noticeTitle");
  messageEl.textContent = t("phones.notice");
  if (confirmBtn) confirmBtn.textContent = t("phones.noticeConfirm");

  modal.classList.remove("hidden", "is-closing");
  modal.classList.add("flex");
  modal.setAttribute("aria-hidden", "false");
  syncOverlayScrollLock();
  syncBackgroundEffectsPause();

  window.requestAnimationFrame(() => {
    if (!modal.classList.contains("hidden")) {
      modal.classList.add("is-open");
    }
  });
  (confirmBtn || closeButton).focus({ preventScroll: true });
}

function closePhonesNoticeModal() {
  const modal = document.getElementById("phones-notice-modal");
  if (
    !modal ||
    modal.classList.contains("hidden") ||
    phonesNoticeCloseTimer !== null
  ) {
    return;
  }

  const finishClosing = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex", "is-open", "is-closing");
    modal.setAttribute("aria-hidden", "true");
    phonesNoticeCloseTimer = null;
    syncOverlayScrollLock();
    syncBackgroundEffectsPause();

    const returnFocusTarget =
      phonesNoticeReturnFocus?.isConnected &&
      phonesNoticeReturnFocus.getClientRects().length
        ? phonesNoticeReturnFocus
        : null;
    if (returnFocusTarget instanceof HTMLElement) {
      returnFocusTarget.focus({ preventScroll: true });
    }
    phonesNoticeReturnFocus = null;
  };

  const duration = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches
    ? 0
    : 200;

  if (duration === 0) {
    finishClosing();
    return;
  }

  modal.classList.remove("is-open");
  modal.classList.add("is-closing");
  phonesNoticeCloseTimer = window.setTimeout(finishClosing, duration);
}

function initPhonesNoticeModal() {
  const modal = document.getElementById("phones-notice-modal");
  const closeButton = document.getElementById("close-phones-notice-btn");
  if (!modal || !closeButton) {
    console.error("Phones notice modal markup is missing.");
    return;
  }
  modal.setAttribute(
    "aria-hidden",
    modal.classList.contains("hidden") ? "true" : "false",
  );

  document.addEventListener(
    "click",
    (event) => {
      if (modal.classList.contains("hidden")) return;
      const target = event.target;
      const clickedDismiss =
        target instanceof Element &&
        target.closest("#close-phones-notice-btn, #confirm-phones-notice-btn");
      if (clickedDismiss || target === modal) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closePhonesNoticeModal();
      }
    },
    true,
  );

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || modal.classList.contains("hidden")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      closePhonesNoticeModal();
    },
    true,
  );
}

function initHeaderControls() {
  const searchToggle = document.getElementById("search-toggle");
  const searchModal = document.getElementById("search-modal");
  const searchPanel = document.getElementById("search-panel");
  const searchInput = document.getElementById("search-input");
  const searchClose = document.getElementById("search-close");
  const searchClear = document.getElementById("search-clear");
  const searchResults = document.getElementById("search-suggestion-results");
  const searchViewAll = document.getElementById("search-view-all");
  const homeLink = document.getElementById("home-brand-link");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenuPanel = document.getElementById("mobile-menu-panel");
  const mobileMenuBackdrop = document.getElementById("mobile-menu-backdrop");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileMenuBrands = document.getElementById("mobile-menu-brands");
  const accountModal = document.getElementById("account-modal");
  const accountModalClose = document.getElementById("account-modal-close");
  const accountModalDone = document.getElementById("account-modal-done");
  const accountButtons = document.querySelectorAll(
    "#account-toggle, #mobile-account-toggle",
  );
  initPhonesNoticeModal();

  const closeMobileMenu = (afterClose) => {
    if (!mobileMenuToggle || !mobileMenuPanel) {
      afterClose?.();
      return;
    }
    if (mobileMenuCloseTimer !== null) {
      window.clearTimeout(mobileMenuCloseTimer);
      mobileMenuCloseTimer = null;
    }
    if (mobileMenuPanel.classList.contains("hidden")) {
      afterClose?.();
      return;
    }

    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", t("nav.openMenu"));

    const finishClosing = () => {
      mobileMenuPanel.classList.remove("is-open", "is-closing");
      mobileMenuPanel.classList.add("hidden");
      mobileMenuBackdrop?.classList.remove("is-open", "is-closing");
      mobileMenuBackdrop?.classList.add("hidden");
      mobileMenuCloseTimer = null;
      syncOverlayScrollLock();
      syncBackgroundEffectsPause();
      syncMobileBottomNav();
      afterClose?.();
    };

    const duration = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? 0
      : 260;

    if (duration === 0) {
      finishClosing();
      return;
    }

    mobileMenuPanel.classList.remove("is-open");
    mobileMenuPanel.classList.add("is-closing");
    mobileMenuBackdrop?.classList.remove("is-open");
    mobileMenuBackdrop?.classList.add("is-closing");
    mobileMenuCloseTimer = window.setTimeout(finishClosing, duration);
  };

  const openMobileMenu = () => {
    if (!mobileMenuToggle || !mobileMenuPanel) return;
    if (mobileMenuCloseTimer !== null) {
      window.clearTimeout(mobileMenuCloseTimer);
      mobileMenuCloseTimer = null;
    }
    closeTransientLayers("mobile-menu");
    renderMobileDrawerBrands();
    mobileMenuBackdrop?.classList.remove("hidden", "is-closing");
    mobileMenuPanel.classList.remove("hidden", "is-closing");
    mobileMenuToggle.setAttribute("aria-expanded", "true");
    mobileMenuToggle.setAttribute("aria-label", t("nav.closeMenu"));
    syncOverlayScrollLock();
    syncBackgroundEffectsPause();
    syncMobileBottomNav("menu");

    window.requestAnimationFrame(() => {
      if (!mobileMenuPanel.classList.contains("hidden")) {
        mobileMenuBackdrop?.classList.add("is-open");
        mobileMenuPanel.classList.add("is-open");
      }
    });
  };

  const closeAccountModal = () => {
    if (!accountModal) return;
    accountModal.classList.add("hidden");
    accountModal.classList.remove("flex");
    accountButtons.forEach((button) =>
      button.setAttribute("aria-expanded", "false"),
    );
    syncOverlayScrollLock();
    syncBackgroundEffectsPause();
  };

  const openAccountModal = () => {
    if (!accountModal) return;
    closeTransientLayers("account");
    accountModal.classList.remove("hidden");
    accountModal.classList.add("flex");
    accountButtons.forEach((button) =>
      button.setAttribute("aria-expanded", "true"),
    );
    syncOverlayScrollLock();
    syncBackgroundEffectsPause();
    accountModalClose?.focus();
  };

  accountButtons.forEach((button) => {
    button.addEventListener("click", openAccountModal);
  });
  if (accountModalClose) {
    accountModalClose.addEventListener("click", closeAccountModal);
  }
  if (accountModalDone) {
    accountModalDone.addEventListener("click", closeAccountModal);
  }
  if (accountModal) {
    accountModal.addEventListener("click", (event) => {
      if (event.target === accountModal) closeAccountModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      accountModal &&
      !accountModal.classList.contains("hidden")
    ) {
      closeAccountModal();
    }
  });

  const openSearchOverlay = () => {
    if (!searchModal || !searchToggle || !searchInput) return;
    if (searchCloseTimer !== null) {
      window.clearTimeout(searchCloseTimer);
      searchCloseTimer = null;
    }
    closeTransientLayers("search");
    searchModal.classList.remove("hidden", "is-closing");
    searchModal.classList.add("flex");
    searchToggle.setAttribute("aria-expanded", "true");
    renderSearchSuggestions(searchInput.value);
    updateSearchSuggestionViewport();
    syncOverlayScrollLock();
    syncBackgroundEffectsPause();
    syncMobileBottomNav("search");

    window.requestAnimationFrame(() => {
      if (!searchModal.classList.contains("hidden")) {
        searchModal.classList.add("is-open");
        searchInput.focus({ preventScroll: true });
      }
    });
  };

  const closeSearch = (afterClose) => {
    if (!searchModal || !searchToggle) {
      afterClose?.();
      return;
    }

    if (searchCloseTimer !== null) {
      window.clearTimeout(searchCloseTimer);
      searchCloseTimer = null;
    }

    if (searchModal.classList.contains("hidden")) {
      afterClose?.();
      return;
    }

    const finishClosing = () => {
      searchModal.classList.add("hidden");
      searchModal.classList.remove("flex", "is-open", "is-closing");
      searchToggle.setAttribute("aria-expanded", "false");
      searchCloseTimer = null;
      syncOverlayScrollLock();
      syncBackgroundEffectsPause();
      syncMobileBottomNav();
      afterClose?.();
    };
    const duration = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? 0
      : 220;

    if (duration === 0) {
      finishClosing();
      return;
    }

    searchModal.classList.remove("is-open");
    searchModal.classList.add("is-closing");
    searchCloseTimer = window.setTimeout(finishClosing, duration);
  };

  const resetHomeView = () => {
    if (searchDebounceTimer) {
      window.clearTimeout(searchDebounceTimer);
      searchDebounceTimer = null;
    }
    selectedBrand = "ALL";
    resetAllSeriesFilters();
    selectedSort = "featured";
    searchQuery = "";

    if (searchInput) searchInput.value = "";
    renderSearchSuggestions("");
    const sortFilter = document.getElementById("sort-select");
    if (sortFilter) sortFilter.value = "DEFAULT";

    renderBrandButtons();
    renderMobileDrawerBrands();
    renderProducts();
    closeTransientLayers();
    switchView("home", true);
  };

  const selectSearchSuggestion = (productId) => {
    const targetId = String(productId || "");
    const product = allProducts.find((item) => String(item.id) === targetId);
    if (!product) {
      console.error("Search suggestion no longer exists in the product list.");
      return;
    }

    if (searchDebounceTimer !== null) {
      window.clearTimeout(searchDebounceTimer);
      searchDebounceTimer = null;
    }

    closeSearch(() => {
      window.openDetailModal(product.id);
    });
  };

  const showAllSearchResults = () => {
    const query = searchInput.value.trim();
    if (!query) return;

    selectedBrand = "ALL";
    resetAllSeriesFilters();
    searchQuery = query;
    if (searchDebounceTimer !== null) {
      window.clearTimeout(searchDebounceTimer);
      searchDebounceTimer = null;
    }
    if (currentView === "blank") {
      switchView("home", false);
    }
    renderBrandButtons();
    renderMobileDrawerBrands();
    renderProducts();
    closeSearch(() => {
      document
        .getElementById("phones-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  if (homeLink) {
    homeLink.addEventListener("click", (event) => {
      event.preventDefault();
      resetHomeView();
    });
  }

  if (searchToggle && searchModal && searchInput) {
    searchToggle.addEventListener("click", () => {
      if (!searchModal.classList.contains("hidden")) {
        closeSearch();
      } else {
        openSearchOverlay();
      }
    });

    searchModal.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const quickBrand = target?.closest("[data-search-quick-brand]");
      if (quickBrand instanceof HTMLElement) {
        const brand = quickBrand.dataset.searchQuickBrand || "";
        closeSearch(() => {
          selectBrandWithNotice(brand, { scrollToPhones: true });
        });
        return;
      }

      const suggestion = target?.closest("[data-search-suggestion-id]");
      if (suggestion instanceof HTMLElement) {
        selectSearchSuggestion(suggestion.dataset.searchSuggestionId);
        return;
      }

      if (target?.closest("#search-view-all")) {
        showAllSearchResults();
        return;
      }

      if (searchPanel && !searchPanel.contains(event.target)) {
        closeSearch();
      } else if (event.target === searchModal) {
        closeSearch();
      }
    });

    if (searchClose) {
      searchClose.addEventListener("click", () => closeSearch());
    }
    if (searchClear) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        renderSearchSuggestions("");
        searchInput.focus();
      });
    }

    searchInput.addEventListener("keydown", (event) => {
      const suggestions = searchResults?.querySelectorAll(
        "[data-search-suggestion-id]",
      );
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        if (!suggestions?.length) return;
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex =
          activeSearchSuggestionIndex < 0
            ? direction > 0
              ? 0
              : suggestions.length - 1
            : activeSearchSuggestionIndex + direction;
        setActiveSearchSuggestion(nextIndex);
      } else if (event.key === "Enter") {
        if (activeSearchSuggestionIndex >= 0 && suggestions?.[activeSearchSuggestionIndex]) {
          event.preventDefault();
          selectSearchSuggestion(
            suggestions[activeSearchSuggestionIndex].dataset
              .searchSuggestionId,
          );
        } else if (suggestions?.length === 1) {
          event.preventDefault();
          selectSearchSuggestion(suggestions[0].dataset.searchSuggestionId);
        } else if (searchViewAll && !searchViewAll.classList.contains("hidden")) {
          event.preventDefault();
          showAllSearchResults();
        }
      }
    });

    const updateViewport = () => updateSearchSuggestionViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    window.visualViewport?.addEventListener("resize", updateViewport, {
      passive: true,
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        !searchModal.classList.contains("hidden")
      ) {
        closeSearch(() => searchToggle.focus());
      }
    });
  }

  document.querySelectorAll("[data-brand-link]").forEach((link) => {
    link.addEventListener("click", () => {
      closeTransientLayers();
      selectBrandWithNotice(link.dataset.brandLink, { scrollToPhones: true });
    });
  });

  if (mobileMenuToggle && mobileMenuPanel) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mobileMenuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) closeMobileMenu();
      else openMobileMenu();
    });

    mobileMenuClose?.addEventListener("click", () => closeMobileMenu());
    mobileMenuBackdrop?.addEventListener("click", () => closeMobileMenu());

    mobileMenuBrands?.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const brandBtn = target?.closest("[data-mobile-brand]");
      if (!(brandBtn instanceof HTMLElement)) return;
      const brand = brandBtn.dataset.mobileBrand || "";
      closeMobileMenu(() => {
        selectBrandWithNotice(brand, { scrollToPhones: true });
      });
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        mobileMenuToggle.getAttribute("aria-expanded") === "true"
      ) {
        closeMobileMenu(() => mobileMenuToggle.focus());
      }
    });

    document.querySelectorAll("[data-mobile-view-link]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const view = link.dataset.mobileViewLink;
        closeMobileMenu(() => {
          if (view === "home") {
            resetHomeView();
          } else {
            if (currentView === "blank") switchView("home", false);
            document
              .getElementById("phones-section")
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
    });

    document.querySelectorAll("[data-mobile-brand-link]").forEach((link) => {
      link.addEventListener("click", () => {
        const brand = link.dataset.mobileBrandLink;
        closeMobileMenu(() => {
          selectBrandWithNotice(brand, { scrollToPhones: true });
        });
      });
    });

    document.querySelectorAll("[data-mobile-page-link]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const pageTitle = link.dataset.mobilePageLink;
        closeMobileMenu(() => {
          switchView("blank", true, pageTitle);
        });
      });
    });
  }

  document.querySelectorAll("[data-view-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      closeTransientLayers();
      const view = link.dataset.viewLink;
      if (view === "home") {
        resetHomeView();
      } else {
        if (currentView === "blank") switchView("home", false);
        document
          .getElementById("phones-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  document.querySelectorAll("[data-page-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      closeTransientLayers();
      switchView("blank", true, link.dataset.pageLink);
    });
  });

  const blankBack = document.getElementById("blank-page-back");
  if (blankBack) {
    blankBack.addEventListener("click", () => resetHomeView());
  }

  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isEditing =
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.matches("input, textarea, select") ||
        target.closest('[contenteditable="true"]'));
    if (
      event.key !== "/" ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      isEditing ||
      !searchModal ||
      !searchModal.classList.contains("hidden")
    ) {
      return;
    }

    event.preventDefault();
    openSearchOverlay();
  });

  window.addEventListener("popstate", () => {
    const route = readViewFromLocation();
    closeTransientLayers();
    switchView(
      route.known ? route.view : "home",
      true,
      route.known ? route.blankTitle : "",
      "none",
    );
  });

  let appShellMounted = false;
  let liquidScriptLoading = false;

  const mountAppModeDockIfNeeded = () => {
    window.setLiquidNavActive = window.setLiquidNavActive || function () {};
    if (!isAppModeActive() || appShellMounted) return;
    appShellMounted = true;

    if (!document.getElementById("liquidDockWrapper")) {
      const tpl = document.getElementById("app-dock-template");
      if (tpl instanceof HTMLTemplateElement) {
        const clone = tpl.content.cloneNode(true);
        document.body.appendChild(clone);
        applyTranslations();
      }
    }

    window.onLiquidNavSelect = (index, action) => {
      if (action === "home" || index === 0) {
        dockScrollLockUntil = performance.now() + 720;
        resetHomeView();
        syncMobileBottomNav("home");
      } else if (action === "products" || index === 1) {
        dockScrollLockUntil = performance.now() + 720;
        closeTransientLayers();
        if (currentView === "blank") switchView("home", false);
        syncMobileBottomNav("products");
        const targetSection =
          document.getElementById("filter-panel") ||
          document.getElementById("phones-section");
        targetSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (action === "search" || index === 2) {
        if (!searchModal?.classList.contains("hidden")) {
          closeSearch();
        } else {
          openSearchOverlay();
        }
      } else if (action === "menu" || index === 3) {
        if (mobileMenuToggle?.getAttribute("aria-expanded") === "true") {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      }
    };

    let dockScrollTicking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!isAppModeActive() || dockScrollTicking || window.innerWidth >= 768) {
          return;
        }
        dockScrollTicking = true;
        window.requestAnimationFrame(() => {
          dockScrollTicking = false;
          if (performance.now() < dockScrollLockUntil) return;
          if (document.documentElement.classList.contains("detail-modal-open")) {
            return;
          }
          syncMobileBottomNav();
        });
      },
      { passive: true },
    );

    if (
      !liquidScriptLoading &&
      !document.querySelector('script[data-liquid-glass-engine="1"]')
    ) {
      liquidScriptLoading = true;
      const script = document.createElement("script");
      script.src = "js/liquid-glass.js";
      script.defer = true;
      script.dataset.liquidGlassEngine = "1";
      script.onload = () => {
        syncOverlayScrollLock();
        syncMobileBottomNav();
      };
      document.body.appendChild(script);
    }
  };

  mountAppModeDockIfNeeded();
  const standaloneWatcher = window.matchMedia?.("(display-mode: standalone)");
  if (standaloneWatcher?.addEventListener) {
    standaloneWatcher.addEventListener("change", (ev) => {
      if (ev.matches) {
        document.documentElement.classList.add("is-app");
        document.documentElement.classList.remove("is-web");
        window.__WEB_TT_IS_APP__ = true;
        mountAppModeDockIfNeeded();
      }
    });
  }
}

function getHeroSlides() {
  return [
    {
      image: "assets/images/banner/Xiaomi 18 Pro.jpg",
      badgeKey: "hero.badge.xiaomi18",
      title: "Xiaomi 18 Pro",
      descriptionKey: "hero.description.xiaomi18",
      brand: "Xiaomi",
    },
    {
      image: "assets/images/banner/iPhone Duo.jpg",
      badgeKey: "hero.badge.iphoneDuo",
      title: "iPhone Duo",
      descriptionKey: "hero.description.iphoneDuo",
      brand: "Apple",
    },
    {
      image: "assets/images/banner/OPPO Find X10 series.jpg",
      badgeKey: "hero.badge.oppo",
      title: "OPPO Find X10 Series",
      descriptionKey: "hero.description.oppo",
      brand: "OPPO",
    },
    {
      image: "assets/images/banner/OPPO Find X9s.jpg",
      badgeKey: "hero.badge.oppoX9s",
      title: "OPPO Find X9s",
      descriptionKey: "hero.description.oppoX9s",
      brand: "OPPO",
    },
    {
      image: "assets/images/banner/Vivo X500 series.jpg",
      badgeKey: "hero.badge.vivo",
      title: "Vivo X500 Series",
      descriptionKey: "hero.description.vivo",
      brand: "vivo",
    },
  ];
}

function restartHeroTimer() {
  if (heroTimer) window.clearInterval(heroTimer);
  if (currentView !== "home" || heroSlides.length < 2) return;
  heroTimer = window.setInterval(() => {
    showHeroSlide((heroIndex + 1) % heroSlides.length);
  }, HERO_AUTOPLAY_MS);
}

function resetHeroProgress() {
  const progress = document.getElementById("hero-progress");
  if (!progress) return;
  progress.classList.remove("running");
  void progress.offsetWidth;
  if (currentView === "home" && heroSlides.length > 1) {
    progress.classList.add("running");
  }
}

function showHeroSlide(index) {
  if (heroSlides.length === 0) return;
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[heroIndex];
  const title = document.getElementById("hero-title");
  const badge = document.getElementById("hero-badge");
  const description = document.getElementById("hero-description");
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");

  if (title) title.textContent = slide.title;
  if (badge) {
    badge.dataset.i18n = slide.badgeKey;
    badge.textContent = t(slide.badgeKey);
  }
  if (description) {
    description.dataset.i18n = slide.descriptionKey;
    description.textContent = t(slide.descriptionKey);
  }
  slides.forEach((element, slideIndex) => {
    element.classList.toggle("active", slideIndex === heroIndex);
  });
  dots.forEach((element, dotIndex) => {
    element.classList.toggle("active", dotIndex === heroIndex);
  });
  resetHeroProgress();
  restartHeroTimer();
}

function renderHero() {
  const container = document.getElementById("hero-slides");
  const dots = document.getElementById("hero-dots");
  heroSlides = getHeroSlides();
  if (!container || heroSlides.length === 0) return;

  container.innerHTML = heroSlides
    .map(
      (slide, index) => `
        <div class="hero-slide ${index === heroIndex ? "active" : ""}" style="--hero-image: url('${new URL(slide.image, document.baseURI).href}')">
          <img
            src="${escapeHtml(slide.image)}"
            alt="${escapeHtml(slide.title)}"
            loading="${index === 0 ? "eager" : "lazy"}"
            fetchpriority="${index === 0 ? "high" : "auto"}"
            decoding="async"
            draggable="false"
          />
        </div>
      `,
    )
    .join("");
  if (dots) {
    dots.innerHTML = heroSlides
      .map(
        (_, index) =>
          `<button type="button" class="hero-dot ${index === heroIndex ? "active" : ""}" data-slide="${index}" aria-label="${t("hero.gotoSlide", { number: index + 1 })}"></button>`,
      )
      .join("");
    dots.querySelectorAll("[data-slide]").forEach((dot) => {
      dot.addEventListener("click", () =>
        showHeroSlide(Number(dot.dataset.slide)),
      );
    });
  }

  const cta = document.getElementById("hero-cta");
  if (cta) {
    cta.onclick = () => {
      const targetBrand = heroSlides[heroIndex]?.brand;
      switchView("phones", true);
      if (targetBrand) {
        selectBrandWithNotice(targetBrand, { scrollToPhones: true });
      }
    };
  }
  showHeroSlide(heroIndex);
}

function initHeroSwipe() {
  const hero = document.getElementById("home-hero-section");
  if (!hero) return;

  let touchStart = null;
  hero.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType !== "touch") return;
      touchStart = { x: event.clientX, y: event.clientY };
    },
    { passive: true },
  );
  hero.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerType !== "touch" || !touchStart) return;
      const deltaX = event.clientX - touchStart.x;
      const deltaY = event.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
      showHeroSlide(
        (heroIndex + (deltaX < 0 ? 1 : -1) + heroSlides.length) %
          heroSlides.length,
      );
    },
    { passive: true },
  );
  hero.addEventListener(
    "pointercancel",
    () => {
      touchStart = null;
    },
    { passive: true },
  );
}

function updateViewNavigation() {
  document.querySelectorAll("[data-nav-view]").forEach((link) => {
    link.classList.toggle("active", link.dataset.navView === currentView);
  });
  document.querySelectorAll("[data-nav-page]").forEach((link) => {
    const pageGroup =
      currentView === "news" ||
      (currentView === "blank" && currentBlankTitle === "Tin tức")
        ? "news"
        : "";
    link.classList.toggle("active", link.dataset.navPage === pageGroup);
  });
  document.querySelectorAll("[data-mobile-view-link]").forEach((link) => {
    link.classList.toggle(
      "is-current",
      link.dataset.mobileViewLink === currentView,
    );
  });
  document.querySelectorAll("[data-mobile-page-link]").forEach((link) => {
    link.classList.toggle(
      "is-current",
      (currentView === "news" && link.dataset.mobilePageLink === "Tin tức") ||
        (currentView === "blank" &&
          link.dataset.mobilePageLink === currentBlankTitle),
    );
  });
}

function readViewFromLocation() {
  const state = window.history.state;
  if (state && ["home", "phones", "news", "blank"].includes(state.view)) {
    return {
      view: state.view,
      blankTitle: state.view === "blank" ? state.blankTitle || "Tin tức" : "",
      known: true,
    };
  }

  const hash = window.location.hash;
  if (["#dien-thoai", "#phones", "#phones-section"].includes(hash)) {
    return { view: "phones", blankTitle: "", known: true };
  }
  if (["#tin-tuc", "#news", "#blank-page-section"].includes(hash)) {
    return { view: "news", blankTitle: "", known: true };
  }
  if (hash.startsWith("#page/")) {
    const encodedTitle = hash.slice("#page/".length);
    const blankTitle = Object.keys(PAGE_TITLE_KEYS).find(
      (title) => encodeURIComponent(title) === encodedTitle,
    );
    if (blankTitle) return { view: "blank", blankTitle, known: true };
  }
  if (["", "#", "#trang-chu", "#home"].includes(hash)) {
    return { view: "home", blankTitle: "", known: true };
  }
  return { view: "home", blankTitle: "", known: false };
}

function getViewHash() {
  if (currentView === "phones") return "#dien-thoai";
  if (currentView === "news") return "#tin-tuc";
  if (currentView === "blank") {
    return `#page/${encodeURIComponent(currentBlankTitle)}`;
  }
  return "#trang-chu";
}

function switchView(
  view,
  scrollToContent = false,
  blankTitle = "",
  historyMode = "push",
) {
  const previousView = currentView;
  const previousBlankTitle = currentBlankTitle;
  currentView = ["phones", "news", "blank"].includes(view) ? view : "home";
  if (currentView === "blank") {
    currentBlankTitle = blankTitle || "Trang nội dung";
  }
  const viewChanged =
    previousView !== currentView ||
    (currentView === "blank" && previousBlankTitle !== currentBlankTitle);

  const homeView = document.getElementById("home-view-container");
  const hero = document.getElementById("home-hero-section");
  const featured = document.getElementById("home-featured-section");
  const phones = document.getElementById("phones-section");
  const newsSection = document.getElementById("news-section");
  const blankPage = document.getElementById("blank-page-section");
  const blankTitleElement = document.getElementById("blank-page-title");

  if (homeView) {
    homeView.classList.toggle("hidden", currentView !== "home");
  } else {
    if (hero) hero.classList.toggle("hidden", currentView !== "home");
    if (featured) featured.classList.toggle("hidden", currentView !== "home");
  }
  if (phones) phones.classList.toggle("hidden", currentView !== "phones");
  if (newsSection) newsSection.classList.toggle("hidden", currentView !== "news");
  if (blankPage) blankPage.classList.toggle("hidden", currentView !== "blank");
  if (blankTitleElement && currentView === "blank") {
    blankTitleElement.textContent = t(
      PAGE_TITLE_KEYS[currentBlankTitle] || "pages.generic",
    );
  }

  updateViewNavigation();
  if (currentView === "news") {
    if (typeof renderNewsPage === "function") renderNewsPage();
    if (typeof syncNewsGridIfEmpty === "function") syncNewsGridIfEmpty();
  }

  if (viewChanged) {
    if (viewTransitionElement && viewTransitionHandler) {
      viewTransitionElement.removeEventListener(
        "animationend",
        viewTransitionHandler,
      );
      viewTransitionElement.classList.remove("view-enter");
      viewTransitionElement = null;
      viewTransitionHandler = null;
    }

    const activeView = document.querySelector(
      `[data-view-transition="${currentView}"]`,
    );
    if (
      activeView &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      activeView.classList.remove("view-enter");
      void activeView.offsetWidth;
      viewTransitionElement = activeView;
      viewTransitionHandler = (event) => {
        if (event.target !== activeView || event.animationName !== "viewEnter") {
          return;
        }
        activeView.classList.remove("view-enter");
        activeView.removeEventListener("animationend", viewTransitionHandler);
        viewTransitionElement = null;
        viewTransitionHandler = null;
      };
      activeView.addEventListener("animationend", viewTransitionHandler);
      activeView.classList.add("view-enter");
    }
  }

  if (historyMode !== "none") {
    const routeState = { view: currentView, blankTitle: currentBlankTitle };
    const hash = getViewHash();
    if (historyMode === "replace") {
      window.history.replaceState(routeState, "", hash);
    } else if (
      window.location.hash !== hash ||
      window.history.state?.view !== routeState.view ||
      window.history.state?.blankTitle !== routeState.blankTitle
    ) {
      window.history.pushState(routeState, "", hash);
    }
  }

  if (currentView === "home") {
    renderHero();
    restartHeroTimer();
    if (typeof restartFeaturedTimer === "function") restartFeaturedTimer();
  } else {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
    if (typeof stopFeaturedTimer === "function") stopFeaturedTimer();
  }

  if (viewChanged || scrollToContent) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  syncMobileBottomNav();
}

// ============================================================
// 2. THANH LỌC 7 HÃNG: IPHONE, SAMSUNG, XIAOMI, VIVO, OPPO, GOOGLE PIXEL, ONEPLUS
// ============================================================
function renderBrandButtons() {
  let container =
    document.getElementById("brand-filters") ||
    document.getElementById("brand-filter-container");

  if (!container) return;
  if (normalizeBrand(selectedBrand) !== "Samsung") {
    selectedSamsungSeries = "all";
  }
  if (normalizeBrand(selectedBrand) !== "Xiaomi") {
    selectedXiaomiSeries = "all";
  }
  if (normalizeBrand(selectedBrand) !== "OPPO") {
    selectedOppoSeries = "all";
  }
  if (normalizeBrand(selectedBrand) !== "vivo") {
    selectedVivoSeries = "all";
  }
  if (normalizeBrand(selectedBrand) !== "Google") {
    selectedGoogleSeries = "all";
  }
  if (normalizeBrand(selectedBrand) !== "OnePlus") {
    selectedOnePlusSeries = "all";
  }

  const allItem = {
    value: "ALL",
    label: t("filters.allBrands"),
  };
  const brandItems = ALLOWED_BRANDS.map((b) => ({
    value: b,
    label: t(`brands.${b === "Apple" ? "iphone" : b.toLowerCase()}`),
    count: allProducts.filter((p) => normalizeBrand(p.brand) === b).length,
  }));

  container.className = "grid w-full grid-cols-4 gap-2 lg:grid-cols-8 md:gap-2.5";

  const allBtnHtml = (() => {
    const isActive = selectedBrand === "ALL";
    const activeClasses = isActive
      ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25"
      : "bg-slate-100 text-black border-slate-200 hover:bg-blue-50 hover:border-blue-300 dark:bg-slate-900/80 dark:text-white dark:border-blue-500/25 dark:hover:border-blue-400";

    return `
      <button
        type="button"
        data-brand="${allItem.value}"
        title="${allItem.label}"
        class="brand-btn brand-all-btn w-full min-w-0 h-11 inline-flex items-center justify-center gap-1 px-1 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${activeClasses}"
      >
        ${getBrandLogo(allItem.value)}
        <span class="brand-all-copy">
          <span data-i18n="filters.allBrands">${allItem.label}</span>
        </span>
      </button>
    `;
  })();

  const brandBtnsHtml = brandItems
    .map((item) => {
      const isActive = normalizeBrand(selectedBrand) === item.value;
      const activeClasses = isActive
        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25"
        : "bg-slate-100 text-black border-slate-200 hover:bg-blue-50 hover:border-blue-300 dark:bg-slate-900/80 dark:text-white dark:border-blue-500/25 dark:hover:border-blue-400";

      return `
        <button
          type="button"
          data-brand="${item.value}"
          aria-label="${item.label}"
          title="${item.label} (${item.count})"
          class="brand-btn w-full min-w-0 h-11 inline-flex items-center justify-center px-2 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer overflow-hidden ${activeClasses}"
        >
          ${getBrandLogo(item.value)}
        </button>
      `;
    })
    .join("");

  container.innerHTML = allBtnHtml + brandBtnsHtml;
  renderSamsungSeriesButtons();
  renderXiaomiSeriesButtons();
  renderOppoSeriesButtons();
  renderVivoSeriesButtons();
  renderGoogleSeriesButtons();
  renderOnePlusSeriesButtons();

  container.querySelectorAll(".brand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const brand = btn.dataset.brand || "ALL";
      if (brand === "ALL") {
        selectedBrand = "ALL";
        resetAllSeriesFilters();
        renderBrandButtons();
        renderMobileDrawerBrands();
        renderProducts();
        syncMobileBottomNav();
      } else {
        selectBrandWithNotice(brand, { scrollToPhones: false });
      }
    });
  });
}

function renderSamsungSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("samsung-series-filters");

  if (normalizeBrand(selectedBrand) !== "Samsung") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "samsung-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.samsungSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.samsungSeriesAll") },
    { value: "Galaxy S", label: t("filters.samsungSeriesS") },
    { value: "Galaxy A", label: t("filters.samsungSeriesA") },
    { value: "Galaxy Fold", label: t("filters.samsungSeriesFold") },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-blue-500/25 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedSamsungSeries === value;
      return `
        <button
          type="button"
          data-samsung-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  productGrid.parentNode.insertBefore(container, productGrid);
  container.querySelectorAll("[data-samsung-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedSamsungSeries = button.dataset.samsungSeries;
      renderSamsungSeriesButtons();
      renderProducts();
    });
  });
}

function renderXiaomiSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("xiaomi-series-filters");

  if (normalizeBrand(selectedBrand) !== "Xiaomi") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "xiaomi-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.xiaomiSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.xiaomiSeriesAll") },
    { value: "Xiaomi", label: "Xiaomi" },
    { value: "REDMI", label: "REDMI" },
    { value: "REDMI Note", label: "REDMI Note" },
    { value: "POCO", label: "POCO" },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-blue-500/25 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedXiaomiSeries === value;
      return `
        <button
          type="button"
          data-xiaomi-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  productGrid.parentNode.insertBefore(container, productGrid);
  container.querySelectorAll("[data-xiaomi-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedXiaomiSeries = button.dataset.xiaomiSeries;
      renderXiaomiSeriesButtons();
      renderProducts();
    });
  });
}

function renderOppoSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("oppo-series-filters");

  if (normalizeBrand(selectedBrand) !== "OPPO") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "oppo-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.oppoSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.oppoSeriesAll") },
    { value: "OPPO Find N", label: "OPPO Find N" },
    { value: "OPPO Find X", label: "OPPO Find X" },
    { value: "OPPO Reno", label: "OPPO Reno" },
    { value: "OPPO A", label: "OPPO A" },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-blue-500/25 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedOppoSeries === value;
      return `
        <button
          type="button"
          data-oppo-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  productGrid.parentNode.insertBefore(container, productGrid);
  container.querySelectorAll("[data-oppo-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedOppoSeries = button.dataset.oppoSeries;
      renderOppoSeriesButtons();
      renderProducts();
    });
  });
}

function renderVivoSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("vivo-series-filters");

  if (normalizeBrand(selectedBrand) !== "vivo") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "vivo-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.vivoSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.vivoSeriesAll") },
    { value: "Vivo X", label: "Vivo X" },
    { value: "Vivo V", label: "Vivo V" },
    { value: "Vivo Y", label: "Vivo Y" },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-blue-500/25 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedVivoSeries === value;
      return `
        <button
          type="button"
          data-vivo-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  productGrid.parentNode.insertBefore(container, productGrid);
  container.querySelectorAll("[data-vivo-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedVivoSeries = button.dataset.vivoSeries;
      renderVivoSeriesButtons();
      renderProducts();
    });
  });
}

function renderGoogleSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("google-series-filters");

  if (normalizeBrand(selectedBrand) !== "Google") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "google-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.googleSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.googleSeriesAll") },
    { value: "Pixel 9 Series", label: "Pixel 9 Series" },
    { value: "Pixel 10 Series", label: "Pixel 10 Series" },
    { value: "Pixel 11 Series", label: "Pixel 11 Series" },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-blue-500/25 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedGoogleSeries === value;
      return `
        <button
          type="button"
          data-google-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  productGrid.parentNode.insertBefore(container, productGrid);
  container.querySelectorAll("[data-google-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedGoogleSeries = button.dataset.googleSeries;
      renderGoogleSeriesButtons();
      renderProducts();
    });
  });
}

function renderOnePlusSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("oneplus-series-filters");

  if (normalizeBrand(selectedBrand) !== "OnePlus") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "oneplus-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.oneplusSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.oneplusSeriesAll") },
    { value: "OnePlus Flagship", label: "OnePlus Flagship" },
    { value: "OnePlus Ace", label: "OnePlus Ace" },
    { value: "OnePlus Nord", label: "OnePlus Nord" },
    { value: "OnePlus Turbo", label: "OnePlus Turbo" },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-blue-500/25 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedOnePlusSeries === value;
      return `
        <button
          type="button"
          data-oneplus-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  productGrid.parentNode.insertBefore(container, productGrid);
  container.querySelectorAll("[data-oneplus-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedOnePlusSeries = button.dataset.oneplusSeries;
      renderOnePlusSeriesButtons();
      renderProducts();
    });
  });
}

// ============================================================
// 3. LỌC, SẮP XẾP & HIỂN THỊ LƯỚI SẢN PHẨM
// ============================================================
function getFilteredProducts() {
  let list = [...allProducts];

  if (selectedBrand !== "ALL") {
    const target = normalizeBrand(selectedBrand);
    list = list.filter((p) => normalizeBrand(p.brand) === target);
  }

  if (
    normalizeBrand(selectedBrand) === "Samsung" &&
    selectedSamsungSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedSamsungSeries);
  }

  if (
    normalizeBrand(selectedBrand) === "Xiaomi" &&
    selectedXiaomiSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedXiaomiSeries);
  }

  if (
    normalizeBrand(selectedBrand) === "OPPO" &&
    selectedOppoSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedOppoSeries);
  }

  if (
    normalizeBrand(selectedBrand) === "vivo" &&
    selectedVivoSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedVivoSeries);
  }

  if (
    normalizeBrand(selectedBrand) === "Google" &&
    selectedGoogleSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedGoogleSeries);
  }

  if (
    normalizeBrand(selectedBrand) === "OnePlus" &&
    selectedOnePlusSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedOnePlusSeries);
  }

  if (searchQuery.trim() !== "") {
    const query = normalizeSearchText(searchQuery);
    list = list.filter(
      (product) =>
        getProductSearchScore(
          createProductSearchEntry(product),
          query,
        ) >= 0,
    );
  }

  if (selectedSort === "price-asc" || selectedSort === "PRICE_ASC") {
    list.sort(
      (a, b) => (a.variants?.[0]?.price || 0) - (b.variants?.[0]?.price || 0),
    );
  } else if (selectedSort === "price-desc" || selectedSort === "PRICE_DESC") {
    list.sort(
      (a, b) => (b.variants?.[0]?.price || 0) - (a.variants?.[0]?.price || 0),
    );
  } else if (selectedSort === "rating") {
    list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return list;
}

function renderProductCardHtml(product, index) {
  const activeIdx = selectedVariantIndex[product.id] || 0;
  const currentVariant =
    product.variants?.[activeIdx] || product.variants?.[0] || {};
  const normBrand = normalizeBrand(product.brand);
  const displayBrand = getBrandDisplayName(product.brand);
  const hasBrandLogoImage = Boolean(normBrand && BRAND_LOGO_IMAGES[normBrand]);
  const delayMs = Math.min(index, 11) * 40;

  return `
    <article
      data-product-id="${escapeHtml(String(product.id))}"
      tabindex="-1"
      style="animation-delay: ${delayMs}ms"
      class="lg-glass lg-glass--card product-card animate-card opacity-0 group cursor-pointer p-4 hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <!-- Nhãn nổi bật & Logo hãng đơn lẻ (không lặp tên hãng) -->
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
            ${escapeHtml(
              translateProductText(product.badge || t("product.official")),
            )}
          </span>
          <button
            type="button"
            data-brand-select="${escapeHtml(normBrand || product.brand)}"
            aria-label="${escapeHtml(displayBrand)}"
            title="${escapeHtml(displayBrand)}"
            class="product-card-brand-btn"
          >
            ${
              hasBrandLogoImage
                ? getBrandLogo(product.brand)
                : `<span class="text-[11px] font-bold text-slate-700 dark:text-blue-200">${escapeHtml(displayBrand)}</span>`
            }
          </button>
        </div>

        <!-- Khung ảnh sản phẩm responsive -->
        <div
          class="product-card-image-wrap w-full rounded-2xl bg-white border border-slate-100 dark:border-blue-500/20 flex items-center justify-center cursor-pointer"
        >
          <img
            src="${product.image}"
            alt="${escapeHtml(product.name)}"
            loading="lazy"
            onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';"
            class="product-card-image"
          />
        </div>

        <!-- Điểm nhấn thông số -->
        <div class="flex flex-wrap gap-1.5 mt-3">
          ${(product.highlights || [])
            .map(
              (tag) => `
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200 border border-slate-200/70 dark:border-blue-500/20">
                ${escapeHtml(translateProductText(tag))}
              </span>
            `,
            )
            .join("")}
        </div>

        <!-- Tên điện thoại -->
        <h3
          class="mt-2.5 font-extrabold text-base text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 cursor-pointer"
          title="${escapeHtml(product.name)}"
        >
          ${escapeHtml(product.name)}
        </h3>

        <div class="product-color-swatches mt-2" aria-label="${escapeHtml(t("product.colors"))}">
          ${getProductColors(product)
            .map(
              (color) => `
                <span
                  class="product-color-swatch"
                  style="--swatch-color: ${color.hex}"
                  title="${escapeHtml(translateProductColorName(color.name))}"
                  aria-label="${escapeHtml(translateProductColorName(color.name))}"
                ></span>
              `,
            )
            .join("")}
        </div>

        <!-- Nút chọn dung lượng bộ nhớ -->
        <div class="flex flex-wrap gap-1.5 mt-2.5">
          ${(product.variants || [])
            .map((v, idx) => {
              const isSelected = idx === activeIdx;
              const vClass = isSelected
                ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                : "bg-slate-100 text-black border-slate-200 hover:border-blue-400 dark:bg-slate-900 dark:text-white dark:border-blue-500/25";
              return `
                <button
                  type="button"
                  onclick="selectVariant('${escapeHtml(String(product.id))}', ${idx})"
                  class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-all duration-200 active:scale-90 cursor-pointer ${vClass}"
                >
                  ${escapeHtml(v.storage)}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>

      <!-- Giá tham khảo & Đánh giá -->
      <div class="mt-4 pt-3 border-t border-slate-100 dark:border-blue-500/15">
        <div class="text-lg font-extrabold text-red-600 dark:text-rose-400 leading-tight">
          ${formatPriceByLang(currentVariant.price || 0)}
        </div>
        <div class="flex items-center gap-2 mt-0.5 min-h-[20px]">
          ${
            currentVariant.oldPrice
              ? `<span class="text-xs text-slate-400 line-through">${formatPriceByLang(currentVariant.oldPrice)}</span>`
              : ""
          }
          ${
            currentVariant.discount
              ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-300">${escapeHtml(currentVariant.discount)}</span>`
              : ""
          }
        </div>

        <div class="flex items-center justify-between mt-3 text-xs">
          <span class="font-semibold text-amber-500">
            ★ ${product.rating || 4.9}
            <span class="text-slate-500 dark:text-slate-400 font-normal">(${escapeHtml(product.sold || "1,0k")})</span>
          </span>
          <button
            type="button"
            onclick="openDetailModal('${escapeHtml(String(product.id))}')"
            class="font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            ${escapeHtml(t("product.specs"))}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full">
        ${statusMessage(t("search.noResults"))}
      </div>
    `;
    refreshSearchProductIndex();
    return;
  }

  const shouldGroupByBrand =
    selectedBrand === "ALL" &&
    !searchQuery.trim() &&
    (selectedSort === "featured" || selectedSort === "DEFAULT");

  if (shouldGroupByBrand) {
    grid.innerHTML = ALLOWED_BRANDS.map((brand) => {
      const brandProducts = filtered.filter(
        (p) => normalizeBrand(p.brand) === brand,
      );
      if (brandProducts.length === 0) return "";
      const displayBrand = getBrandDisplayName(brand);
      const countLabel = t("phones.brandCount", {
        count: brandProducts.length,
      });
      return `
        <div class="col-span-full brand-group-header">
          <button
            type="button"
            data-brand-select="${escapeHtml(brand)}"
            aria-label="${escapeHtml(displayBrand)}"
            class="brand-group-trigger"
          >
            <span class="brand-group-logo-box">${getBrandLogo(brand)}</span>
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
              ${escapeHtml(countLabel)}
            </span>
          </button>
          <button
            type="button"
            data-brand-select="${escapeHtml(brand)}"
            class="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            ${escapeHtml(t("phones.viewBrandAll"))}
          </button>
        </div>
        ${brandProducts
          .map((product, idx) => renderProductCardHtml(product, idx))
          .join("")}
      `;
    }).join("");
  } else {
    grid.innerHTML = filtered
      .map((product, index) => renderProductCardHtml(product, index))
      .join("");
  }

  grid.querySelectorAll("[data-brand-select]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const brand = btn.dataset.brandSelect;
      if (brand) {
        selectBrandWithNotice(brand, { scrollToPhones: false });
      }
    });
  });

  grid.querySelectorAll("article[data-product-id]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("button, a, input, select")
      ) {
        return;
      }
      window.openDetailModal(card.dataset.productId);
    });
  });
  refreshSearchProductIndex();
}

window.selectVariant = function (productId, variantIdx) {
  selectedVariantIndex[productId] = variantIdx;
  renderProducts();
};

// ============================================================
// 4. CỬA SỔ XEM THÔNG SỐ KỸ THUẬT CHI TIẾT (MODAL 6 TAB NGANG)
// ============================================================
const svgIcon = (paths, size = 17) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const DETAIL_SPEC_GROUP_ICONS = {
  config: svgIcon(
    '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    17,
  ),
  cameraDisplay: svgIcon(
    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    17,
  ),
  battery: svgIcon(
    '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="m11 9-2 3h3l-1 3 3-4h-3l1-2Z"/>',
    17,
  ),
  utilities: svgIcon(
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    17,
  ),
  connectivity: svgIcon(
    '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>',
    17,
  ),
  design: svgIcon(
    '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 18h4"/>',
    17,
  ),
};

const DETAIL_FIELD_ICONS = {
  os: svgIcon('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2"/>', 16),
  chipset: svgIcon('<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>', 16),
  cpu: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M12 12 16 8"/><path d="M8 15h8"/>', 16),
  gpu: svgIcon('<rect x="4" y="6" width="16" height="12" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h3M14 14h3"/>', 16),
  ram: svgIcon('<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v8M11 8v8M15 8v8M19 16v2M5 16v2"/>', 16),
  storage: svgIcon('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>', 16),
  sdCard: svgIcon('<path d="M6 3h8l4 4v14H6V3Z"/><path d="M10 7v3M13 7v3"/>', 16),
  contacts: svgIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>', 16),
  rearCamera: svgIcon('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>', 16),
  rearVideo: svgIcon('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3v-4Z"/>', 16),
  frontCamera: svgIcon('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>', 16),
  secondaryCamera: svgIcon('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M15 10h2"/>', 16),
  frontVideo: svgIcon('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3v-4Z"/>', 16),
  screenTech: svgIcon('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6M9 11h4"/>', 16),
  screenResolution: svgIcon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m8 9-2 2 2 2M16 9l2 2-2 2"/>', 16),
  screenSize: svgIcon('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', 16),
  refreshRate: svgIcon('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>', 16),
  maxBrightness: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>', 16),
  screenGlass: svgIcon('<path d="M12 3 4 7v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V7l-8-4Z"/>', 16),
  batteryCapacity: svgIcon('<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 10v4M10 10v4"/>', 16),
  batteryType: svgIcon('<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><circle cx="11" cy="12" r="2"/>', 16),
  chargingPort: svgIcon('<rect x="7" y="9" width="10" height="6" rx="3"/><path d="M12 5v4M12 15v4"/>', 16),
  chargingTech: svgIcon('<path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z"/>', 16),
  security: svgIcon('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 16),
  waterResistance: svgIcon('<path d="M12 2.69 6.34 9.35a7 7 0 1 0 11.32 0L12 2.69Z"/>', 16),
  specialFeatures: svgIcon('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>', 16),
  sensors: svgIcon('<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>', 16),
  audio: svgIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>', 16),
  network: svgIcon('<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4"/>', 16),
  sim: svgIcon('<path d="M6 3h9l5 5v13H6V3Z"/><rect x="9" y="11" width="6" height="6" rx="1"/>', 16),
  wifi: svgIcon('<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>', 16),
  gps: svgIcon('<path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"/><circle cx="12" cy="11" r="2"/>', 16),
  bluetooth: svgIcon('<path d="m7 7 10 10-5 5V2l5 5L7 17"/>', 16),
  nfc: svgIcon('<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9a4 4 0 0 1 6 0M10.5 12a2 2 0 0 1 3 0"/>', 16),
  ports: svgIcon('<path d="M12 2v7M9 5h6M7 9h10v4a5 5 0 0 1-10 0V9Z"/>', 16),
  designStyle: svgIcon('<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 6h2"/>', 16),
  material: svgIcon('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>', 16),
  dimensions: svgIcon('<path d="M21 6H3v12h18V6Z"/><path d="M7 6v4M11 6v2M15 6v4M19 6v2"/>', 16),
  weight: svgIcon('<path d="M6 9h12l2 12H4L6 9Z"/><path d="M9 9a3 3 0 0 1 6 0"/>', 16),
  releaseDate: svgIcon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', 16),
};

const DETAIL_SPEC_GROUPS = [
  {
    key: "config",
    titleKey: "modal.group.config",
    fields: [
      { key: "os", labelKey: "modal.spec.os" },
      { key: "chipset", labelKey: "modal.spec.chipset" },
      { key: "cpu", labelKey: "modal.spec.cpu" },
      { key: "gpu", labelKey: "modal.spec.gpu" },
      { key: "ram", labelKey: "modal.spec.ram" },
      { key: "storage", labelKey: "modal.spec.storage" },
      { key: "sdCard", labelKey: "modal.spec.sdCard" },
      { key: "contacts", labelKey: "modal.spec.contacts" },
    ],
    legacyFallback: (specs, product) => {
      const rows = [];
      if (specs.chip) {
        rows.push({ key: "chipset", labelKey: "modal.spec.chipset", value: specs.chip });
      }
      const storages = (product.variants || [])
        .map((variant) => String(variant?.storage || "").trim().replace(/(\d)(GB|TB)\b/gi, "$1 $2"))
        .filter(Boolean);
      if (storages.length) {
        rows.push({
          key: "storage",
          labelKey: "modal.spec.storage",
          value: [...new Set(storages)].join(" / "),
        });
      }
      if (normalizeBrand(product.brand) === "Apple") {
        rows.push({
          key: "sdCard",
          labelKey: "modal.spec.sdCard",
          value: t("modal.notSupported"),
        });
      }
      return rows;
    },
  },
  {
    key: "cameraDisplay",
    titleKey: "modal.group.cameraDisplay",
    fields: [
      { key: "rearCamera", labelKey: "modal.spec.rearCamera" },
      { key: "rearVideo", labelKey: "modal.spec.rearVideo" },
      { key: "frontCamera", labelKey: "modal.spec.frontCamera" },
      { key: "secondaryCamera", labelKey: "modal.spec.secondaryCamera" },
      { key: "frontVideo", labelKey: "modal.spec.frontVideo" },
      { key: "screenTech", labelKey: "modal.spec.screenTech" },
      { key: "screenResolution", labelKey: "modal.spec.screenResolution" },
      { key: "screenSize", labelKey: "modal.spec.screenSize" },
      { key: "refreshRate", labelKey: "modal.spec.refreshRate" },
      { key: "maxBrightness", labelKey: "modal.spec.maxBrightness" },
      { key: "screenGlass", labelKey: "modal.spec.screenGlass" },
    ],
    legacyFallback: (specs) => {
      const rows = [];
      if (specs.camera) {
        rows.push({ key: "rearCamera", labelKey: "modal.spec.rearCamera", value: specs.camera });
      }
      if (specs.screen) {
        rows.push({ key: "screenTech", labelKey: "modal.spec.screenTech", value: specs.screen });
      }
      return rows;
    },
  },
  {
    key: "battery",
    titleKey: "modal.group.battery",
    fields: [
      { key: "batteryCapacity", labelKey: "modal.spec.batteryCapacity" },
      { key: "batteryType", labelKey: "modal.spec.batteryType" },
      { key: "chargingPort", labelKey: "modal.spec.chargingPort" },
      { key: "chargingTech", labelKey: "modal.spec.chargingTech" },
    ],
    legacyFallback: (specs) =>
      specs.battery
        ? [{ key: "batteryCapacity", labelKey: "modal.spec.batteryCapacity", value: specs.battery }]
        : [],
  },
  {
    key: "utilities",
    titleKey: "modal.group.utilities",
    fields: [
      { key: "security", labelKey: "modal.spec.security" },
      { key: "waterResistance", labelKey: "modal.spec.waterResistance" },
      { key: "specialFeatures", labelKey: "modal.spec.specialFeatures" },
      { key: "sensors", labelKey: "modal.spec.sensors" },
      { key: "audio", labelKey: "modal.spec.audio" },
    ],
    legacyFallback: () => [],
  },
  {
    key: "connectivity",
    titleKey: "modal.group.connectivity",
    fields: [
      { key: "network", labelKey: "modal.spec.network" },
      { key: "sim", labelKey: "modal.spec.sim" },
      { key: "wifi", labelKey: "modal.spec.wifi" },
      { key: "gps", labelKey: "modal.spec.gps" },
      { key: "bluetooth", labelKey: "modal.spec.bluetooth" },
      { key: "nfc", labelKey: "modal.spec.nfc" },
      { key: "ports", labelKey: "modal.spec.ports" },
    ],
    legacyFallback: () => [],
  },
  {
    key: "design",
    titleKey: "modal.group.design",
    fields: [
      { key: "designStyle", labelKey: "modal.spec.designStyle" },
      { key: "material", labelKey: "modal.spec.material" },
      { key: "dimensions", labelKey: "modal.spec.dimensions" },
      { key: "weight", labelKey: "modal.spec.weight" },
      { key: "releaseDate", labelKey: "modal.spec.releaseDate" },
    ],
    legacyFallback: () => [],
  },
];

function normalizeSpecValueLines(rawValue) {
  if (rawValue === null || rawValue === undefined) return [];
  const items = Array.isArray(rawValue) ? rawValue : [rawValue];
  return items
    .flatMap((item) => {
      if (item === null || item === undefined) return [];
      return String(item).split(/\r?\n/);
    })
    .map((line) => line.trim())
    .filter(Boolean);
}

function formatSpecLineHtml(line) {
  const translated = translateProductText(line);
  const colonMatch = translated.match(/^([^:：]{2,26})([:：])\s*(.+)$/);
  if (colonMatch && !/^\d+\s*MP\b/i.test(colonMatch[1])) {
    const [, prefix, separator, rest] = colonMatch;
    return `<span class="spec-value-prefix">${escapeHtml(prefix + separator)}</span> ${escapeHtml(rest)}`;
  }
  return escapeHtml(translated);
}

function renderSpecValueHtml(lines) {
  if (lines.length === 0) {
    return `<span class="text-slate-400 dark:text-slate-500">${escapeHtml(t("modal.updating"))}</span>`;
  }
  if (lines.length === 1) {
    return formatSpecLineHtml(lines[0]);
  }
  return `
    <ul class="spec-value-list">
      ${lines.map((line) => `<li>${formatSpecLineHtml(line)}</li>`).join("")}
    </ul>
  `;
}

function getDetailTabRows(group, product, combinedSpecs) {
  const explicitRows = group.fields
    .map((field) => ({
      key: field.key,
      labelKey: field.labelKey,
      lines: normalizeSpecValueLines(combinedSpecs[field.key]),
    }))
    .filter((row) => row.lines.length > 0);

  if (typeof group.legacyFallback === "function") {
    const existingKeys = new Set(explicitRows.map((row) => row.key));
    const fallbackRows = group
      .legacyFallback(combinedSpecs, product)
      .filter((row) => !existingKeys.has(row.key))
      .map((row) => ({
        key: row.key,
        labelKey: row.labelKey,
        lines: normalizeSpecValueLines(row.value),
      }))
      .filter((row) => row.lines.length > 0);
    return [...explicitRows, ...fallbackRows];
  }

  return explicitRows;
}

function renderDetailSpecTabPanel(product, tabKey = activeDetailTabKey) {
  const combinedSpecs = {
    ...(product.specs && typeof product.specs === "object" ? product.specs : {}),
    ...(product.detailedSpecs && typeof product.detailedSpecs === "object"
      ? product.detailedSpecs
      : {}),
  };

  const group =
    DETAIL_SPEC_GROUPS.find((item) => item.key === tabKey) ||
    DETAIL_SPEC_GROUPS[0];
  const rows = getDetailTabRows(group, product, combinedSpecs);

  if (rows.length === 0) {
    return `
      <section class="spec-tab-panel spec-group-card" role="tabpanel" id="modal-tabpanel-${escapeHtml(group.key)}" aria-labelledby="modal-tab-${escapeHtml(group.key)}">
        <header class="spec-group-header">
          <span class="spec-group-icon">${DETAIL_SPEC_GROUP_ICONS[group.key] || ""}</span>
          <h3 class="spec-group-title">${escapeHtml(t(group.titleKey))}</h3>
        </header>
        <div class="spec-table" role="table">
          <div class="spec-table-row" role="row">
            <div class="spec-row-label-wrap" role="rowheader">
              <span class="spec-row-icon">${DETAIL_SPEC_GROUP_ICONS[group.key] || ""}</span>
              <span class="spec-row-label">${escapeHtml(t(group.titleKey))}</span>
            </div>
            <div class="spec-row-value text-slate-500 dark:text-slate-400" role="cell">${escapeHtml(t("modal.updating"))}</div>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="spec-tab-panel spec-group-card" role="tabpanel" id="modal-tabpanel-${escapeHtml(group.key)}" aria-labelledby="modal-tab-${escapeHtml(group.key)}">
      <header class="spec-group-header">
        <span class="spec-group-icon">${DETAIL_SPEC_GROUP_ICONS[group.key] || ""}</span>
        <h3 class="spec-group-title">${escapeHtml(t(group.titleKey))}</h3>
      </header>
      <div class="spec-table" role="table">
        ${rows
          .map(
            (row) => `
              <div class="spec-table-row" role="row">
                <div class="spec-row-label-wrap" role="rowheader">
                  <span class="spec-row-icon">${DETAIL_FIELD_ICONS[row.key] || ""}</span>
                  <span class="spec-row-label">${escapeHtml(t(row.labelKey))}</span>
                </div>
                <div class="spec-row-value" role="cell">${renderSpecValueHtml(row.lines)}</div>
              </div>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

// Legacy alias kept for compatibility with external callers/tests
function renderDetailSpecSections(product) {
  return renderDetailSpecTabPanel(product, activeDetailTabKey);
}

function scrollActiveDetailTabIntoView(smooth = true) {
  const track = document.getElementById("modal-tabs-track");
  if (!track) return;
  const activeBtn = track.querySelector(
    `[data-detail-tab="${activeDetailTabKey}"]`,
  );
  if (!(activeBtn instanceof HTMLElement)) return;
  if (track.scrollWidth <= track.clientWidth + 2) return;

  activeBtn.scrollIntoView({
    behavior:
      !smooth || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    inline: "center",
    block: "nearest",
  });
}

function renderDetailTabsNav() {
  const track = document.getElementById("modal-tabs-track");
  if (!track) return;

  const titleEl = document.getElementById("detail-modal-title");
  if (titleEl) titleEl.textContent = t("modal.title");

  track.innerHTML = DETAIL_SPEC_GROUPS.map((group) => {
    const isActive = group.key === activeDetailTabKey;
    return `
      <button
        type="button"
        role="tab"
        id="modal-tab-${escapeHtml(group.key)}"
        data-detail-tab="${escapeHtml(group.key)}"
        tabindex="${isActive ? "0" : "-1"}"
        aria-selected="${isActive}"
        aria-controls="modal-tabpanel-${escapeHtml(group.key)}"
        class="detail-modal-tab-btn${isActive ? " is-active" : ""}"
      >
        <span class="detail-modal-tab-icon">${DETAIL_SPEC_GROUP_ICONS[group.key] || ""}</span>
        <span>${escapeHtml(t(group.titleKey))}</span>
      </button>
    `;
  }).join("");

  const selectTab = (nextKey, focusTab = false) => {
    if (!nextKey || nextKey === activeDetailTabKey) return;
    activeDetailTabKey = nextKey;
    track.querySelectorAll("[data-detail-tab]").forEach((tabBtn) => {
      const active = tabBtn.dataset.detailTab === activeDetailTabKey;
      tabBtn.classList.toggle("is-active", active);
      tabBtn.setAttribute("aria-selected", String(active));
      tabBtn.setAttribute("tabindex", active ? "0" : "-1");
      if (active && focusTab && tabBtn instanceof HTMLElement) {
        tabBtn.focus({ preventScroll: true });
      }
    });
    const product = allProducts.find(
      (item) => item.id === currentDetailProductId,
    );
    const modalBody = document.getElementById("modal-body");
    const modalScrollContent = document.getElementById("modal-scroll-content");
    if (product && modalBody) {
      modalBody.innerHTML = renderDetailSpecTabPanel(
        product,
        activeDetailTabKey,
      );
    }
    if (modalScrollContent) modalScrollContent.scrollTop = 0;
    scrollActiveDetailTabIntoView(true);
  };

  track.querySelectorAll("[data-detail-tab]").forEach((btn, idx, list) => {
    btn.addEventListener("click", () => {
      selectTab(btn.dataset.detailTab, false);
    });
    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const dir = event.key === "ArrowRight" ? 1 : -1;
      const nextBtn = list[(idx + dir + list.length) % list.length];
      if (nextBtn instanceof HTMLElement) {
        selectTab(nextBtn.dataset.detailTab, true);
      }
    });
  });

  window.requestAnimationFrame(() => scrollActiveDetailTabIntoView(false));
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  if (!modal || modal.classList.contains("hidden")) return;

  if (detailModalCloseTimer !== null) {
    window.clearTimeout(detailModalCloseTimer);
    detailModalCloseTimer = null;
  }

  const finishClosing = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex", "is-open", "is-closing");
    detailModalCloseTimer = null;
    syncOverlayScrollLock();
    syncBackgroundEffectsPause();
  };

  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : 220;

  if (duration === 0) {
    finishClosing();
    return;
  }

  modal.classList.remove("is-open");
  modal.classList.add("is-closing");
  detailModalCloseTimer = window.setTimeout(finishClosing, duration);
}

window.selectModalVariant = function (productId, variantIdx) {
  selectedVariantIndex[productId] = variantIdx;
  renderProducts();
  openDetailModal(productId, false, true);
};

window.openDetailModal = function (productId, resetScroll = true, preserveTab = false) {
  const product = allProducts.find((p) => String(p.id) === String(productId));
  const modal = document.getElementById("detail-modal");
  if (!product || !modal) return;
  if (detailModalCloseTimer !== null) {
    window.clearTimeout(detailModalCloseTimer);
    detailModalCloseTimer = null;
  }
  if (!preserveTab) {
    activeDetailTabKey = "config";
  }
  closeTransientLayers("detail");
  currentDetailProductId = product.id;

  const activeIdx = selectedVariantIndex[product.id] || 0;
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const currentVariant = variants[activeIdx] || variants[0] || {};
  const productColors = getProductColors(product);
  const selectedColor =
    productColors.find(
      (color) => color.index === selectedColorIndex[product.id],
    ) ||
    productColors[0];
  if (selectedColor) selectedColorIndex[product.id] = selectedColor.index;
  const modalImageSrc = selectedColor?.image || product.image;
  const normBrand = normalizeBrand(product.brand);
  const displayBrand = getBrandDisplayName(product.brand);
  const hasBrandLogoImage = Boolean(normBrand && BRAND_LOGO_IMAGES[normBrand]);

  const modalBrand = document.getElementById("modal-brand");
  const modalName = document.getElementById("modal-name");
  const modalHeaderImage = document.getElementById("modal-header-image");
  const modalProductGlow = document.getElementById("modal-product-glow");
  const modalStorageGroup = document.getElementById("modal-storage-group");
  const modalColorGroup = document.getElementById("modal-color-group");
  const modalSummaryPrice = document.getElementById("modal-summary-price");
  const modalOldPriceRow = document.getElementById("modal-old-price-row");
  const modalPriceNote = document.getElementById("modal-price-note");
  const modalBody = document.getElementById("modal-body");
  const modalScrollContent = document.getElementById("modal-scroll-content");
  const modalLayout = document.getElementById("detail-modal-layout");

  // 1. Chỉ 1 nhãn/logo hãng duy nhất (không lặp logo + chữ)
  if (modalBrand) {
    modalBrand.setAttribute("aria-label", displayBrand);
    modalBrand.setAttribute("title", displayBrand);
    modalBrand.innerHTML = hasBrandLogoImage
      ? getBrandLogo(product.brand)
      : `<span class="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">${escapeHtml(displayBrand)}</span>`;
  }

  // 2. Tên sản phẩm cỡ lớn, in đậm
  if (modalName) {
    modalName.textContent = product.name;
  }

  // Ảnh điện thoại lớn sắc nét
  if (modalHeaderImage) {
    modalHeaderImage.src = modalImageSrc;
    modalHeaderImage.alt = product.name;
    modalHeaderImage.onerror = () => {
      modalHeaderImage.onerror = null;
      modalHeaderImage.src = fallbackPhoneSvg;
    };
  }
  if (modalProductGlow) {
    modalProductGlow.style.setProperty(
      "--product-glow",
      selectedColor ? getColorRgba(selectedColor.hex, 0.35) : "transparent",
    );
  }

  // 3. Cụm chọn Dung lượng
  if (modalStorageGroup) {
    if (variants.length > 1) {
      modalStorageGroup.classList.remove("hidden");
      modalStorageGroup.innerHTML = `
        <span class="detail-modal-option-label">${escapeHtml(t("modal.storageLabel"))}</span>
        <div class="detail-modal-storage-list" role="group" aria-label="${escapeHtml(t("modal.storageLabel"))}">
          ${variants
            .map((variant, idx) => {
              const isSelected = idx === activeIdx;
              return `
                <button
                  type="button"
                  onclick="selectModalVariant('${escapeHtml(String(product.id))}', ${idx})"
                  aria-pressed="${isSelected}"
                  class="detail-modal-storage-pill${isSelected ? " is-active" : ""}"
                >${escapeHtml(variant.storage)}</button>
              `;
            })
            .join("")}
        </div>
      `;
    } else if (variants.length === 1 && currentVariant.storage) {
      modalStorageGroup.classList.remove("hidden");
      modalStorageGroup.innerHTML = `
        <span class="detail-modal-option-label">${escapeHtml(t("modal.version"))}: <strong>${escapeHtml(currentVariant.storage)}</strong></span>
      `;
    } else {
      modalStorageGroup.classList.add("hidden");
      modalStorageGroup.innerHTML = "";
    }
  }

  // 4. Cụm chọn Màu sắc (nút tròn màu + tên màu đang chọn rõ ràng)
  if (modalColorGroup) {
    if (productColors.length > 0 && selectedColor) {
      modalColorGroup.classList.remove("hidden");
      modalColorGroup.innerHTML = `
        <span class="detail-modal-option-label">
          ${escapeHtml(t("modal.colorLabel"))}: <strong id="modal-selected-color">${escapeHtml(translateProductColorName(selectedColor.name))}</strong>
        </span>
        <div class="detail-modal-color-list" role="group" aria-label="${escapeHtml(t("modal.chooseColor"))}">
          ${productColors
            .map((color) => {
              const isSelected = color.index === selectedColor.index;
              const colorLabel = translateProductColorName(color.name);
              return `
                <button
                  type="button"
                  class="modal-color-swatch${isSelected ? " is-active" : ""}"
                  style="--swatch-color: ${color.hex}"
                  data-color-index="${color.index}"
                  title="${escapeHtml(colorLabel)}"
                  aria-label="${escapeHtml(colorLabel)}"
                  aria-pressed="${isSelected}"
                  onclick="selectProductColor('${escapeHtml(String(product.id))}', ${color.index})"
                ></button>
              `;
            })
            .join("")}
        </div>
      `;
    } else {
      modalColorGroup.classList.add("hidden");
      modalColorGroup.innerHTML = "";
    }
  }

  // 5. Giá tham khảo VNĐ nổi bật + chú thích
  if (modalSummaryPrice) {
    modalSummaryPrice.textContent = currentVariant.price
      ? formatPriceByLang(currentVariant.price)
      : t("modal.updating");
  }
  if (modalOldPriceRow) {
    const oldHtml = currentVariant.oldPrice
      ? `<span class="text-slate-400 line-through font-medium">${escapeHtml(formatPriceByLang(currentVariant.oldPrice))}</span>`
      : "";
    const discountHtml = currentVariant.discount
      ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-300">${escapeHtml(currentVariant.discount)}</span>`
      : "";
    if (oldHtml || discountHtml) {
      modalOldPriceRow.innerHTML = `${oldHtml}${discountHtml}`;
      modalOldPriceRow.classList.remove("hidden");
    } else {
      modalOldPriceRow.innerHTML = "";
      modalOldPriceRow.classList.add("hidden");
    }
  }
  if (modalPriceNote) {
    modalPriceNote.textContent = t("modal.priceNote");
  }

  renderDetailTabsNav();
  if (modalBody) {
    modalBody.innerHTML = renderDetailSpecTabPanel(product, activeDetailTabKey);
  }

  const wasHidden = modal.classList.contains("hidden");
  modal.classList.remove("hidden", "is-closing");
  modal.classList.add("flex");
  syncOverlayScrollLock();
  syncBackgroundEffectsPause();
  if (wasHidden) {
    window.requestAnimationFrame(() => {
      if (!modal.classList.contains("hidden")) {
        modal.classList.add("is-open");
        scrollActiveDetailTabIntoView(false);
      }
    });
  } else {
    modal.classList.add("is-open");
    scrollActiveDetailTabIntoView(false);
  }
  if (resetScroll) {
    if (modalScrollContent) modalScrollContent.scrollTop = 0;
    if (modalLayout) modalLayout.scrollTop = 0;
  }
};

window.selectProductColor = function (productId, colorIndex) {
  const product = allProducts.find((item) => item.id === productId);
  if (!product) return;

  const selectedColor = getProductColors(product).find(
    (color) => color.index === colorIndex,
  );
  const summary = document.getElementById("modal-product-summary");
  if (!selectedColor || !summary) return;

  selectedColorIndex[product.id] = selectedColor.index;
  const selectedColorLabel = summary.querySelector("#modal-selected-color");
  if (selectedColorLabel) {
    selectedColorLabel.textContent = translateProductColorName(
      selectedColor.name,
    );
  }

  const glow = document.getElementById("modal-product-glow");
  if (glow) {
    glow.style.setProperty(
      "--product-glow",
      getColorRgba(selectedColor.hex, 0.38),
    );
  }

  const nextImageSrc = selectedColor.image || product.image;
  const modalHeaderImage = document.getElementById("modal-header-image");
  if (modalHeaderImage) {
    modalHeaderImage.src = nextImageSrc;
  }

  summary.querySelectorAll(".modal-color-swatch").forEach((button) => {
    const isSelected =
      Number(button.dataset.colorIndex) === selectedColor.index;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
};

function initModalEvents() {
  const modal = document.getElementById("detail-modal");
  const closeBtn = document.getElementById("close-modal");
  const closeBottomBtn = document.getElementById("close-modal-bottom");
  if (!modal) return;

  const petals = modal.querySelectorAll(".modal-petal");
  const petalColors = ["#fbcfe8", "#f9a8d4", "#f472b6"];
  petals.forEach((petal, index) => {
    petal.style.setProperty("--petal-top", `${(index * 7 + 8) % 82}%`);
    petal.style.setProperty(
      "--petal-size",
      `${(Math.random() * 10 + 12).toFixed(1)}px`,
    );
    petal.style.setProperty(
      "--petal-opacity",
      (Math.random() * 0.3 + 0.35).toFixed(2),
    );
    petal.style.setProperty(
      "--petal-duration",
      `${(Math.random() * 7 + 13).toFixed(1)}s`,
    );
    petal.style.setProperty(
      "--petal-delay",
      `${(Math.random() * -20).toFixed(1)}s`,
    );
    petal.style.setProperty(
      "--petal-rotation",
      `${Math.floor(Math.random() * 80 - 40)}deg`,
    );
    petal.style.setProperty(
      "--petal-color",
      petalColors[index % petalColors.length],
    );
  });

  const stars = modal.querySelectorAll(".modal-star");
  const starColors = ["#ffffff", "#bae6fd", "#e0f2fe"];
  stars.forEach((star, index) => {
    star.style.setProperty("--star-top", `${(index * 37) % 94}%`);
    star.style.setProperty("--star-left", `${(index * 61) % 96}%`);
    star.style.setProperty(
      "--star-size",
      `${(Math.random() * 1.5 + 1.5).toFixed(1)}px`,
    );
    star.style.setProperty(
      "--star-color",
      starColors[index % starColors.length],
    );
    star.style.setProperty(
      "--star-glow",
      index % 3 === 0 ? "rgba(186, 230, 253, 0.7)" : "rgba(255, 255, 255, 0.55)",
    );
    star.style.setProperty(
      "--star-duration",
      `${(Math.random() * 2.4 + 1.8).toFixed(1)}s`,
    );
    star.style.setProperty(
      "--star-delay",
      `${(Math.random() * -4).toFixed(1)}s`,
    );
  });

  const closeModal = () => {
    closeDetailModal();
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (closeBottomBtn) closeBottomBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

// ============================================================
// 5. CÀI ĐẶT PWA (ANDROID / iOS) & ĐĂNG KÝ SERVICE WORKER
// ============================================================
let deferredPwaInstallPrompt = null;
let pwaGuideCloseTimer = null;

function isRunningStandalonePwa() {
  return (
    isAppModeActive() ||
    window.matchMedia?.("(display-mode: standalone)").matches === true ||
    window.navigator.standalone === true
  );
}

function isIosDevice() {
  const ua = window.navigator.userAgent || "";
  return (
    /iPad|iPhone|iPod/i.test(ua) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1)
  );
}

function syncPwaInstallButtons() {
  const mobileBtn = document.getElementById("mobile-pwa-install-btn");
  const headerBtn = document.getElementById("header-pwa-install-btn");
  const standalone = isRunningStandalonePwa();

  if (mobileBtn) {
    mobileBtn.classList.toggle("hidden", standalone);
  }
  if (headerBtn) {
    const showDesktopInstall =
      !standalone && (Boolean(deferredPwaInstallPrompt) || isIosDevice());
    headerBtn.classList.toggle("hidden", !showDesktopInstall);
    headerBtn.classList.toggle("md:inline-flex", showDesktopInstall);
  }
}

function openPwaInstallGuideModal() {
  const modal = document.getElementById("pwa-install-guide-modal");
  const desc = document.getElementById("pwa-guide-desc");
  const confirmBtn = document.getElementById("confirm-pwa-guide-btn");
  if (!modal) return;

  if (pwaGuideCloseTimer !== null) {
    window.clearTimeout(pwaGuideCloseTimer);
    pwaGuideCloseTimer = null;
  }

  closeTransientLayers("pwa-guide");
  if (desc) {
    desc.innerHTML = isIosDevice()
      ? t("pwa.iosGuideHtml")
      : t("pwa.browserGuideHtml");
  }

  modal.classList.remove("hidden", "is-closing");
  modal.classList.add("flex");
  syncOverlayScrollLock();
  syncBackgroundEffectsPause();

  window.requestAnimationFrame(() => {
    if (!modal.classList.contains("hidden")) {
      modal.classList.add("is-open");
    }
  });
  confirmBtn?.focus({ preventScroll: true });
}

function closePwaInstallGuideModal() {
  const modal = document.getElementById("pwa-install-guide-modal");
  if (!modal || modal.classList.contains("hidden") || pwaGuideCloseTimer !== null) {
    return;
  }

  const finishClosing = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex", "is-open", "is-closing");
    pwaGuideCloseTimer = null;
    syncOverlayScrollLock();
    syncBackgroundEffectsPause();
  };

  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : 200;

  if (duration === 0) {
    finishClosing();
    return;
  }

  modal.classList.remove("is-open");
  modal.classList.add("is-closing");
  pwaGuideCloseTimer = window.setTimeout(finishClosing, duration);
}

async function handlePwaInstallClick() {
  if (isRunningStandalonePwa()) {
    syncPwaInstallButtons();
    return;
  }

  if (deferredPwaInstallPrompt) {
    const promptEvent = deferredPwaInstallPrompt;
    deferredPwaInstallPrompt = null;
    try {
      await promptEvent.prompt();
      await promptEvent.userChoice;
    } catch (error) {
      // User dismissed or prompt already consumed
    }
    syncPwaInstallButtons();
    return;
  }

  openPwaInstallGuideModal();
}

function initPwaInstallControls() {
  const mobileBtn = document.getElementById("mobile-pwa-install-btn");
  const headerBtn = document.getElementById("header-pwa-install-btn");
  const guideModal = document.getElementById("pwa-install-guide-modal");
  const closeGuideBtn = document.getElementById("close-pwa-guide-btn");
  const confirmGuideBtn = document.getElementById("confirm-pwa-guide-btn");

  syncPwaInstallButtons();

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPwaInstallPrompt = event;
    syncPwaInstallButtons();
  });

  window.addEventListener("appinstalled", () => {
    deferredPwaInstallPrompt = null;
    syncPwaInstallButtons();
  });

  const standaloneMedia = window.matchMedia?.("(display-mode: standalone)");
  if (standaloneMedia?.addEventListener) {
    standaloneMedia.addEventListener("change", syncPwaInstallButtons);
  }

  mobileBtn?.addEventListener("click", () => {
    handlePwaInstallClick();
  });
  headerBtn?.addEventListener("click", () => {
    handlePwaInstallClick();
  });

  closeGuideBtn?.addEventListener("click", closePwaInstallGuideModal);
  confirmGuideBtn?.addEventListener("click", closePwaInstallGuideModal);
  guideModal?.addEventListener("click", (event) => {
    if (event.target === guideModal) closePwaInstallGuideModal();
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      guideModal &&
      !guideModal.classList.contains("hidden")
    ) {
      closePwaInstallGuideModal();
    }
  });
}

function registerPwaServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const host = window.location.hostname;
  const isLocalhost =
    host === "localhost" || host === "127.0.0.1" || host === "[::1]";
  if (window.location.protocol !== "https:" && !isLocalhost) return;

  const register = () => {
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .catch((error) => {
        console.warn("Không thể đăng ký Service Worker:", error);
      });
  };

  if (document.readyState === "complete") {
    register();
  } else {
    window.addEventListener("load", register, { once: true });
  }
}

// ============================================================
// 6. KHỞI TẠO ỨNG DỤNG
// ============================================================
async function initApp() {
  initLanguageControl();
  initTheme();
  initHeaderControls();
  initPwaInstallControls();
  registerPwaServiceWorker();
  const initialRoute = readViewFromLocation();
  switchView(
    initialRoute.view,
    initialRoute.view !== "home",
    initialRoute.blankTitle,
    initialRoute.known ? "replace" : "none",
  );
  initHeroSwipe();
  initModalEvents();
  initAppEnhancements();

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const val = e.target.value;
      renderSearchSuggestions(val);
    });
  }

  const sortFilter =
    document.getElementById("sort-filter") ||
    document.getElementById("sort-select");
  if (sortFilter) {
    sortFilter.addEventListener("change", (e) => {
      selectedSort = e.target.value;
      renderProducts();
    });
  }

  try {
    const res = await fetch(`data/products.json?v=${Date.now()}`);
    if (!res.ok) throw new Error("Không thể tải data/products.json");
    const rawProducts = await res.json();

    // Giữ lại sản phẩm thuộc 7 hãng: iPhone (Apple), Samsung, Xiaomi, vivo, OPPO, Google Pixel, OnePlus
    allProducts = Array.isArray(rawProducts)
      ? rawProducts.filter((p) =>
          ALLOWED_BRANDS.includes(normalizeBrand(p.brand)),
        )
      : [];

    renderBrandButtons();
    renderMobileDrawerBrands();
    initFeaturedShowcase();
    renderProducts();
    renderSearchSuggestions(searchInput?.value || "");
    switchView(currentView, false, currentBlankTitle, "none");
    syncNewsGridIfEmpty();
  } catch (err) {
    console.error(err);
    const grid = document.getElementById("product-grid");
    if (grid) {
      grid.innerHTML = `
        <div class="col-span-full">
          ${statusMessage(t("status.updating"))}
        </div>
      `;
    }
  }
}

// ============================================================
// NÂNG CẤP TRANG CHỦ: NỔI BẬT GẦN ĐÂY (4s), MENU DƯỚI & ROUTING 3 MỤC
// ============================================================
let featuredProducts = [];
let featuredIndex = 0;
let featuredTimer = null;
let featuredLastPerPage = 0;
let appEnhancementsBound = false;
const FEATURED_AUTOPLAY_MS = 4000;

function getFeaturedPerPage() {
  return window.innerWidth < 640 ? 1 : 2;
}

function getFeaturedProductImage(product) {
  if (product?.image) return product.image;
  if (product?.thumbnail) return product.thumbnail;
  if (Array.isArray(product?.colors) && product.colors[0]?.image) {
    return product.colors[0].image;
  }
  if (Array.isArray(product?.images) && product.images[0]) {
    return product.images[0];
  }
  return "assets/images/logo.png";
}

function buildFeaturedProductsList() {
  if (!Array.isArray(allProducts) || allProducts.length === 0) return [];
  const prioritized = allProducts.filter(
    (p) => p?.featured === true || p?.isNew === true || p?.highlight === true,
  );
  if (prioritized.length >= 2) return prioritized.slice(0, 8);

  const picked = [];
  const seenBrands = new Set();
  for (const product of allProducts) {
    const brand = normalizeBrand(product.brand);
    if (!seenBrands.has(brand)) {
      seenBrands.add(brand);
      picked.push(product);
    }
    if (picked.length >= 8) break;
  }
  return picked.length > 0 ? picked : allProducts.slice(0, 8);
}

function stopFeaturedTimer() {
  if (featuredTimer) {
    window.clearInterval(featuredTimer);
    featuredTimer = null;
  }
}

function restartFeaturedTimer() {
  stopFeaturedTimer();
  const perPage = getFeaturedPerPage();
  const totalPages = Math.ceil(featuredProducts.length / perPage);
  if (
    totalPages <= 1 ||
    currentView !== "home" ||
    document.hidden ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  featuredTimer = window.setInterval(() => {
    if (currentView !== "home" || document.hidden) {
      stopFeaturedTimer();
      return;
    }
    showFeaturedSlide(featuredIndex + 1);
  }, FEATURED_AUTOPLAY_MS);
}

function renderFeaturedStage() {
  const section = document.getElementById("home-featured-section");
  const stage = document.getElementById("featured-stage");
  const dots = document.getElementById("featured-dots");
  const prevBtn = document.getElementById("featured-prev-btn");
  const nextBtn = document.getElementById("featured-next-btn");
  if (!stage) return;

  if (featuredProducts.length === 0) {
    if (section) section.classList.add("hidden");
    stage.innerHTML = "";
    return;
  }
  if (section) section.classList.remove("hidden");

  const perPage = getFeaturedPerPage();
  featuredLastPerPage = perPage;
  const totalPages = Math.max(1, Math.ceil(featuredProducts.length / perPage));
  featuredIndex = ((featuredIndex % totalPages) + totalPages) % totalPages;

  const start = featuredIndex * perPage;
  const items = [];
  for (let i = 0; i < Math.min(perPage, featuredProducts.length); i++) {
    items.push(featuredProducts[(start + i) % featuredProducts.length]);
  }

  stage.innerHTML = items
    .map((product) => {
      const brandName = getBrandDisplayName(normalizeBrand(product.brand));
      const productName = product.name || product.title || brandName;
      const imgSrc = getFeaturedProductImage(product);
      const rawPrice = product.price ?? product.variants?.[0]?.price;
      const hasPrice =
        rawPrice !== undefined && rawPrice !== null && rawPrice !== "";
      const priceText = hasPrice ? formatPriceByLang(rawPrice) : t("modal.updating");
      const specsLabel = t("modal.title");
      return `
        <button
          type="button"
          class="featured-card"
          data-featured-id="${escapeHtml(String(product.id))}"
        >
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(productName)}"
            class="featured-card-thumb"
            loading="lazy"
            decoding="async"
            draggable="false"
            onerror="this.onerror=null;this.src='assets/images/logo.png';"
          />
          <div class="min-w-0 flex-1">
            <p class="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-300 truncate">
              ${escapeHtml(brandName)}
            </p>
            <h3 class="mt-0.5 text-base font-extrabold text-slate-900 dark:text-white line-clamp-2">
              ${escapeHtml(productName)}
            </h3>
            <p class="mt-1.5 text-sm font-bold text-slate-700 dark:text-slate-200">
              ${escapeHtml(priceText)}
            </p>
            <span class="mt-1 inline-flex text-xs font-semibold text-blue-600 dark:text-blue-300">
              ${escapeHtml(specsLabel)} →
            </span>
          </div>
        </button>
      `;
    })
    .join("");

  stage.querySelectorAll("[data-featured-id]").forEach((card) => {
    card.addEventListener("click", () => {
      if (typeof window.openDetailModal === "function") {
        window.openDetailModal(card.dataset.featuredId);
      }
    });
  });

  if (dots) {
    dots.innerHTML =
      totalPages > 1
        ? Array.from({ length: totalPages })
            .map(
              (_, i) =>
                `<button type="button" class="${i === featuredIndex ? "is-active" : ""}" data-featured-dot="${i}" aria-label="Slide ${i + 1}"></button>`,
            )
            .join("")
        : "";
    dots.querySelectorAll("[data-featured-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        showFeaturedSlide(Number(dot.dataset.featuredDot));
        restartFeaturedTimer();
      });
    });
  }

  const showControls = totalPages > 1;
  if (prevBtn) prevBtn.classList.toggle("hidden", !showControls);
  if (nextBtn) nextBtn.classList.toggle("hidden", !showControls);
}

function showFeaturedSlide(index) {
  featuredIndex = index;
  renderFeaturedStage();
}

function initFeaturedShowcase() {
  featuredProducts = buildFeaturedProductsList();
  featuredIndex = 0;
  renderFeaturedStage();

  const prevBtn = document.getElementById("featured-prev-btn");
  const nextBtn = document.getElementById("featured-next-btn");
  if (prevBtn) {
    prevBtn.onclick = () => {
      showFeaturedSlide(featuredIndex - 1);
      restartFeaturedTimer();
    };
  }
  if (nextBtn) {
    nextBtn.onclick = () => {
      showFeaturedSlide(featuredIndex + 1);
      restartFeaturedTimer();
    };
  }
  restartFeaturedTimer();
}

function syncNewsGridIfEmpty() {
  const newsGrid = document.getElementById("news-grid");
  if (!newsGrid || newsGrid.children.length > 0) return;
  if (typeof buildNewsCardsHtml === "function") {
    newsGrid.innerHTML = buildNewsCardsHtml();
    if (typeof bindNewsOpenButtons === "function") {
      bindNewsOpenButtons(newsGrid);
    }
  }
}

function initAppEnhancements() {
  if (appEnhancementsBound) return;
  appEnhancementsBound = true;

  const drawerThemeBtn = document.getElementById("drawer-theme-btn");
  if (drawerThemeBtn) {
    drawerThemeBtn.addEventListener("click", () => {
      document.getElementById("theme-toggle-btn")?.click();
    });
  }

  const drawerSearchBtn = document.getElementById("drawer-search-btn");
  if (drawerSearchBtn) {
    drawerSearchBtn.addEventListener("click", () => {
      document.getElementById("mobile-menu-close")?.click();
      window.setTimeout(() => {
        const modal = document.getElementById("search-modal");
        if (!modal || modal.classList.contains("hidden")) {
          document.getElementById("search-toggle")?.click();
        }
      }, 120);
    });
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest(
      "a[data-view-link], a[data-mobile-view-link], #home-brand-link",
    );
    if (!link) return;
    event.preventDefault();
    const targetView =
      link.id === "home-brand-link"
        ? "home"
        : link.dataset.viewLink || link.dataset.mobileViewLink || "home";
    const menuPanel = document.getElementById("mobile-menu-panel");
    if (menuPanel && !menuPanel.classList.contains("hidden")) {
      document.getElementById("mobile-menu-close")?.click();
    }
    switchView(targetView, true);
  });

  window.addEventListener("hashchange", () => {
    const route = readViewFromLocation();
    switchView(route.view, false, route.blankTitle, "none");
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
      stopFeaturedTimer();
    } else if (currentView === "home") {
      restartHeroTimer();
      restartFeaturedTimer();
    }
  });

  const heroSec = document.getElementById("home-hero-section");
  if (heroSec) {
    heroSec.addEventListener(
      "touchstart",
      () => {
        if (heroTimer) {
          window.clearInterval(heroTimer);
          heroTimer = null;
        }
      },
      { passive: true },
    );
    heroSec.addEventListener(
      "touchend",
      () => {
        if (currentView === "home") restartHeroTimer();
      },
      { passive: true },
    );
    heroSec.addEventListener("mouseenter", () => {
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
    });
    heroSec.addEventListener("mouseleave", () => {
      if (currentView === "home") restartHeroTimer();
    });
  }

  const featuredSec = document.getElementById("home-featured-section");
  if (featuredSec) {
    featuredSec.addEventListener("touchstart", () => stopFeaturedTimer(), {
      passive: true,
    });
    featuredSec.addEventListener("touchend", () => restartFeaturedTimer(), {
      passive: true,
    });
    featuredSec.addEventListener("mouseenter", () => stopFeaturedTimer());
    featuredSec.addEventListener("mouseleave", () => restartFeaturedTimer());
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (
        featuredProducts.length > 0 &&
        getFeaturedPerPage() !== featuredLastPerPage
      ) {
        renderFeaturedStage();
        restartFeaturedTimer();
      }
    }, 150);
  });
}

document.addEventListener("DOMContentLoaded", initApp);
// === WEB-TT DESKTOP WEBSITE-ONLY JS START ===
(() => {
  function isDesktopPlatform() {
    const ua = navigator.userAgent || "";
    const isIpadOs =
      navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    const isAndroid = /Android/i.test(ua);
    const isIos = /iPhone|iPad|iPod/i.test(ua) || isIpadOs;
    const isMobileUa =
      /Mobile|Tablet|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua) ||
      Boolean(
        navigator.userAgentData && navigator.userAgentData.mobile === true,
      );
    return !isAndroid && !isIos && !isMobileUa;
  }

  const desktop = isDesktopPlatform();
  const root = document.documentElement;
  root.classList.toggle("is-desktop", desktop);

  if (!desktop) return;

  // Ep may tinh luon o che do Website
  root.classList.remove("is-app");
  root.classList.add("is-web");
  window.__WEB_TT_IS_APP__ = false;
  try {
    sessionStorage.removeItem("web_tt_mode");
  } catch (_) {}

  // Chan su kien goi y cai dat PWA tren may tinh truoc moi listener khac
  window.addEventListener(
    "beforeinstallprompt",
    (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true,
  );

  function hideDesktopInstallButtons() {
    document
      .querySelectorAll(
        "#header-pwa-install-btn, .pwa-header-install-btn, #mobile-pwa-install-btn",
      )
      .forEach((btn) => {
        btn.classList.add("hidden");
        btn.classList.remove("flex", "inline-flex");
        btn.setAttribute("aria-hidden", "true");
        btn.setAttribute("tabindex", "-1");
      });
  }

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== "function") return;
      if (
        target.closest(
          "#header-pwa-install-btn, .pwa-header-install-btn, #mobile-pwa-install-btn",
        )
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      hideDesktopInstallButtons();
      window.setTimeout(hideDesktopInstallButtons, 250);
    });
  } else {
    hideDesktopInstallButtons();
    window.setTimeout(hideDesktopInstallButtons, 250);
  }
  window.addEventListener("load", hideDesktopInstallButtons);
})();
// === WEB-TT DESKTOP WEBSITE-ONLY JS END ===

// === WEB-TT UNIFIED MOBILE V8 JS START ===
(() => {
  if (window.__WEB_TT_UNIFIED_V8__) return;
  window.__WEB_TT_UNIFIED_V8__ = true;

  const PHONE_SVG_INNER =
    '<rect x="6" y="2" width="12" height="20" rx="2.5"></rect><path d="M11 18h2"></path>';
  const ICON_CHEVRON =
    '<svg class="webtt-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';

  const LANG_META = {
    vi: { code: "VN", label: "VN • Tiếng Việt" },
    en: { code: "EN", label: "EN • English" },
    zh: { code: "CN", label: "CN • 简体中文" },
  };
  const LEGAL_LABELS = {
    vi: {
      "footer.privacy": "Chính sách bảo mật",
      "footer.terms": "Điều khoản sử dụng",
      "footer.cookies": "Chính sách cookie",
    },
    en: {
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Use",
      "footer.cookies": "Cookie Policy",
    },
    zh: {
      "footer.privacy": "隐私政策",
      "footer.terms": "使用条款",
      "footer.cookies": "网站数据使用政策",
    },
  };
  const ROUTE_LABELS = {
    vi: { home: "Trang chủ", phones: "Điện thoại", news: "Tin tức", back: "Trang chủ" },
    en: { home: "Home", phones: "Phones", news: "News", back: "Home" },
    zh: { home: "首页", phones: "手机", news: "新闻", back: "首页" },
  };

  const FEATURED_RE = /nổi bật gần đây|recently featured|featured|近期精选/i;
  const DECOR_RE = /logo|icon|santa|hat|snow|tree|decor|badge|avatar|qr|sparkle|ornament/i;
  const CTA_RE = /khám phá|explore|discover|探索/i;
  const ACTIONS_RE = /xem tất cả điện thoại|all phones|查看全部手机/i;

  const NEWS_TOKEN_RE = /(?:^|[-_\s])(news|articles?|blog|posts?|tin-?tuc|bai-?viet)(?:$|[-_\s])/i;
  const PHONES_TOKEN_RE = /(?:^|[-_\s])(phones?|products?|catalog|brands?|devices?|dien-?thoai|san-?pham)(?:$|[-_\s])/i;
  const HOME_TOKEN_RE = /(?:^|[-_\s])(home|hero|featured|trang-?chu|intro|showcase)(?:$|[-_\s])/i;
  const NEWS_HEAD_RE = /^(tin tức|tin công nghệ|news|tech news|bài viết|新闻)/i;
  const PHONES_HEAD_RE = /^(điện thoại|tất cả điện thoại|danh sách điện thoại|phones|all phones|smartphone|bảng giá|lọc theo hãng|全部手机|手机)/i;
  const INSTALL_TEXT_RE = /tải\s*ứng\s*dụng|cài\s*đặt\s*ứng\s*dụng|thêm\s*vào\s*màn\s*hình|install\s*app|download\s*app|add\s*to\s*home|安装应用|下载应用/i;

  let bootDone = false;
  let drawerTimer = null;
  let dockRaf = 0;
  let lastDockHidden = null;
  let lastSearchOpenedAt = 0;
  let splashChecked = false;
  let homeRetried = false;
  let installObserver = null;
  let modeGuard = false;
  let origSwitchView = null;
  const baseDocTitle = document.title || "Thanh Wind";

  // Dung chung js/ui-mode.js lam 1 nguon su that (co fallback neu offline chua cache ui-mode.js)
  const syncMode = () => {
    if (modeGuard) return document.documentElement.classList.contains("is-app");
    modeGuard = true;
    try {
      if (typeof window.__WEB_TT_SYNC_MODE__ === "function") {
        return Boolean(window.__WEB_TT_SYNC_MODE__());
      }
      const root = document.documentElement;
      const ua = navigator.userAgent || "";
      const isPhoneUA = /Android.*Mobile|iPhone|iPod|Windows Phone|IEMobile|Opera Mini/i.test(ua);
      const isTouch = /Android|iPhone|iPad|iPod|Mobile|Tablet|webOS|BlackBerry/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const standalone = Boolean((window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true);
      const useAppUi = window.innerWidth <= 767 || isPhoneUA || (standalone && isTouch);
      window.__WEB_TT_IS_STANDALONE__ = standalone;
      window.__WEB_TT_IS_APP__ = useAppUi;
      if (root.classList.contains("is-standalone") !== standalone) root.classList.toggle("is-standalone", standalone);
      if (root.classList.contains("is-app") !== useAppUi) root.classList.toggle("is-app", useAppUi);
      if (root.classList.contains("is-web") !== !useAppUi) root.classList.toggle("is-web", !useAppUi);
      if (root.classList.contains("is-desktop") !== !useAppUi) root.classList.toggle("is-desktop", !useAppUi);
      return useAppUi;
    } finally {
      modeGuard = false;
    }
  };

  const isAppUI = () => syncMode();
  const isStandalone = () => Boolean(window.__WEB_TT_IS_STANDALONE__ || document.documentElement.classList.contains("is-standalone"));

  const isReduced = () =>
    Boolean(window.matchMedia) &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const getLang = () => {
    if (typeof currentLanguage === "string" && LANG_META[currentLanguage]) return currentLanguage;
    const l = (document.documentElement.lang || "vi").toLowerCase();
    return l.startsWith("en") ? "en" : l.startsWith("zh") ? "zh" : "vi";
  };

  const isOpen = (id) => {
    const el = document.getElementById(id);
    return Boolean(
      el &&
      !el.classList.contains("hidden") &&
      !el.classList.contains("is-closing") &&
      el.getAttribute("aria-hidden") !== "true",
    );
  };

  const unlockScroll = () => {
    if (!isOpen("search-modal") && !isOpen("mobile-menu-panel") && !isOpen("phones-notice-modal")) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
  };

  const syncDock = (clearInline = false) => {
    const appMode = syncMode();
    const root = document.documentElement;
    const hide = isOpen("mobile-menu-panel") || isOpen("search-modal");
    if (lastDockHidden !== hide) {
      lastDockHidden = hide;
      root.classList.toggle("webtt-dock-hidden", hide);
    }
    if (clearInline && !hide && appMode) {
      const dock = document.querySelector(".lg-dock-wrapper");
      if (dock) {
        dock.style.removeProperty("opacity");
        dock.style.removeProperty("visibility");
        dock.style.removeProperty("pointer-events");
        dock.style.removeProperty("display");
      }
    }
  };

  const scheduleDock = () => {
    if (dockRaf) return;
    dockRaf = requestAnimationFrame(() => {
      dockRaf = 0;
      syncDock(false);
    });
  };

  const getDockItems = () => {
    const box = document.querySelector(".lg-glass--dock, .lg-dock-wrapper, [data-liquid-nav]");
    return box ? Array.from(box.querySelectorAll("button, a")) : [];
  };

  const findDockTab = (items, type) => {
    if (!items.length) return null;
    if (type === "home") {
      return items.find((el) => /trang\s*chủ|home|首页/i.test(`${el.dataset?.nav || ""} ${el.getAttribute("aria-label") || ""} ${el.textContent || ""}`)) || items[0];
    }
    if (type === "phone") {
      return items.find((el) => el.dataset && el.dataset.webttPhoneTab === "1") || (items.length >= 3 ? items[1] : null);
    }
    if (type === "news") {
      return items.find((el) => /tin\s*tức|news|新闻/i.test(`${el.dataset?.nav || ""} ${el.getAttribute("aria-label") || ""} ${el.textContent || ""}`)) || null;
    }
    const re = type === "search" ? /tìm|search|搜索/i : /menu|thêm|danh mục|菜单/i;
    const hit = items.find((el) => {
      const m = `${el.dataset?.nav || ""} ${el.dataset?.action || ""} ${el.dataset?.key || ""} ${el.getAttribute("aria-label") || ""} ${el.textContent || ""}`;
      return re.test(m);
    });
    if (hit) return hit;
    if (type === "search") return items.length === 4 ? items[2] : null;
    return items[items.length - 1];
  };

  const upgradePhoneDock = () => {
    const btn = findDockTab(getDockItems(), "phone");
    if (!btn) return;
    const lang = getLang();
    const label = ROUTE_LABELS[lang]?.phones || "Điện thoại";
    btn.dataset.webttPhoneTab = "1";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    if (btn.tagName === "A") btn.setAttribute("href", "#dien-thoai");
    ["nav", "action", "key"].forEach((k) => { if (btn.dataset[k]) btn.dataset[k] = "phones"; });
    const svg = btn.querySelector("svg");
    if (svg && svg.dataset.webttPhoneIcon !== "1") {
      svg.dataset.webttPhoneIcon = "1";
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.innerHTML = PHONE_SVG_INNER;
    }
    btn.childNodes.forEach((n) => { if (n.nodeType === 3 && n.textContent.trim()) n.remove(); });
    btn.querySelectorAll("span").forEach((sp) => {
      if (!sp.querySelector("svg") && (sp.textContent.trim() || /nav\.(phones|brandsShort)/.test(sp.getAttribute("data-i18n") || ""))) {
        sp.removeAttribute("data-i18n");
        sp.textContent = "";
        sp.classList.add("webtt-dock-label-hidden");
        sp.setAttribute("aria-hidden", "true");
      }
    });
  };

  const dismissStuckSplash = () => {
    if (splashChecked) return;
    splashChecked = true;
    const vh = window.innerHeight || 0;
    const vw = window.innerWidth || 0;
    document.querySelectorAll('[id*="splash" i], [class*="splash" i], [data-splash], [id*="preloader" i], [class*="preloader" i], [id*="boot-loader" i]').forEach((el) => {
      if (!el || el.classList.contains("hidden") || el.classList.contains("webtt-splash-dismissed")) return;
      const st = getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity || "1") <= 0.05) return;
      if (st.position !== "fixed" && st.position !== "absolute") return;
      const r = el.getBoundingClientRect();
      if (vh && vw && r.height >= vh * 0.65 && r.width >= vw * 0.65) {
        el.classList.add("webtt-splash-dismissed");
        el.setAttribute("aria-hidden", "true");
        setTimeout(() => el.classList.add("hidden"), 220);
      }
    });
    unlockScroll();
  };

  // Khu vuc Tai ung dung dat gon o day trang (chi hien tren trinh duyet, an trong app da cai)
  const getOrCreateBottomInstallSlot = () => {
    let slot = document.getElementById("webtt-bottom-install-section");
    if (!slot) {
      slot = document.createElement("section");
      slot.id = "webtt-bottom-install-section";
      slot.className = "is-empty";
      slot.setAttribute("aria-label", "Cài đặt ứng dụng");
      const footer = document.querySelector("footer");
      if (footer) footer.appendChild(slot);
      else {
        const main = document.querySelector("main");
        if (main && main.parentElement) main.parentElement.insertBefore(slot, main.nextSibling);
        else document.body.appendChild(slot);
      }
    }
    return slot;
  };

  const syncBottomInstallVisibility = () => {
    const slot = document.getElementById("webtt-bottom-install-section");
    if (!slot) return;
    if (isStandalone()) {
      slot.classList.add("is-empty");
      return;
    }
    const anyVisible = Array.from(slot.children).some((el) => {
      if (el.classList.contains("hidden")) return false;
      const st = getComputedStyle(el);
      return st.display !== "none" && st.visibility !== "hidden";
    });
    slot.classList.toggle("is-empty", !anyVisible);
  };

  const relocateInstallToBottom = () => {
    const slot = getOrCreateBottomInstallSlot();
    const candidates = new Set();

    document.querySelectorAll(
      '#mobile-pwa-install-btn, [id*="pwa-install" i], [id*="install-banner" i], [id*="install-app" i], [class*="install-banner" i], [class*="pwa-banner" i], [data-pwa-install]',
    ).forEach((el) => candidates.add(el));

    [].forEach((el) => {
      if (candidates.has(el) || slot.contains(el)) return;
      if (/^(HTML|BODY|MAIN|HEADER|FOOTER|NAV|FORM)$/i.test(el.tagName)) return;
      if (el.closest("#mobile-menu-panel, #search-modal, #webtt-santa-layer")) return;
      const st = getComputedStyle(el);
      if (st.position !== "fixed" && st.position !== "sticky") return;
      const txt = (el.textContent || "").trim();
      if (!txt || txt.length > 140 || !INSTALL_TEXT_RE.test(txt)) return;
      if (el.querySelector("main, header, footer, nav, h1")) return;
      if (el.querySelectorAll("a, button").length > 3) return;
      if (el.getBoundingClientRect().height > 180) return;
      candidates.add(el);
    });

    const list = Array.from(candidates);
    let moved = false;

    for (const el of list) {
      if (!el || slot.contains(el)) continue;
      if (/^(HTML|BODY|MAIN|HEADER|FOOTER|NAV)$/i.test(el.tagName)) continue;
      if (el.querySelector("main, header, footer, nav, h1")) continue;
      if (el.querySelectorAll("a, button").length > 3) continue;
      if (el.id !== "mobile-pwa-install-btn" && el.closest("#search-modal")) continue;
      if (list.some((other) => other !== el && other.contains(el))) continue;

      el.classList.add("webtt-bottom-install-item");
      slot.appendChild(el);
      moved = true;
      if (installObserver) {
        installObserver.observe(el, { attributes: true, attributeFilter: ["class", "style", "hidden"] });
      }
    }

    if (moved) {
      const mobilePanel = document.getElementById("mobile-menu-panel");
      if (mobilePanel) {
        mobilePanel.querySelectorAll(".drawer-quick-tools, .mobile-menu-controls").forEach((w) => {
          if (!w.children.length) w.classList.add("webtt-emptied-wrap");
        });
      }
    }
    syncBottomInstallVisibility();
  };

  // Tach trang "Dien thoai" & "Tin tuc" khoi "Trang chu" tren html.is-app
  const getOrCreateSubpageBar = () => {
    const main = document.querySelector("main");
    if (!main) return null;
    let bar = document.getElementById("webtt-mobile-subpage-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "webtt-mobile-subpage-bar";
      bar.innerHTML =
        '<button type="button" class="webtt-subpage-back" data-webtt-route-btn="home">‹ <span data-webtt-back-label>Trang chủ</span></button>' +
        '<span class="webtt-subpage-title" data-webtt-subpage-title></span>';
      main.insertBefore(bar, main.firstChild);
    }
    return bar;
  };

  const resolveHashRoute = () => {
    const h = (location.hash || "").toLowerCase().trim();
    if (/tin-?tuc|news|articles?|blog/.test(h)) return "news";
    if (/dien-?thoai|phones?|products?|catalog|brands?/.test(h)) return "phones";
    if (!h || h === "#" || /trang-?chu|home/.test(h)) return "home";
    return "other";
  };

  const matchRouteToken = (el) => {
    if (!el || el.nodeType !== 1) return "";
    if (
      el.dataset.webttHeroSection === "1" ||
      el.dataset.webttFeaturedSection === "1" ||
      el.dataset.webttHomeActions === "1"
    ) {
      return "home";
    }
    const idMeta = `${el.id || ""} ${el.getAttribute("data-view") || ""} ${el.getAttribute("data-view-panel") || ""} ${el.getAttribute("data-section") || ""} ${el.getAttribute("data-page") || ""}`.trim();
    if (/featured|noi-?bat/i.test(idMeta)) return "home";
    if (NEWS_TOKEN_RE.test(idMeta)) return "news";
    if (PHONES_TOKEN_RE.test(idMeta)) return "phones";
    if (HOME_TOKEN_RE.test(idMeta)) return "home";

    const heading = el.querySelector("h1, h2, h3");
    const hText = heading ? (heading.textContent || "").trim() : "";
    if (hText) {
      if (FEATURED_RE.test(hText)) return "home";
      if (NEWS_HEAD_RE.test(hText)) return "news";
      if (PHONES_HEAD_RE.test(hText)) return "phones";
    }
    return "";
  };

  const collectRouteNodes = () => {
    const main = document.querySelector("main");
    const found = { home: [], phones: [], news: [] };
    if (!main) return found;

    main.querySelectorAll("[data-webtt-page]").forEach((el) => {
      el.removeAttribute("data-webtt-page");
      el.classList.remove("webtt-page-hidden");
    });

    const isSkippable = (el) => {
      if (!el || el.nodeType !== 1) return true;
      if (el.id === "webtt-mobile-subpage-bar" || el.id === "webtt-bottom-install-section") return true;
      if (/^(SCRIPT|STYLE|TEMPLATE|CANVAS|NOSCRIPT)$/i.test(el.tagName)) return true;
      if (el.getAttribute("role") === "dialog") return true;
      if (getComputedStyle(el).position === "fixed") return true;
      return false;
    };

    const countChildRoutes = (container) => {
      const set = new Set();
      Array.from(container.children).forEach((ch) => {
        if (isSkippable(ch)) return;
        const r = matchRouteToken(ch);
        if (r) set.add(r);
      });
      return set;
    };

    const walk = (parent, depth) => {
      for (const el of Array.from(parent.children)) {
        if (isSkippable(el)) continue;
        const childRoutes = depth < 2 ? countChildRoutes(el) : new Set();
        const directRoute = matchRouteToken(el);

        if (childRoutes.size >= 2 || (!directRoute && depth < 2 && el.children.length > 0 && (el.tagName === "DIV" || el.dataset.webttHomeRoot === "1"))) {
          walk(el, depth + 1);
          continue;
        }
        if (directRoute && found[directRoute]) {
          el.setAttribute("data-webtt-page", directRoute);
          found[directRoute].push(el);
        }
      }
    };

    walk(main, 0);
    return found;
  };

  const syncActiveLinksForRoute = (route) => {
    const panel = document.getElementById("mobile-menu-panel");
    if (panel) {
      panel.querySelectorAll(".mobile-menu-link").forEach((lk) => {
        const href = (lk.getAttribute("href") || "").toLowerCase();
        const view = (lk.getAttribute("data-mobile-view-link") || lk.getAttribute("data-view") || "").toLowerCase();
        let match = false;
        if (route === "home") match = view === "home" || /trang-?chu|#home|^#$/.test(href);
        else if (route === "phones") match = view === "phones" || /dien-?thoai|phones?/.test(href);
        else if (route === "news") match = view === "news" || /tin-?tuc|news/.test(href);
        lk.classList.toggle("is-current", match);
        if (match) lk.setAttribute("aria-current", "page");
        else if (lk.getAttribute("aria-current") === "page" && (route === "home" || route === "phones" || route === "news")) {
          lk.removeAttribute("aria-current");
        }
      });
    }

    const items = getDockItems();
    const targetTab = route === "phones" ? findDockTab(items, "phone") : route === "news" ? findDockTab(items, "news") : route === "home" ? findDockTab(items, "home") : null;
    if (targetTab && typeof window.setLiquidNavActive === "function") {
      const idx = items.indexOf(targetTab);
      if (idx >= 0) {
        try { window.setLiquidNavActive(idx, { triggerAction: false }); } catch (_) {}
      }
    }
  };

  const applyMobileRoute = (routeInput, scrollTop = false) => {
    const root = document.documentElement;
    const appMode = syncMode();
    const route = routeInput || resolveHashRoute();
    root.setAttribute("data-webtt-route", route);

    const bar = getOrCreateSubpageBar();

    if (!appMode) {
      document.querySelectorAll(".webtt-page-hidden").forEach((el) => el.classList.remove("webtt-page-hidden"));
      root.removeAttribute("data-webtt-route-ready");
      if (bar) bar.style.display = "none";
      return;
    }

    const nodes = collectRouteNodes();
    if (route === "other") {
      root.removeAttribute("data-webtt-route-ready");
      if (bar) bar.style.display = "none";
      return;
    }

    const hasTarget = nodes[route] && nodes[route].length > 0;
    const distinctCount = ["home", "phones", "news"].filter((k) => nodes[k] && nodes[k].length > 0).length;
    const canIsolate = distinctCount >= 2 && hasTarget;

    if (!canIsolate) {
      root.removeAttribute("data-webtt-route-ready");
      if (bar) bar.style.display = "none";
      syncActiveLinksForRoute(route);
      return;
    }

    root.setAttribute("data-webtt-route-ready", "1");
    ["home", "phones", "news"].forEach((key) => {
      if (key === route) return;
      nodes[key].forEach((el) => el.classList.add("webtt-page-hidden"));
    });

    const labels = ROUTE_LABELS[getLang()] || ROUTE_LABELS.vi;
    if (bar) {
      bar.style.display = "";
      const backTxt = bar.querySelector("[data-webtt-back-label]");
      const titleTxt = bar.querySelector("[data-webtt-subpage-title]");
      if (backTxt) backTxt.textContent = labels.back;
      if (titleTxt) titleTxt.textContent = labels[route] || "";
    }

    if (route === "home") document.title = baseDocTitle;
    else if (labels[route]) document.title = `${labels[route]} — ${baseDocTitle.replace(/^.*?—\s*/, "")}`;

    syncActiveLinksForRoute(route);
    if (scrollTop) {
      try { window.scrollTo({ top: 0, behavior: "instant" }); }
      catch (_) { window.scrollTo(0, 0); }
    }
  };

  const navigateMobileRoute = (route) => {
    closeDrawer(true, true);
    closeSearch();

    if (typeof origSwitchView === "function") {
      try { origSwitchView(route, true); } catch (_) {}
    }

    const desiredHash = route === "phones" ? "#dien-thoai" : route === "news" ? "#tin-tuc" : "#trang-chu";
    if (location.hash.toLowerCase() !== desiredHash) {
      try { history.pushState({ webttRoute: route }, "", desiredHash); }
      catch (_) { location.hash = desiredHash; }
    }

    applyMobileRoute(route, true);
    setTimeout(() => {
      if (route === "home") optimizeHomeAndImages();
      applyMobileRoute(route, false);
      relocateInstallToBottom();
    }, 60);
  };

  const stripThemeLabel = (btn) => {
    if (!btn) return;
    btn.childNodes.forEach((n) => { if (n.nodeType === 3 && n.textContent.trim()) n.remove(); });
    btn.querySelectorAll("span").forEach((sp) => { if (!sp.querySelector("svg")) sp.classList.add("webtt-theme-label-hidden"); });
  };

  const setLangOpen = (open) => {
    const t = document.querySelector('[data-webtt-acc-toggle="lang"]');
    const p = document.getElementById("webtt-acc-panel-lang");
    if (!t || !p) return;
    t.setAttribute("aria-expanded", String(open));
    p.classList.toggle("is-open", open);
    p.setAttribute("aria-hidden", String(!open));
  };

  const syncDrawerMeta = (panel) => {
    if (!panel) return;
    const lang = getLang();
    const meta = LANG_META[lang] || LANG_META.vi;
    const code = document.getElementById("webtt-lang-current-code");
    if (code && code.textContent !== meta.code) code.textContent = meta.code;

    panel.querySelectorAll(".mobile-language-options button[data-language-choice]").forEach((btn) => {
      const c = btn.getAttribute("data-language-choice");
      const m = LANG_META[c];
      if (m && btn.dataset.webttLabeled !== c) {
        btn.dataset.webttLabeled = c;
        btn.innerHTML = `<span>${m.label}</span><span class="webtt-lang-check" aria-hidden="true">✓</span>`;
      }
      const active = c === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const legal = LEGAL_LABELS[lang] || LEGAL_LABELS.vi;
    panel.querySelectorAll(".mobile-drawer-legal-link").forEach((lk) => {
      const k = lk.getAttribute("data-i18n");
      if (k && legal[k] && lk.textContent !== legal[k]) lk.textContent = legal[k];
    });
  };

  const buildDrawer = () => {
    const panel = document.getElementById("mobile-menu-panel");
    const body = panel && panel.querySelector(".mobile-drawer-body");
    if (!panel || !body) return;

    const brands = document.getElementById("mobile-menu-brands");
    if (brands) {
      brands.classList.add("webtt-brands-hidden");
      if (brands.parentElement && brands.parentElement !== body) brands.parentElement.classList.add("webtt-brands-hidden");
    }
    panel.querySelectorAll('[data-i18n="nav.brandsHeading"]').forEach((el) => el.classList.add("webtt-brands-hidden"));

    if (body.dataset.webttV8Layout !== "1") {
      body.dataset.webttV8Layout = "1";
      const accountBtn = document.getElementById("mobile-account-toggle");
      const themeBtn = document.getElementById("drawer-theme-btn");
      const searchBtn = document.getElementById("drawer-search-btn");
      const langRow = panel.querySelector(".mobile-menu-language-row");
      const langOpts = langRow && langRow.querySelector(".mobile-language-options");

      const row = document.createElement("div");
      row.className = "webtt-compact-controls-row";
      if (themeBtn) {
        stripThemeLabel(themeBtn);
        themeBtn.setAttribute("aria-label", "Light / Dark");
        row.appendChild(themeBtn);
      }

      let langPanel = null;
      if (langOpts) {
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "webtt-lang-compact-btn";
        toggle.setAttribute("data-webtt-acc-toggle", "lang");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", "webtt-acc-panel-lang");
        toggle.innerHTML = `<span id="webtt-lang-current-code" class="webtt-lang-code-pill">VN</span>${ICON_CHEVRON}`;
        row.appendChild(toggle);

        langPanel = document.createElement("div");
        langPanel.id = "webtt-acc-panel-lang";
        langPanel.className = "webtt-acc-panel";
        langPanel.setAttribute("aria-hidden", "true");
        langPanel.appendChild(langOpts);
        toggle.addEventListener("click", () => setLangOpen(toggle.getAttribute("aria-expanded") !== "true"));
      }
      if (langRow) langRow.classList.add("webtt-emptied-wrap");

      const anchor = body.firstChild;
      if (accountBtn) body.insertBefore(accountBtn, anchor);
      if (row.children.length) body.insertBefore(row, anchor);
      if (langPanel) body.insertBefore(langPanel, anchor);
      if (searchBtn) body.insertBefore(searchBtn, anchor);
    }

    body.querySelectorAll(".drawer-quick-tools, .mobile-menu-controls, .mobile-menu-language-row").forEach((w) => {
      const hasAny = Array.from(w.children).some((c) =>
        !c.classList.contains("hidden") && !c.classList.contains("webtt-brands-hidden") && !c.classList.contains("webtt-emptied-wrap") && c.id !== "drawer-search-btn",
      );
      w.classList.toggle("webtt-emptied-wrap", !hasAny);
    });

    stripThemeLabel(document.getElementById("drawer-theme-btn"));
    syncDrawerMeta(panel);
    relocateInstallToBottom();
  };

  const openSearch = () => {
    const modal = document.getElementById("search-modal");
    if (!modal) return;
    lastSearchOpenedAt = performance.now();
    closeDrawer(true, true);
    modal.classList.remove("hidden", "is-closing", "closing");
    modal.classList.add("is-open", "open");
    modal.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    scheduleDock();
    const input = document.getElementById("search-input") || modal.querySelector('input[type="search"], input[type="text"]');
    if (input) setTimeout(() => { if (!modal.classList.contains("hidden")) { try { input.focus({ preventScroll: true }); } catch (_) { input.focus(); } } }, 60);
  };

  const closeSearch = () => {
    const modal = document.getElementById("search-modal");
    if (modal) {
      modal.classList.remove("is-open", "open");
      modal.classList.add("hidden");
      modal.setAttribute("aria-hidden", "true");
    }
    unlockScroll();
    syncDock(true);
    try { if (typeof syncMobileBottomNav === "function") syncMobileBottomNav(); } catch (_) {}
  };

  const openDrawer = () => {
    const panel = document.getElementById("mobile-menu-panel");
    const backdrop = document.getElementById("mobile-menu-backdrop");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (!panel) return;
    if (drawerTimer) { clearTimeout(drawerTimer); drawerTimer = null; }
    buildDrawer();
    setLangOpen(false);
    const langMenu = document.getElementById("lang-menu");
    if (langMenu) langMenu.classList.add("hidden");
    const search = document.getElementById("search-modal");
    if (search && !search.classList.contains("hidden")) { search.classList.add("hidden"); search.setAttribute("aria-hidden", "true"); }

    panel.classList.remove("hidden", "is-closing", "closing");
    panel.classList.add("is-open", "open");
    panel.setAttribute("aria-hidden", "false");
    if (backdrop) { backdrop.classList.remove("hidden", "is-closing", "closing"); backdrop.classList.add("is-open", "open"); }
    if (toggle) toggle.setAttribute("aria-expanded", "true");

    try {
      if (typeof updateThemeButton === "function") updateThemeButton();
      stripThemeLabel(document.getElementById("drawer-theme-btn"));
      if (typeof syncPwaInstallButtons === "function") syncPwaInstallButtons();
      if (typeof updateViewNavigation === "function") updateViewNavigation();
      if (typeof syncMobileBottomNav === "function") syncMobileBottomNav("menu");
    } catch (_) {}
    syncDrawerMeta(panel);
    syncActiveLinksForRoute(resolveHashRoute());
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    scheduleDock();
  };

  const closeDrawer = (skipNav = false, immediate = false) => {
    const panel = document.getElementById("mobile-menu-panel");
    const backdrop = document.getElementById("mobile-menu-backdrop");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (drawerTimer) { clearTimeout(drawerTimer); drawerTimer = null; }
    setLangOpen(false);
    if (toggle) toggle.setAttribute("aria-expanded", "false");

    const done = () => {
      if (panel) { panel.classList.remove("is-open", "open", "is-closing"); panel.classList.add("hidden"); panel.setAttribute("aria-hidden", "true"); }
      if (backdrop) { backdrop.classList.remove("is-open", "open", "is-closing"); backdrop.classList.add("hidden"); }
      drawerTimer = null;
      unlockScroll();
      syncDock(true);
    };

    if (immediate || !panel || panel.classList.contains("hidden") || isReduced()) done();
    else {
      panel.classList.add("is-closing");
      if (backdrop) backdrop.classList.add("hidden");
      syncDock(true);
      drawerTimer = setTimeout(done, 150);
    }
    if (!skipNav) { try { if (typeof syncMobileBottomNav === "function") syncMobileBottomNav(); } catch (_) {} }
  };

  const isDecorImg = (img) => {
    if (!img || img.getAttribute("aria-hidden") === "true") return true;
    if (img.closest(".theme-effect, [data-theme-effect], .holiday-decor, header, footer, #mobile-menu-panel, #webtt-santa-layer")) return true;
    const m = `${img.getAttribute("src") || ""} ${img.className || ""} ${img.id || ""} ${img.getAttribute("alt") || ""}`.toLowerCase();
    return DECOR_RE.test(m) || (img.complete && img.naturalWidth > 0 && img.naturalWidth < 120 && img.naturalHeight < 120);
  };

  const fitHeroImg = (img) => {
    if (img.complete && img.naturalWidth && img.naturalHeight) {
      img.setAttribute("data-webtt-fit", img.naturalWidth / img.naturalHeight >= 1.3 ? "cover" : "contain");
    }
  };

  const optimizeHomeAndImages = () => {
    const fHead = document.querySelector('[data-i18n*="featured.title"], [data-i18n*="featuredHeading"], #featured-heading') ||
      Array.from(document.querySelectorAll("main h2, main h3, section h2, section h3")).find((h) => FEATURED_RE.test((h.textContent || "").trim()));
    let heroSection = null;
    let found = false;

    if (fHead) {
      const heroCta = Array.from(document.querySelectorAll("main a, main button, section a, section button")).find((el) =>
        !el.closest("header, footer, nav, #mobile-menu-panel, #search-modal") && CTA_RE.test((el.textContent || "").trim()),
      );
      let fBlock = fHead.closest("section") || fHead.parentElement;

      if (heroCta) {
        const ancestors = new Set();
        let c = heroCta;
        while (c && c !== document.body) { ancestors.add(c); c = c.parentElement; }
        let lca = fHead;
        while (lca && lca !== document.body && !ancestors.has(lca)) lca = lca.parentElement;
        if (lca && lca !== document.body) {
          const direct = (node) => { let x = node; while (x && x.parentElement && x.parentElement !== lca) x = x.parentElement; return x && x.parentElement === lca ? x : null; };
          const hBlk = direct(heroCta);
          const fBlk2 = direct(fHead);
          if (hBlk && fBlk2 && hBlk !== fBlk2) {
            heroSection = hBlk;
            fBlock = fBlk2;
            lca.setAttribute("data-webtt-home-root", "1");
            hBlk.setAttribute("data-webtt-hero-section", "1");
            fBlk2.setAttribute("data-webtt-featured-section", "1");

            const kids = Array.from(lca.children);
            const hi = kids.indexOf(hBlk);
            const fi = kids.indexOf(fBlk2);
            for (let i = hi + 1; i < fi; i++) {
              const el = kids[i];
              if (!/SCRIPT|STYLE|CANVAS/.test(el.tagName) && !el.querySelector("img,svg,canvas,video,button,a,input") && !(el.textContent || "").trim()) {
                el.setAttribute("data-webtt-empty-gap", "1");
              }
            }

            let card = heroCta;
            while (card && card !== hBlk) {
              if (card.querySelector("h1,h2,h3") && Array.from(card.querySelectorAll("img")).some((im) => !isDecorImg(im))) break;
              card = card.parentElement;
            }
            const heroCard = card && card !== hBlk ? card : hBlk;
            heroCard.setAttribute("data-webtt-hero-card", "1");
            let pw = heroCard.parentElement;
            while (pw && pw !== hBlk) {
              pw.setAttribute("data-webtt-hero-wrap", "1");
              if (/absolute|fixed/.test(getComputedStyle(pw).position)) pw.setAttribute("data-webtt-abs", "1");
              pw = pw.parentElement;
            }

            let bodyEl = heroCta.parentElement;
            while (bodyEl && bodyEl !== heroCard && bodyEl !== hBlk) {
              if (bodyEl.querySelector("h1,h2,h3")) {
                if (!Array.from(bodyEl.querySelectorAll("img")).some((im) => !isDecorImg(im))) bodyEl.setAttribute("data-webtt-hero-body", "1");
                break;
              }
              bodyEl = bodyEl.parentElement;
            }

            hBlk.querySelectorAll("img").forEach((img) => {
              if (isDecorImg(img)) return;
              found = true;
              img.setAttribute("data-webtt-hero-img", "1");
              if (img.complete) fitHeroImg(img);
              else if (img.dataset.webttFitBound !== "1") {
                img.dataset.webttFitBound = "1";
                img.addEventListener("load", () => fitHeroImg(img), { once: true });
              }
              const wraps = [];
              let cur = img.parentElement;
              while (cur && cur !== heroCard && cur !== hBlk && !cur.querySelector("h1,h2,h3") && (cur.textContent || "").trim().length <= 24) {
                wraps.push(cur);
                cur = cur.parentElement;
              }
              if (wraps.length) {
                wraps[wraps.length - 1].setAttribute("data-webtt-hero-media", "1");
                for (let i = 0; i < wraps.length - 1; i++) wraps[i].setAttribute("data-webtt-hero-media-inner", "1");
              }
            });
          }
        }
      }

      if (fBlock) {
        fBlock.setAttribute("data-webtt-featured-section", "1");
        let p = fHead.parentElement;
        while (p && p !== fBlock) {
          const btns = p.querySelectorAll("button");
          if (btns.length >= 2 && !p.querySelector("img")) {
            p.setAttribute("data-webtt-featured-header", "1");
            if (btns[0].parentElement && btns[0].parentElement !== p) btns[0].parentElement.setAttribute("data-webtt-featured-controls", "1");
            break;
          }
          p = p.parentElement;
        }
        fBlock.querySelectorAll("img").forEach((img) => {
          if (isDecorImg(img)) return;
          let cd = img.parentElement;
          while (cd && cd !== fBlock) {
            const t = (cd.textContent || "").trim();
            if (t.length >= 12 && cd.querySelectorAll("img").length === 1 && (cd.tagName === "A" || cd.tagName === "ARTICLE" || t.includes("đ") || /thông số|specs|规格/i.test(t))) {
              cd.setAttribute("data-webtt-featured-card", "1");
              break;
            }
            cd = cd.parentElement;
          }
        });
      }

      const act = Array.from(document.querySelectorAll("main a, main button")).find((el) => ACTIONS_RE.test((el.textContent || "").trim()));
      if (act && act.parentElement && act.parentElement.querySelectorAll("a, button").length >= 2) {
        act.parentElement.setAttribute("data-webtt-home-actions", "1");
      }
    }

    document.querySelectorAll("img").forEach((img) => {
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
      if (!img.hasAttribute("loading") && !img.closest("header") && !(heroSection && heroSection.contains(img)) && !img.complete) {
        img.setAttribute("loading", "lazy");
      }
    });

    if (!found && !homeRetried) {
      homeRetried = true;
      setTimeout(optimizeHomeAndImages, 500);
    }
  };

  const guardSearchGhost = (e) => {
    if (performance.now() - lastSearchOpenedAt > 400) return;
    const modal = document.getElementById("search-modal");
    if (modal && !modal.classList.contains("hidden") && e.target === modal) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  };
  ["touchend", "pointerup", "mousedown", "click"].forEach((ev) => document.addEventListener(ev, guardSearchGhost, true));

  const detectRouteFromLink = (el) => {
    if (!el) return "";
    const hrefRaw = (el.getAttribute("href") || "").trim();
    if (/\.html(?:[?#]|$)/i.test(hrefRaw)) {
      try {
        const targetUrl = new URL(hrefRaw, location.href);
        if (targetUrl.pathname !== location.pathname) return "";
      } catch (_) {
        return "";
      }
    }
    const view = (el.getAttribute("data-mobile-view-link") || el.getAttribute("data-view") || el.dataset?.nav || "").toLowerCase();
    if (view === "home" || view === "phones" || view === "news") return view;
    const meta = `${hrefRaw} ${el.getAttribute("aria-label") || ""}`.toLowerCase();
    if (/(?:^|#)tin-?tuc|(?:^|#)news\b/.test(meta)) return "news";
    if (/(?:^|#)dien-?thoai|(?:^|#)phones?\b/.test(meta)) return "phones";
    if (/^#trang-?chu$|^#home$|^#$/.test(hrefRaw.toLowerCase())) return "home";
    return "";
  };

  document.addEventListener(
    "click",
    (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      if (target.closest("#search-close")) { e.preventDefault(); e.stopImmediatePropagation(); closeSearch(); return; }
      if (target === document.getElementById("search-modal") && performance.now() - lastSearchOpenedAt >= 400) { e.preventDefault(); e.stopImmediatePropagation(); closeSearch(); return; }

      if (target.closest("[data-webtt-route-btn='home']")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        navigateMobileRoute("home");
        return;
      }

      if (target.closest("#theme-toggle-btn, #drawer-theme-btn")) {
        const root = document.documentElement;
        root.classList.add("webtt-theme-switching");
        requestAnimationFrame(() => {
          stripThemeLabel(document.getElementById("drawer-theme-btn"));
          syncDock(true);
          requestAnimationFrame(() => root.classList.remove("webtt-theme-switching"));
        });
        return;
      }

      if (target.closest("[data-language-choice]")) {
        setTimeout(() => {
          syncDrawerMeta(document.getElementById("mobile-menu-panel"));
          upgradePhoneDock();
          applyMobileRoute(resolveHashRoute(), false);
          setLangOpen(false);
        }, 70);
        return;
      }

      if (target.closest("#mobile-menu-close, #mobile-menu-backdrop")) { e.preventDefault(); e.stopImmediatePropagation(); closeDrawer(); return; }
      if (target.closest("#mobile-account-toggle")) { closeDrawer(true, true); return; }
      if (target.closest("#drawer-search-btn")) { e.preventDefault(); e.stopImmediatePropagation(); openSearch(); return; }
      if (target.closest("#mobile-menu-toggle")) { e.preventDefault(); e.stopImmediatePropagation(); isOpen("mobile-menu-panel") ? closeDrawer() : openDrawer(); return; }
      if (target.closest("#search-toggle, #header-search-btn, [data-open-search]")) { e.preventDefault(); e.stopImmediatePropagation(); openSearch(); return; }

      const mobileDrawerLink = target.closest("#mobile-menu-panel [data-mobile-view-link], #mobile-menu-panel [data-mobile-page-link], #mobile-menu-panel a.mobile-menu-link");
      if (mobileDrawerLink) {
        const r = detectRouteFromLink(mobileDrawerLink);
        if (r && isAppUI()) {
          e.preventDefault();
          e.stopImmediatePropagation();
          navigateMobileRoute(r);
          return;
        }
        setTimeout(() => closeDrawer(), 50);
        return;
      }

      if (isAppUI()) {
        const navLink = target.closest('header a, main [data-webtt-home-actions="1"] a, main [data-webtt-home-actions="1"] button');
        if (navLink) {
          const r = detectRouteFromLink(navLink);
          if (r) {
            e.preventDefault();
            e.stopImmediatePropagation();
            navigateMobileRoute(r);
            return;
          }
        }
      }

      if (target.closest('[data-webtt-hero-section="1"], [data-webtt-featured-controls="1"]')) {
        setTimeout(optimizeHomeAndImages, 150);
      }

      const items = getDockItems();
      const clicked = items.find((el) => el === target || el.contains(target));
      if (!clicked) return;

      const homeBtn = findDockTab(items, "home");
      if (homeBtn && clicked === homeBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        navigateMobileRoute("home");
        return;
      }
      const phoneBtn = findDockTab(items, "phone");
      if (phoneBtn && clicked === phoneBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        navigateMobileRoute("phones");
        return;
      }
      const newsBtn = findDockTab(items, "news");
      if (newsBtn && clicked === newsBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        navigateMobileRoute("news");
        return;
      }
      const searchBtn = findDockTab(items, "search");
      if (searchBtn && clicked === searchBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        openSearch();
        const idx = items.indexOf(searchBtn);
        if (typeof window.setLiquidNavActive === "function" && idx >= 0) window.setLiquidNavActive(idx, { triggerAction: false });
        return;
      }
      const menuBtn = findDockTab(items, "menu");
      if (menuBtn && clicked === menuBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        isOpen("mobile-menu-panel") ? closeDrawer() : openDrawer();
        return;
      }
      scheduleDock();
    },
    true,
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isOpen("search-modal")) closeSearch();
      else if (isOpen("mobile-menu-panel")) closeDrawer();
    }
  });

  window.addEventListener("hashchange", () => {
    const r = resolveHashRoute();
    applyMobileRoute(r, isAppUI());
    if (r === "home") setTimeout(optimizeHomeAndImages, 100);
  });

  window.addEventListener("popstate", () => {
    applyMobileRoute(resolveHashRoute(), isAppUI());
  });

  let __webttLastW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - __webttLastW) < 4) return;
    __webttLastW = window.innerWidth;
    syncMode();
    applyMobileRoute(resolveHashRoute(), false);
    scheduleDock();
  });

  window.addEventListener("beforeinstallprompt", () => {
    setTimeout(() => { relocateInstallToBottom(); syncBottomInstallVisibility(); }, 80);
  });
  window.addEventListener("appinstalled", () => {
    syncMode();
    setTimeout(syncBottomInstallVisibility, 120);
  });

  const wrapNativeSwitchView = () => {
    if (typeof window.switchView === "function" && !window.switchView.__webttV8Wrapped) {
      origSwitchView = window.switchView;
      const wrapped = function (view, push) {
        const res = origSwitchView.apply(this, arguments);
        if (isAppUI() && (view === "home" || view === "phones" || view === "news")) {
          setTimeout(() => applyMobileRoute(view, true), 25);
        }
        return res;
      };
      wrapped.__webttV8Wrapped = true;
      window.switchView = wrapped;
    } else if (!origSwitchView && typeof switchView === "function") {
      origSwitchView = switchView;
    }
  };

  const boot = () => {
    if (bootDone) return;
    bootDone = true;
    syncMode();
    wrapNativeSwitchView();

    if (typeof MutationObserver === "function") {
      // Bao ve class html.is-app / html.is-web khong bi code cu ghi de
      new MutationObserver(() => {
        if (!modeGuard) syncMode();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

      installObserver = new MutationObserver(syncBottomInstallVisibility);
      const s = document.getElementById("search-modal");
      if (s) {
        let wasHidden = s.classList.contains("hidden");
        new MutationObserver(() => {
          const h = s.classList.contains("hidden");
          if (!h && wasHidden) lastSearchOpenedAt = performance.now();
          wasHidden = h;
          scheduleDock();
        }).observe(s, { attributes: true, attributeFilter: ["class", "aria-hidden"] });
      }
      const d = document.getElementById("mobile-menu-panel");
      if (d) new MutationObserver(scheduleDock).observe(d, { attributes: true, attributeFilter: ["class", "aria-hidden"] });
    }

    upgradePhoneDock();
    optimizeHomeAndImages();
    relocateInstallToBottom();
    applyMobileRoute(resolveHashRoute(), false);
    syncDock(true);

    if (typeof requestIdleCallback === "function") requestIdleCallback(buildDrawer, { timeout: 900 });
    else setTimeout(buildDrawer, 650);
    setTimeout(() => { relocateInstallToBottom(); applyMobileRoute(resolveHashRoute(), false); }, 700);
    setTimeout(dismissStuckSplash, 2200);
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
  window.addEventListener("load", () => {
    syncMode();
    wrapNativeSwitchView();
    upgradePhoneDock();
    optimizeHomeAndImages();
    relocateInstallToBottom();
    applyMobileRoute(resolveHashRoute(), false);
    scheduleDock();
  }, { once: true });
})();
// === WEB-TT UNIFIED MOBILE V8 JS END ===
