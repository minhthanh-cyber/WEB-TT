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
let selectedHuaweiSeries = "all";
let selectedSonySeries = "all";
let selectedGoogleSeries = "all";
let selectedOnePlusSeries = "all";
let selectedHonorSeries = "all";
let selectedRealmeSeries = "all";
let selectedSort = "featured";
let searchQuery = "";
const selectedVariantIndex = {};
const selectedColorIndex = {};
let currentView = "home";
let currentBlankTitle = "";
let currentDetailProductId = null;
let twPdReturnScrollY = 0;
let twPdReturnView = "phones";
let twPdScrollSpyHandler = null;
let twPdToastTimer = null;
let twPdProgrammaticScrollUntil = 0;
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
const HERO_AUTOPLAY_MS = 3000;

const TRANSLATIONS = {
  vi: {
    "brand.homeLabel": "Về trang chủ Thanh Wind",
    "site.title": "Thanh Wind - Danh mục Công nghệ",
    "site.description": "Tra cứu thông số kỹ thuật chi tiết, tin tức công nghệ và cập nhật giá tham khảo điện thoại tại thị trường Việt Nam.",
    "nav.mainLabel": "Điều hướng chính",
    "nav.home": "Trang chủ",
    "nav.phones": "Di động",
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
    "featured.gotoSlide": "Chuyển tới nhóm nổi bật {number}",
    "news.emptyUpdating": "Tin tức công nghệ đang được cập nhật.",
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
    "brands.rogphone": "ROG Phone",
    "brands.honor": "Honor",
    "brands.realme": "Realme",
  "brands.motorola": "Motorola",
  "brands.sony": "Sony",
  "brands.redmagic": "REDMAGIC",
  "brands.huawei": "Huawei",
    "price.updating": "đang cập nhật!",
    "product.noReviews": "Chưa có đánh giá xác thực",
    "product.priceSource": "Nguồn giá",
    "product.verifiedNote": "Ghi chú thực tế",
    "product.outOfStock": "Hết hàng",
    "brandPage.back": "← Tất cả model",
    "brandPage.allSeries": "Tất cả dòng máy",
    "brandPage.notFound": "Không tìm thấy thương hiệu.",
    "brandPage.pageTitle": "{brand} | Thanh Wind",
    "filters.new2026": "Mới ra mắt 2026",
    "filters.newest2026": "Mới nhất 2026",
    "hub.sectionLabel": "Sản phẩm nổi bật 2026",
    "hub.thumbStripLabel": "Chọn mẫu nổi bật 2026",
    "hub.quickHeading": "Mới ra mắt 2026",
    "hub.viewAll2026": "Xem tất cả model 2026",
    "hub.viewDetails": "Xem chi tiết",
    "hub.newBadge": "Mới {date}",
    "cookie.shortDesc": "Chúng tôi dùng cookie để ghi nhớ cài đặt và cải thiện trải nghiệm tra cứu.",
    "cookie.customize": "Tùy chỉnh",
    "pages.generic": "Thông tin",
    "theme.toggle": "Chuyển giao diện sáng hoặc tối",
    "theme.toDark": "Chuyển sang giao diện tối",
    "theme.toLight": "Chuyển sang giao diện sáng",
    "language.toggle": "Đổi ngôn ngữ",
    "language.label": "Ngôn ngữ",
    "language.menuLabel": "Chọn ngôn ngữ",
    "account.label": "Đăng nhập",
    "account.updating": "",
    "account.close": "Đóng",
    "lg.darkMode": "Chế độ tối",
    "lg.quickChipsTitle": "Gợi ý nhanh",
    "lg.aria.closePopup": "Đóng hộp thoại đang mở",
    "search.open": "Mở tìm kiếm",
    "search.close": "Đóng tìm kiếm",
    "search.clear": "Xóa từ khóa tìm kiếm",
    "search.title": "Tìm kiếm",
    "search.placeholder": "Tìm điện thoại, chip, tin tức...",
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
    "filters.honorSeriesGroup": "Lọc dòng Honor",
    "filters.honorSeriesAll": "Tất cả dòng máy",
    "filters.realmeSeriesGroup": "Lọc dòng Realme",
    "filters.realmeSeriesAll": "Tất cả",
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
    "specs.updating": "đang cập nhật!",
    "variant.official_vn": "Chính hãng",
    "tgdd.group.config": "Cấu hình & Bộ nhớ",
    "tgdd.group.cameraDisplay": "Camera & Màn hình",
    "tgdd.group.battery": "Pin & Sạc",
    "tgdd.group.features": "Tiện ích",
    "tgdd.group.connectivity": "Kết nối",
    "tgdd.group.design": "Thiết kế & Chất liệu",
    "tgdd.groupUpdating": "Đang cập nhật thông số chi tiết",
    "tgdd.field.os": "Hệ điều hành",
    "tgdd.field.chipset": "Chip xử lý (CPU)",
    "tgdd.field.cpu": "Tốc độ CPU",
    "tgdd.field.gpu": "Chip đồ họa (GPU)",
    "tgdd.field.ram": "RAM",
    "tgdd.field.storage": "Dung lượng lưu trữ",
    "tgdd.field.availableStorage": "Dung lượng còn lại (khả dụng)",
    "tgdd.field.externalMemory": "Thẻ nhớ ngoài",
    "tgdd.field.screenSize": "Màn hình rộng",
    "tgdd.field.displayTech": "Công nghệ màn hình",
    "tgdd.field.resolution": "Độ phân giải",
    "tgdd.field.glassProtection": "Mặt kính cảm ứng",
    "tgdd.field.rearCamera": "Camera sau",
    "tgdd.field.rearVideo": "Quay phim sau",
    "tgdd.field.frontCamera": "Camera trước",
    "tgdd.field.frontVideo": "Quay phim trước",
    "tgdd.field.capacity": "Dung lượng pin",
    "tgdd.field.chargingPort": "Cổng sạc",
    "tgdd.field.chargingTech": "Công nghệ sạc",
    "tgdd.field.sensors": "Các loại cảm biến",
    "tgdd.field.security": "Bảo mật nâng cao",
    "tgdd.field.waterDust": "Kháng nước, bụi",
    "tgdd.field.audio": "Âm thanh",
    "tgdd.field.special": "Tính năng đặc biệt",
    "tgdd.field.network": "Mạng di động",
    "tgdd.field.sim": "SIM",
    "tgdd.field.wifi": "Wi-Fi",
    "tgdd.field.bluetooth": "Bluetooth",
    "tgdd.field.gps": "GPS",
    "tgdd.field.other": "Kết nối khác",
    "tgdd.field.dimensions": "Kích thước",
    "tgdd.field.weight": "Khối lượng",
    "tgdd.field.materials": "Chất liệu",
    "tgdd.field.releaseDate": "Thời điểm ra mắt",
    "tgdd.field.variantNote": "Phiên bản",
    "variant.cn_domestic": "Nội địa",
    "variant.global_imported": "Xách tay",
    "specs.group.performance": "Cấu hình & Bộ nhớ",
    "specs.group.display": "Màn hình",
    "specs.group.camera": "Camera",
    "specs.group.battery": "Pin & Sạc",
    "specs.group.connectivity": "Kết nối & SIM",
    "specs.group.features": "Tiện ích & Độ bền",
    "specs.group.design": "Thiết kế & Phiên bản",
    "specs.field.os": "Hệ điều hành & giao diện",
    "specs.field.updatePolicy": "Chính sách cập nhật OS",
    "specs.field.chipset": "Chipset & tiến trình",
    "specs.field.cpu": "CPU (số nhân & xung nhịp)",
    "specs.field.gpu": "Chip đồ họa (GPU)",
    "specs.field.ram": "RAM",
    "specs.field.storage": "Bộ nhớ trong (ROM)",
    "specs.field.availableStorage": "Bộ nhớ khả dụng",
    "specs.field.externalMemory": "Khe thẻ nhớ ngoài",
    "specs.field.size": "Kích thước & tỉ lệ",
    "specs.field.technology": "Công nghệ tấm nền",
    "specs.field.resolution": "Độ phân giải",
    "specs.field.refreshRate": "Tần số quét",
    "specs.field.brightness": "Độ sáng",
    "specs.field.colorAndDimming": "Gam màu & giảm nháy PWM",
    "specs.field.protection": "Mặt kính bảo vệ",
    "specs.field.rear": "Camera sau",
    "specs.field.rearFeatures": "Tính năng chụp sau & đèn flash",
    "specs.field.rearVideo": "Quay video sau",
    "specs.field.front": "Camera trước",
    "specs.field.frontVideoAndFeatures": "Quay video trước & tính năng selfie",
    "specs.field.capacity": "Dung lượng & loại pin",
    "specs.field.wiredCharging": "Sạc nhanh có dây",
    "specs.field.wirelessCharging": "Sạc không dây",
    "specs.field.reverseCharging": "Sạc ngược",
    "specs.field.port": "Cổng sạc & kết nối",
    "specs.field.network": "Mạng di động",
    "specs.field.sim": "SIM",
    "specs.field.wifi": "Wi-Fi",
    "specs.field.bluetooth": "Bluetooth",
    "specs.field.gps": "Hệ thống định vị (GPS)",
    "specs.field.other": "NFC / IR / Jack 3.5mm / Khác",
    "specs.field.security": "Bảo mật sinh trắc học",
    "specs.field.sensors": "Cảm biến",
    "specs.field.waterDustRating": "Kháng nước & bụi",
    "specs.field.audio": "Âm thanh & loa",
    "specs.field.specialFeatures": "Tính năng đặc biệt",
    "specs.field.dimensions": "Kích thước (D × R × C)",
    "specs.field.weight": "Trọng lượng",
    "specs.field.materials": "Chất liệu khung & mặt lưng",
    "specs.field.colors": "Tùy chọn màu sắc",
    "specs.field.variantNote": "Phiên bản thị trường",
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
    "footer.copyright": "© 2022 - 2026 Thanh Wind. Đã đăng ký bản quyền.",
    "footer.privacy": "CHÍNH SÁCH BẢO MẬT",
    "footer.terms": "ĐIỀU KHOẢN SỬ DỤNG",
    "footer.cookies": "CHÍNH SÁCH COOKIE",
    "footer.cookieSettings": "TÙY CHỌN COOKIE",
    "footer.backToTop": "Cuộn lên đầu trang",
    "cookie.title": "Chính sách & trải nghiệm Thanh Wind",
    "cookie.desc": "Website sử dụng thiết lập và cookie nhằm ghi nhớ lựa chọn của bạn, đảm bảo hoạt động ổn định và hỗ trợ trải nghiệm tra cứu công nghệ tốt hơn.",
    "cookie.listTitle": "Danh sách Cookies",
    "cookie.note": "Việc từ chối một số loại cookie có thể ảnh hưởng đến một số chức năng trên website.",
    "cookie.prefLabel": "Ghi nhớ cài đặt và tùy chọn cá nhân",
    "cookie.analyticsLabel": "Nâng cao chất lượng dịch vụ và phân tích lượt truy cập",
    "cookie.marketingLabel": "Gợi ý thông tin sản phẩm và công nghệ phù hợp với bạn",
    "cookie.learnMorePrefix": "Tìm hiểu thêm tại",
    "cookie.learnMoreLink": "Chính sách thu thập và xử lý dữ liệu cá nhân.",
    "cookie.reject": "Từ chối",
    "cookie.acceptAll": "Đồng ý tất cả",
    "cookie.close": "Đóng",
  },
  en: {
    "brand.homeLabel": "Go to Thanh Wind home",
    "site.title": "Thanh Wind - Technology Catalog",
    "site.description": "Explore detailed smartphone specifications, tech news, and updated reference prices in Vietnam.",
    "nav.mainLabel": "Main navigation",
    "nav.home": "Home",
    "nav.phones": "Mobile",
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
    "featured.gotoSlide": "Go to featured slide {number}",
    "news.emptyUpdating": "Tech news is being updated.",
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
    "brands.rogphone": "ROG Phone",
    "brands.honor": "Honor",
    "brands.realme": "Realme",
  "brands.motorola": "Motorola",
  "brands.sony": "Sony",
  "brands.redmagic": "REDMAGIC",
  "brands.huawei": "Huawei",
    "price.updating": "Price updating!",
    "product.noReviews": "No verified reviews yet",
    "product.priceSource": "Price source",
    "product.verifiedNote": "Verified note",
    "product.outOfStock": "Out of stock",
    "brandPage.back": "← All models",
    "brandPage.allSeries": "All series",
    "brandPage.notFound": "Brand not found.",
    "brandPage.pageTitle": "{brand} | Thanh Wind",
    "filters.new2026": "New in 2026",
    "filters.newest2026": "Newest 2026",
    "hub.sectionLabel": "Featured 2026 Smartphones",
    "hub.thumbStripLabel": "Select featured 2026 model",
    "hub.quickHeading": "New in 2026",
    "hub.viewAll2026": "View all 2026 models",
    "hub.viewDetails": "View details",
    "hub.newBadge": "New {date}",
    "cookie.shortDesc": "We use cookies to remember your preferences and improve browsing.",
    "cookie.customize": "Customize",
    "pages.generic": "Information",
    "theme.toggle": "Toggle light or dark mode",
    "theme.toDark": "Switch to dark mode",
    "theme.toLight": "Switch to light mode",
    "language.toggle": "Change language",
    "language.label": "Language",
    "language.menuLabel": "Choose a language",
    "account.label": "Sign in",
    "account.updating": "Account features are being updated.",
    "account.close": "Close",
    "lg.darkMode": "Dark Mode",
    "lg.quickChipsTitle": "Quick suggestions",
    "lg.aria.closePopup": "Close active popup",
    "search.open": "Open search",
    "search.close": "Close search",
    "search.clear": "Clear search",
    "search.title": "Search",
    "search.placeholder": "Search phones, chips, news...",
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
    "filters.honorSeriesGroup": "Filter Honor series",
    "filters.honorSeriesAll": "All series",
    "filters.realmeSeriesGroup": "Filter Realme series",
    "filters.realmeSeriesAll": "All",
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
    "specs.updating": "Updating!",
    "variant.official_vn": "Official VN",
    "tgdd.group.config": "Performance & Memory",
    "tgdd.group.cameraDisplay": "Camera & Display",
    "tgdd.group.battery": "Battery & Charging",
    "tgdd.group.features": "Utilities",
    "tgdd.group.connectivity": "Connectivity",
    "tgdd.group.design": "Design & Materials",
    "tgdd.groupUpdating": "Detailed specifications are updating",
    "tgdd.field.os": "Operating System",
    "tgdd.field.chipset": "Chipset",
    "tgdd.field.cpu": "CPU Speed & Cores",
    "tgdd.field.gpu": "GPU",
    "tgdd.field.ram": "RAM",
    "tgdd.field.storage": "Internal Storage",
    "tgdd.field.availableStorage": "Available Storage",
    "tgdd.field.externalMemory": "External Memory",
    "tgdd.field.screenSize": "Screen Size",
    "tgdd.field.displayTech": "Display Technology",
    "tgdd.field.resolution": "Resolution",
    "tgdd.field.glassProtection": "Glass Protection",
    "tgdd.field.rearCamera": "Rear Camera",
    "tgdd.field.rearVideo": "Rear Video",
    "tgdd.field.frontCamera": "Front Camera",
    "tgdd.field.frontVideo": "Front Video",
    "tgdd.field.capacity": "Battery Capacity",
    "tgdd.field.chargingPort": "Charging Port",
    "tgdd.field.chargingTech": "Charging Technology",
    "tgdd.field.sensors": "Sensors",
    "tgdd.field.security": "Security",
    "tgdd.field.waterDust": "Water & Dust Resistance",
    "tgdd.field.audio": "Audio",
    "tgdd.field.special": "Special Features",
    "tgdd.field.network": "Mobile Network",
    "tgdd.field.sim": "SIM",
    "tgdd.field.wifi": "Wi-Fi",
    "tgdd.field.bluetooth": "Bluetooth",
    "tgdd.field.gps": "GPS",
    "tgdd.field.other": "Other Connectivity",
    "tgdd.field.dimensions": "Dimensions",
    "tgdd.field.weight": "Weight",
    "tgdd.field.materials": "Materials",
    "tgdd.field.releaseDate": "Release Date",
    "tgdd.field.variantNote": "Variant",
    "variant.cn_domestic": "China Edition",
    "variant.global_imported": "Imported",
    "specs.group.performance": "Performance & Memory",
    "specs.group.display": "Display",
    "specs.group.camera": "Camera",
    "specs.group.battery": "Battery & Charging",
    "specs.group.connectivity": "Connectivity & SIM",
    "specs.group.features": "Features & Durability",
    "specs.group.design": "Design & Variant",
    "specs.field.os": "OS & Interface",
    "specs.field.updatePolicy": "OS Update Policy",
    "specs.field.chipset": "Chipset & Process",
    "specs.field.cpu": "CPU Cores & Clocks",
    "specs.field.gpu": "Graphics (GPU)",
    "specs.field.ram": "RAM",
    "specs.field.storage": "Internal Storage",
    "specs.field.availableStorage": "Available Storage",
    "specs.field.externalMemory": "External Memory Card",
    "specs.field.size": "Size & Aspect Ratio",
    "specs.field.technology": "Panel Technology",
    "specs.field.resolution": "Resolution",
    "specs.field.refreshRate": "Refresh Rate",
    "specs.field.brightness": "Brightness",
    "specs.field.colorAndDimming": "Color Gamut & PWM Dimming",
    "specs.field.protection": "Glass Protection",
    "specs.field.rear": "Rear Camera",
    "specs.field.rearFeatures": "Rear Features & Flash",
    "specs.field.rearVideo": "Rear Video",
    "specs.field.front": "Front Camera",
    "specs.field.frontVideoAndFeatures": "Front Video & Selfie Features",
    "specs.field.capacity": "Battery Capacity & Type",
    "specs.field.wiredCharging": "Wired Charging",
    "specs.field.wirelessCharging": "Wireless Charging",
    "specs.field.reverseCharging": "Reverse Charging",
    "specs.field.port": "Charging Port",
    "specs.field.network": "Mobile Network",
    "specs.field.sim": "SIM",
    "specs.field.wifi": "Wi-Fi",
    "specs.field.bluetooth": "Bluetooth",
    "specs.field.gps": "Positioning (GPS)",
    "specs.field.other": "NFC / IR / 3.5mm Jack / Other",
    "specs.field.security": "Biometric Security",
    "specs.field.sensors": "Sensors",
    "specs.field.waterDustRating": "Water & Dust Resistance",
    "specs.field.audio": "Audio & Speakers",
    "specs.field.specialFeatures": "Special Features",
    "specs.field.dimensions": "Dimensions (H × W × D)",
    "specs.field.weight": "Weight",
    "specs.field.materials": "Materials & Build",
    "specs.field.colors": "Color Options",
    "specs.field.variantNote": "Market Variant",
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
    "footer.copyright": "© 2022 - 2026 Thanh Wind. All rights reserved.",
    "footer.privacy": "PRIVACY POLICY",
    "footer.terms": "TERMS OF USE",
    "footer.cookies": "COOKIE POLICY",
    "footer.cookieSettings": "COOKIE PREFERENCES",
    "footer.backToTop": "Back to top",
    "cookie.title": "Cookies & Thanh Wind Experience",
    "cookie.desc": "This website uses settings and cookies to remember your preferences, keep things running smoothly, and enhance your tech browsing experience.",
    "cookie.listTitle": "Cookie List",
    "cookie.note": "Declining certain cookies may affect some features on this website.",
    "cookie.prefLabel": "Remember personal settings and preferences",
    "cookie.analyticsLabel": "Improve service quality and analyze site traffic",
    "cookie.marketingLabel": "Suggest products and tech updates tailored to you",
    "cookie.learnMorePrefix": "Learn more in our",
    "cookie.learnMoreLink": "Personal Data Collection and Processing Policy.",
    "cookie.reject": "Decline",
    "cookie.acceptAll": "Accept all",
    "cookie.close": "Close",
  },
  zh: {
    "brand.homeLabel": "返回 Thanh Wind 首页",
    "site.title": "Thanh Wind - 科技产品目录",
    "site.description": "查询智能手机详细参数、科技资讯以及越南市场参考价格。",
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
    "featured.gotoSlide": "跳转到精选第 {number} 页",
    "news.emptyUpdating": "科技资讯正在更新中。",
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
    "brands.rogphone": "ROG Phone",
    "brands.honor": "HONOR / 荣耀",
    "brands.realme": "Realme",
  "brands.motorola": "摩托罗拉",
  "brands.sony": "索尼",
  "brands.redmagic": "红魔 REDMAGIC",
  "brands.huawei": "华为 Huawei",
    "price.updating": "价格更新中！",
    "product.noReviews": "暂无已验证评价",
    "product.priceSource": "价格来源",
    "product.verifiedNote": "实测说明",
    "product.outOfStock": "暂时缺货",
    "brandPage.back": "← 全部机型",
    "brandPage.allSeries": "全部系列",
    "brandPage.notFound": "未找到该品牌。",
    "brandPage.pageTitle": "{brand} | Thanh Wind",
    "filters.new2026": "2026 新款",
    "filters.newest2026": "2026 最新",
    "hub.sectionLabel": "2026 精选新机",
    "hub.thumbStripLabel": "选择 2026 精选机型",
    "hub.quickHeading": "2026 新款",
    "hub.viewAll2026": "查看全部 2026 机型",
    "hub.viewDetails": "查看详情",
    "hub.newBadge": "新品 {date}",
    "cookie.shortDesc": "我们使用 Cookie 记住您的设置并提升浏览体验。",
    "cookie.customize": "自定义",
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
    "lg.darkMode": "深色模式",
    "lg.quickChipsTitle": "热门搜索",
    "lg.aria.closePopup": "关闭当前弹窗",
    "search.open": "打开搜索",
    "search.close": "关闭搜索",
    "search.clear": "清除搜索内容",
    "search.title": "搜索",
    "search.placeholder": "搜索手机、芯片、资讯...",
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
    "filters.honorSeriesGroup": "筛选荣耀系列",
    "filters.honorSeriesAll": "全部系列",
    "filters.realmeSeriesGroup": "筛选 Realme 系列",
    "filters.realmeSeriesAll": "全部",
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
    "specs.updating": "更新中！",
    "variant.official_vn": "越南官方版",
    "tgdd.group.config": "性能与存储",
    "tgdd.group.cameraDisplay": "影像与屏幕",
    "tgdd.group.battery": "电池与充电",
    "tgdd.group.features": "实用功能",
    "tgdd.group.connectivity": "连接与网络",
    "tgdd.group.design": "设计与材质",
    "tgdd.groupUpdating": "详细参数更新中",
    "tgdd.field.os": "操作系统",
    "tgdd.field.chipset": "处理器芯片",
    "tgdd.field.cpu": "CPU 核心与主频",
    "tgdd.field.gpu": "图形处理器 (GPU)",
    "tgdd.field.ram": "运行内存 (RAM)",
    "tgdd.field.storage": "机身存储",
    "tgdd.field.availableStorage": "可用存储空间",
    "tgdd.field.externalMemory": "扩展存储卡",
    "tgdd.field.screenSize": "屏幕尺寸",
    "tgdd.field.displayTech": "屏幕技术",
    "tgdd.field.resolution": "屏幕分辨率",
    "tgdd.field.glassProtection": "屏幕玻璃",
    "tgdd.field.rearCamera": "后置摄像头",
    "tgdd.field.rearVideo": "后置视频录制",
    "tgdd.field.frontCamera": "前置摄像头",
    "tgdd.field.frontVideo": "前置视频录制",
    "tgdd.field.capacity": "电池容量",
    "tgdd.field.chargingPort": "充电接口",
    "tgdd.field.chargingTech": "充电技术",
    "tgdd.field.sensors": "传感器",
    "tgdd.field.security": "生物识别安全",
    "tgdd.field.waterDust": "防尘防水",
    "tgdd.field.audio": "音频与扬声器",
    "tgdd.field.special": "特色功能",
    "tgdd.field.network": "移动网络",
    "tgdd.field.sim": "SIM 卡",
    "tgdd.field.wifi": "Wi-Fi",
    "tgdd.field.bluetooth": "蓝牙",
    "tgdd.field.gps": "定位导航 (GPS)",
    "tgdd.field.other": "其他连接",
    "tgdd.field.dimensions": "机身尺寸",
    "tgdd.field.weight": "机身重量",
    "tgdd.field.materials": "机身材质",
    "tgdd.field.releaseDate": "发布时间",
    "tgdd.field.variantNote": "版本类型",
    "variant.cn_domestic": "国行版",
    "variant.global_imported": "海外版",
    "specs.group.performance": "性能与存储",
    "specs.group.display": "屏幕",
    "specs.group.camera": "影像系统",
    "specs.group.battery": "电池与充电",
    "specs.group.connectivity": "连接与 SIM 卡",
    "specs.group.features": "功能与防护",
    "specs.group.design": "设计与版本",
    "specs.field.os": "操作系统与界面",
    "specs.field.updatePolicy": "系统更新策略",
    "specs.field.chipset": "芯片与工艺",
    "specs.field.cpu": "CPU 核心与主频",
    "specs.field.gpu": "图形处理器 (GPU)",
    "specs.field.ram": "运行内存 (RAM)",
    "specs.field.storage": "机身存储 (ROM)",
    "specs.field.availableStorage": "可用存储空间",
    "specs.field.externalMemory": "扩展存储卡",
    "specs.field.size": "尺寸与比例",
    "specs.field.technology": "面板技术",
    "specs.field.resolution": "分辨率",
    "specs.field.refreshRate": "刷新率",
    "specs.field.brightness": "亮度",
    "specs.field.colorAndDimming": "色域与 PWM 调光",
    "specs.field.protection": "屏幕保护玻璃",
    "specs.field.rear": "后置摄像头",
    "specs.field.rearFeatures": "后置拍照功能与闪光灯",
    "specs.field.rearVideo": "后置视频录制",
    "specs.field.front": "前置摄像头",
    "specs.field.frontVideoAndFeatures": "前置视频与自拍功能",
    "specs.field.capacity": "电池容量与类型",
    "specs.field.wiredCharging": "有线快充",
    "specs.field.wirelessCharging": "无线充电",
    "specs.field.reverseCharging": "反向充电",
    "specs.field.port": "充电与数据接口",
    "specs.field.network": "移动网络",
    "specs.field.sim": "SIM 卡",
    "specs.field.wifi": "Wi-Fi",
    "specs.field.bluetooth": "蓝牙",
    "specs.field.gps": "定位导航 (GPS)",
    "specs.field.other": "NFC / 红外 / 3.5mm 耳机孔 / 其他",
    "specs.field.security": "生物识别安全",
    "specs.field.sensors": "传感器",
    "specs.field.waterDustRating": "防尘防水等级",
    "specs.field.audio": "音频与扬声器",
    "specs.field.specialFeatures": "特色功能",
    "specs.field.dimensions": "机身尺寸（长 × 宽 × 厚）",
    "specs.field.weight": "机身重量",
    "specs.field.materials": "机身材质",
    "specs.field.colors": "可选颜色",
    "specs.field.variantNote": "市场版本说明",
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
    "footer.copyright": "© 2022 - 2026 Thanh Wind。保留所有权利。",
    "footer.privacy": "隐私政策",
    "footer.terms": "使用条款",
    "footer.cookies": "网站数据使用政策",
    "footer.cookieSettings": "COOKIE 偏好设置",
    "footer.backToTop": "返回顶部",
    "cookie.title": "Cookie 与 Thanh Wind 体验",
    "cookie.desc": "本网站使用设置与 Cookie 以记住您的偏好、确保稳定运行，并提供更优质的科技产品浏览体验。",
    "cookie.listTitle": "Cookie 列表",
    "cookie.note": "拒绝部分 Cookie 可能会影响网站的某些功能。",
    "cookie.prefLabel": "记住个人设置与偏好选项",
    "cookie.analyticsLabel": "提升服务质量并分析网站访问数据",
    "cookie.marketingLabel": "为您推荐适合的产品与科技资讯",
    "cookie.learnMorePrefix": "详情请参阅",
    "cookie.learnMoreLink": "个人数据收集与处理政策。",
    "cookie.reject": "拒绝",
    "cookie.acceptAll": "全部同意",
    "cookie.close": "关闭",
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
    "id": "galaxy-s27-ultra-nang-cap-cong-nghe-sac-nhanh",
    "isLatest": true,
    "thumbnail": "assets/images/news/tin tức 13/cau-hinh-galaxy-s27-ultra-2.jpg",
    "introImage": "cover",
    "date": "26/12/2026",
    "source": "Nguồn: SamCenter",
    "sourceUrl": "https://samcenter.vn/tin-tuc/bai-viet/galaxy-s27-ultra-nang-cap-cong-nghe-sac-nhanh",
    "category": {
      "vi": "Samsung / Android",
      "en": "Samsung / Android",
      "zh": "Samsung / Android"
    },
    "title": {
      "vi": "Samsung có thể nâng cấp sạc nhanh trên Galaxy S27 Ultra sau nhiều thế hệ?",
      "en": "Could Samsung Upgrade Fast Charging on Galaxy S27 Ultra After Several Generations?",
      "zh": "三星是否会在 Galaxy S27 Ultra 上进一步升级快充技术？"
    },
    "summary": {
      "vi": "Thông tin chứng nhận CB cho thấy Galaxy S27 Ultra (mã SM-S958) có thể tiếp tục dùng sạc nhanh có dây 60W (20V/3A) cùng pin dự kiến 5.700 mAh, tập trung tối ưu đường cong sạc và kiểm soát nhiệt.",
      "en": "CB certification leaks suggest Galaxy S27 Ultra (SM-S958) may retain 60W wired charging (20V/3A) alongside a rumored 5,700 mAh battery, optimizing charging curves and thermals.",
      "zh": "CB 认证信息显示 Galaxy S27 Ultra（型号 SM-S958）或继续采用 60W 有线快充（20V/3A）并配备预计 5,700 mAh 电池，重点优化充电曲线与温控。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 13/cau-hinh-galaxy-s27-ultra-2.jpg",
      "screen": "assets/images/news/tin tức 13/galaxy-s27-pro-va-s27-ultra-ro-ri-camera.jpg",
      "battery": "assets/images/news/tin tức 13/q90_1183802_ddeddd0e044976490336a7662.jpeg"
    },
    "captions": {
      "cover": "Hình ảnh concept minh họa thiết kế Galaxy S27 Ultra kèm bút S Pen trước thời điểm ra mắt.",
      "screen": "Mức pin và tốc độ sạc thực tế phụ thuộc vào đường cong sạc, kiểm soát nhiệt và tối ưu phần mềm.",
      "battery": "Galaxy S27 Ultra được kỳ vọng sở hữu viên pin 5.700 mAh lớn hơn khoảng 14% so với thế hệ tiền nhiệm."
    },
    "content": {
      "vi": {
        "intro": "Những thông tin rò rỉ mới nhất cho thấy Samsung Galaxy S27 Ultra có khả năng tiếp tục sử dụng công nghệ sạc nhanh có dây 60W tương tự Galaxy S26 Ultra. Tuy nhiên, hãng được kỳ vọng sẽ cải thiện khả năng quản lý năng lượng, kiểm soát nhiệt và tối ưu tốc độ sạc thực tế cùng viên pin dự kiến lớn hơn.",
        "noteBox": "Lưu ý: Tính đến ngày 26/12/2026, Samsung chưa công bố thông số sạc chính thức của Galaxy S27 Ultra. Toàn bộ thông tin dưới đây được tổng hợp từ tài liệu chứng nhận và các nguồn tin công nghệ trước thời điểm ra mắt.",
        "sections": [
          {
            "heading": "1. Galaxy S27 Ultra lộ thông tin công nghệ sạc nhanh 60W",
            "paragraphs": [
              "Theo thông tin được Gizmochina và GSMArena đăng tải, một thiết bị Samsung thuộc nhóm mã model SM-S958 — được cho là Galaxy S27 Ultra — đã xuất hiện trong tài liệu chứng nhận CB do UL Solutions (Demko) cấp ngày 17/11/2026.",
              "Tài liệu ghi nhận điện áp đầu vào 20V và cường độ dòng điện 3A, tương ứng công suất định mức 60W. Đây cũng là mức công suất sạc có dây tối đa trên Galaxy S26 Ultra, phần nào làm giảm kỳ vọng về khả năng Samsung nâng lên 80W như một số đồn đoán trước đó.",
              "Tuy vậy, việc duy trì công suất đỉnh 60W không đồng nghĩa Galaxy S27 Ultra thiếu cải tiến. Samsung vẫn có thể điều chỉnh thuật toán quản lý pin, kiểm soát nhiệt độ và kéo dài thời gian duy trì công suất cao trong mỗi chu kỳ sạc."
            ]
          },
          {
            "heading": "2. Công nghệ sạc nhanh trên dòng Galaxy Ultra đã thay đổi thế nào?",
            "paragraphs": [
              "Samsung từng duy trì công suất sạc nhanh 45W qua nhiều thế hệ Galaxy Ultra liên tiếp trước khi nâng lên 60W trên Galaxy S26 Ultra:"
            ],
            "table": {
              "headers": [
                "Thế hệ Galaxy Ultra",
                "Dung lượng pin điển hình",
                "Sạc nhanh có dây"
              ],
              "rows": [
                [
                  "Galaxy S21 Ultra",
                  "5.000 mAh",
                  "25W"
                ],
                [
                  "Galaxy S22 Ultra",
                  "5.000 mAh",
                  "45W"
                ],
                [
                  "Galaxy S23 Ultra",
                  "5.000 mAh",
                  "45W"
                ],
                [
                  "Galaxy S24 Ultra",
                  "5.000 mAh",
                  "45W"
                ],
                [
                  "Galaxy S25 Ultra",
                  "5.000 mAh",
                  "45W"
                ],
                [
                  "Galaxy S26 Ultra",
                  "5.000 mAh",
                  "60W"
                ],
                [
                  "Galaxy S27 Ultra",
                  "5.700 mAh (rò rỉ)",
                  "60W (theo chứng nhận được đưa tin)"
                ]
              ]
            }
          },
          {
            "heading": "3. Galaxy S27 Ultra có thể sạc nhanh hơn dù giữ nguyên 60W?",
            "paragraphs": [
              "Công suất sạc tối đa không phải yếu tố duy nhất quyết định thời gian nạp đầy pin. Nếu Samsung kéo dài thời gian duy trì công suất cao trong giới hạn an toàn, thời gian sạc thực tế vẫn có thể rút ngắn đáng kể.",
              "Theo SamMobile, một nguồn tin rò rỉ cho rằng Galaxy S27 Ultra có thể sạc đầy nhanh hơn khoảng 2–3% so với Galaxy S26 Ultra nhờ tối ưu đường cong sạc (chưa được kiểm chứng độc lập). Bên cạnh đó, cải thiện hệ thống quản lý nhiệt sẽ giúp máy giữ công suất sạc ổn định hơn khi pin nóng lên."
            ],
            "image": "screen"
          },
          {
            "heading": "4. Viên pin 5.700 mAh có ảnh hưởng đến tốc độ sạc?",
            "paragraphs": [
              "Theo các thông tin chứng nhận được truyền thông công nghệ đăng tải, viên pin trên Galaxy S27 Ultra có dung lượng định mức 5.534 mAh, tương ứng dung lượng điển hình dự kiến khoảng 5.700 mAh — tăng khoảng 14% so với viên pin 5.000 mAh trên Galaxy S26 Ultra.",
              "Về nguyên tắc, pin lớn hơn có thể khiến thời gian sạc kéo dài hơn nếu giữ nguyên công suất đỉnh, nhưng kết quả thực tế còn phụ thuộc vào điện áp pin, hiệu suất chuyển đổi năng lượng và thuật toán quản lý sạc.",
              "Để tham chiếu, trong các bài kiểm thử độc lập, Galaxy S26 Ultra mất khoảng 45 phút (GSMArena) hoặc 54 phút (Digital Trends) để sạc đầy tùy điều kiện và phụ kiện. Hiện chưa đủ dữ liệu để xác minh thời gian sạc 0–100% của Galaxy S27 Ultra."
            ],
            "image": "battery"
          },
          {
            "heading": "5. Vì sao Samsung chưa chạy đua sạc nhanh 100W?",
            "paragraphs": [
              "Xét về kỹ thuật, Samsung luôn lựa chọn lộ trình nâng cấp thận trọng nhằm cân bằng nhiều yếu tố (đây là phân tích kỹ thuật chung, không phải tuyên bố chính thức riêng cho Galaxy S27 Ultra):"
            ],
            "bullets": [
              "Khả năng kiểm soát nhiệt: Hạn chế nhiệt lượng phát sinh trong suốt quá trình nạp năng lượng.",
              "Tuổi thọ pin: Kiểm soát điều kiện sạc nhằm hạn chế tốc độ lão hóa pin về lâu dài.",
              "Khả năng tương thích: Hoạt động ổn định với nhiều bộ sạc và dây cáp chuẩn phổ biến.",
              "Thiết kế phần cứng: Cân đối không gian bên trong cho pin, tản nhiệt và các linh kiện khác.",
              "Hiệu quả sử dụng thực tế: Tối ưu thời gian bổ sung năng lượng thay vì chỉ chạy theo con số đỉnh."
            ]
          },
          {
            "heading": "6. Sạc không dây và tính thực tiễn của sạc 60W",
            "paragraphs": [
              "Galaxy S26 Ultra đã hỗ trợ sạc không dây tối đa 25W. Đối với Galaxy S27 Ultra, tin đồn về việc tích hợp nam châm cho hệ sinh thái phụ kiện sạc không dây đang thu hút nhiều sự chú ý. Tuy nhiên, tài liệu chứng nhận CB tháng 11/2026 không đề cập đến công suất sạc không dây, nên chưa thể khẳng định Samsung giữ nguyên 25W hay nâng cấp.",
              "Trong sử dụng hằng ngày, sạc nhanh 60W kết hợp viên pin dự kiến 5.700 mAh vẫn đáp ứng tốt nhu cầu của nhân viên văn phòng, người hay di chuyển, game thủ lẫn người sáng tạo nội dung nhờ giảm tần suất phải cắm sạc."
            ]
          },
          {
            "heading": "7. Câu hỏi thường gặp về sạc Galaxy S27 Ultra",
            "bullets": [
              "Galaxy S27 Ultra có hỗ trợ sạc nhanh 80W không? Thông tin chứng nhận mới nhất nghiêng về khả năng giữ mức 60W; chưa có xác nhận chính thức về 80W.",
              "Galaxy S27 Ultra có sạc nhanh hơn Galaxy S26 Ultra không? Một số nguồn tin dự đoán máy có thể tối ưu thuật toán sạc để rút ngắn thời gian đầy pin, nhưng chưa có kết quả kiểm thử độc lập.",
              "Có thể dùng củ sạc Samsung 45W không? Nếu giữ chuẩn sạc tương thích như các đời trước, củ sạc 45W vẫn dùng được nhưng không đạt tối đa 60W.",
              "Máy có tặng kèm củ sạc 60W không? Samsung chưa công bố phụ kiện trong hộp; cần chờ thông tin chính thức theo từng thị trường.",
              "Galaxy S27 Ultra dự kiến ra mắt khi nào? Nhiều nguồn tin dự đoán đầu năm 2027, Samsung hiện chưa xác nhận."
            ]
          },
          {
            "heading": "8. Kết luận",
            "paragraphs": [
              "Dù có thể không tiếp tục nâng công suất đỉnh vượt mốc 60W sau bước nhảy từ 45W của Galaxy S26 Ultra, Galaxy S27 Ultra vẫn rất đáng chờ đợi nhờ thuật toán quản lý pin cải tiến, tối ưu đường cong sạc và viên pin dự kiến 5.700 mAh. Trải nghiệm thực tế sẽ cần chờ các bài đánh giá chính thức khi sản phẩm ra mắt."
            ]
          }
        ]
      }
    }
  },
  {
    "id": "galaxy-s27-ultra-chip-snapdragon-the-he-moi",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 11/galaxy-s27.jpg",
    "introImage": "cover",
    "date": "25/12/2026",
    "source": "Nguồn: SamCenter",
    "sourceUrl": "https://samcenter.vn/tin-tuc/bai-viet/galaxy-s27-ultra-chip-snapdragon-the-he-moi",
    "category": {
      "vi": "Samsung / Android",
      "en": "Samsung / Android",
      "zh": "Samsung / Android"
    },
    "title": {
      "vi": "Galaxy S27 Ultra có thể dùng chip Snapdragon thế hệ mới, hiệu năng tăng mạnh?",
      "en": "Galaxy S27 Ultra Rumored to Pack Next-Gen 2nm Snapdragon Chip Up to 5.1 GHz",
      "zh": "Galaxy S27 Ultra 或搭载新一代 2nm 骁龙芯片，主频最高可达 5.1 GHz"
    },
    "summary": {
      "vi": "Galaxy S27 Ultra được đồn đoán trang bị Snapdragon 8 Elite Extreme Gen 6 for Galaxy tiến trình 2nm với xung nhịp CPU tối đa lên tới 5,1 GHz, hứa hẹn cải thiện chơi game, xử lý AI và đa nhiệm.",
      "en": "Leaks suggest the Galaxy S27 Ultra could feature Snapdragon 8 Elite Extreme Gen 6 for Galaxy built on a 2nm process with a peak CPU clock of 5.1 GHz.",
      "zh": "爆料称 Galaxy S27 Ultra 可能搭载 2nm 工艺的 Snapdragon 8 Elite Extreme Gen 6 for Galaxy，CPU 最高主频或达 5.1 GHz。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 11/galaxy-s27.jpg",
      "ai": "assets/images/news/tin tức 11/galaxy-ai-s27.jpg",
      "exynos": "assets/images/news/tin tức 11/samsung-exynos-2700-seri.jpg"
    },
    "captions": {
      "cover": "Hình ảnh minh họa thiết kế dự kiến của Samsung Galaxy S27 Ultra.",
      "ai": "Vi xử lý thế hệ mới được kỳ vọng tăng tốc các tác vụ Galaxy AI trực tiếp trên thiết bị.",
      "exynos": "Một số phiên bản Galaxy S27 khác có thể dùng Exynos 2700 tùy thị trường."
    },
    "content": {
      "vi": {
        "intro": "Galaxy S27 Ultra có thể được trang bị vi xử lý Snapdragon 8 Elite Extreme Gen 6 for Galaxy với xung nhịp CPU tối đa lên đến 5,1 GHz. Nếu thông tin rò rỉ mới nhất trở thành hiện thực, đây sẽ là một trong những nâng cấp đáng chú ý về hiệu năng trên thế hệ flagship tiếp theo của Samsung.",
        "noteBox": "Lưu ý: Những thông tin về vi xử lý Galaxy S27 Ultra hiện vẫn dựa trên nguồn tin rò rỉ và hồ sơ được truyền thông công nghệ phân tích tính đến tháng 12/2026. Samsung chưa công bố cấu hình chính thức của sản phẩm.",
        "sections": [
          {
            "heading": "1. Galaxy S27 Ultra lộ thông tin sử dụng Snapdragon 8 Elite Extreme Gen 6",
            "paragraphs": [
              "Theo thông tin được Notebookcheck đăng tải ngày 17/12/2026, leaker Ice Universe cho biết Galaxy S27 Ultra có thể sử dụng phiên bản tùy chỉnh của Snapdragon 8 Elite Extreme Gen 6 với xung nhịp cao hơn phiên bản tiêu chuẩn.",
              "Vi xử lý này được cho là mang tên Snapdragon 8 Elite Extreme Gen 6 for Galaxy, tiếp nối chiến lược sử dụng chip Snapdragon tùy chỉnh dành riêng cho các dòng điện thoại cao cấp của Samsung.",
              "Điểm đáng chú ý nằm ở xung nhịp CPU tối đa có thể đạt 5,1 GHz, cao hơn 100 MHz so với mức 5 GHz của phiên bản Extreme thông thường. Trong khi đó, xung nhịp của các lõi CPU còn lại được cho là không thay đổi.",
              "Bên cạnh thông tin từ leaker, những hồ sơ chứng nhận FCC được truyền thông công nghệ phân tích trong tháng 12/2026 cũng xuất hiện dấu hiệu cho thấy Galaxy S27 Ultra có khả năng tiếp tục sử dụng nền tảng xử lý của Qualcomm."
            ]
          },
          {
            "heading": "2. Chip Snapdragon trên Galaxy S27 Ultra có gì mới?",
            "paragraphs": [
              "Snapdragon 8 Elite Extreme Gen 6 thuộc thế hệ vi xử lý cao cấp được sản xuất trên tiến trình 2nm — bước chuyển đáng chú ý so với tiến trình 3nm của Snapdragon 8 Elite Gen 5 trước đó."
            ],
            "bullets": [
              "Tiến trình 2nm: Mật độ bóng bán dẫn cao hơn giúp cân bằng tốt hơn giữa tốc độ xử lý và mức tiêu thụ điện năng. Tuy nhiên, nhiệt độ và thời lượng pin thực tế vẫn phụ thuộc thiết kế, xung nhịp và khả năng quản lý năng lượng của Samsung.",
              "Xung nhịp CPU tối đa 5,1 GHz: Cao hơn 2% so với mức 5 GHz của bản tiêu chuẩn, có thể mang lại lợi thế trong các tác vụ đơn nhân như tốc độ phản hồi ứng dụng và tính toán nặng. Lưu ý đây chỉ là chênh lệch xung nhịp, không phải mức tăng hiệu năng tổng thể.",
              "GPU thế hệ mới: Kỳ vọng xử lý tốt hơn các trò chơi 3D phức tạp, hiệu ứng ánh sáng và độ phân giải cao. Hiện chưa có thông tin xác nhận Samsung sẽ nâng xung nhịp GPU riêng cho bản for Galaxy."
            ]
          },
          {
            "heading": "3. So sánh chip Galaxy S27 Ultra và Galaxy S26 Ultra",
            "paragraphs": [
              "Galaxy S26 Ultra đang sử dụng Snapdragon 8 Elite Gen 5 for Galaxy. Nếu thế hệ kế nhiệm chuyển sang Snapdragon 8 Elite Extreme Gen 6 for Galaxy như tin đồn, khác biệt sẽ đến từ cả thế hệ kiến trúc lẫn tiến trình sản xuất."
            ],
            "table": {
              "headers": [
                "Tiêu chí",
                "Galaxy S26 Ultra",
                "Galaxy S27 Ultra (dự kiến)"
              ],
              "rows": [
                [
                  "Vi xử lý",
                  "Snapdragon 8 Elite Gen 5 for Galaxy",
                  "Snapdragon 8 Elite Extreme Gen 6 for Galaxy"
                ],
                [
                  "Tiến trình",
                  "3nm",
                  "2nm"
                ],
                [
                  "Hiệu năng CPU",
                  "Kiến trúc CPU Oryon thế hệ trước",
                  "Thế hệ mới, xung nhịp tối đa có thể đạt 5,1 GHz"
                ],
                [
                  "GPU",
                  "GPU Adreno",
                  "GPU Adreno thế hệ mới"
                ],
                [
                  "Xử lý AI",
                  "Hỗ trợ Galaxy AI",
                  "Kỳ vọng cải thiện khả năng xử lý AI trên thiết bị"
                ],
                [
                  "Hiệu năng duy trì",
                  "Đánh giá trên sản phẩm thương mại",
                  "Chưa có kết quả kiểm thử thực tế xác minh"
                ]
              ]
            }
          },
          {
            "heading": "4. Hiệu năng Galaxy S27 Ultra có thể cải thiện ra sao trong thực tế?",
            "paragraphs": [
              "Với người dùng chơi các tựa game đồ họa nặng như Genshin Impact, Honkai: Star Rail hoặc PUBG Mobile, sức mạnh GPU kết hợp hệ thống tản nhiệt tối ưu có thể giúp duy trì tốc độ khung hình ổn định hơn trong các phiên chơi kéo dài.",
              "Ngoài ra, bộ xử lý tín hiệu hình ảnh (ISP) cùng thuật toán nhiếp ảnh điện toán trên nền tảng Snapdragon mới cũng hỗ trợ tăng tốc xử lý ảnh, khử nhiễu và dựng video độ phân giải cao.",
              "Về đa nhiệm, hiệu năng CPU cao hơn tạo thuận lợi khi chỉnh sửa video, dùng Samsung DeX hoặc mở nhiều ứng dụng cùng lúc, dù khả năng giữ nền vẫn phụ thuộc dung lượng RAM và tối ưu One UI."
            ]
          },
          {
            "heading": "Tăng tốc các tính năng Galaxy AI ngay trên thiết bị",
            "paragraphs": [
              "Việc nâng cấp nền tảng phần cứng tạo thêm dư địa để Galaxy S27 Ultra thực hiện nhiều tác vụ trí tuệ nhân tạo trực tiếp trên máy mà không phải phụ thuộc hoàn toàn vào đám mây."
            ],
            "bullets": [
              "Phân tích và tóm tắt nội dung văn bản nhanh hơn.",
              "Nhận diện giọng nói và hỗ trợ dịch thuật trực tiếp.",
              "Chỉnh sửa hình ảnh bằng trí tuệ nhân tạo.",
              "Xử lý các yêu cầu tìm kiếm và trợ lý thông minh.",
              "Thực hiện những tác vụ AI tương thích ngay trên thiết bị."
            ],
            "image": "ai"
          },
          {
            "heading": "5. Chip Snapdragon mới có khiến Galaxy S27 Ultra nóng hơn không?",
            "paragraphs": [
              "Trước đó, một số báo cáo trong tháng 10/2026 cho rằng Snapdragon 8 Elite Extreme Gen 6 gặp vấn đề nhiệt độ khi thử nghiệm, tuy nhiên Qualcomm đã phản hồi rằng thông tin này không chính xác.",
              "Do đó, chưa thể kết luận Galaxy S27 Ultra sẽ quá nhiệt. Điều quan trọng là cách Samsung cân bằng giữa ba yếu tố: hiệu năng tối đa (CPU/GPU ngắn hạn), hiệu năng duy trì (game/tác vụ nặng kéo dài) và hiệu quả năng lượng."
            ]
          },
          {
            "heading": "6. Galaxy S27 Ultra có dùng chip Snapdragon trên toàn cầu không?",
            "paragraphs": [
              "Theo tổng hợp từ PhoneArena và SamMobile, Galaxy S27 Ultra có khả năng sử dụng Snapdragon 8 Elite Extreme Gen 6 tại nhiều khu vực, trong khi một số phiên bản Galaxy S27 khác có thể trang bị Exynos 2700.",
              "Các hồ sơ chứng nhận gần đây tiếp tục củng cố khả năng Samsung chọn Qualcomm cho bản Ultra. Tuy nhiên tại Việt Nam, người dùng vẫn cần chờ thông báo chính thức từ Samsung để biết cấu hình chip cuối cùng."
            ],
            "image": "exynos"
          },
          {
            "heading": "7. Có nên chờ Galaxy S27 Ultra vì nâng cấp hiệu năng?",
            "paragraphs": [
              "Nếu đang dùng điện thoại ra mắt nhiều năm và thường xuyên gặp giật lag khi chơi game, dựng video hoặc đa nhiệm, Galaxy S27 Ultra là thế hệ rất đáng theo dõi.",
              "Ngược lại, nếu đang sở hữu Galaxy S26 Ultra vẫn đáp ứng tốt nhu cầu hiện tại, người dùng chưa cần vội nâng cấp chỉ vì thông tin xung nhịp CPU cao hơn. Các bài kiểm tra thực tế sau khi ra mắt sẽ là cơ sở rõ ràng nhất."
            ]
          },
          {
            "heading": "8. Câu hỏi thường gặp về chip Galaxy S27 Ultra",
            "bullets": [
              "Galaxy S27 Ultra dùng chip gì? Theo rò rỉ tháng 12/2026 là Snapdragon 8 Elite Extreme Gen 6 for Galaxy (Samsung chưa xác nhận chính thức).",
              "Galaxy S27 Ultra có mạnh hơn S26 Ultra không? Kỳ vọng cao hơn nhưng chưa có kết quả kiểm thử thực tế để xác định mức chênh lệch cụ thể.",
              "Chip Snapdragon 2nm có tiết kiệm pin hơn không? Có tiềm năng cải thiện hiệu quả năng lượng, nhưng thời lượng pin còn phụ thuộc dung lượng pin, màn hình, xung nhịp và phần mềm.",
              "Có phiên bản chip Exynos không? Các nguồn tin nghiêng về Snapdragon cho bản Ultra, dù chưa thể loại trừ khả năng khác nhau giữa các thị trường.",
              "Điểm AnTuTu và Geekbench là bao nhiêu? Hiện chưa đủ dữ liệu xác minh trên thiết bị thương mại thực tế."
            ]
          },
          {
            "heading": "9. Kết luận",
            "paragraphs": [
              "Nếu được trang bị Snapdragon 8 Elite Extreme Gen 6 for Galaxy trên tiến trình 2nm với xung nhịp tối đa 5,1 GHz, Galaxy S27 Ultra hứa hẹn tạo bước tiến đáng chú ý về tốc độ xử lý, gaming và Galaxy AI. Dù vậy, trải nghiệm thực tế còn phụ thuộc rất lớn vào hệ thống tản nhiệt, quản lý năng lượng và tối ưu phần mềm của Samsung khi máy chính thức ra mắt."
            ]
          }
        ]
      }
    }
  },
  {
    "id": "cach-chia-doi-man-hinh-dien-thoai-samsung",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 12/cach-chia-man-hinh-samsung.jpg",
    "introImage": "cover",
    "date": "24/12/2026",
    "source": "Nguồn: SamCenter",
    "sourceUrl": "https://samcenter.vn/tin-tuc/bai-viet/cach-chia-doi-man-hinh-dien-thoai-samsung",
    "category": {
      "vi": "Samsung / Android",
      "en": "Samsung / Android",
      "zh": "Samsung / Android"
    },
    "title": {
      "vi": "Cách chia đôi màn hình điện thoại Samsung đơn giản, hiệu quả",
      "en": "How to Split Screen on Samsung Galaxy Phones: 3 Easy Methods & Fixes",
      "zh": "三星手机分屏教程：3 种简单开启方法与常见故障排查"
    },
    "summary": {
      "vi": "Hướng dẫn chi tiết 3 cách chia đôi màn hình (Multi Window) trên điện thoại Samsung bằng ứng dụng gần đây, bảng điều khiển cạnh, cử chỉ vuốt 2 ngón tay và cách sửa lỗi không chia được màn hình.",
      "en": "Learn how to use two apps side by side on Samsung Galaxy with Recents, Edge Panels, or the two-finger swipe gesture, plus tips to fix split-screen issues.",
      "zh": "详细介绍三星 Galaxy 手机通过近期任务、侧屏幕面板和双指上滑手势开启分屏的步骤，以及无法分屏时的排查方法。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 12/cach-chia-man-hinh-samsung.jpg",
      "stepImg": "assets/images/news/tin tức 12/cach-chia-doi-man-hinh-dien-thoai-samsung-1.jpg"
    },
    "captions": {
      "cover": "Chia đôi màn hình trên điện thoại Samsung giúp vừa xem video vừa duyệt nội dung hoặc nhắn tin tiện lợi.",
      "stepImg": "Hai ứng dụng hoạt động song song trong chế độ đa cửa sổ (Multi Window) trên màn hình dọc."
    },
    "content": {
      "vi": {
        "intro": "Chia đôi màn hình (Multi Window) trên điện thoại Samsung giúp bạn sử dụng hai ứng dụng cùng lúc mà không cần liên tục chuyển đổi qua lại — từ vừa đọc tài liệu vừa ghi chú, theo dõi email đến vừa xem video vừa nhắn tin.",
        "noteBox": "Mẹo nhanh: Không phải mọi ứng dụng Android đều hỗ trợ chế độ đa cửa sổ. Nếu không thấy tùy chọn chia đôi màn hình, hãy thử lại với Samsung Internet hoặc Samsung Notes để kiểm tra khả năng tương thích của thiết bị.",
        "sections": [
          {
            "heading": "1. Chia đôi màn hình điện thoại Samsung là gì?",
            "paragraphs": [
              "Đây là một chế độ thuộc tính năng Đa cửa sổ (Multi Window) tích hợp sẵn trên giao diện One UI. Thay vì hiển thị một ứng dụng toàn màn hình, điện thoại chia không gian thành hai khu vực (trên dưới hoặc trái phải tùy hướng xoay) để bạn thao tác song song hai ứng dụng tương thích."
            ],
            "bullets": [
              "Hỗ trợ học tập: Vừa đọc tài liệu trên trình duyệt vừa ghi chú bằng Samsung Notes.",
              "Tăng hiệu quả công việc: Theo dõi email và đối chiếu thông tin trên ứng dụng khác.",
              "Giải trí linh hoạt: Vừa xem video vừa trò chuyện với bạn bè.",
              "So sánh thuận tiện: Xem nội dung từ hai ứng dụng mua sắm hoặc trình duyệt cùng lúc.",
              "Tiết kiệm thao tác: Hạn chế đóng mở và chuyển đổi liên tục giữa các ứng dụng."
            ]
          },
          {
            "heading": "2. Cách chia đôi màn hình bằng Ứng dụng gần đây",
            "paragraphs": [
              "Đây là cách đơn giản nhất, không cần bật thêm cài đặt nâng cao hay tải ứng dụng bên thứ ba:"
            ],
            "bullets": [
              "Bước 1: Mở ứng dụng đầu tiên mà bạn muốn sử dụng.",
              "Bước 2: Nhấn nút Ứng dụng gần đây (hoặc vuốt từ cạnh dưới lên và giữ nếu dùng điều hướng cử chỉ).",
              "Bước 3: Nhấn vào biểu tượng ứng dụng nằm phía trên cửa sổ xem trước.",
              "Bước 4: Chọn Mở ở dạng xem chia đôi màn hình (Open in split screen view).",
              "Bước 5: Chọn ứng dụng thứ hai bạn muốn sử dụng đồng thời."
            ],
            "image": "stepImg"
          },
          {
            "heading": "3. Cách chia đôi màn hình bằng Bảng điều khiển cạnh (Edge Panels)",
            "paragraphs": [
              "Bảng điều khiển cạnh giúp truy cập nhanh ứng dụng yêu thích ngay cả khi đang mở ứng dụng khác. Để bật tính năng: vào Cài đặt > Màn hình > bật Bảng ở cạnh (Edge Panels) và đảm bảo bảng Ứng dụng đã kích hoạt."
            ],
            "bullets": [
              "Bước 1: Mở ứng dụng đầu tiên.",
              "Bước 2: Vuốt tay cầm bảng ở cạnh về phía giữa màn hình.",
              "Bước 3: Nhấn giữ biểu tượng ứng dụng thứ hai.",
              "Bước 4: Kéo ứng dụng đến vùng chia màn hình hiển thị trên màn hình rồi thả tay."
            ]
          },
          {
            "heading": "4. Cách chia đôi màn hình bằng cử chỉ vuốt hai ngón tay",
            "paragraphs": [
              "Trên các phiên bản One UI hỗ trợ, thao tác vuốt hai ngón tay giúp chuyển nhanh từ toàn màn hình sang chia đôi màn hình với ít bước nhất. Cách bật: Cài đặt > Tính năng nâng cao > Đa cửa sổ (Multi Window) > bật Vuốt để chia đôi màn hình (trên một số bản One UI cũ có thể nằm trong mục Labs).",
              "Sau khi kích hoạt, bạn chỉ cần mở một ứng dụng tương thích, dùng hai ngón tay vuốt từ cạnh dưới màn hình lên rồi chọn ứng dụng thứ hai."
            ]
          },
          {
            "heading": "5. Nên chọn cách chia đôi màn hình Samsung nào?",
            "table": {
              "headers": [
                "Phương pháp",
                "Ưu điểm",
                "Điều kiện sử dụng"
              ],
              "rows": [
                [
                  "Ứng dụng gần đây",
                  "Dễ thực hiện, không cần thiết lập thêm",
                  "Thiết bị và ứng dụng hỗ trợ chia màn hình"
                ],
                [
                  "Bảng điều khiển cạnh",
                  "Mở nhanh ứng dụng yêu thích",
                  "Thiết bị hỗ trợ và đã bật Edge Panels"
                ],
                [
                  "Vuốt hai ngón tay",
                  "Thao tác nhanh, ít bước",
                  "Thiết bị hỗ trợ và đã bật cử chỉ đa cửa sổ"
                ],
                [
                  "Cặp ứng dụng (App Pair)",
                  "Mở đồng thời hai ứng dụng đã lưu",
                  "Thiết bị hỗ trợ App Pair và đã tạo cặp"
                ]
              ]
            }
          },
          {
            "heading": "6. Cách điều chỉnh kích thước, đổi vị trí và lưu cặp ứng dụng",
            "bullets": [
              "Thay đổi kích thước: Nhấn giữ thanh phân cách ở giữa rồi kéo lên/xuống (hoặc trái/phải khi xoay ngang) để ưu tiên không gian cho ứng dụng chính.",
              "Đổi vị trí hai ứng dụng: Nhấn biểu tượng ở giữa thanh phân cách và chọn hoán đổi vị trí mà không cần thiết lập lại.",
              "Lưu cặp ứng dụng (App Pair): Mở 2 ứng dụng chia đôi > nhấn biểu tượng giữa thanh phân cách > chọn biểu tượng thêm cặp ứng dụng > chọn vị trí lưu (ví dụ Bảng ở cạnh).",
              "Tắt chia đôi màn hình: Kéo thanh phân cách về sát một cạnh màn hình hoặc nhấn Home để quay về màn hình chính."
            ]
          },
          {
            "heading": "7. Vì sao điện thoại Samsung không chia đôi màn hình được?",
            "bullets": [
              "Ứng dụng không hỗ trợ đa cửa sổ: Một số game hoặc app toàn màn hình bị khóa tỉ lệ — thử kiểm tra bằng cặp ứng dụng khác.",
              "Thiết bị hoặc bản One UI chưa hỗ trợ phương thức đó: Kiểm tra phiên bản trong Cài đặt > Thông tin điện thoại > Thông tin phần mềm.",
              "Chưa bật cử chỉ hoặc Edge Panels: Kiểm tra lại mục Đa cửa sổ trong Tính năng nâng cao hoặc Bảng ở cạnh trong Màn hình.",
              "Lỗi phần mềm tạm thời: Khởi động lại máy, cập nhật ứng dụng và kiểm tra bản cập nhật hệ điều hành (không nên vội khôi phục cài đặt gốc)."
            ]
          },
          {
            "heading": "8. Chia đôi màn hình có ảnh hưởng pin và hiệu năng không?",
            "paragraphs": [
              "Chạy đồng thời hai ứng dụng tiêu tốn CPU, RAM và pin nhiều hơn so với một ứng dụng đơn lẻ, tùy thuộc độ nặng ứng dụng và độ sáng màn hình. Để dùng mượt hơn, bạn nên hạn chế chạy cùng lúc nhiều tác vụ nặng, chỉnh độ sáng vừa phải, đóng app thừa và ngừng tải nặng khi máy nóng."
            ]
          },
          {
            "heading": "9. Câu hỏi thường gặp",
            "bullets": [
              "Tất cả máy Samsung đều chia đôi được không? Không — phụ thuộc dòng máy, phiên bản One UI và ứng dụng.",
              "Có cần tải ứng dụng ngoài không? Không, Multi Window tích hợp sẵn trên hệ thống.",
              "Có thể vừa xem YouTube vừa nhắn tin không? Có thể nếu cả thiết bị lẫn phiên bản ứng dụng đều hỗ trợ.",
              "Có thể chia ba màn hình không? Một số dòng màn hình lớn như Galaxy Z Fold hỗ trợ mở 3 ứng dụng cùng lúc.",
              "Chia đôi màn hình khác cửa sổ nổi (Pop-up View) thế nào? Chia đôi phân bổ vùng riêng biệt cố định; còn cửa sổ nổi hiển thị khung nhỏ di chuyển được phía trên ứng dụng khác."
            ]
          },
          {
            "heading": "10. Kết luận",
            "paragraphs": [
              "Chia đôi màn hình trên điện thoại Samsung dễ thao tác qua Ứng dụng gần đây, Bảng điều khiển cạnh hoặc cử chỉ vuốt hai ngón tay. Tùy phiên bản One UI và thói quen sử dụng, bạn có thể chọn cách thuận tiện nhất kết hợp lưu App Pair để tối ưu đa nhiệm hằng ngày."
            ]
          }
        ]
      }
    }
  },
  {
    "id": "ios-27-3-1-ra-mat-co-gi-moi",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 6/ios-27-3-1-vao-ban-tz-thumbnail-tekzone.jpg",
    "introImage": "cover",
    "date": "22/12/2026",
    "source": "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
    "sourceUrl": "https://www.topzone.vn/tekzone/ios-27-3-1-ra-mat-co-gi-moi-6600344",
    "category": {
      "vi": "Apple / iOS",
      "en": "Apple / iOS",
      "zh": "Apple / iOS"
    },
    "title": {
      "vi": "Apple phát hành iOS 27.3.1: Vá lỗ hổng MobileBackup và lỗi Private Relay cho iPhone 11 trở lên",
      "en": "Apple Releases iOS 27.3.1: Patches MobileBackup Flaw and Private Relay Bug for iPhone 11+",
      "zh": "苹果发布 iOS 27.3.1：为 iPhone 11 及以上机型修复 MobileBackup 漏洞与专用代理问题"
    },
    "summary": {
      "vi": "Apple tung iOS 27.3.1 (21/12/2026 giờ Mỹ) nhằm vá 3 lỗ hổng bảo mật gồm lỗi MobileBackup có thể bị khai thác tinh vi, lỗi lộ IP khi bật Private Relay và lỗi chặn lưu lượng mạng.",
      "en": "iOS 27.3.1 delivers urgent security fixes for MobileBackup, a WebKit Private Relay IP leak regression, and a network traffic blocking vulnerability on iPhone 11 and later.",
      "zh": "iOS 27.3.1 重点修复 MobileBackup 漏洞、Private Relay 泄露 IP 的回归错误以及网络流量拦截漏洞，建议符合条件的 iPhone 用户尽快更新。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 6/ios-27-3-1-vao-ban-tz-thumbnail-tekzone.jpg",
      "img1": "assets/images/news/tin tức 6/ios-27-3-1-vao-ban-tz-1.jpg",
      "img2": "assets/images/news/tin tức 6/ios-27-3-1-vao-ban-tz-2.jpg",
      "img3": "assets/images/news/tin tức 6/ios-27-3-1-vao-ban-tz-3.jpg",
      "img4": "assets/images/news/tin tức 6/ios-27-3-1-vao-ban-tz-4.jpg"
    },
    "captions": {
      "cover": "Apple phát hành iOS 27.3.1 để vá khẩn ba lỗ hổng bảo mật quan trọng.",
      "img1": "iOS 27.3.1 và iPadOS 27.3.1 tập trung hoàn toàn vào sửa lỗi và tăng cường bảo mật.",
      "img2": "Lỗi lộ địa chỉ IP khi bật Private Relay từng được sửa trên iOS 26.6.1 nhưng tái xuất ở iOS 27.3.",
      "img3": "Apple đồng loạt phát hành bản 27.3.1 cho iPhone, iPad, Mac, Apple Watch, TV và Vision Pro.",
      "img4": "Cập nhật iOS 27.3.1 trực tiếp trong Cài đặt > Cài đặt chung > Cập nhật phần mềm."
    },
    "content": {
      "vi": {
        "intro": "Apple phát hành iOS 27.3.1 ngày 21/12/2026 theo giờ Mỹ để sửa lỗi bảo mật trên iPhone 11 trở lên. Bản cập nhật nhỏ này khắc phục một lỗ hổng nghiêm trọng ở MobileBackup có thể đã bị khai thác trong cuộc tấn công tinh vi nhắm vào cá nhân cụ thể, cùng 2 lỗi liên quan đến Private Relay và lưu lượng mạng.",
        "noteBox": "Khuyến nghị bảo mật: Dù cuộc tấn công chỉ nhắm vào một số đối tượng chọn lọc, người dùng iPhone 11 trở lên và iPad tương thích vẫn nên cập nhật iOS 27.3.1 / iPadOS 27.3.1 càng sớm càng tốt.",
        "sections": [
          {
            "heading": "1. Bản vá bảo mật iOS 27.3.1 sửa những lỗi nào?",
            "paragraphs": [
              "Đợt cập nhật này khắc phục ba lỗi gồm lỗ hổng ở MobileBackup, lỗi lộ địa chỉ IP khi bật Private Relay và lỗi chặn lưu lượng mạng. Apple tung ra iOS 27.3.1 và iPadOS 27.3.1 đúng một tuần sau bản iOS 27.3 ra mắt hôm 15/12/2026 theo giờ Việt Nam. Hai phiên bản lần này chỉ tập trung vá lỗ hổng, không bổ sung tính năng mới."
            ],
            "image": "img1"
          },
          {
            "heading": "Lỗ hổng MobileBackup khi sao lưu dữ liệu",
            "paragraphs": [
              "Thành phần MobileBackup tồn tại lỗi cho phép thực thi mã tùy ý thông qua cơ sở dữ liệu SQLite độc hại. Để khắc phục, Apple giới hạn những thư mục được phép xử lý cơ sở dữ liệu SQLite trong quá trình sao lưu.",
              "Trên các phiên bản trước iOS 27.3, lỗ hổng này có thể đã bị khai thác trong các cuộc tấn công tinh vi nhắm vào cá nhân cụ thể. OpenAI và The Citizen Lab là hai đơn vị đã phát hiện và báo cáo lỗ hổng cho Apple."
            ]
          },
          {
            "heading": "Lỗi lộ địa chỉ IP với Private Relay",
            "paragraphs": [
              "Một lỗi trong WebKit có thể khiến trang web vẫn nhìn thấy địa chỉ IP thật của người dùng dù thiết bị đã bật Private Relay. Apple từng xử lý sự cố này trên iOS 26.6.1, nhưng lỗi vô tình tái xuất trên bản iOS 27.3. Bản iOS 27.3.1 mới phát hành đã vá lại hoàn toàn vấn đề trên."
            ],
            "image": "img2"
          },
          {
            "heading": "Lỗi cho phép kẻ tấn công chặn lưu lượng mạng",
            "paragraphs": [
              "Khi ở vị trí đặc quyền trong mạng, kẻ tấn công có thể lợi dụng lỗ hổng này để chặn lưu lượng mạng của thiết bị. Apple đã xử lý đồng bộ lỗi này trên cả iOS 27.3.1 và iPadOS 27.3.1 trong đợt phát hành ngày 21/12/2026."
            ]
          },
          {
            "heading": "2. iPhone, iPad nào nhận được iOS 27.3.1 và iPadOS 27.3.1?",
            "paragraphs": [
              "Bản iOS 27.3.1 tương thích với tất cả các mẫu từ iPhone 11 trở lên. Với dòng iPad, iPadOS 27.3.1 hỗ trợ iPad Pro 12,9 inch thế hệ 4 trở lên, iPad Pro 11 inch thế hệ 2 trở lên, iPad Air thế hệ 4 trở lên, iPad thế hệ 9 trở lên và iPad mini thế hệ 6 trở lên.",
              "Cùng ngày 21/12/2026 theo giờ Mỹ, Apple cũng tung loạt bản cập nhật vá lỗi cho hệ sinh thái: macOS Golden Gate 27.3.1 (các máy cũ hơn nhận macOS 26.7.5, macOS 15.8.5 và macOS 14.8.10), watchOS 27.3.1 (Apple Watch Series 9 trở lên), tvOS 27.3.1 (Apple TV 4K thế hệ 2 trở lên), visionOS 27.3.1 (Apple Vision Pro) cùng HomePod Software 27.3.1."
            ],
            "bullets": [
              "iPhone: iPhone 11 trở lên (iOS 27.3.1)",
              "iPad: iPad Pro 12,9\" Gen 4+, iPad Pro 11\" Gen 2+, iPad Air Gen 4+, iPad Gen 9+, iPad mini Gen 6+",
              "Mac: macOS Golden Gate 27.3.1 (hoặc 26.7.5 / 15.8.5 / 14.8.10 cho đời cũ)",
              "Thiết bị khác: watchOS 27.3.1, tvOS 27.3.1, visionOS 27.3.1, HomePod Software 27.3.1"
            ],
            "image": "img3"
          },
          {
            "heading": "3. Cách cập nhật iOS 27.3.1 trên iPhone và iPad",
            "paragraphs": [
              "Bạn có thể tải và cài đặt bản vá miễn phí ngay trong phần Cài đặt trên máy qua 3 bước đơn giản:"
            ],
            "bullets": [
              "Bước 1: Mở Cài đặt (Settings) → chọn Cài đặt chung (General).",
              "Bước 2: Nhấn vào mục Cập nhật phần mềm (Software Update).",
              "Bước 3: Chọn tải về và cài đặt bản iOS 27.3.1 (hoặc iPadOS 27.3.1) cho thiết bị."
            ],
            "image": "img4"
          }
        ]
      },
      "en": {
        "intro": "Apple released iOS 27.3.1 on December 21, 2026 (US time) for iPhone 11 and later, addressing three key security issues including MobileBackup, Private Relay IP leakage, and network traffic blocking.",
        "sections": [
          {
            "heading": "1. What Does iOS 27.3.1 Fix?",
            "paragraphs": [
              "MobileBackup allowed arbitrary code execution via a malicious SQLite database (reported by OpenAI and The Citizen Lab). Apple restricted allowed backup directories. The update also fixes a WebKit regression causing Private Relay IP leaks and a privileged network traffic interception bug."
            ],
            "image": "img1"
          },
          {
            "heading": "2. Supported Devices",
            "paragraphs": [
              "iOS 27.3.1 supports iPhone 11 and later. iPadOS 27.3.1 supports iPad Pro 12.9-inch (4th gen+), iPad Pro 11-inch (2nd gen+), iPad Air (4th gen+), iPad (9th gen+), and iPad mini (6th gen+). Companion updates also rolled out for macOS, watchOS, tvOS, visionOS, and HomePod."
            ],
            "image": "img3"
          },
          {
            "heading": "3. How to Update",
            "paragraphs": [
              "Go to Settings → General → Software Update, then download and install 27.3.1."
            ],
            "image": "img4"
          }
        ]
      },
      "zh": {
        "intro": "苹果于美国时间 2026 年 12 月 21 日面向 iPhone 11 及以上机型发布 iOS 27.3.1，集中修复 MobileBackup 漏洞、Private Relay 泄露 IP 问题以及网络流量拦截漏洞。",
        "sections": [
          {
            "heading": "1. iOS 27.3.1 修复了哪些问题？",
            "paragraphs": [
              "本次更新修复了由 OpenAI 与 The Citizen Lab 报告的 MobileBackup SQLite 漏洞，并重新修复了 iOS 27.3 中回归的 WebKit 专用代理 IP 泄露问题以及网络流量拦截漏洞。"
            ],
            "image": "img1"
          },
          {
            "heading": "2. 支持设备",
            "paragraphs": [
              "iPhone 11 及以上机型可升级 iOS 27.3.1；iPadOS 27.3.1 支持对应新款 iPad Pro、Air、基础款及 mini。同日苹果还推送了 macOS、watchOS、tvOS、visionOS 与 HomePod 更新。"
            ],
            "image": "img3"
          },
          {
            "heading": "3. 更新步骤",
            "paragraphs": [
              "前往“设置”→“通用”→“软件更新”，下载并安装 27.3.1。"
            ],
            "image": "img4"
          }
        ]
      }
    }
  },
    {
    "id": "ios-27-4-beta-1-co-gi-moi",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 9/25ccd265f7869fd8a8c56cb27a3491d4.jpg",
    "introImage": "cover",
    "date": "18/12/2026",
    "source": "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
    "category": {
      "vi": "Apple / iOS",
      "en": "Apple / iOS",
      "zh": "Apple / iOS"
    },
    "title": {
      "vi": "iOS 27.4 beta 1 ra mắt chỉ 1 ngày sau iOS 27.3: Safari tìm ảnh, Siri AI thêm giọng biểu cảm",
      "en": "iOS 27.4 Beta 1 Arrives a Day After iOS 27.3: Visual Search in Safari and Expressive Siri AI Voices",
      "zh": "iOS 27.4 Beta 1 发布：Safari 支持以图搜图，Siri AI 新增富有表现力的英语语音"
    },
    "summary": {
      "vi": "Apple phát hành iOS 27.4 beta 1 cho nhà phát triển ngày 16/12/2026 (giờ VN) với nút tìm bằng hình ảnh trong Safari, giọng biểu cảm mới cho Siri AI, hình nền Động cho iPhone Duo và Tìm kiếm hoặc Hỏi (Beta).",
      "en": "iOS 27.4 developer beta 1 introduces visual search right inside Safari's address bar, expressive Siri AI voices for three more English accents, a Dynamic Dunes wallpaper on iPhone Duo, and Search or Ask (Beta).",
      "zh": "iOS 27.4 开发者测试版带来 Safari 地址栏拍照/图片搜索、Siri AI 新增 3 种英语口音的表现力语音、iPhone Duo 动态壁纸以及 Apple Music / App Store 的智能问答测试。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 9/25ccd265f7869fd8a8c56cb27a3491d4.jpg",
      "img1": "assets/images/news/tin tức 9/ios-27-4-beta-1-topzone-1-1797401935822-k880nk639330239359579291.jpg",
      "img2": "assets/images/news/tin tức 9/ios-27-4-beta-1-topzone-2-1797401937558-vyttdz639330239376800424.jpg",
      "img3": "assets/images/news/tin tức 9/ios-27-4-beta-1-topzone-3-1797401939125-ce6eyi639330239392643658.jpg"
    },
    "captions": {
      "cover": "iOS 27.4 beta 1 ra mắt với nâng cấp Safari tìm bằng hình ảnh và Siri AI.",
      "img1": "Safari trên iOS 27.4 beta 1 bổ sung nút tìm kiếm bằng hình ảnh ngay trên thanh địa chỉ.",
      "img2": "Siri AI mở rộng giọng nói biểu cảm và bổ sung thanh chỉnh tốc độ, độ biểu cảm.",
      "img3": "Truy cập Cài đặt chung > Cập nhật phần mềm để tải bản beta trên iPhone."
    },
    "content": {
      "vi": {
        "intro": "Chỉ một ngày sau khi iOS 27.3 chính thức ra mắt, Apple đã phát hành iOS 27.4 beta 1 cho nhà phát triển vào ngày 15/12/2026 giờ Mỹ (rạng sáng 16/12/2026 giờ Việt Nam). Số phiên bản nhảy lên 27.4 vì iOS 27.1 từng dành riêng cho iPhone Duo, còn các mẫu iPhone khác đi thẳng từ iOS 27 lên 27.2.",
        "sections": [
          {
            "heading": "1. Những thay đổi đáng chú ý trong iOS 27.4 beta 1",
            "paragraphs": [
              "Dù các bản beta tháng 12 thường nhỏ và chủ yếu tinh chỉnh hệ thống, bản iOS 27.4 beta 1 vẫn mang tới bốn điểm mới đáng chú ý:"
            ],
            "image": "img1",
            "bullets": [
              "Safari tìm bằng hình ảnh: Thêm nút camera ngay trong ô tìm kiếm thông minh hoặc dấu cộng (+) bên trái thanh địa chỉ để chụp ảnh, chọn ảnh hoặc tệp sẵn có rồi tìm bằng Google hay công cụ bạn chọn. Lần đầu mở sẽ hiện hộp thoại Không phải bây giờ / Tiếp tục; ảnh và tệp thêm vào được chia sẻ trực tiếp với Google để tìm nhanh hơn.",
              "Giọng biểu cảm cho Siri AI: Bổ sung giọng biểu cảm cho tiếng Anh Úc, tiếng Anh Ireland và tiếng Anh Nam Phi (tổng cộng 5 biến thể tiếng Anh cùng giọng Mỹ và Anh trước đó), đi kèm thanh trượt chỉnh tốc độ (Pace) và độ biểu cảm (Expressivity). Yêu cầu các mẫu iPhone cấu hình cao, không hỗ trợ iPhone 17 bản tiêu chuẩn.",
              "Hình nền Động trên iPhone Duo: Hình nền Dunes trên iPhone Duo có thêm tùy chọn Động (Dynamic) khi tùy chỉnh Màn hình khóa, tự chuyển sáng/tối theo chế độ hệ thống.",
              "Tìm kiếm hoặc Hỏi (Beta) trong Apple Music & App Store: Đang thử nghiệm A/B cho phép hỏi Apple Music tìm nghệ sĩ theo tâm trạng/tạo playlist hoặc hỏi App Store so sánh ứng dụng. Không phải máy beta nào cũng thấy ngay."
            ]
          },
          {
            "heading": "Bản cập nhật đồng loạt trên hệ sinh thái",
            "paragraphs": [
              "Cùng thời điểm, Apple cũng phát hành iPadOS 27.4, macOS 27.4, watchOS 27.4, tvOS 27.4 và visionOS 27.4 beta 1. Hai tính năng Live Rewind và Siri Recap trên Apple Watch Ultra 4 và Series 12 (từng bị hoãn khỏi watchOS 27.3 chính thức) hiện vẫn xuất hiện cho người dùng beta nhưng chưa được xác nhận chắc chắn sẽ có ở bản 27.4."
            ],
            "image": "img2"
          },
          {
            "heading": "2. Cách cài iOS 27.4 beta trên iPhone",
            "paragraphs": [
              "Chỉ cần tài khoản nhà phát triển miễn phí là bạn có thể tải trực tiếp iOS 27.4 beta trong mục Cập nhật phần mềm:"
            ],
            "bullets": [
              "Bước 1: Đăng ký chương trình Apple Developer miễn phí qua ứng dụng Apple Developer hoặc trang web đăng ký (đăng nhập Apple ID và nhấn Submit).",
              "Bước 2: Trên iPhone, vào Cài đặt → Cài đặt chung → Cập nhật phần mềm.",
              "Bước 3: Trong mục Bản cập nhật beta, chọn iOS 27 beta dành cho nhà phát triển → quay lại và nhấn Cập nhật bây giờ."
            ],
            "image": "img3"
          }
        ],
        "noteBox": "Khuyến nghị an toàn: Nhớ sao lưu iPhone trước khi thử nghiệm và KHÔNG nên cài bản beta 1 lên máy chính cần độ ổn định, vì có thể phát sinh lỗi vặt, hao pin hoặc ảnh hưởng ứng dụng ngân hàng. Bản chính thức thường phát hành vào nửa đầu tháng 2."
      },
      "en": {
        "intro": "A day after iOS 27.3 shipped, Apple rolled out iOS 27.4 developer beta 1 with Safari visual search, expressive Siri AI voices for three more English accents, a Dynamic Dunes wallpaper for iPhone Duo, and Search or Ask (Beta).",
        "sections": [
          {
            "heading": "1. Key New Features",
            "paragraphs": [
              "Safari adds an image/file search button right in the address bar. Siri AI gains expressive voices for Australian, Irish, and South African English with Pace and Expressivity sliders (not available on standard iPhone 17). iPhone Duo gains a Dynamic wallpaper option, and Apple Music/App Store are A/B testing Search or Ask."
            ],
            "image": "img1"
          },
          {
            "heading": "2. How to Install",
            "paragraphs": [
              "Enroll in the free Apple Developer program, then go to Settings → General → Software Update → Beta Updates → iOS 27 Developer Beta."
            ],
            "image": "img3"
          }
        ]
      },
      "zh": {
        "intro": "iOS 27.3 正式版发布仅一天后，苹果推出了 iOS 27.4 开发者测试版 Beta 1，新增 Safari 图片搜索、Siri AI 表现力语音、iPhone Duo 动态壁纸与智能问答测试功能。",
        "sections": [
          {
            "heading": "1. 主要更新内容",
            "paragraphs": [
              "Safari 地址栏新增拍照与图片/文件搜索按钮；Siri AI 为澳式、爱尔兰与南非英语新增表现力语音并支持调节语速与表现力；iPhone Duo 新增 Dunes 动态壁纸；Apple Music 与 App Store 正在 A/B 测试“搜索或提问”功能。"
            ],
            "image": "img1"
          },
          {
            "heading": "2. 安装步骤",
            "paragraphs": [
              "免费注册 Apple Developer 后，前往“设置”→“通用”→“软件更新”→“Beta 版更新”选择 iOS 27 开发者测试版即可下载。"
            ],
            "image": "img3"
          }
        ]
      }
    }
  },
  {
    "id": "selfie-sing-apple-music",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 5/selfie-sing-la-gi-4-845x475.jpg",
    "introImage": "cover",
    "date": "18/12/2026",
    "source": "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
    "category": {
      "vi": "Apple Music",
      "en": "Apple Music",
      "zh": "Apple Music"
    },
    "title": {
      "vi": "Selfie Sing Apple Music: Cách dùng và các dòng iPhone được hỗ trợ",
      "en": "Selfie Sing Apple Music: Cách dùng và các dòng iPhone được hỗ trợ",
      "zh": "Selfie Sing Apple Music: Cách dùng và các dòng iPhone được hỗ trợ"
    },
    "summary": {
      "vi": "Selfie Sing Apple Music cho quay video hát karaoke bằng camera trước iPhone, thêm hiệu ứng micro rồi chia sẻ ngay. Xem máy hỗ trợ. Click xem ngay!",
      "en": "Selfie Sing Apple Music cho quay video hát karaoke bằng camera trước iPhone, thêm hiệu ứng micro rồi chia sẻ ngay. Xem máy hỗ trợ. Click xem ngay!",
      "zh": "Selfie Sing Apple Music cho quay video hát karaoke bằng camera trước iPhone, thêm hiệu ứng micro rồi chia sẻ ngay. Xem máy hỗ trợ. Click xem ngay!"
    },
    "images": {
      "cover": "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-1-1797301581672-497xgu639329235818253872.jpg",
      "calendar": "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-2-1797301583483-thqki2639329235836302229.jpg",
      "nutrition": "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-3-1797304759637-kwq2td639329267597326595.jpg",
      "readPage": "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-4-1797303455773-mhxjpl639329254558940264.jpg",
      "poster": "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-5-1797301630415-jq95t7639329236305944129.jpg",
      "ecosystem": "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-6-1797301701894-2spfyo639329237020797144.jpg",
      "visualSearch": "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-7-1797303460951-gmvckv639329254610418454.jpg"
    },
    "content": {
      "vi": {
        "intro": "Từ bản cập nhật iOS 27.3, Siri AI tích hợp Apple Intelligence đã hiểu và phản hồi tiếng Việt tự nhiên hơn hẳn thế hệ cũ. Dưới đây là 10 cách sử dụng thực tế giúp bạn khai thác tối đa trợ lý thông minh này trên iPhone, iPad và Mac.",
        "sections": [
          {
            "heading": "1. Dọn hộp thư đến hàng loạt trong ứng dụng Mail",
            "paragraphs": [
              "Khi liên kết tài khoản email vào ứng dụng Mail mặc định, bạn có thể ra lệnh cho Siri AI lọc, gom nhóm hoặc di chuyển tối đa 1.000 thư cùng lúc theo chủ đề công việc, học tập hoặc thư quảng cáo."
            ]
          },
          {
            "heading": "2. Chọn ảnh đẹp và tạo album nhanh trong Ảnh",
            "paragraphs": [
              "Thay vì tự lướt hàng trăm tấm hình sau mỗi chuyến đi hoặc buổi tiệc, bạn chỉ cần nhờ Siri chọn những bức ảnh nổi bật nhất và gom tự động vào một album kỷ niệm mới."
            ]
          },
          {
            "heading": "3. Tìm khung giờ trống và dời lịch họp thông minh",
            "paragraphs": [
              "Khi lịch làm việc bị chồng chéo, Siri AI có thể kiểm tra trực tiếp ứng dụng Lịch, tìm khung giờ rảnh tiếp theo và đề xuất dời cuộc hẹn phù hợp chỉ bằng một câu lệnh."
            ],
            "image": "calendar"
          },
          {
            "heading": "4. Quản lý tab Safari và hỏi đáp nội dung tài liệu",
            "paragraphs": [
              "Siri có thể phân loại, đóng hoặc sắp xếp nhiều tab Safari cùng lúc. Đáng chú ý hơn, trợ lý đọc hiểu toàn bộ trang web hoặc tài liệu đang mở trên màn hình để trả lời ngay câu hỏi chi tiết của bạn."
            ],
            "image": "readPage"
          },
          {
            "heading": "5. Tra cứu dữ liệu giấc ngủ và ghi nhanh chỉ số sức khỏe",
            "paragraphs": [
              "Bạn có thể hỏi nhanh điểm giấc ngủ trung bình, quãng đường chạy bộ dài nhất trong năm hoặc yêu cầu Siri ghi lại thời điểm uống thuốc, triệu chứng hằng ngày vào ứng dụng Sức Khỏe."
            ]
          },
          {
            "heading": "6. Nhận diện món ăn và tra cứu giá trị dinh dưỡng",
            "paragraphs": [
              "Kết hợp Trí tuệ thị giác (Visual Intelligence), chỉ cần hướng camera hoặc chọn ảnh món ăn, hệ thống sẽ nhận diện tên món và hiển thị thông tin dinh dưỡng trực quan ngay trên màn hình."
            ],
            "image": "nutrition"
          },
          {
            "heading": "7. Quét áp phích sự kiện để thêm vào Lịch",
            "paragraphs": [
              "Khi chụp hoặc xem tờ rơi, poster sự kiện trên iPhone và iPad, Siri AI tự động trích xuất ngày giờ, lịch trình chi tiết và hiện nút Thêm vào Lịch (Add to Calendar) nhanh chóng."
            ],
            "image": "poster"
          },
          {
            "heading": "8. Tìm kiếm hình ảnh sản phẩm trực quan từ màn hình",
            "paragraphs": [
              "Khi bắt gặp món đồ ưng ý trên ảnh hoặc trình duyệt, bạn có thể khoanh chọn để tìm kiếm hình ảnh tương tự và đối chiếu giá trên các nền tảng mua sắm quen thuộc."
            ],
            "image": "visualSearch"
          },
          {
            "heading": "9. Soạn thảo, tóm tắt văn bản và lọc thông tin từ Spotlight",
            "paragraphs": [
              "Từ thanh tìm kiếm Spotlight hoặc giao diện Hỏi Siri, người dùng có thể yêu cầu viết nháp email theo lịch rảnh, tóm tắt ghi chú dài hoặc trích xuất lịch hẹn từ tin nhắn, thư thoại."
            ]
          },
          {
            "heading": "10. Phối hợp đa ứng dụng & thiết bị Apple đồng bộ",
            "paragraphs": [
              "Siri AI hoạt động xuyên suốt giữa iPhone, iPad, Mac và hệ thống Smart Home, cho phép thực hiện chuỗi thao tác nhiều bước chỉ trong một câu nói tiếng Việt tự nhiên.",
              "Lưu ý: Để sử dụng Siri AI tiếng Việt, thiết bị cần thuộc dòng máy hỗ trợ Apple Intelligence (từ iPhone 15 Pro trở lên, iPad/Mac chip M-series) và đã nâng cấp lên iOS/iPadOS/macOS 27.3 trở lên."
            ],
            "image": "ecosystem"
          }
        ]
      },
      "en": {
        "intro": "Starting with iOS 27.3, Siri AI powered by Apple Intelligence understands and responds in Vietnamese much more naturally. Here are 10 practical ways to get the most out of this smarter assistant across iPhone, iPad, and Mac.",
        "sections": [
          {
            "heading": "1. Bulk-clean your inbox in Apple Mail",
            "paragraphs": [
              "Once your email account is connected to Mail, you can ask Siri AI to sort, group, or move up to 1,000 emails at once into folders for work, school, or newsletters."
            ]
          },
          {
            "heading": "2. Pick top photos and create albums automatically",
            "paragraphs": [
              "Instead of scrolling through hundreds of shots after an event, ask Siri to select the best moments and organize them into a new memory album."
            ]
          },
          {
            "heading": "3. Find open slots and reschedule conflicting meetings",
            "paragraphs": [
              "When meetings overlap, Siri AI checks your Calendar availability, identifies the next open slot, and proposes a clean reschedule in seconds."
            ],
            "image": "calendar"
          },
          {
            "heading": "4. Manage Safari tabs and ask about on-screen pages",
            "paragraphs": [
              "Siri can group, move, or close multiple Safari tabs together and read the full web page or document on screen to answer specific questions."
            ],
            "image": "readPage"
          },
          {
            "heading": "5. Check sleep metrics and log health notes",
            "paragraphs": [
              "Ask for your average sleep score or longest run of the year, or have Siri quickly log medication times and daily health notes in the Health app."
            ]
          },
          {
            "heading": "6. Recognize dishes and look up nutrition facts",
            "paragraphs": [
              "With Visual Intelligence, pointing your camera or selecting a food photo lets you identify the dish and view clear nutritional insights on screen."
            ],
            "image": "nutrition"
          },
          {
            "heading": "7. Scan event posters and add them to Calendar",
            "paragraphs": [
              "When viewing a flyer or event schedule on iPhone or iPad, Siri AI extracts dates and times automatically and surfaces an instant Add to Calendar action."
            ],
            "image": "poster"
          },
          {
            "heading": "8. Search visually for products directly from your screen",
            "paragraphs": [
              "Spot an item you like in a photo or webpage and trigger visual search to find matching products across popular shopping platforms."
            ],
            "image": "visualSearch"
          },
          {
            "heading": "9. Draft text, summarize notes, and query via Spotlight",
            "paragraphs": [
              "From Spotlight or Type to Siri, ask Siri to draft emails based on your free calendar slots, summarize long notes, or extract reminders from voicemails and messages."
            ]
          },
          {
            "heading": "10. Cross-app workflows across the Apple ecosystem",
            "paragraphs": [
              "Siri AI works seamlessly across iPhone, iPad, Mac, and Smart Home accessories, handling multi-step requests from a single natural command.",
              "Note: Vietnamese Siri AI requires an Apple Intelligence-compatible device (iPhone 15 Pro or newer, or Apple silicon iPad/Mac) running version 27.3 or later."
            ],
            "image": "ecosystem"
          }
        ]
      },
      "zh": {
        "intro": "自 iOS 27.3 起，结合 Apple Intelligence 的 Siri AI 正式支持越南语，语义理解和对话响应更加自然。以下是在 iPhone、iPad 和 Mac 上最值得体验的 10 种实用方式。",
        "sections": [
          {
            "heading": "1. 在邮件应用中批量整理收件箱",
            "paragraphs": [
              "将邮箱绑定到系统“邮件”应用后，可让 Siri AI 一次性分类、归档或移动多达 1,000 封邮件，轻松区分工作、学习与推广信息。"
            ]
          },
          {
            "heading": "2. 自动挑选照片并生成相册",
            "paragraphs": [
              "聚会或旅行结束后，无需手动翻找数百张照片，让 Siri 筛选出精彩瞬间并自动创建新的回忆相册。"
            ]
          },
          {
            "heading": "3. 查找空闲时段并重新安排冲突日程",
            "paragraphs": [
              "遇到会议时间重叠时，Siri AI 会查看“日历”中的空档，并快速给出新的会议时间建议。"
            ],
            "image": "calendar"
          },
          {
            "heading": "4. 管理 Safari 标签页并针对页面内容提问",
            "paragraphs": [
              "Siri 支持批量整理或关闭 Safari 标签页，还能读取当前网页或文档的完整内容，直接回答你的细节问题。"
            ],
            "image": "readPage"
          },
          {
            "heading": "5. 查询睡眠数据并记录健康信息",
            "paragraphs": [
              "随时询问平均睡眠评分、年度最长跑步记录，或让 Siri 快速在“健康”应用中记录服药时间与日常体征。"
            ]
          },
          {
            "heading": "6. 识别餐食并查询营养成分",
            "paragraphs": [
              "结合视觉智能，对准食物拍照或选取美食图片即可识别菜品并展示营养价值评估。"
            ],
            "image": "nutrition"
          },
          {
            "heading": "7. 扫描活动海报并一键添加到日历",
            "paragraphs": [
              "在 iPhone 或 iPad 上查看活动海报或日程表时，Siri AI 可自动识别日期与时间并提供“添加到日历”快捷按钮。"
            ],
            "image": "poster"
          },
          {
            "heading": "8. 屏幕内直接进行商品视觉搜索",
            "paragraphs": [
              "在图片或网页中看到心仪物品时，可直接使用图像搜索在常见购物平台查找同款商品。"
            ],
            "image": "visualSearch"
          },
          {
            "heading": "9. 结合聚焦搜索撰写邮件、总结笔记",
            "paragraphs": [
              "在聚焦搜索或文字输入 Siri 界面中，可根据日历空闲时间自动起草邮件、提炼长笔记重点，或从语音留言中提取待办提醒。"
            ]
          },
          {
            "heading": "10. 跨应用与跨设备的 Apple 生态协同",
            "paragraphs": [
              "Siri AI 贯通 iPhone、iPad、Mac 及智能家居设备，一条自然指令即可串联多项操作。",
              "提示：体验越南语 Siri AI 需使用支持 Apple Intelligence 的机型（iPhone 15 Pro 及以上、搭载 M 系列芯片的 iPad/Mac）并升级至 27.3 及以上系统。"
            ],
            "image": "ecosystem"
          }
        ]
      }
    }
  },
  {
    "id": "one-ui-9-5-co-nhung-thay-doi-nao",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 10/Samsung-Mobile-One-UI-9.5-Beta_Main1-1.jpg",
    "introImage": "cover",
    "date": "17/12/2026",
    "source": "Nguồn: SamCenter",
    "sourceUrl": "https://samcenter.vn/tin-tuc/bai-viet/one-ui-9-5-co-nhung-thay-doi-nao",
    "category": {
      "vi": "Samsung / Android",
      "en": "Samsung / Android",
      "zh": "Samsung / Android"
    },
    "title": {
      "vi": "One UI 9.5 có thể mang đến những thay đổi nào khiến người dùng Galaxy mong chờ?",
      "en": "What's New in One UI 9.5 Beta: App Lock, Camera Presets, Live Effect & DeX",
      "zh": "One UI 9.5 Beta 带来哪些值得期待的新变化：应用锁、相机预设与 DeX 升级"
    },
    "summary": {
      "vi": "Tổng hợp các thay đổi nổi bật trong One UI 9.5 Beta (Android 17): khóa ứng dụng App Lock tích hợp, giao diện một tay trực quan, preset camera Pro/Pro Video, đọc DOCX/PPTX trong My Files, DeX đa cửa sổ và Mindful Note.",
      "en": "Explore expected One UI 9.5 upgrades across security (built-in App Lock), one-handed UI, Pro camera presets, Galaxy AI, DeX multitasking, and Samsung Health.",
      "zh": "汇总 One UI 9.5 Beta（基于 Android 17）在内置应用锁、单手界面、专业相机预设、Galaxy AI、DeX 多窗口与三星健康方面的重点升级。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 10/Samsung-Mobile-One-UI-9.5-Beta_Main1-1.jpg",
      "applock": "assets/images/news/tin tức 10/3.-App-Lock.jpg"
    },
    "captions": {
      "cover": "Mindful Note và các cải tiến trải nghiệm mới trên giao diện One UI 9.5 Beta.",
      "applock": "App Lock bổ sung lớp xác thực vân tay hoặc mã PIN trực tiếp cho từng ứng dụng trên Galaxy."
    },
    "content": {
      "vi": {
        "intro": "Dù vẫn phát triển trên nền Android 17 tương tự One UI 9, bản cập nhật One UI 9.5 Beta mang tới hàng loạt tinh chỉnh thiết thực tập trung vào trải nghiệm hằng ngày như khóa ứng dụng App Lock, hiệu ứng chiều sâu Live Effect trên màn hình khóa, preset cho Camera Pro/Pro Video và nâng cấp Samsung DeX.",
        "noteBox": "Lưu ý: Các tính năng dưới đây được tổng hợp từ chương trình One UI 9.5 Beta tính đến ngày 17/12/2026. Một số tính năng thử nghiệm hoặc phát hiện trong firmware có thể thay đổi trước khi bản ổn định phát hành chính thức.",
        "sections": [
          {
            "heading": "1. Lộ trình phát triển One UI 9.5 Beta",
            "paragraphs": [
              "Samsung công bố chương trình One UI 9.5 Beta ngày 18/11/2026 cho dòng Galaxy S26 Series tại một số thị trường. Tính đến 17/12/2026, giao diện này đã trải qua 3 bản thử nghiệm liên tiếp."
            ],
            "table": {
              "headers": [
                "Phiên bản",
                "Thời điểm công bố",
                "Nội dung nổi bật"
              ],
              "rows": [
                [
                  "One UI 9.5 Beta 1",
                  "18/11/2026",
                  "Giới thiệu App Lock, cải tiến camera, giao diện và Samsung Health."
                ],
                [
                  "One UI 9.5 Beta 2",
                  "02/12/2026",
                  "Khắc phục lỗi và bổ sung bản vá bảo mật tháng 12."
                ],
                [
                  "One UI 9.5 Beta 3",
                  "15/12/2026",
                  "Hoàn thiện độ ổn định App Lock, camera, Wi-Fi, Bluetooth và giao diện."
                ],
                [
                  "One UI 9.5 chính thức",
                  "Dự kiến đầu năm 2027",
                  "Chưa có lịch phát hành chính thức."
                ]
              ]
            }
          },
          {
            "heading": "2. App Lock: Khóa ứng dụng trực tiếp không cần phần mềm ngoài",
            "paragraphs": [
              "App Lock cho phép đặt lớp xác thực sinh trắc học hoặc mã khóa màn hình riêng cho từng ứng dụng ngay trong hệ điều hành. Ngoài việc chặn mở ứng dụng, tính năng còn che nội dung thông báo và thông tin trên widget của ứng dụng được bảo vệ."
            ],
            "image": "applock",
            "table": {
              "headers": [
                "Tiêu chí",
                "App Lock",
                "Secure Folder"
              ],
              "rows": [
                [
                  "Phương thức bảo vệ",
                  "Khóa quyền truy cập từng ứng dụng",
                  "Tạo không gian bảo mật tách biệt"
                ],
                [
                  "Vị trí ứng dụng",
                  "Nằm ngay trong giao diện thông thường",
                  "Quản lý bên trong thư mục bảo mật riêng"
                ],
                [
                  "Nhu cầu phù hợp",
                  "Hạn chế người khác mở app cá nhân nhanh chóng",
                  "Tách biệt hẳn tài khoản, app và dữ liệu nhạy cảm"
                ]
              ]
            }
          },
          {
            "heading": "3. Giao diện trực quan hơn và dễ thao tác bằng một tay",
            "bullets": [
              "Thanh tìm kiếm tối ưu ngón tay cái: Các ứng dụng Samsung Notes, My Files và Điện thoại đưa thanh tìm kiếm về vị trí dễ chạm hơn; bảng cài đặt nhanh cũng bổ sung ô tìm kiếm riêng.",
              "Hiệu ứng Live Effect màn hình khóa: Tạo chiều sâu bằng cách dịch chuyển chủ thể theo góc nghiêng của máy, kèm tùy chọn đồng hồ kim và hiển thị giây.",
              "Good Lock (Home Up) mở rộng: Tùy chỉnh hiệu ứng chuyển trang, biểu tượng, bố cục thư mục, hiệu ứng mở thư mục và gợi ý ứng dụng theo thói quen."
            ]
          },
          {
            "heading": "4. Camera được sắp xếp gọn hơn với preset Pro & Pro Video",
            "paragraphs": [
              "Samsung gom nhóm các thiết lập quan trọng trong ứng dụng Camera về khu vực điều khiển dễ với tay hơn, đồng thời tinh chỉnh thanh zoom quanh nút chụp.",
              "Điểm nâng cấp nổi bật là khả năng tạo preset lưu sẵn thông số trong chế độ Pro và Pro Video (hữu ích khi chụp đêm, chụp sản phẩm, quay vlog), kèm hiển thị tiêu cự thay cho mức zoom và giao diện kiểm soát micro trực quan hơn. Lưu ý tính năng này áp dụng cho thiết bị hỗ trợ đầy đủ Pro/Pro Video, không gồm bản Lite."
            ]
          },
          {
            "heading": "5. Galaxy AI và đọc trực tiếp tài liệu DOCX/PPTX",
            "paragraphs": [
              "Phân tích firmware One UI 9.5 Beta 1 từ Android Authority hé lộ hơn 30 công cụ AI gắn với thế hệ Galaxy S27 đang được phát triển, như Recompose (đổi góc nhìn/bố cục ảnh bằng AI), Gen Video (tạo video từ ảnh), AI Select nâng cao (nhận diện bảng dữ liệu), Scam Detection nâng cao và Now Brief nâng cao. Tuy nhiên Samsung chưa xác nhận phạm vi thiết bị hay chính sách thu phí.",
              "Bên cạnh đó, trình đọc tích hợp trong My Files (File của bạn) đã bổ sung khả năng mở trực tiếp tệp Microsoft Word (DOCX) và PowerPoint (PPTX), bên cạnh PDF và TXT trước đó."
            ]
          },
          {
            "heading": "6. Samsung DeX, bảo mật và sức khỏe số",
            "bullets": [
              "Samsung DeX đa nhiệm linh hoạt: Cho phép sắp xếp ứng dụng vào các góc và chia không gian làm việc thành 2, 3 hoặc 4 khu vực tùy dòng máy hỗ trợ.",
              "Privacy Display tự động theo ứng dụng: Trên phần cứng màn hình tương thích như Galaxy S26 Ultra, hệ thống có thể tự bật chống nhìn trộm cho app đã khóa, duyệt web bí mật, album riêng tư và ghi chú bảo mật.",
              "Xác thực sinh trắc học linh hoạt: Cho phép chọn giữa nhận diện khuôn mặt hoặc vân tay mượt hơn nếu cả hai đã đăng ký.",
              "Samsung Health & Digital Wellbeing: Bổ sung Mindful Note (ghi nhật ký cảm xúc), mở rộng Medications (nhắc lịch dùng thuốc/vitamin) và Pause before app launch (tạm dừng 10 giây trước khi mở ứng dụng dễ gây xao nhãng)."
            ]
          },
          {
            "heading": "7. So sánh nhanh One UI 9 và One UI 9.5 Beta",
            "paragraphs": [
              "One UI 9.5 Beta 3 (15/12/2026) ghi nhận 16 hạng mục sửa lỗi (Wi-Fi, Bluetooth, camera, App Lock, âm thanh, giao diện và bản vá bảo mật 05/12/2026), hướng đến độ ổn định tốt hơn dù chưa đủ dữ liệu đo độc lập về tốc độ hay pin."
            ],
            "table": {
              "headers": [
                "Tiêu chí",
                "One UI 9",
                "One UI 9.5 Beta"
              ],
              "rows": [
                [
                  "Nền tảng Android",
                  "Android 17",
                  "Android 17"
                ],
                [
                  "Khóa ứng dụng",
                  "Secure Folder hoặc giải pháp tương thích",
                  "Bổ sung App Lock tích hợp"
                ],
                [
                  "Camera",
                  "Giao diện hiện hành",
                  "Giao diện gọn hơn, thêm preset Pro/Pro Video"
                ],
                [
                  "Màn hình khóa",
                  "Tùy chọn hiện hành",
                  "Live Effect và mở rộng đồng hồ"
                ],
                [
                  "My Files",
                  "Đọc PDF, TXT",
                  "Bổ sung đọc DOCX, PPTX"
                ],
                [
                  "Samsung DeX",
                  "Quản lý cửa sổ hiện hành",
                  "Chia bố cục 2, 3, 4 cửa sổ"
                ],
                [
                  "Samsung Health",
                  "Tiện ích hiện hành",
                  "Thêm Mindful Note & mở rộng Medications"
                ],
                [
                  "Digital Wellbeing",
                  "Theo dõi thời gian dùng",
                  "Thêm tạm dừng 10 giây trước khi mở app"
                ]
              ]
            }
          },
          {
            "heading": "8. Thời điểm phát hành và câu hỏi thường gặp",
            "paragraphs": [
              "One UI 9.5 được kỳ vọng ra mắt ổn định cùng dòng Galaxy S27 Series vào đầu năm 2027, sau đó mở rộng cho các máy Galaxy đủ điều kiện. Hiện Samsung chưa công bố lịch nâng cấp chính thức tại Việt Nam."
            ],
            "bullets": [
              "One UI 9.5 chạy Android bao nhiêu? Android 17 (tương tự One UI 9).",
              "App Lock có hỗ trợ vân tay không? Có, hỗ trợ sinh trắc học hoặc mã khóa màn hình.",
              "Galaxy S25 Ultra có được cập nhật không? Còn nằm trong thời hạn hỗ trợ dài hạn nhưng chưa có lịch cụ thể.",
              "Có nên cài bản Beta ngay? Nếu dùng máy làm thiết bị chính cho công việc và ngân hàng, nên chờ bản ổn định phát hành chính thức."
            ]
          },
          {
            "heading": "9. Kết luận",
            "paragraphs": [
              "One UI 9.5 tập trung hoàn thiện những trải nghiệm thiết thực nhất cho người dùng Galaxy: bảo mật từng ứng dụng với App Lock, thao tác một tay gọn hơn, điều khiển camera chuyên sâu, đọc nhanh DOCX/PPTX và đa nhiệm Samsung DeX linh hoạt hơn."
            ]
          }
        ]
      }
    }
  },
    {
    "id": "icloud-plus-apple-tv-apple-arcade",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 7/db2fd7efbe18cdb2cc9bc78cb988d380.jpg",
    "introImage": "cover",
    "date": "16/12/2026",
    "source": "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
    "sourceUrl": "https://www.topzone.vn/tekzone/icloud-plus-apple-tv-apple-arcade-6598287",
    "category": {
      "vi": "Dịch vụ Apple",
      "en": "Apple Services",
      "zh": "Apple 服务"
    },
    "title": {
      "vi": "Gói iCloud+ từ 25.000đ tại Việt Nam nay có thêm Apple TV, Apple Arcade và Apple Music Tuyển Chọn",
      "en": "iCloud+ From 25,000 VND in Vietnam Now Includes Apple TV, Apple Arcade and Apple Music Curated",
      "zh": "越南区 25,000 越南盾起的 iCloud+ 现已新增 Apple TV、Apple Arcade 与 Apple Music 精选电台"
    },
    "summary": {
      "vi": "Từ 15/12/2026, người đăng ký iCloud+ tại Việt Nam (giá khởi điểm 25.000đ/tháng) được dùng thêm Apple TV, Apple Arcade và Apple Music Tuyển Chọn không mất thêm phí, chia sẻ tối đa 5 thành viên gia đình.",
      "en": "Starting December 15, 2026, iCloud+ subscribers in Vietnam gain access to Apple TV, Apple Arcade, and curated Apple Music stations at no extra cost, starting at 25,000 VND/month.",
      "zh": "自 2026 年 12 月 15 日起，越南区 iCloud+ 订阅用户无需额外付费即可畅享 Apple TV、Apple Arcade 以及 Apple Music 精选内容，月费低至 25,000 越南盾。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 7/db2fd7efbe18cdb2cc9bc78cb988d380.jpg",
      "img1": "assets/images/news/tin tức 7/icloud-plus-apple-tv-apple-arcade-tz-1-1797304753184-9z58m8639329267534172067.jpg",
      "img2": "assets/images/news/tin tức 7/icloud-plus-apple-tv-apple-arcade-tz-2-1797301663226-bd0u73639329236633940154.jpg",
      "img3": "assets/images/news/tin tức 7/icloud-plus-apple-tv-apple-arcade-tz-3-1797301664974-w4r74b639329236651497293.jpg"
    },
    "captions": {
      "cover": "Apple Arcade cùng Apple TV nay được tích hợp sẵn trong gói iCloud+ tại Việt Nam.",
      "img1": "Áp phích Ted Lasso cùng kho Apple Originals trong ứng dụng Apple TV trên iPhone.",
      "img2": "Tab Trang Chủ Apple Music hiển thị danh sách đài phát không quảng cáo Tuyển Chọn.",
      "img3": "Gói iCloud+ từ 25.000đ/tháng kết hợp lưu trữ đám mây với phim ảnh, game và âm nhạc."
    },
    "content": {
      "vi": {
        "intro": "Từ ngày 15/12/2026, người đăng ký iCloud+ tại Việt Nam được truy cập Apple TV, Apple Arcade và Apple Music Tuyển Chọn mà không phải trả thêm phí. Gói lưu trữ này có giá khởi điểm chỉ từ 25.000đ mỗi tháng, vừa đảm bảo sao lưu an toàn vừa mở rộng kho giải trí trên toàn hệ sinh thái Apple.",
        "noteBox": "Lưu ý: Giá gói dịch vụ được cập nhật ngày 15/12/2026, có thể thay đổi tùy thời điểm và khu vực. Gói từ 200GB mở thêm nhiều tính năng Siri AI và Apple Intelligence chọn lọc.",
        "sections": [
          {
            "heading": "1. iCloud+ ở Việt Nam có thêm quyền lợi gì?",
            "paragraphs": [
              "Bên cạnh dung lượng lưu trữ lớn hơn, Lời Mời Apple và các tính năng bảo vệ quyền riêng tư nâng cao, người dùng iCloud+ tại Việt Nam từ 15/12/2026 được bổ sung thêm ba dịch vụ giải trí miễn phí đi kèm trong gói:"
            ]
          },
          {
            "heading": "Apple TV với các series và phim đoạt giải",
            "paragraphs": [
              "Bạn có thể thưởng thức phim chính kịch, hài kịch, phim lẻ, phim tài liệu cùng nội dung cho trẻ em và gia đình cập nhật hàng tuần. Kho Apple Originals đã đạt hơn 900 chiến thắng và hơn 3.900 đề cử với nhiều tác phẩm nổi bật như Ted Lasso, F1, Cắt Rời Ký Ức (Severance), Giai Điệu Con Tim (CODA), Bí Ẩn Thị Trấn Widow's Bay, Chuyện Hãng Phim (The Studio), Kẻ Lạc Loài (Pluribus) và Hành Trình Bản Lĩnh (Being Heumann).",
              "Ứng dụng Apple TV hiện có mặt trên hơn 1 tỷ màn hình gồm iPhone, iPad, Mac, Apple TV 4K, TV thông minh, máy chơi game và nền tảng web tv.apple.com."
            ],
            "image": "img1"
          },
          {
            "heading": "Apple Arcade có hơn 200 tựa game không quảng cáo",
            "paragraphs": [
              "Kho game tuyển chọn không giới hạn, hoàn toàn không chứa quảng cáo và không có mục mua hàng trong ứng dụng, hỗ trợ chơi ngoại tuyến mượt mà trên iPhone, iPad, Mac và Apple TV 4K qua tab Arcade trong App Store hoặc ứng dụng Apple Games."
            ],
            "bullets": [
              "Thể thao & mô phỏng: Football Manager 27 Touch, NBA 2K27 Arcade Edition, Madden NFL 27 Arcade Edition, Ultimate Pool Battle+",
              "Giải trí & gia đình: Hello Kitty Island Adventure, Angry Birds Reloaded, Sneaky Sasquatch, Cooking Mama: Cuisine!, Block Blast!+, Subway Surfers+"
            ]
          },
          {
            "heading": "Apple Music Tuyển Chọn và ưu đãi gói Apple Music đầy đủ",
            "paragraphs": [
              "Người dùng được nghe các đài phát không quảng cáo, nhạc theo khu vực, Top Bài Hát, thập niên 80 và 90 ngay ở tab Trang Chủ trong ứng dụng Apple Music.",
              "Nếu muốn sử dụng Âm Thanh Không Gian (Spatial Audio), Dịch Lời Bài Hát và AutoMix, bạn có thể nâng cấp gói Apple Music đầy đủ với giá ưu đãi 55.000đ/tháng (Cá Nhân) hoặc 79.000đ/tháng (Gia Đình). Trường hợp dùng qua Chia Sẻ Trong Gia Đình, mức giảm giá chỉ áp dụng cho người trực tiếp thanh toán gói iCloud+."
            ],
            "image": "img2"
          },
          {
            "heading": "2. Giá iCloud+ tại Việt Nam là bao nhiêu?",
            "paragraphs": [
              "Gói 50GB có mức giá khởi điểm từ 25.000đ mỗi tháng, kèm các mức dung lượng cao hơn theo nhu cầu. Bạn có thể chia sẻ gói qua Chia Sẻ Trong Gia Đình cho tối đa 5 thành viên khác.",
              "Đáng chú ý, các gói iCloud+ từ 200GB trở lên cho phép truy cập thêm nhiều tính năng Siri AI và các công cụ Apple Intelligence chọn lọc như chỉnh sửa hình ảnh và tự động hóa cùng Phím Tắt."
            ],
            "image": "img3"
          },
          {
            "heading": "3. Người đang đăng ký Apple TV hoặc Apple Arcade riêng lẻ cần biết gì?",
            "paragraphs": [
              "Bạn vẫn tiếp tục sử dụng không gián đoạn thông qua gói iCloud+. Hiện tại, Apple TV và Apple Arcade không còn khả dụng dưới dạng đăng ký riêng lẻ trực tiếp qua Apple tại Việt Nam. Để kiểm tra trạng thái hoặc đổi dung lượng, hãy mở ứng dụng Cài Đặt trên iPhone, iPad hoặc Mac."
            ]
          }
        ]
      },
      "en": {
        "intro": "From December 15, 2026, iCloud+ subscribers in Vietnam (starting at 25,000 VND/month) receive Apple TV, Apple Arcade, and Apple Music curated stations at no additional charge.",
        "sections": [
          {
            "heading": "1. New Included Benefits",
            "paragraphs": [
              "Includes award-winning Apple Originals on Apple TV, 200+ ad-free games on Apple Arcade with offline play, and curated ad-free Apple Music stations. Subscribers also get discounted full Apple Music plans (55,000 VND Personal / 79,000 VND Family)."
            ],
            "image": "img1"
          },
          {
            "heading": "2. Pricing & Family Sharing",
            "paragraphs": [
              "Starts at 25,000 VND/month for 50GB and supports Family Sharing with up to 5 others. Plans of 200GB+ unlock additional Siri AI and Apple Intelligence tools."
            ],
            "image": "img3"
          }
        ]
      },
      "zh": {
        "intro": "自 2026 年 12 月 15 日起，越南区 iCloud+ 用户（50GB 起价 25,000 越南盾/月）可免费享有 Apple TV、Apple Arcade 和 Apple Music 精选电台。",
        "sections": [
          {
            "heading": "1. 新增权益",
            "paragraphs": [
              "包含 Apple TV 获奖原创剧集与电影、200 余款无广告离线游戏 Apple Arcade，以及 Apple Music 无广告精选电台；完整版 Apple Music 享受优惠月费（个人 55,000 越南盾 / 家庭 79,000 越南盾）。"
            ],
            "image": "img1"
          },
          {
            "heading": "2. 价格与家庭共享",
            "paragraphs": [
              "50GB 档位每月 25,000 越南盾起，最多可与 5 位家庭成员共享；200GB 及以上档位还解锁更多 Siri AI 与 Apple Intelligence 功能。"
            ],
            "image": "img3"
          }
        ]
      }
    }
  },
  {
    id: "siri-ai-10-cach-dung-dang-thu",
    isLatest: false,
    thumbnail:
      "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-1-1797301581672-497xgu639329235818253872.jpg",
    introImage: "cover",
    date: "15/12/2026",
    source: "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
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
        "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-1-1797301581672-497xgu639329235818253872.jpg",
      calendar:
        "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-2-1797301583483-thqki2639329235836302229.jpg",
      nutrition:
        "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-3-1797304759637-kwq2td639329267597326595.jpg",
      readPage:
        "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-4-1797303455773-mhxjpl639329254558940264.jpg",
      poster:
        "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-5-1797301630415-jq95t7639329236305944129.jpg",
      ecosystem:
        "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-6-1797301701894-2spfyo639329237020797144.jpg",
      visualSearch:
        "assets/images/news/tin tức 4/tinh-nang-dang-thu-voi-siri-ai-tz-7-1797303460951-gmvckv639329254610418454.jpg",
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
    isLatest: false,
    thumbnail:
      "assets/images/news/tin tức 3/ios-27-3-ra-mat-co-gi-moi-tz-1-1797301550321-xzof7p639329235506356975.jpg",
    introImage: "siriCalendar",
    date: "15/12/2026",
    source: "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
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
        "assets/images/news/tin tức 3/ios-27-3-ra-mat-co-gi-moi-tz-1-1797301550321-xzof7p639329235506356975.jpg",
      healthApp:
        "assets/images/news/tin tức 3/ios-27-3-ra-mat-co-gi-moi-tz-2-1797301552248-spabt1639329235525673226.jpg",
      iphoneDuo:
        "assets/images/news/tin tức 3/ios-27-3-ra-mat-co-gi-moi-tz-3-1797301553797-iu5rf8639329235539660643.jpg",
      safariEcosystem:
        "assets/images/news/tin tức 3/ios-27-3-ra-mat-co-gi-moi-tz-4-1797301555344-llir80639329235555300089.jpg",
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
    isLatest: false,
    thumbnail:
      "assets/images/news/tin tức 2/79952cf02e64f4b5ad9164259de12f1e.jpg",
    introImage: "cover",
    date: "15/12/2026",
    source: "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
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
        "assets/images/news/tin tức 2/79952cf02e64f4b5ad9164259de12f1e.jpg",
      ipadQa:
        "assets/images/news/tin tức 2/siri-ai-tieng-viet-tz-1-1797303411236-v7inud639329254115041750.jpg",
      composeEmail:
        "assets/images/news/tin tức 2/siri-ai-tieng-viet-tz-2-1797300986757-sh3xio639329229870077446.jpg",
      writingAssist:
        "assets/images/news/tin tức 2/siri-ai-tieng-viet-tz-3-1797300988341-0kgcs0639329229885400009.jpg",
      visualMenu:
        "assets/images/news/tin tức 2/siri-ai-tieng-viet-tz-4-1797300989916-sd98pv639329229901050097.jpg",
      askSiriBar:
        "assets/images/news/tin tức 2/siri-ai-tieng-viet-tz-5-1797300991481-f534pw639329229916329028.jpg",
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
      "assets/images/news/tin tức 1/ios-27-3-rc-co-gi-moi-tz-thumbnail-techconghe.jpg",
    date: "14/12/2026",
    source: "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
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
      iphoneDuo: "assets/images/news/tin tức 1/ios-27-3-rc-co-gi-moi-tc-1.jpg",
      safari: "assets/images/news/tin tức 1/ios-27-3-rc-co-gi-moi-tc-2.jpg",
      health: "assets/images/news/tin tức 1/ios-27-3-rc-co-gi-moi-tc-3.jpg",
      siri: "assets/images/news/tin tức 1/ios-27-3-rc-co-gi-moi-tc-4.jpg",
      compatibility: "assets/images/news/tin tức 1/ios-27-3-rc-co-gi-moi-tc-5.jpg",
      updateSettings: "assets/images/news/tin tức 1/ios-27-3-beta-3-cap-nhat-6.jpg",
      updateBeta: "assets/images/news/tin tức 1/ios-27-3-beta-3-cap-nhat-7.jpg",
      updateNow: "assets/images/news/tin tức 1/ios-27-3-beta-3-cap-nhat-8.jpg",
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
  {
    "id": "app-store-awards-2026-ung-dung-game-duoc-vinh-danh",
    "isLatest": false,
    "thumbnail": "assets/images/news/tin tức 8/nguoi-thang-app-store-awards-2026-thumbnail-tekzone.jpg",
    "introImage": "cover",
    "date": "04/12/2026",
    "source": "Tác giả: Nguyễn Tường Vy, Nguồn: TopZone",
    "category": {
      "vi": "App Store",
      "en": "App Store",
      "zh": "App Store"
    },
    "title": {
      "vi": "App Store Awards 2026 vinh danh 17 ứng dụng và game: (Not Boring) Camera dùng Siri AI, BALL x PIT",
      "en": "App Store Awards 2026 Honors 17 Apps and Games: (Not Boring) Camera with Siri AI, BALL x PIT",
      "zh": "2026 年 App Store 大奖揭晓 17 款获奖应用与游戏：(Not Boring) Camera、BALL x PIT 领衔"
    },
    "summary": {
      "vi": "Apple công bố 17 ứng dụng và game chiến thắng App Store Awards 2026 từ 45 đề cử trên iPhone, iPad, Mac, Vision Pro, Apple Watch, Apple TV và Apple Arcade, cùng 6 giải Tác động văn hóa.",
      "en": "Apple announces 17 App Store Awards 2026 winners selected from 45 finalists across iPhone, iPad, Mac, Vision Pro, Watch, TV, and Arcade, plus 6 Cultural Impact winners.",
      "zh": "苹果从 45 款入围作品中评选出 17 款 2026 年 App Store 大奖获奖应用与游戏，涵盖全部苹果平台以及 6 项文化影响力大奖。"
    },
    "images": {
      "cover": "assets/images/news/tin tức 8/nguoi-thang-app-store-awards-2026-thumbnail-tekzone.jpg",
      "img1": "assets/images/news/tin tức 8/nguoi-thang-app-store-awards-2026-1.jpg",
      "img2": "assets/images/news/tin tức 8/nguoi-thang-app-store-awards-2026-2.jpg",
      "img3": "assets/images/news/tin tức 8/nguoi-thang-app-store-awards-2026-3.jpg",
      "img4": "assets/images/news/tin tức 8/nguoi-thang-app-store-awards-2026-4.jpg"
    },
    "captions": {
      "cover": "17 ứng dụng và game xuất sắc nhất được vinh danh tại App Store Awards 2026.",
      "img3": "Game PowerWash Simulator rửa sạch tượng đá trên iPad (Game Apple Arcade của năm).",
      "img1": "Ứng dụng Mockup phác thảo giao diện app trên iPad (Ứng dụng iPad của năm).",
      "img2": "Khung cảnh mùa thu trong game Arknights: Endfield (Game iPad của năm).",
      "img4": "Tiệm sách nhỏ ven biển trong game Tiny Bookshop (giải Tác động văn hóa)."
    },
    "content": {
      "vi": {
        "intro": "Danh sách ứng dụng và game được vinh danh tại App Store Awards 2026 gồm 17 cái tên được chọn từ 45 đề cử vừa lộ diện tối 03/12/2026 theo giờ Việt Nam. Nổi bật trên iPhone là ứng dụng chụp ảnh (Not Boring) Camera tích hợp Siri AI và tựa game phá gạch hành động BALL x PIT.",
        "sections": [
          {
            "heading": "1. App Store Awards 2026 vinh danh ứng dụng và game nào?",
            "paragraphs": [
              "Các ứng dụng và game năm nay được đội ngũ biên tập viên App Store toàn cầu lựa chọn dựa trên tiêu chí xuất sắc về kỹ thuật, thiết kế tinh tế và tác động thực tế tới cuộc sống người dùng, trải rộng trên iPhone, iPad, Mac, Apple Vision Pro, Apple Watch, Apple TV và Apple Arcade."
            ],
            "table": {
              "headers": [
                "Dòng máy / Nền tảng",
                "Ứng dụng của năm",
                "Game của năm"
              ],
              "rows": [
                [
                  "iPhone",
                  "(Not Boring) Camera",
                  "BALL x PIT"
                ],
                [
                  "iPad",
                  "Mockup",
                  "Arknights: Endfield"
                ],
                [
                  "Mac",
                  "Things 3",
                  "Big Walk"
                ],
                [
                  "Apple Vision Pro",
                  "Museas",
                  "Cueva de las Manos"
                ],
                [
                  "Apple Watch",
                  "Bevel",
                  "—"
                ],
                [
                  "Apple TV",
                  "Letterboxd",
                  "—"
                ],
                [
                  "Apple Arcade",
                  "—",
                  "PowerWash Simulator"
                ]
              ]
            },
            "image": "img3"
          },
          {
            "heading": "2. Chi tiết 4 ứng dụng và game iPhone, iPad được vinh danh năm 2026",
            "paragraphs": [
              "(Not Boring) Camera của Not Boring Software giành danh hiệu Ứng dụng iPhone của năm 2026 nhờ thiết kế nhiều màu sắc cùng loạt hiệu ứng hỗ trợ các kỹ thuật chụp sáng tạo. Nhờ tích hợp Siri AI, việc chụp ảnh, chuyển camera hay hẹn giờ trên iPhone trở nên trực quan và nhanh gọn hơn.",
              "Trên iPad, Mockup của Apprime Studio đạt giải Ứng dụng của năm nhờ khả năng phác thảo thiết kế app và website dễ dàng. Công cụ còn tích hợp Siri mở rộng để tạo bản phác thảo mới hoặc tìm lại dự án chỉ bằng câu lệnh."
            ],
            "image": "img1"
          },
          {
            "heading": "Hai tựa game iPhone và iPad nổi bật",
            "paragraphs": [
              "BALL x PIT của Devolver đoạt giải Game iPhone của năm 2026, giữ lối chơi phá gạch truyền thống nhưng pha thêm yếu tố hành động, chiến thuật và phong cách retro đầy cuốn hút.",
              "Trên iPad, Arknights: Endfield từ GRYPH FRONTIER giành giải Game của năm. Tựa game nhập vai hành động đa thể loại này mang lại trải nghiệm vừa xây dựng nhà máy vận hành trơn tru vừa tung chuỗi combo chiến đấu mãn nhãn."
            ],
            "image": "img2"
          },
          {
            "heading": "3. Hạng mục Tác động văn hóa vinh danh 6 ứng dụng và game",
            "paragraphs": [
              "Sáu đại diện giành giải Cultural Impact (Tác động văn hóa) năm 2026 tạo nên những trải nghiệm kết nối chân thực, mở rộng góc nhìn và hỗ trợ cộng đồng nhờ thiết kế dễ tiếp cận:"
            ],
            "image": "img4",
            "bullets": [
              "Hearing Buddy (Krager Labs): Hỗ trợ người khiếm thính hoặc nghe kém theo kịp hội thoại hằng ngày bằng phụ đề trực tiếp xử lý hoàn toàn trên máy.",
              "Unedo: Dạy đọc, nói tiếng Tây Ban Nha và giải thích các biến thể ngôn ngữ giúp người học hiểu sâu văn hóa bản địa.",
              "setlog - friends camera: Mạng xã hội khép kín cho nhóm bạn thân chia sẻ video ngắn không chỉnh sửa để lưu giữ đời thường.",
              "and Roger (Kodansha): Câu chuyện tương tác giàu cảm xúc và hy vọng về cuộc sống với chứng sa sút trí tuệ cùng người chăm sóc.",
              "Consume Me (Hexecutable): Game mô phỏng đời sống bán tự truyện hài hước, ấm áp phản ánh áp lực thường ngày của tuổi teen.",
              "Tiny Bookshop (Skystone Games): Cho người chơi quản lý tiệm sách nhỏ ven biển và giới thiệu sách đến cư dân thị trấn."
            ]
          }
        ],
        "noteBox": "Lưu ý: Một số ứng dụng và game có thể chưa hỗ trợ tiếng Việt hoặc chưa phát hành trên App Store Việt Nam. Hãy tìm đúng tên tiếng Anh trên App Store để kiểm tra trước khi tải."
      },
      "en": {
        "intro": "Apple revealed 17 winners of the App Store Awards 2026 from 45 finalists across all Apple platforms, led on iPhone by (Not Boring) Camera with Siri AI and BALL x PIT.",
        "sections": [
          {
            "heading": "1. Full Platform Winners",
            "paragraphs": [
              "Selected for technical excellence, thoughtful design, and meaningful real-world impact across iPhone, iPad, Mac, Vision Pro, Apple Watch, Apple TV, and Apple Arcade."
            ],
            "table": {
              "headers": [
                "Platform",
                "App of the Year",
                "Game of the Year"
              ],
              "rows": [
                [
                  "iPhone",
                  "(Not Boring) Camera",
                  "BALL x PIT"
                ],
                [
                  "iPad",
                  "Mockup",
                  "Arknights: Endfield"
                ],
                [
                  "Mac",
                  "Things 3",
                  "Big Walk"
                ],
                [
                  "Apple Vision Pro",
                  "Museas",
                  "Cueva de las Manos"
                ],
                [
                  "Apple Watch",
                  "Bevel",
                  "—"
                ],
                [
                  "Apple TV",
                  "Letterboxd",
                  "—"
                ],
                [
                  "Apple Arcade",
                  "—",
                  "PowerWash Simulator"
                ]
              ]
            },
            "image": "img3"
          },
          {
            "heading": "2. Cultural Impact Winners",
            "paragraphs": [
              "Six Cultural Impact honorees: Hearing Buddy, Unedo, setlog - friends camera, and Roger, Consume Me, and Tiny Bookshop."
            ],
            "image": "img4"
          }
        ]
      },
      "zh": {
        "intro": "苹果正式公布 2026 年 App Store 大奖 17 款获奖作品，iPhone 年度应用与游戏分别由支持 Siri AI 的 (Not Boring) Camera 与复古打砖块游戏 BALL x PIT 摘得。",
        "sections": [
          {
            "heading": "1. 各平台年度获奖名单",
            "paragraphs": [
              "涵盖 iPhone、iPad、Mac、Vision Pro、Apple Watch、Apple TV 和 Apple Arcade 全部平台。"
            ],
            "table": {
              "headers": [
                "平台",
                "年度应用",
                "年度游戏"
              ],
              "rows": [
                [
                  "iPhone",
                  "(Not Boring) Camera",
                  "BALL x PIT"
                ],
                [
                  "iPad",
                  "Mockup",
                  "Arknights: Endfield"
                ],
                [
                  "Mac",
                  "Things 3",
                  "Big Walk"
                ],
                [
                  "Apple Vision Pro",
                  "Museas",
                  "Cueva de las Manos"
                ],
                [
                  "Apple Watch",
                  "Bevel",
                  "—"
                ],
                [
                  "Apple TV",
                  "Letterboxd",
                  "—"
                ],
                [
                  "Apple Arcade",
                  "—",
                  "PowerWash Simulator"
                ]
              ]
            },
            "image": "img3"
          }
        ]
      }
    }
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
    "Mặc định": "Default",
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
    "Mặc định": "默认",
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
    "Nguồn giá:": "Price source:",
    "Đánh giá:": "Note:",
    "Lưu ý:": "Note:",
    "Phiên bản giới hạn": "Limited Edition",
    "Hai phiên bản": "Two variants",
    "Phiên bản 5G màu Vàng Gold": "5G Gold Edition",
    "Phiên bản": "Variant",
    "Hỗ trợ kết nối 5G": "5G connectivity",
    "Flagship gập siêu mỏng": "Ultra-thin foldable flagship",
    "zoom tốt hơn Fold 7": "better zoom than Fold 7",
    "Thiết kế gập ngoài thời trang": "Stylish outward-fold design",
    "Màn hình OLED gập": "Foldable OLED display",
    "hơi nóng khi chơi game lâu": "may run warm during long gaming",
    "chơi game vỏ mát": "cool gaming shell",
    "Thiết kế cụm camera ngang đặc trưng": "Signature horizontal camera bar",
    "Thiết kế viên thuốc màn hình trước": "Pill-shaped front cutout",
    "Dòng pin siêu bền": "Ultra-endurance battery series",
    "Dòng pin lớn": "Large battery series",
    "X Series bền bỉ": "Durable X Series",
    "Dòng Honor Play phổ thông": "Entry-level Honor Play series",
    "Màu xanh ngọc nổi bật": "Vibrant jade green",
    "Pin siêu khủng": "Massive battery",
    "LTPS phẳng": "Flat LTPS",
    "quạt tản nhiệt": "cooling fan",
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
    "Nguồn giá:": "价格来源：",
    "Đánh giá:": "实测：",
    "Lưu ý:": "提示：",
    "Phiên bản giới hạn": "限定版",
    "Hai phiên bản": "两个版本",
    "Phiên bản 5G màu Vàng Gold": "5G 金色版",
    "Phiên bản": "版本",
    "Hỗ trợ kết nối 5G": "支持 5G 网络",
    "Flagship gập siêu mỏng": "超薄折叠旗舰",
    "zoom tốt hơn Fold 7": "变焦优于 Fold 7",
    "Thiết kế gập ngoài thời trang": "时尚外折设计",
    "Màn hình OLED gập": "OLED 折叠屏",
    "hơi nóng khi chơi game lâu": "长时间游戏可能略热",
    "chơi game vỏ mát": "游戏机身清凉",
    "Thiết kế cụm camera ngang đặc trưng": "标志性横向镜头模组",
    "Thiết kế viên thuốc màn hình trước": "前置药丸挖孔设计",
    "Dòng pin siêu bền": "超长续航系列",
    "Dòng pin lớn": "大电池系列",
    "X Series bền bỉ": "耐用 X 系列",
    "Dòng Honor Play phổ thông": "Honor Play 入门系列",
    "Màu xanh ngọc nổi bật": "醒目玉绿色",
    "Pin siêu khủng": "超大电池",
    "LTPS phẳng": "直屏 LTPS",
    "quạt tản nhiệt": "散热风扇",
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

function normalizeLanguageCode(value) {
  const raw = String(value ?? "").trim().toLowerCase();
  if (raw === "en" || raw === "en-us" || raw === "en-gb") return "en";
  if (raw === "zh" || raw === "zh-cn" || raw === "zh-hans" || raw === "cn") return "zh";
  if (raw === "vi" || raw === "vi-vn" || raw === "vn") return "vi";
  return "";
}

function readStoredLanguage() {
  try {
    const keys = ["site_lang", "webtt_lang", "lg_nav_lang", "lang"];
    for (const key of keys) {
      const normalized = normalizeLanguageCode(localStorage.getItem(key));
      if (normalized && Object.prototype.hasOwnProperty.call(TRANSLATIONS, normalized)) {
        return normalized;
      }
    }
  } catch (_) {}
  return "vi";
}

function saveStoredLanguage(lang) {
  const normalized = normalizeLanguageCode(lang) || "vi";
  try {
    localStorage.setItem("site_lang", normalized);
  } catch (_) {}
  return normalized;
}

function safeUrl(rawUrl, fallback = "") {
  const value = String(rawUrl ?? "").trim();
  if (!value) return fallback;
  if (/^(?:javascript|vbscript):/i.test(value)) return fallback;
  if (/^data:/i.test(value)) {
    return /^data:image\/svg\+xml/i.test(value) ? value : fallback;
  }
  return value;
}

function t(key, values = {}) {
  const message =
    TRANSLATIONS[currentLanguage]?.[key] ?? TRANSLATIONS.vi?.[key] ?? "";
  return String(message).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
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

let activeNewsCategoryFilter = "ALL";

function safeNewsImgUrl(rawPath = "") {
  if (!rawPath) return "";
  try {
    return encodeURI(decodeURI(String(rawPath)));
  } catch {
    return encodeURI(String(rawPath));
  }
}

function estimateReadMinutes(article) {
  const c = article?.content?.[currentLanguage] || article?.content?.vi;
  if (!c) return 2;
  const parts = [c.intro || "", c.noteBox || ""];
  for (const s of c.sections || []) {
    parts.push(s.heading || "");
    if (Array.isArray(s.paragraphs)) parts.push(...s.paragraphs);
    if (Array.isArray(s.bullets)) parts.push(...s.bullets);
    if (Array.isArray(s.steps)) s.steps.forEach((st) => parts.push(st.heading || "", st.text || ""));
  }
  const words = parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 220));
}

function formatNewsIsoDate(dateStr) {
  const parts = String(dateStr || "").split("/");
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
  }
  return "2026-12-15";
}

function renderNewsImage(article, imageKey, alt, isHero = false) {
  const rawPath = article.images?.[imageKey];
  if (!rawPath) return "";
  const imageUrl = safeNewsImgUrl(rawPath);
  const caption = article.captions?.[imageKey] || "";
  const figClass = isHero ? "tw-ed-hero-figure" : "tw-ed-figure";
  return `
    <figure class="${figClass}">
      <img
        src="${escapeHtml(imageUrl)}"
        alt="${escapeHtml(caption || alt)}"
        loading="${isHero ? "eager" : "lazy"}"
        class="tw-ed-img"
        data-tw-zoom="${escapeHtml(imageUrl)}"
        data-tw-zoom-cap="${escapeHtml(caption || alt)}"
      />
      ${caption ? `<figcaption class="tw-ed-figcaption">${escapeHtml(caption)}</figcaption>` : ""}
    </figure>
  `;
}

function renderNewsArticleContent(article) {
  const content = article.content[currentLanguage] || article.content.vi;
  const title = article.title[currentLanguage] || article.title.vi;
  const coverImageHtml = article.introImage
    ? renderNewsImage(article, article.introImage, title, true)
    : "";
  const noteBoxHtml = content.noteBox
    ? `<aside class="tw-ed-note">${escapeHtml(content.noteBox)}</aside>`
    : "";

  const sectionsHtml = (content.sections || [])
    .map((section) => {
      const paragraphs = (section.paragraphs || [])
        .map((paragraph) => `<p class="tw-ed-p">${escapeHtml(paragraph)}</p>`)
        .join("");
      const tableHtml = section.table && Array.isArray(section.table.rows)
        ? `<div class="tw-ed-table-wrap"><table class="tw-ed-table"><thead><tr>${(section.table.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${section.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
        : "";
      const bullets = Array.isArray(section.bullets) && section.bullets.length
        ? `<ul class="tw-ed-ul">${section.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : "";

      if (section.steps) {
        return `
          <section class="tw-ed-section">
            <h2 class="tw-ed-h2">${escapeHtml(section.heading)}</h2>
            ${paragraphs}
            ${section.steps
              .map(
                (step) => `
                  <div>
                    <h3 class="tw-ed-h3">${escapeHtml(step.heading)}</h3>
                    <p class="tw-ed-p">${escapeHtml(step.text)}</p>
                    ${renderNewsImage(article, step.image, step.heading, false)}
                  </div>
                `,
              )
              .join("")}
          </section>
        `;
      }

      const isSubHeading = !/^\d+\./.test(String(section.heading || "").trim());
      const headingTag = isSubHeading ? "h3" : "h2";
      const headingCls = isSubHeading ? "tw-ed-h3" : "tw-ed-h2";

      return `
        <section class="tw-ed-section">
          <${headingTag} class="${headingCls}">${escapeHtml(section.heading)}</${headingTag}>
          ${paragraphs}
          ${tableHtml}
          ${bullets}
          ${renderNewsImage(article, section.image, section.heading, false)}
        </section>
      `;
    })
    .join("");

  return `${coverImageHtml}<p class="tw-ed-intro">${escapeHtml(content.intro)}</p>${noteBoxHtml}${sectionsHtml}`;
}

function getSavedEditorialTheme() {
  try {
    const v = localStorage.getItem("tw_news_reader_theme");
    if (v === "light" || v === "sepia" || v === "dark") return v;
  } catch {}
  return "light";
}

function ensureNewsLightbox() {
  let lb = document.getElementById("tw-news-lightbox");
  if (lb) return lb;
  lb = document.createElement("div");
  lb.id = "tw-news-lightbox";
  lb.className = "tw-news-lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Xem ảnh phóng to");
  lb.innerHTML = `
    <button type="button" class="tw-news-lightbox-close" aria-label="Đóng ảnh">&times;</button>
    <div style="display:flex;flex-direction:column;align-items:center;">
      <img src="" alt="" />
      <div class="tw-news-lightbox-cap"></div>
    </div>
  `;
  document.body.appendChild(lb);
  const closeLb = () => lb.classList.remove("is-open");
  lb.querySelector(".tw-news-lightbox-close")?.addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  return lb;
}

function ensureNewsModal() {
  let overlay = document.getElementById("news-reader-overlay");
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.id = "news-reader-overlay";
  overlay.className = "tw-editorial-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Đọc bài viết");
  overlay.setAttribute("data-tw-read-theme", getSavedEditorialTheme());
  overlay.innerHTML = `
    <div class="tw-editorial-topbar">
      <div class="tw-editorial-topbar-inner">
        <button type="button" class="tw-editorial-back" data-news-close>
          ← Quay lại Tin tức
        </button>
        <div class="tw-editorial-tools">
          <div class="tw-ed-paper-switch" role="group" aria-label="Chế độ nền đọc">
            <button type="button" class="tw-ed-paper-btn" data-ed-theme="light">Sáng</button>
            <button type="button" class="tw-ed-paper-btn" data-ed-theme="sepia">Giấy ấm</button>
            <button type="button" class="tw-ed-paper-btn" data-ed-theme="dark">Đêm</button>
          </div>
          <button type="button" class="tw-ed-icon-btn" data-news-share title="Sao chép liên kết" aria-label="Sao chép liên kết">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </button>
          <button type="button" class="tw-ed-icon-btn" data-news-close aria-label="Đóng bài viết">&times;</button>
        </div>
      </div>
    </div>
    <article id="news-reader-article" class="tw-editorial-article"></article>
  `;
  document.body.appendChild(overlay);

  const syncPaperBtns = (tVal) => {
    overlay.setAttribute("data-tw-read-theme", tVal);
    overlay.querySelectorAll("[data-ed-theme]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.edTheme === tVal);
    });
  };
  syncPaperBtns(getSavedEditorialTheme());

  overlay.querySelectorAll("[data-ed-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.edTheme || "light";
      try { localStorage.setItem("tw_news_reader_theme", next); } catch {}
      syncPaperBtns(next);
    });
  });

  overlay.querySelectorAll("[data-news-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeNewsModal(true, true));
  });

  overlay.querySelector("[data-news-share]")?.addEventListener("click", async () => {
    try { await navigator.clipboard?.writeText?.(window.location.href); } catch {}
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const lb = document.getElementById("tw-news-lightbox");
    if (lb?.classList.contains("is-open")) {
      lb.classList.remove("is-open");
      return;
    }
    if (overlay.classList.contains("is-open")) {
      closeNewsModal(true, true);
    }
  });

  window.addEventListener("hashchange", () => {
    const h = window.location.hash || "";
    const m = h.match(/^#tin-tuc\/([^/?#]+)/);
    if (m && m[1]) {
      if (activeNewsArticleId !== m[1]) openNewsModal(m[1], null, false);
    } else if (overlay.classList.contains("is-open")) {
      closeNewsModal(false, false);
    }
  });

  return overlay;
}

function renderNewsModalContent(articleId) {
  const article = NEWS_ARTICLES.find((item) => item.id === articleId);
  const overlay = document.getElementById("news-reader-overlay");
  if (!article || !overlay) return;

  const category = article.category[currentLanguage] || article.category.vi;
  const title = article.title[currentLanguage] || article.title.vi;
  const isoDate = formatNewsIsoDate(article.date);
  const mins = estimateReadMinutes(article);
  const artEl = overlay.querySelector("#news-reader-article");
  if (!artEl) return;

  const related = NEWS_ARTICLES.filter((x) => x.id !== article.id).slice(0, 3);
  const relatedHtml = related
    .map((r) => {
      const rt = r.title[currentLanguage] || r.title.vi;
      return `
        <button type="button" class="tw-ed-rel-card" data-news-open="${escapeHtml(r.id)}">
          <img src="${escapeHtml(safeNewsImgUrl(r.thumbnail))}" alt="${escapeHtml(rt)}" loading="lazy" class="tw-ed-rel-thumb" />
          <div>
            <div class="tw-ed-rel-title">${escapeHtml(rt)}</div>
            <div class="tw-ed-rel-meta">${escapeHtml(r.date)}</div>
          </div>
        </button>
      `;
    })
    .join("");

  artEl.innerHTML = `
    <nav class="tw-ed-breadcrumb" aria-label="Breadcrumb">
      <button type="button" data-news-close>Tin tức</button>
      <span aria-hidden="true">›</span>
      <span>${escapeHtml(category)}</span>
    </nav>
    <h1 class="tw-ed-h1">${escapeHtml(title)}</h1>
    <div class="tw-ed-meta">
      <span>Ngày đăng: <strong><time datetime="${escapeHtml(isoDate)}">${escapeHtml(article.date)}</time></strong></span>
      <span aria-hidden="true">•</span>
      <span><strong>${escapeHtml(article.source)}</strong></span>
      <span aria-hidden="true">•</span>
      <span>${mins} phút đọc</span>
    </div>
    ${renderNewsArticleContent(article)}
    ${
      related.length
        ? `<section class="tw-ed-related" aria-label="Bài viết liên quan">
            <h2 class="tw-ed-related-title">Bài viết liên quan</h2>
            <div class="tw-ed-related-grid">${relatedHtml}</div>
          </section>`
        : ""
    }
  `;

  overlay.scrollTop = 0;
  artEl.querySelectorAll("[data-news-close]").forEach((b) => {
    b.addEventListener("click", () => closeNewsModal(true, true));
  });
  artEl.querySelectorAll("[data-news-open]").forEach((b) => {
    b.addEventListener("click", () => openNewsModal(b.dataset.newsOpen, b, true));
  });
  artEl.querySelectorAll("[data-tw-zoom]").forEach((img) => {
    img.addEventListener("click", () => {
      const lb = ensureNewsLightbox();
      const lbImg = lb.querySelector("img");
      const lbCap = lb.querySelector(".tw-news-lightbox-cap");
      if (lbImg) {
        lbImg.src = img.dataset.twZoom;
        lbImg.alt = img.dataset.twZoomCap || "";
      }
      if (lbCap) lbCap.textContent = img.dataset.twZoomCap || "";
      lb.classList.add("is-open");
    });
  });
}

function closeNewsModal(restoreFocus = true, syncHash = true) {
  const overlay = document.getElementById("news-reader-overlay");
  if (!overlay) return;
  overlay.classList.remove("is-open");
  document.body.classList.remove("tw-news-reader-open");
  document.getElementById("tw-news-lightbox")?.classList.remove("is-open");
  activeNewsArticleId = null;
  syncOverlayScrollLock();
  syncBackgroundEffectsPause();

  if (syncHash && /^#tin-tuc\//.test(window.location.hash || "")) {
    history.replaceState(null, "", "#tin-tuc");
  }
  if (restoreFocus && newsModalTrigger?.isConnected) {
    newsModalTrigger.focus();
  }
  newsModalTrigger = null;
}

function openNewsModal(articleId, trigger = null, syncHash = true) {
  const article = NEWS_ARTICLES.find((item) => item.id === articleId);
  if (!article) return;

  const overlay = ensureNewsModal();
  closeTransientLayers("news");
  activeNewsArticleId = articleId;
  newsModalTrigger = trigger;
  renderNewsModalContent(articleId);
  overlay.classList.add("is-open");
  document.body.classList.add("tw-news-reader-open");
  syncOverlayScrollLock();
  syncBackgroundEffectsPause();

  if (syncHash && window.location.hash !== `#tin-tuc/${articleId}`) {
    history.pushState({ newsId: articleId }, "", `#tin-tuc/${articleId}`);
  }
  overlay.querySelector(".tw-editorial-back")?.focus();
}

function buildNewsCardsHtml(list = NEWS_ARTICLES) {
  return list.map((article) => {
    const category = article.category[currentLanguage] || article.category.vi;
    const title = article.title[currentLanguage] || article.title.vi;
    const summary = article.summary[currentLanguage] || article.summary.vi;
    const isoDate = formatNewsIsoDate(article.date);
    const thumbUrl = safeNewsImgUrl(article.thumbnail);
    const latestBadge = article.isLatest
      ? `<span class="tw-tz-badge tw-tz-badge--latest">${escapeHtml(t("news.latest"))}</span>`
      : "";
    return `
      <article class="tw-tz-row">
        <button type="button" class="tw-tz-row-btn" data-news-open="${escapeHtml(article.id)}" aria-label="${escapeHtml(t("news.readArticle"))}: ${escapeHtml(title)}">
          <div class="tw-tz-thumb-wrap">
            <img src="${escapeHtml(thumbUrl)}" alt="" aria-hidden="true" loading="lazy" class="tw-tz-thumb-blur" />
            <img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(title)}" loading="lazy" class="tw-tz-thumb-img" />
          </div>
          <div class="tw-tz-row-body">
            <div>
              <div class="tw-tz-badges">
                ${latestBadge}
                <span class="tw-tz-badge tw-tz-badge--cat">${escapeHtml(category)}</span>
              </div>
              <h3 class="tw-tz-title">${escapeHtml(title)}</h3>
              <p class="tw-tz-summary">${escapeHtml(summary)}</p>
            </div>
            <div class="tw-tz-meta">
              <span>Ngày đăng: <strong><time datetime="${escapeHtml(isoDate)}">${escapeHtml(article.date)}</time></strong></span>
              <span aria-hidden="true">•</span>
              <span>${escapeHtml(article.source)}</span>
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
      openNewsModal(button.dataset.newsOpen, button, true);
    });
  });
}

function renderNewsPage() {
  const categories = [
    ...new Set(NEWS_ARTICLES.map((a) => a.category?.[currentLanguage] || a.category?.vi).filter(Boolean)),
  ];
  const catSlot = document.getElementById("news-category-pills");
  if (catSlot) {
    const allCats = ["ALL", ...categories];
    catSlot.innerHTML = allCats
      .map((cat) => {
        const label = cat === "ALL" ? "Tất cả" : cat;
        const active = activeNewsCategoryFilter === cat;
        return `<button type="button" class="tw-news-cat-pill${active ? " is-active" : ""}" data-news-cat="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
      })
      .join("");
    catSlot.querySelectorAll("[data-news-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeNewsCategoryFilter = btn.dataset.newsCat || "ALL";
        renderNewsPage();
      });
    });
  }

  const filteredArticles =
    activeNewsCategoryFilter === "ALL"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter(
          (a) => (a.category?.[currentLanguage] || a.category?.vi) === activeNewsCategoryFilter,
        );

  const cardsHtml =
    Array.isArray(filteredArticles) && filteredArticles.length > 0
      ? buildNewsCardsHtml(filteredArticles)
      : `<div class="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 text-sm text-zinc-600">${escapeHtml(t("news.emptyUpdating"))}</div>`;

  const homeNewsGrid = document.getElementById("home-news-grid");
  if (homeNewsGrid) {
    homeNewsGrid.innerHTML = buildNewsCardsHtml(NEWS_ARTICLES);
    bindNewsOpenButtons(homeNewsGrid);
  }

  const newsGrid = document.getElementById("news-grid");
  if (newsGrid) {
    newsGrid.innerHTML = cardsHtml;
    bindNewsOpenButtons(newsGrid);
  }

  const blankPage = document.getElementById("blank-page-section");
  const content = blankPage?.querySelector(".mt-6");
  if (blankPage && content) {
    const placeholder = content.querySelector(".my-12");
    let newsList = content.querySelector("#news-list");
    if (!newsList) {
      newsList = document.createElement("div");
      newsList.id = "news-list";
      newsList.className = "flex flex-col";
      content.appendChild(newsList);
    }
    newsList.innerHTML = cardsHtml;
    bindNewsOpenButtons(newsList);
    if (placeholder) placeholder.classList.add("hidden");
  }

  const hashMatch = (window.location.hash || "").match(/^#tin-tuc\/([^/?#]+)/);
  if (hashMatch && hashMatch[1] && !activeNewsArticleId) {
    openNewsModal(hashMatch[1], null, false);
  }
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
  if (typeof window.setLiquidDockOccluded === "function") {
    window.setLiquidDockOccluded(anyOpen);
  }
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
  if (typeof window.setLiquidNavActiveView === "function") {
    const viewForDock =
      overrideKey === "products" || overrideKey === "phones"
        ? "phones"
        : overrideKey === "news"
          ? "news"
          : overrideKey === "home"
            ? "home"
            : currentView;
    window.setLiquidNavActiveView(viewForDock);
  }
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
  const siteTitle = isBrandPageMode() && selectedBrand && selectedBrand !== "ALL"
    ? t("brandPage.pageTitle", { brand: getBrandDisplayName(selectedBrand) })
    : t("site.title");
  if (siteTitle) document.title = siteTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  const descText = t("site.description");
  if (metaDesc && descText) metaDesc.setAttribute("content", descText);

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
  const normalized = normalizeLanguageCode(language) || "vi";
  currentLanguage = Object.prototype.hasOwnProperty.call(
    TRANSLATIONS,
    normalized,
  )
    ? normalized
    : "vi";
  document.documentElement.lang =
    currentLanguage === "zh" ? "zh-CN" : currentLanguage;
  saveStoredLanguage(currentLanguage);
  applyTranslations();
  renderBrandButtons();
  renderMobileDrawerBrands();
  if (isBrandPageMode()) {
    renderBrandPageHeader();
  }
  renderProducts();
  renderFeatured2026Hub();
  syncMobileBottomNav();
  renderSearchSuggestions(
    document.getElementById("search-input")?.value || "",
  );
  renderHero();
  renderNewsPage();
  if (typeof window.onLiquidGlassLangChange === "function") {
    window.onLiquidGlassLangChange(currentLanguage);
  }
  if (
    currentDetailProductId &&
    document.documentElement.classList.contains("tw-pd-active")
  ) {
    openDetailModal(currentDetailProductId, false, true, false);
  }
}

function initLanguageControl() {
  const toggle = document.getElementById("lang-toggle-btn");
  const menu = document.getElementById("lang-menu");

  currentLanguage = readStoredLanguage();
  saveStoredLanguage(currentLanguage);
  document.documentElement.lang =
    currentLanguage === "zh" ? "zh-CN" : currentLanguage;
  applyTranslations();

  if (!toggle || !menu) return;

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

// 12 hãng hiển thị trên bộ lọc theo đúng thứ tự
const ALLOWED_BRANDS = [
  "Apple",
  "Samsung",
  "Xiaomi",
  "OPPO",
  "vivo",
  "Realme",
  "Honor",
  "OnePlus",
  "Google",
  "ROG Phone",
  "Motorola",
  "Sony",
  "REDMAGIC",
  "Huawei",
];

// Chuẩn hóa tên hãng (hỗ trợ nhiều biến thể tên gọi)
function normalizeBrand(brand) {
  const b = String(brand || "")
    .trim()
    .toLowerCase();
  if (b === "apple" || b === "iphone") return "Apple";
  if (b === "samsung") return "Samsung";
  if (b === "xiaomi") return "Xiaomi";
  if (b === "vivo") return "vivo";
  if (b === "oppo") return "OPPO";
  if (
    b === "google" ||
    b === "google pixel" ||
    b === "google-pixel" ||
    b === "pixel"
  ) {
    return "Google";
  }
  if (
    b === "oneplus" ||
    b === "one plus" ||
    b === "one-plus" ||
    b === "1+"
  ) {
    return "OnePlus";
  }
  if (
    b === "rog phone" ||
    b === "rog-phone" ||
    b === "rogphone" ||
    b === "rog" ||
    b === "asus" ||
    b === "asus rog"
  ) {
    return "ROG Phone";
  }
  if (b === "honor") return "Honor";
  if (b === "realme") return "Realme";
  if (b === "motorola" || b === "moto") return "Motorola";
  if (b === "sony" || b === "xperia") return "Sony";
  if (b === "redmagic" || b === "red magic" || b === "nubia redmagic" || b === "nubia") return "REDMAGIC";
  if (b === "huawei" || b === "mate" || b === "pura") return "Huawei";
  return "";
}

const BRAND_SLUG_MAP = {
  Apple: "apple",
  Samsung: "samsung",
  Xiaomi: "xiaomi",
  vivo: "vivo",
  OPPO: "oppo",
  Google: "google",
  OnePlus: "oneplus",
  "ROG Phone": "rog-phone",
  Honor: "honor",
  Realme: "realme",
  Motorola: "motorola",
  Sony: "sony",
  REDMAGIC: "redmagic",
  Huawei: "huawei",
};

function getBrandSlug(brand) {
  const norm = normalizeBrand(brand);
  return BRAND_SLUG_MAP[norm] || String(brand || "").trim().toLowerCase().replace(/\s+/g, "-");
}

function isBrandPageMode() {
  return document.body?.dataset?.page === "brand";
}

function navigateToBrandPage(brand) {
  const norm = normalizeBrand(brand);
  if (!norm) return;
  const slug = getBrandSlug(norm);
  const url = `brand.html?brand=${encodeURIComponent(slug)}`;
  window.location.href = url;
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

// Logo 10 hãng điện thoại (nhỏ gọn đều hàng, bỏ chữ & số thừa bên ngoài nút hãng)
const BRAND_LOGO_IMAGES = {
  Apple: "assets/brands/apple-iphone.png",
  Samsung: "assets/brands/samsung.png",
  Xiaomi: "assets/brands/xiaomi.png",
  vivo: "assets/brands/vivo.png",
  OPPO: "assets/brands/oppo.png",
  Google: "assets/brands/google-pixel.webp",
  OnePlus: "assets/brands/one-plus.jpg",
  "ROG Phone": "assets/brands/rogphone.jpg",
  Honor: "assets/brands/honor.png",
  Realme: "assets/brands/realme.jpg",
  Motorola: "assets/brands/motorola.png",
  Sony: "assets/brands/sony.webp",
  REDMAGIC: "assets/brands/redmagic.webp",
  Huawei: "assets/brands/huawei.png",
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
  "ROG Phone": `<svg class="h-3.5 w-auto max-w-[58px] shrink-0" viewBox="0 0 76 20" fill="none"><text x="38" y="14" text-anchor="middle" fill="currentColor" font-size="10" font-weight="800" letter-spacing="0.9">ROG</text></svg>`,
  Honor: `<svg class="h-3.5 w-auto max-w-[58px] shrink-0" viewBox="0 0 76 20" fill="none"><text x="38" y="14" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800" letter-spacing="1.2">HONOR</text></svg>`,
  Realme: `<svg class="h-3.5 w-auto max-w-[58px] shrink-0" viewBox="0 0 76 20" fill="none"><text x="38" y="14" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800" letter-spacing="0.8">realme</text></svg>`,
  Motorola: `<svg class="h-3.5 w-auto max-w-[64px] shrink-0" viewBox="0 0 88 20" fill="none"><text x="44" y="14" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="800" letter-spacing="0.8">MOTOROLA</text></svg>`,
  Sony: `<svg class="h-3.5 w-auto max-w-[58px] shrink-0" viewBox="0 0 76 20" fill="none"><text x="38" y="14" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800" letter-spacing="2">SONY</text></svg>`,
  REDMAGIC: `<svg class="h-3.5 w-auto max-w-[68px] shrink-0" viewBox="0 0 88 20" fill="none"><text x="44" y="14" text-anchor="middle" fill="currentColor" font-size="10" font-weight="800" letter-spacing="0.8">REDMAGIC</text></svg>`,
  Huawei: `<svg class="h-3.5 w-auto max-w-[64px] shrink-0" viewBox="0 0 80 20" fill="none"><text x="40" y="14" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800" letter-spacing="1.2">HUAWEI</text></svg>`,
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
    "ROG Phone": "brands.rogphone",
    Honor: "brands.honor",
    Realme: "brands.realme",
  Motorola: "brands.motorola",
  Sony: "brands.sony",
  REDMAGIC: "brands.redmagic",
  Huawei: "brands.huawei",
  }[norm];
  if (translationKey) return t(translationKey);
  return norm || brand;
}

function parseNumericPrice(price) {
  if (price === null || price === undefined) return null;
  const raw = String(price).trim().toLowerCase();
  if (
    !raw ||
    raw === "0" ||
    raw.includes("liên hệ") ||
    raw.includes("lien he") ||
    raw.includes("contact") ||
    raw.includes("đang cập nhật") ||
    raw.includes("price updating") ||
    raw.includes("价格更新中")
  ) {
    return null;
  }
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return null;
  const amount = Number(digits);
  if (!Number.isSafeInteger(amount) || amount <= 0) return null;
  return amount;
}

function formatProductPrice(price) {
  const vndAmount = parseNumericPrice(price);
  if (vndAmount === null) return t("price.updating");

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

function formatPriceByLang(price) {
  return formatProductPrice(price);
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
    "ROG Phone": ["rog phone", "rogphone", "rog", "asus", "asus rog", "gaming"],
    Honor: ["honor", "magic", "magic8", "magic7", "win", "power", "gt"],
    Realme: ["realme", "gt series", "neo series", "number series", "q & v", "gt8", "gt7", "neo8", "neo7"],
  Motorola: ["motorola", "moto", "edge", "razr", "signature", "g06", "g35", "g37", "g57", "g86", "power", "fusion"],
  Sony: ["sony", "xperia", "xperia 1", "xperia 5", "xperia 10", "xperia x", "compact", "bravia", "exmor", "zeiss"],
  REDMAGIC: ["redmagic", "red magic", "nubia", "gaming", "12 pro", "redcore", "aquacore"],
  Huawei: ["huawei", "mate", "pura", "mate x", "mate xt", "pura x", "rs", "ultimate", "enjoy", "harmonyos", "kirin"],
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
  const rawSpecs =
    product.specs && typeof product.specs === "object" ? product.specs : {};
  const specPairs = [];
  for (const [k, v] of Object.entries(rawSpecs)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      for (const [subK, subV] of Object.entries(v)) {
        const s = String(subV ?? "").trim();
        if (s && !/^đang cập nhật!?$/i.test(s)) {
          specPairs.push([subK, s]);
        }
      }
    } else if (v !== null && v !== undefined) {
      const s = Array.isArray(v) ? v.join(" ") : String(v);
      if (s && !/^đang cập nhật!?$/i.test(s.trim())) {
        specPairs.push([k, s]);
      }
    }
  }
  const specs = specPairs.map(([, value]) => value);
  const specSearchTerms = specPairs.flatMap(([key, value]) => [
    key,
    t(`specs.field.${key}`),
    value,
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
  { brand: "ROG Phone", label: { vi: "ROG Phone", en: "ROG Phone", zh: "ROG Phone" } },
  { brand: "Honor", label: { vi: "Honor", en: "Honor", zh: "荣耀 Honor" } },
  { brand: "Realme", label: { vi: "Realme", en: "Realme", zh: "真我 Realme" } },
  { brand: "Motorola", label: { vi: "Motorola", en: "Motorola", zh: "摩托罗拉" } },
  { brand: "Sony", label: { vi: "Sony", en: "Sony", zh: "索尼 Sony" } },
  { brand: "REDMAGIC", label: { vi: "REDMAGIC", en: "REDMAGIC", zh: "红魔 REDMAGIC" } },
  { brand: "Huawei", label: { vi: "Huawei", en: "Huawei", zh: "华为 Huawei" } },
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
      <span class="mt-3 text-xs font-semibold text-slate-500">${label}</span>
      <div class="mt-1.5 space-y-1 text-sm font-semibold leading-snug text-slate-900">
        ${lines
          .map((line) => `<p>${escapeHtml(translateProductText(line))}</p>`)
          .join("")}
      </div>
    </div>
  `;
}

function statusMessage(message) {
  return `
    <div class="my-12 rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm">
      <p class="text-sm text-left text-zinc-500">${message}</p>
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
  document.documentElement.classList.remove("dark");
  const metaThemeColor = document.getElementById("meta-theme-color");
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", "#f4f7fb");
  }
  updateThemeButton();
}

function initTheme() {
  themePreference = "light";
  try {
    localStorage.removeItem("theme");
  } catch (error) {
    // Ignore storage errors
  }
  document.documentElement.classList.remove("dark");
  const themeMeta = document.getElementById("meta-theme-color");
  if (themeMeta) {
    themeMeta.setAttribute("content", "#f4f7fb");
  }
}

function resetAllSeriesFilters() {
  selectedSamsungSeries = "all";
  selectedXiaomiSeries = "all";
  selectedOppoSeries = "all";
  selectedVivoSeries = "all";
  selectedGoogleSeries = "all";
  selectedOnePlusSeries = "all";
  selectedHonorSeries = "all";
  selectedRealmeSeries = "all";
  selectedHuaweiSeries = "all";
  selectedSonySeries = "all";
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
        class="mobile-menu-brand-item${isActive ?" is-active" :""}"
      >
        <span class="inline-flex items-center gap-2.5 min-w-0">
          ${getBrandLogo(brand)}
        </span>
        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 shrink-0">
          <span>${count}</span>
          <span aria-hidden="true">→</span>
        </span>
      </button>
    `;
  }).join("");
}

function selectBrandWithNotice(brand, options = {}) {
  const targetBrand =
    String(brand || "").toUpperCase() === "ALL"
      ? "ALL"
      : normalizeBrand(brand) || "ALL";

  if (targetBrand === "ALL") {
    if (isBrandPageMode()) {
      window.location.href = "index.html#dien-thoai";
      return;
    }
    if (searchDebounceTimer !== null) {
      window.clearTimeout(searchDebounceTimer);
      searchDebounceTimer = null;
    }
    searchQuery = "";
    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";
    resetAllSeriesFilters();
    selectedBrand = "ALL";
    if (currentView !== "phones") {
      switchView("phones", false);
    }
    renderBrandButtons();
    renderMobileDrawerBrands();
    renderProducts();
    syncMobileBottomNav();
    return;
  }

  // On dedicated brand page for the same brand, just refresh in place without scrolling
  if (
    isBrandPageMode() &&
    normalizeBrand(selectedBrand) === targetBrand &&
    options.forceNavigate !== true
  ) {
    renderBrandPageHeader();
    renderBrandButtons();
    renderProducts();
    return;
  }

  // Navigate to dedicated brand page (no scrollIntoView!)
  navigateToBrandPage(targetBrand);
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
      if (isBrandPageMode()) {
        window.location.href = "index.html#trang-chu";
        return;
      }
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
          navigateToBrandPage(brand);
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
      navigateToBrandPage(link.dataset.brandLink);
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
        navigateToBrandPage(brand);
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
          if (isBrandPageMode()) {
            const targetHash =
              view === "phones"
                ? "#dien-thoai"
                : view === "news"
                  ? "#tin-tuc"
                  : "#trang-chu";
            window.location.href = `index.html${targetHash}`;
            return;
          }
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
          navigateToBrandPage(brand);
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
      if (isBrandPageMode()) {
        const targetHash =
          view === "phones"
            ? "#dien-thoai"
            : view === "news"
              ? "#tin-tuc"
              : "#trang-chu";
        window.location.href = `index.html${targetHash}`;
        return;
      }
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
      (slide, index) => {
        const cleanSrc = safeUrl(slide.image, "assets/images/logo.png");
        let bgUrl = "";
        try {
          bgUrl = new URL(cleanSrc, document.baseURI).href;
        } catch (_) {
          bgUrl = cleanSrc;
        }
        return `
        <div class="hero-slide ${index === heroIndex ?"active" :""}" style="--hero-image: url('${escapeHtml(bgUrl)}')">
          <img
            src="${escapeHtml(cleanSrc)}"
            alt="${escapeHtml(slide.title)}"
            loading="${index === 0 ? "eager" : "lazy"}"
            fetchpriority="${index === 0 ? "high" : "auto"}"
            decoding="async"
            draggable="false"
          />
        </div>
      `;
      },
    )
    .join("");
  if (dots) {
    dots.innerHTML = heroSlides
      .map(
        (_, index) =>
          `<button type="button" class="hero-dot ${index === heroIndex ?"active" :""}" data-slide="${index}" aria-label="${escapeHtml(t("hero.gotoSlide", { number: index + 1 }))}"></button>`,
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
      if (targetBrand) {
        navigateToBrandPage(targetBrand);
      } else {
        switchView("phones", true);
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

function parseDetailHash(rawHash = window.location.hash) {
  const h = String(rawHash || "");
  const m = h.match(/^#(?:dien-thoai|phones)\/([^/?#]+)$/i);
  if (!m || !m[1]) return null;
  try {
    return decodeURIComponent(m[1]).trim() || null;
  } catch {
    return m[1].trim() || null;
  }
}

function readViewFromLocation() {
  const detailId = parseDetailHash(window.location.hash);
  if (detailId) {
    return {
      view: "phones",
      blankTitle: "",
      detailProductId: detailId,
      known: true,
    };
  }

  const state = window.history.state;
  if (state && ["home", "phones", "news", "blank"].includes(state.view)) {
    return {
      view: state.view,
      blankTitle: state.view === "blank" ? state.blankTitle || "Tin tức" : "",
      detailProductId: null,
      known: true,
    };
  }

  const hash = window.location.hash;
  if (hash.startsWith("#so-sanh")) {
    return { view: "compare", blankTitle: "", detailProductId: null, known: true };
  }
  if (["#dien-thoai", "#phones", "#phones-section"].includes(hash)) {
    return { view: "phones", blankTitle: "", detailProductId: null, known: true };
  }
  if (["#tin-tuc", "#news", "#blank-page-section"].includes(hash)) {
    return { view: "news", blankTitle: "", detailProductId: null, known: true };
  }
  if (hash.startsWith("#page/")) {
    const encodedTitle = hash.slice("#page/".length);
    const blankTitle = Object.keys(PAGE_TITLE_KEYS).find(
      (title) => encodeURIComponent(title) === encodedTitle,
    );
    if (blankTitle) {
      return { view: "blank", blankTitle, detailProductId: null, known: true };
    }
  }
  if (["", "#", "#trang-chu", "#home"].includes(hash)) {
    return { view: "home", blankTitle: "", detailProductId: null, known: true };
  }
  return { view: "home", blankTitle: "", detailProductId: null, known: false };
}

function getViewHash() {
  if (currentView === "compare") {
    return window.location.hash && window.location.hash.startsWith("#so-sanh")
      ? window.location.hash
      : "#so-sanh";
  }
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
  currentView = ["phones", "news", "blank", "compare"].includes(view) ? view : "home";
  if (currentView === "blank") {
    currentBlankTitle = blankTitle || "Trang nội dung";
  }
  const viewChanged =
    previousView !== currentView ||
    (currentView === "blank" && previousBlankTitle !== currentBlankTitle);

  if (document.documentElement.classList.contains("tw-pd-active")) {
    const detailInHash = parseDetailHash(window.location.hash);
    if (!detailInHash || historyMode !== "none") {
      closeDetailModal({ updateHash: false, restoreScroll: false });
    }
  }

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
  const cmpPage = document.getElementById("tw-compare-page");
  if (cmpPage) cmpPage.classList.toggle("hidden", currentView !== "compare");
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

  if (
    (viewChanged || scrollToContent) &&
    !document.documentElement.classList.contains("tw-pd-active")
  ) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  syncMobileBottomNav();
}

// ============================================================
// 2. THANH LỌC HÃNG TỐI ĐA 10 HÃNG + NÚT "HÃNG KHÁC" (TÁI SỬ DỤNG CHO ĐIỆN THOẠI & LAPTOP)
// ============================================================
const MAX_VISIBLE_BRANDS = 10;

let twMoreBrandsState = {
  open: false,
  anchorEl: null,
  category: "phones",
  lastIsMobile: null,
  boundGlobal: false,
};

function partitionBrandsForBar(brandItems, maxVisible = MAX_VISIBLE_BRANDS) {
  const list = Array.isArray(brandItems) ? brandItems : [];
  if (list.length <= maxVisible) {
    return { visible: list, overflow: [], hasOverflow: false };
  }
  return {
    visible: list.slice(0, maxVisible),
    overflow: list.slice(maxVisible),
    hasOverflow: true,
  };
}

function getMoreBrandsOverlayNodes() {
  let backdrop = document.getElementById("tw-more-brands-backdrop");
  let panel = document.getElementById("tw-more-brands-panel");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "tw-more-brands-backdrop";
    backdrop.className = "tw-more-brands-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);
  }
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "tw-more-brands-panel";
    panel.className = "tw-more-brands-panel";
    panel.setAttribute("aria-label", "Hãng khác");
    document.body.appendChild(panel);
  }
  return { backdrop, panel };
}

function closeMoreBrandsMenu() {
  const backdrop = document.getElementById("tw-more-brands-backdrop");
  const panel = document.getElementById("tw-more-brands-panel");
  const anchor = twMoreBrandsState.anchorEl;
  twMoreBrandsState.open = false;
  twMoreBrandsState.anchorEl = null;
  if (backdrop) {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
  }
  if (panel) {
    panel.classList.remove("is-open");
  }
  document.body.classList.remove("tw-more-brands-locked");
  document.querySelectorAll(".brand-more-btn").forEach((btn) => {
    btn.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  });
  if (anchor && anchor.isConnected) {
    anchor.classList.remove("is-open");
    anchor.setAttribute("aria-expanded", "false");
  }
}

function positionMoreBrandsDropdown(panel, anchorEl) {
  if (!panel || !anchorEl) return;
  const isMobile = window.innerWidth < 768;
  if (isMobile) {
    panel.style.left = "";
    panel.style.right = "";
    panel.style.top = "";
    panel.style.bottom = "";
    return;
  }
  const rect = anchorEl.getBoundingClientRect();
  const panelWidth = panel.offsetWidth || (panel.classList.contains("is-2col") ? 368 : 300);
  const vw = window.innerWidth;
  // Canh phải theo nút "Hãng khác", tự đẩy vào trong nếu sát mép màn hình
  let left = rect.right - panelWidth;
  if (left < 12) left = 12;
  if (left + panelWidth > vw - 12) left = Math.max(12, vw - panelWidth - 12);
  let top = rect.bottom + 8;
  const maxBottom = window.innerHeight - 16;
  const panelHeight = panel.offsetHeight || 220;
  if (top + panelHeight > maxBottom && rect.top - panelHeight - 8 > 12) {
    top = rect.top - panelHeight - 8;
  }
  panel.style.left = `${Math.round(left)}px`;
  panel.style.top = `${Math.round(top)}px`;
  panel.style.right = "auto";
  panel.style.bottom = "auto";
}

function ensureMoreBrandsGlobalListeners() {
  if (twMoreBrandsState.boundGlobal) return;
  twMoreBrandsState.boundGlobal = true;
  twMoreBrandsState.lastIsMobile = window.innerWidth < 768;

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && twMoreBrandsState.open) {
      const anchor = twMoreBrandsState.anchorEl;
      closeMoreBrandsMenu();
      anchor?.focus?.();
    }
  });

  window.addEventListener("resize", () => {
    const isMobileNow = window.innerWidth < 768;
    if (twMoreBrandsState.open) {
      if (twMoreBrandsState.lastIsMobile !== null && twMoreBrandsState.lastIsMobile !== isMobileNow) {
        closeMoreBrandsMenu();
      } else {
        const panel = document.getElementById("tw-more-brands-panel");
        positionMoreBrandsDropdown(panel, twMoreBrandsState.anchorEl);
      }
    }
    twMoreBrandsState.lastIsMobile = isMobileNow;
  });

  window.addEventListener(
    "scroll",
    () => {
      if (twMoreBrandsState.open && window.innerWidth >= 768) {
        const panel = document.getElementById("tw-more-brands-panel");
        positionMoreBrandsDropdown(panel, twMoreBrandsState.anchorEl);
      }
    },
    { passive: true },
  );
}

function openMoreBrandsMenu({ anchorEl, category = "phones", overflowItems, selectedValue, getLogoHtml, onSelectBrand }) {
  ensureMoreBrandsGlobalListeners();
  const wasSameOpen = twMoreBrandsState.open && twMoreBrandsState.anchorEl === anchorEl;
  if (wasSameOpen) {
    closeMoreBrandsMenu();
    return;
  }
  const { backdrop, panel } = getMoreBrandsOverlayNodes();
  const isMobile = window.innerWidth < 768;
  const showSearch = overflowItems.length >= 6;
  const useTwoCols = overflowItems.length > 3;

  panel.classList.toggle("is-2col", useTwoCols);
  panel.setAttribute("role", isMobile ? "dialog" : "menu");
  panel.setAttribute("aria-modal", isMobile ? "true" : "false");
  panel.dataset.category = category;

  const checkSvg = `<svg class="tw-more-brand-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

  const renderRows = (query = "") => {
    const q = String(query || "").trim().toLowerCase();
    const filtered = q
      ? overflowItems.filter((item) => item.label.toLowerCase().includes(q) || String(item.value).toLowerCase().includes(q))
      : overflowItems;
    const gridEl = panel.querySelector(".tw-more-brands-grid");
    if (!gridEl) return;
    if (!filtered.length) {
      gridEl.innerHTML = `<div class="tw-more-brands-empty">Không tìm thấy hãng</div>`;
      return;
    }
    gridEl.innerHTML = filtered
      .map((item) => {
        const isActive = selectedValue && item.value === selectedValue;
        return `
          <button
            type="button"
            class="tw-more-brand-option${isActive ? " is-active" : ""}"
            data-more-brand="${escapeHtml(item.value)}"
            role="${isMobile ? "button" : "menuitem"}"
            aria-pressed="${isActive ? "true" : "false"}"
          >
            <span class="tw-more-brand-left">
              <span class="tw-more-brand-logo">${getLogoHtml(item.value)}</span>
              <span class="tw-more-brand-name">${escapeHtml(item.label)}</span>
            </span>
            <span class="tw-more-brand-right">
              <span class="tw-more-brand-count">${Number(item.count || 0)}</span>
              ${isActive ? checkSvg : ""}
            </span>
          </button>
        `;
      })
      .join("");

    gridEl.querySelectorAll("[data-more-brand]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = btn.dataset.moreBrand;
        closeMoreBrandsMenu();
        if (picked && typeof onSelectBrand === "function") {
          onSelectBrand(picked);
        }
      });
    });
  };

  panel.innerHTML = `
    <span class="tw-more-brands-handle" aria-hidden="true"></span>
    <div class="tw-more-brands-head">
      <h3 class="tw-more-brands-title">Hãng khác</h3>
      <button type="button" class="tw-more-brands-close" aria-label="Đóng">Đóng</button>
    </div>
    ${
      showSearch
        ? `<div class="tw-more-brands-search-wrap">
            <input type="search" class="tw-more-brands-search" placeholder="Tìm hãng khác..." aria-label="Tìm hãng khác..." />
          </div>`
        : ""
    }
    <div class="tw-more-brands-grid"></div>
  `;

  renderRows("");

  const closeBtn = panel.querySelector(".tw-more-brands-close");
  closeBtn?.addEventListener("click", closeMoreBrandsMenu);

  backdrop.onclick = closeMoreBrandsMenu;

  const searchInput = panel.querySelector(".tw-more-brands-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => renderRows(e.target.value));
  }

  twMoreBrandsState.open = true;
  twMoreBrandsState.anchorEl = anchorEl;
  twMoreBrandsState.category = category;
  twMoreBrandsState.lastIsMobile = isMobile;

  anchorEl.classList.add("is-open");
  anchorEl.setAttribute("aria-expanded", "true");

  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  positionMoreBrandsDropdown(panel, anchorEl);
  panel.classList.add("is-open");

  if (isMobile) {
    document.body.classList.add("tw-more-brands-locked");
  }
  window.requestAnimationFrame(() => {
    positionMoreBrandsDropdown(panel, anchorEl);
    if (showSearch && !isMobile) searchInput?.focus?.();
  });
}

/**
 * Hàm tổng quát render thanh lọc hãng gọn (tối đa MAX_VISIBLE_BRANDS hãng + nút "Hãng khác").
 * Dùng chung cho danh mục Điện thoại và sẵn sàng tái sử dụng cho danh mục Laptop về sau.
 */
function renderCompactBrandFilterBar({
  container,
  category = "phones",
  brandItems = [],
  maxVisible = MAX_VISIBLE_BRANDS,
  selectedValue = "ALL",
  isAllActive = true,
  allLabel = "Tất cả Model",
  totalCount = 0,
  getLogoHtml = getBrandLogo,
  onSelectAll,
  onSelectBrand,
}) {
  if (!container) return;
  closeMoreBrandsMenu();

  const { visible, overflow, hasOverflow } = partitionBrandsForBar(brandItems, maxVisible);
  const activeOverflowItem = !isAllActive
    ? overflow.find((item) => item.value === selectedValue) || null
    : null;

  const allBtnHtml = `
    <button
      type="button"
      data-brand="ALL"
      aria-pressed="${isAllActive ? "true" : "false"}"
      title="${escapeHtml(allLabel)} (${totalCount})"
      class="brand-btn brand-all-btn${isAllActive ? " is-active" : ""}"
    >
      ${getLogoHtml("ALL")}
      <span class="brand-all-copy">
        <span data-i18n="filters.allBrands">${escapeHtml(allLabel)}</span>
      </span>
    </button>
  `;

  const visibleBtnsHtml = visible
    .map((item) => {
      const isActive = !isAllActive && selectedValue === item.value;
      const needsLabel = item.value === "ROG Phone";
      return `
        <button
          type="button"
          data-brand="${escapeHtml(item.value)}"
          aria-label="${escapeHtml(item.label)}"
          aria-pressed="${isActive ? "true" : "false"}"
          title="${escapeHtml(item.label)} (${item.count})"
          class="brand-btn${isActive ? " is-active" : ""}${needsLabel ? " has-brand-label" : ""}"
        >
          ${getLogoHtml(item.value)}
          ${needsLabel ? `<span class="brand-btn-inline-label">ROG Phone</span>` : ""}
        </button>
      `;
    })
    .join("");

  const isMobile = window.innerWidth < 768;
  const folderSvg = `<svg class="brand-more-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`;
  const chevronSvg = `<svg class="brand-more-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;

  const moreBtnHtml = hasOverflow
    ? `
      <button
        type="button"
        id="brand-more-toggle"
        data-brand-more="1"
        data-category="${escapeHtml(category)}"
        aria-haspopup="${isMobile ? "dialog" : "menu"}"
        aria-expanded="false"
        aria-controls="tw-more-brands-panel"
        aria-label="${activeOverflowItem ? escapeHtml(activeOverflowItem.label) : "Hãng khác"}"
        title="${activeOverflowItem ? escapeHtml(activeOverflowItem.label) : `Hãng khác (${overflow.length})`}"
        class="brand-btn brand-more-btn${activeOverflowItem ? " is-active" : ""}"
      >
        ${
          activeOverflowItem
            ? `<span class="brand-more-label">${escapeHtml(activeOverflowItem.label)}</span>`
            : `${folderSvg}
               <span class="brand-more-label">Hãng khác</span>
               <span class="brand-more-badge">${overflow.length}</span>`
        }
        ${chevronSvg}
      </button>
    `
    : "";

  container.className = "brand-filters-grid";
  container.dataset.category = category;
  container.innerHTML = allBtnHtml + visibleBtnsHtml + moreBtnHtml;

  container.querySelectorAll('.brand-btn:not([data-brand-more="1"])').forEach((btn) => {
    btn.addEventListener("click", () => {
      const brand = btn.dataset.brand || "ALL";
      if (brand === "ALL") {
        onSelectAll?.();
      } else {
        onSelectBrand?.(brand);
      }
    });
  });

  const moreBtn = container.querySelector('[data-brand-more="1"]');
  if (moreBtn) {
    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openMoreBrandsMenu({
        anchorEl: moreBtn,
        category,
        overflowItems: overflow,
        selectedValue,
        getLogoHtml,
        onSelectBrand,
      });
    });
  }
}

window.renderCompactBrandFilterBar = renderCompactBrandFilterBar;
window.MAX_VISIBLE_BRANDS = MAX_VISIBLE_BRANDS;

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
  if (normalizeBrand(selectedBrand) !== "Honor") {
    selectedHonorSeries = "all";
  }
  if (normalizeBrand(selectedBrand) !== "Realme") {
    selectedRealmeSeries = "all";
  }

  const allItem = {
    value: "ALL",
    label: t("filters.allBrands"),
  };
  const brandItems = ALLOWED_BRANDS.map((b) => ({
    value: b,
    label: getBrandDisplayName(b),
    count: allProducts.filter((p) => normalizeBrand(p.brand) === b).length,
  }));

  const normSelected = normalizeBrand(selectedBrand);
  const isAllActive = !selectedBrand || selectedBrand === "ALL" || !normSelected;
  const activeBrandItem = !isAllActive
    ? brandItems.find((item) => item.value === normSelected)
    : null;
  const totalCatalogCount = brandItems.reduce((sum, item) => sum + item.count, 0);

  const uiLang =
    typeof currentLang !== "undefined" && (currentLang === "en" || currentLang === "zh")
      ? currentLang
      : String(document.documentElement.lang || "vi").toLowerCase().startsWith("zh")
        ? "zh"
        : String(document.documentElement.lang || "vi").toLowerCase().startsWith("en")
          ? "en"
          : "vi";
  const unitWord = uiLang === "zh" ? "款" : uiLang === "en" ? "models" : "mẫu";
  const resetWord = uiLang === "zh" ? "重置" : uiLang === "en" ? "Reset" : "Đặt lại";
  const expandLabel = uiLang === "zh" ? "展开全部品牌" : uiLang === "en" ? "Show all brands" : "Xem tất cả hãng";
  const collapseLabel = uiLang === "zh" ? "收起品牌" : uiLang === "en" ? "Collapse brands" : "Thu gọn hãng";

  const goAll = () => {
    if (isBrandPageMode()) {
      window.location.href = "index.html#dien-thoai";
      return;
    }
    selectedBrand = "ALL";
    resetAllSeriesFilters();
    renderBrandButtons();
    renderMobileDrawerBrands();
    renderProducts();
    syncMobileBottomNav();
  };

  // Cập nhật thanh trạng thái gọn bên trái nút Sắp xếp
  const statusEl = document.getElementById("filter-bar-status");
  if (statusEl) {
    if (isAllActive) {
      statusEl.innerHTML = `
        <span class="filter-status-pill">
          <span class="filter-status-dot" aria-hidden="true"></span>
          <span class="filter-status-name">${escapeHtml(allItem.label)}</span>
          <span class="filter-status-sep" aria-hidden="true">·</span>
          <span class="filter-status-count">${totalCatalogCount} ${unitWord}</span>
        </span>
      `;
    } else {
      const shownName = activeBrandItem ? activeBrandItem.label : getBrandDisplayName(normSelected);
      const shownCount =
        normSelected === "Huawei" && selectedHuaweiSeries !== "all"
          ? allProducts.filter((p) => normalizeBrand(p.brand) === "Huawei" && matchesHuaweiSeries(p, selectedHuaweiSeries)).length
          : normSelected === "Sony" && selectedSonySeries !== "all"
            ? allProducts.filter((p) => normalizeBrand(p.brand) === "Sony" && matchesSonySeries(p, selectedSonySeries)).length
            : activeBrandItem
            ? activeBrandItem.count
            : allProducts.filter((p) => normalizeBrand(p.brand) === normSelected).length;
      statusEl.innerHTML = `
        <span class="filter-status-pill">
          <span class="filter-status-dot" aria-hidden="true"></span>
          <span class="filter-status-name">${escapeHtml(shownName)}</span>
          <span class="filter-status-sep" aria-hidden="true">·</span>
          <span class="filter-status-count">${shownCount} ${unitWord}</span>
        </span>
        <button type="button" data-brand-reset="ALL" class="filter-reset-btn" aria-label="${escapeHtml(resetWord)}">
          <span aria-hidden="true">×</span>
          <span>${escapeHtml(resetWord)}</span>
        </button>
      `;
      statusEl.querySelector("[data-brand-reset]")?.addEventListener("click", goAll);
    }
  }

  const selectBrandInPlace = (brand) => {
    if (isBrandPageMode()) {
      navigateToBrandPage(brand);
      return;
    }
    selectedBrand = brand;
    resetAllSeriesFilters();
    renderBrandButtons();
    renderMobileDrawerBrands();
    renderProducts();
    syncMobileBottomNav();
  };

  renderCompactBrandFilterBar({
    container,
    category: "phones",
    brandItems,
    maxVisible: MAX_VISIBLE_BRANDS,
    selectedValue: normSelected,
    isAllActive,
    allLabel: allItem.label,
    totalCount: totalCatalogCount,
    getLogoHtml: getBrandLogo,
    onSelectAll: goAll,
    onSelectBrand: selectBrandInPlace,
  });

  renderSamsungSeriesButtons();
  renderXiaomiSeriesButtons();
  renderOppoSeriesButtons();
  renderVivoSeriesButtons();
  renderGoogleSeriesButtons();
  renderOnePlusSeriesButtons();
  renderHonorSeriesButtons();
  renderRealmeSeriesButtons();
  renderHuaweiSeriesButtons();
  renderSonySeriesButtons();

  // Tự cuộn ngang tới hãng đang chọn trên mobile (không kéo cuộn dọc trang)
  if (window.matchMedia && window.matchMedia("(max-width: 767px)").matches) {
    const activeBtn = container.querySelector(".brand-btn.is-active");
    if (activeBtn && container.scrollWidth > container.clientWidth) {
      const targetLeft = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
      container.scrollLeft = Math.max(0, targetLeft);
    }
  }
}

function insertSeriesContainer(container, productGrid) {
  const slot = document.getElementById("brand-series-slot");
  if (slot) {
    slot.appendChild(container);
  } else if (productGrid) {
    productGrid.parentNode.insertBefore(container, productGrid);
  }
}

function renderBrandPageHeader() {
  if (!isBrandPageMode()) return;
  const brand = normalizeBrand(selectedBrand);
  if (!brand) return;
  const displayBrand = getBrandDisplayName(brand);
  document.title = t("brandPage.pageTitle", { brand: displayBrand });

  const logoWrap = document.getElementById("brand-page-logo");
  const titleEl = document.getElementById("brand-page-title");
  const countEl = document.getElementById("brand-page-count");
  const noticeEl = document.getElementById("brand-page-notice");

  if (logoWrap) {
    const logoSrc = BRAND_LOGO_IMAGES[brand];
    if (logoSrc) {
      logoWrap.innerHTML = `<img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(displayBrand)}" class="h-8 sm:h-10 w-auto max-w-[140px] object-contain block" />`;
    } else {
      logoWrap.innerHTML = getBrandLogo(brand);
    }
  }
  if (titleEl) {
    titleEl.textContent = displayBrand;
  }
  if (countEl) {
    const filteredCount = getFilteredProducts().length;
    countEl.textContent = t("phones.brandCount", { count: filteredCount });
  }
  if (noticeEl) {
    noticeEl.textContent = t("phones.notice");
  }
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
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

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

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-samsung-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedSamsungSeries = button.dataset.samsungSeries;
      renderSamsungSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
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
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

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

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-xiaomi-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedXiaomiSeries = button.dataset.xiaomiSeries;
      renderXiaomiSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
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
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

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

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-oppo-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedOppoSeries = button.dataset.oppoSeries;
      renderOppoSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
    });
  });
}

function matchesHuaweiSeries(product, seriesKey) {
  if (!seriesKey || seriesKey === "all") return true;
  const s = String(product?.series || "").trim();
  const n = String(product?.name || "").trim();
  if (seriesKey === "RS / Ultimate") {
    return s === "RS / Ultimate" || /rs\s+ultimate|ultimate\s+design|extraordinary/i.test(n);
  }
  if (seriesKey === "Mate X") {
    return s === "Mate X" || /\bmate\s+xt|\bmate\s+x\d/i.test(n);
  }
  if (seriesKey === "Pura X") {
    return s === "Pura X" || /\bpura\s+x\b/i.test(n);
  }
  if (seriesKey === "Pura") {
    return s === "Pura" || (!/\bpura\s+x\b/i.test(n) && /\bpura\s+\d/i.test(n));
  }
  if (seriesKey === "Mate") {
    return s === "Mate" || (!/\bmate\s+x|rs\s+ultimate/i.test(n) && /\bmate\s+\d/i.test(n));
  }
  if (seriesKey === "Enjoy") {
    return s === "Enjoy" || /enjoy/i.test(n);
  }
  return s === seriesKey;
}

function renderHuaweiSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("huawei-series-filters");

  if (normalizeBrand(selectedBrand) !== "Huawei") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "huawei-series-filters";
    container.setAttribute("role", "group");
  }
  container.className = "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0";
  container.setAttribute("aria-label", "Lọc theo dòng Huawei");

  const seriesOptions = [
    { value: "all", label: "Tất cả" },
    { value: "Mate", label: "Mate" },
    { value: "Pura", label: "Pura" },
    { value: "Mate X", label: "Mate X" },
    { value: "Pura X", label: "Pura X" },
    { value: "RS / Ultimate", label: "RS / Ultimate" },
    { value: "Enjoy", label: "Enjoy" },
  ];
  const baseClasses =
    "inline-flex min-h-8 shrink-0 whitespace-nowrap items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses = "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses = "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedHuaweiSeries === value;
      return `<button type="button" data-huawei-series="${escapeHtml(value)}" aria-pressed="${isActive}" class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}">${escapeHtml(label)}</button>`;
    })
    .join("");

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-huawei-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedHuaweiSeries = button.dataset.huaweiSeries || "all";
      renderBrandButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
    });
  });
}

function matchesSonySeries(product, seriesKey) {
  if (!seriesKey || seriesKey === "all") return true;
  const s = String(product?.series || "").trim();
  const n = String(product?.name || "").trim();
  if (seriesKey === "Xperia 1") {
    return s === "Xperia 1" || /xperia\s+1(\b|\s+(ii|iii|iv|v|vi|vii|viii|ix))/i.test(n);
  }
  if (seriesKey === "Xperia 5") {
    return s === "Xperia 5" || /xperia\s+5(\b|\s+(ii|iii|iv|v|vi))/i.test(n);
  }
  if (seriesKey === "Xperia 10") {
    return s === "Xperia 10" || /xperia\s+10(\b|\s+(ii|iii|iv|v|vi|vii|viii))/i.test(n);
  }
  if (seriesKey === "Xperia PRO") {
    return s === "Xperia PRO" || /xperia\s+pro/i.test(n);
  }
  if (seriesKey === "Xperia XZ / Z / Khác") {
    return s === "Xperia XZ / Z / Khác" || (!/xperia\s+(1|5|10|pro)\b/i.test(n));
  }
  return s === seriesKey;
}

function renderSonySeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("sony-series-filters");

  if (normalizeBrand(selectedBrand) !== "Sony") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "sony-series-filters";
    container.setAttribute("role", "group");
  }
  container.className = "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0";
  container.setAttribute("aria-label", "Lọc theo dòng Sony");

  const sonyProducts = allProducts.filter((p) => normalizeBrand(p.brand) === "Sony");
  const allOptions = [
    { value: "all", label: "Tất cả" },
    { value: "Xperia 1", label: "Xperia 1" },
    { value: "Xperia 5", label: "Xperia 5" },
    { value: "Xperia 10", label: "Xperia 10" },
    { value: "Xperia PRO", label: "Xperia PRO" },
    { value: "Xperia XZ / Z / Khác", label: "Xperia XZ / Z / Khác" },
  ];
  // Tự động ẩn mọi nút phân khúc con có 0 sản phẩm
  const seriesOptions = allOptions.filter(({ value }) =>
    value === "all" ? sonyProducts.length > 0 : sonyProducts.some((p) => matchesSonySeries(p, value))
  );
  if (selectedSonySeries !== "all" && !seriesOptions.some((o) => o.value === selectedSonySeries)) {
    selectedSonySeries = "all";
  }

  const baseClasses =
    "inline-flex min-h-8 shrink-0 whitespace-nowrap items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses = "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses = "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedSonySeries === value;
      return `<button type="button" data-sony-series="${escapeHtml(value)}" aria-pressed="${isActive}" class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}">${escapeHtml(label)}</button>`;
    })
    .join("");

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-sony-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedSonySeries = button.dataset.sonySeries || "all";
      renderBrandButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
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
    container.className = "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0";
    container.setAttribute("role", "group");
  }
  container.className = "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0";
  container.setAttribute("aria-label", t("filters.vivoSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.vivoSeriesAll") },
    { value: "Vivo X", label: "Vivo X" },
    { value: "Vivo V", label: "Vivo V" },
    { value: "Vivo Y", label: "Vivo Y" },
    { value: "iQOO", label: "iQOO" },
    { value: "Vivo S", label: "Vivo S" },
    { value: "Vivo T", label: "Vivo T" },
    { value: "X Fold", label: "X Fold" },
  ];
  const baseClasses =
    "inline-flex min-h-8 shrink-0 whitespace-nowrap items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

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

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-vivo-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedVivoSeries = button.dataset.vivoSeries;
      renderVivoSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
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
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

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

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-google-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedGoogleSeries = button.dataset.googleSeries;
      renderGoogleSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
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
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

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

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-oneplus-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedOnePlusSeries = button.dataset.oneplusSeries;
      renderOnePlusSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
    });
  });
}

function renderHonorSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  const slot = document.getElementById("brand-series-slot");
  let container = document.getElementById("honor-series-filters");

  if (normalizeBrand(selectedBrand) !== "Honor") {
    container?.remove();
    return;
  }

  if (!productGrid && !slot) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "honor-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.honorSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.honorSeriesAll") },
    { value: "Magic Series", label: "Magic Series" },
    { value: "Number Series", label: "Number Series" },
    { value: "Win, GT & Power Series", label: "Win, GT & Power Series" },
    { value: "X Series", label: "X Series" },
    { value: "Play Series", label: "Play Series" },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedHonorSeries === value;
      return `
        <button
          type="button"
          data-honor-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  if (slot) {
    slot.appendChild(container);
  } else if (productGrid) {
    productGrid.parentNode.insertBefore(container, productGrid);
  }
  container.querySelectorAll("[data-honor-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedHonorSeries = button.dataset.honorSeries;
      renderHonorSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
    });
  });
}

function renderRealmeSeriesButtons() {
  const productGrid = document.getElementById("product-grid");
  let container = document.getElementById("realme-series-filters");

  if (normalizeBrand(selectedBrand) !== "Realme") {
    container?.remove();
    return;
  }

  if (!productGrid) return;

  if (!container) {
    container = document.createElement("div");
    container.id = "realme-series-filters";
    container.className = "flex flex-wrap items-center gap-2";
    container.setAttribute("role", "group");
  }
  container.setAttribute("aria-label", t("filters.realmeSeriesGroup"));

  const seriesOptions = [
    { value: "all", label: t("filters.realmeSeriesAll") },
    { value: "GT Series", label: "GT Series" },
    { value: "Neo Series", label: "Neo Series" },
    { value: "Number Series", label: "Number Series" },
    { value: "Q & V Series", label: "Q & V Series" },
  ];
  const baseClasses =
    "inline-flex min-h-8 items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors";
  const activeClasses =
    "border-blue-600 bg-blue-600 text-white shadow-sm";
  const inactiveClasses =
    "border-slate-200 bg-white/70 text-slate-700 hover:border-blue-300 hover:bg-blue-50 ";

  container.innerHTML = seriesOptions
    .map(({ value, label }) => {
      const isActive = selectedRealmeSeries === value;
      return `
        <button
          type="button"
          data-realme-series="${escapeHtml(value)}"
          aria-pressed="${isActive}"
          class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");

  insertSeriesContainer(container, productGrid);
  container.querySelectorAll("[data-realme-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedRealmeSeries = button.dataset.realmeSeries;
      renderRealmeSeriesButtons();
      renderProducts();
      if (isBrandPageMode()) renderBrandPageHeader();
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
    list = list.filter((p) => {
      const s = String(p.series || "").trim();
      const n = String(p.name || "").trim();
      if (selectedVivoSeries === "Vivo X") return s === "Vivo X" || s === "X Series" || (!/x\s*fold/i.test(n) && /\bvivo\s+x\d/i.test(n));
      if (selectedVivoSeries === "Vivo V") return s === "Vivo V" || s === "V Series" || /\bvivo\s+v\d/i.test(n);
      if (selectedVivoSeries === "Vivo Y") return s === "Vivo Y" || s === "Y Series" || /\bvivo\s+y\d/i.test(n);
      if (selectedVivoSeries === "iQOO") return s === "iQOO" || /iqoo/i.test(n);
      if (selectedVivoSeries === "Vivo S") return s === "Vivo S" || s === "S Series" || /\bvivo\s+s\d/i.test(n);
      if (selectedVivoSeries === "Vivo T") return s === "Vivo T" || s === "T Series" || /\bvivo\s+t\d/i.test(n);
      if (selectedVivoSeries === "X Fold") return s === "X Fold" || /x\s*fold/i.test(n);
      return s === selectedVivoSeries;
    });
  }

  if (
    normalizeBrand(selectedBrand) === "Huawei" &&
    selectedHuaweiSeries !== "all"
  ) {
    list = list.filter((p) => matchesHuaweiSeries(p, selectedHuaweiSeries));
  }

  if (
    normalizeBrand(selectedBrand) === "Sony" &&
    selectedSonySeries !== "all"
  ) {
    list = list.filter((p) => matchesSonySeries(p, selectedSonySeries));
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

  if (
    normalizeBrand(selectedBrand) === "Honor" &&
    selectedHonorSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedHonorSeries);
  }

  if (
    normalizeBrand(selectedBrand) === "Realme" &&
    selectedRealmeSeries !== "all"
  ) {
    list = list.filter((p) => p.series === selectedRealmeSeries);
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

  if (selectedSort === "NEWEST_2026") {
    list.sort((a, b) => {
      const da = String(a.releaseDate || "");
      const db = String(b.releaseDate || "");
      return db.localeCompare(da);
    });
  } else if (selectedSort === "price-asc" || selectedSort === "PRICE_ASC") {
    list.sort((a, b) => {
      const pa = parseNumericPrice(a.variants?.[0]?.price);
      const pb = parseNumericPrice(b.variants?.[0]?.price);
      if (pa === null && pb === null) return 0;
      if (pa === null) return 1;
      if (pb === null) return -1;
      return pa - pb;
    });
  } else if (selectedSort === "price-desc" || selectedSort === "PRICE_DESC") {
    list.sort((a, b) => {
      const pa = parseNumericPrice(a.variants?.[0]?.price);
      const pb = parseNumericPrice(b.variants?.[0]?.price);
      if (pa === null && pb === null) return 0;
      if (pa === null) return 1;
      if (pb === null) return -1;
      return pb - pa;
    });
  } else if (selectedSort === "rating") {
    list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return list;
}

function renderProductCardHtml(product, index, isGroupedByBrand = false) {
  const activeIdx = selectedVariantIndex[product.id] || 0;
  const currentVariant =
    product.variants?.[activeIdx] || product.variants?.[0] || {};
  const normBrand = normalizeBrand(product.brand);
  const displayBrand = getBrandDisplayName(product.brand);
  const badgeRaw = translateProductText(product.badge || t("product.official"));
  const isNewEyebrow = /mới|new|2026/i.test(String(badgeRaw || ""));
  const delayMs = Math.min(index, 11) * 40;
  const visibleHighlights = (product.highlights || []).filter(
    (tag) => !/^nguồn giá\s*:/i.test(String(tag || "").trim()),
  );
  const numericPrice = parseNumericPrice(currentVariant.price);
  const hasVerifiedRating =
    typeof product.rating === "number" &&
    Number.isFinite(product.rating) &&
    product.rating > 0;
  const priceSourceText = "Tổng hợp";
  const primaryCardImage =
    (product.image && String(product.image).trim()) ||
    (Array.isArray(product.colors)
      ? product.colors.find((c) => c && c.image && String(c.image).trim())?.image
      : "") ||
    fallbackPhoneSvg;

  return `
    <article
      data-product-id="${escapeHtml(String(product.id))}"
      tabindex="-1"
      style="animation-delay: ${delayMs}ms"
      class="lg-glass lg-glass--card product-card animate-card opacity-0 group cursor-pointer p-3 sm:p-4 hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 flex flex-col h-full min-w-0"
    >
      <div class="product-card-top min-w-0">
        <!-- Eyebrow nhỏ gọn & tên hãng đơn lẻ (ẩn khi đang ở trong block nhóm hãng để không lặp nhãn) -->
        <div class="product-card-eyebrow-row flex items-center justify-between gap-2 mb-2 sm:mb-2.5 min-w-0">
          <span class="product-card-badge${isNewEyebrow ? " is-eyebrow-new" : ""} truncate">
            ${escapeHtml(badgeRaw)}
          </span>
          ${
            isGroupedByBrand
              ? ""
              : `<button type="button" data-brand-select="${escapeHtml(normBrand || product.brand)}" class="product-card-brand-solo shrink-0">${escapeHtml(displayBrand)}</button>`
          }
        </div>

        <!-- Khung ảnh sản phẩm responsive (1:1 trên mobile) -->
        <div
          class="product-card-image-wrap w-full rounded-2xl bg-white border border-slate-100 flex items-center justify-center cursor-pointer"
        >
          <img
            src="${escapeHtml(primaryCardImage)}"
            alt="${escapeHtml(product.name)}"
            loading="lazy"
            decoding="async"
            onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';"
            class="product-card-image"
          />
        </div>

        <!-- Điểm nhấn thông số -->
        <div class="product-card-highlights flex flex-wrap gap-1 sm:gap-1.5 mt-2 sm:mt-3">
          ${visibleHighlights
            .slice(0, 2)
            .map(
              (tag) => `
              <span class="product-card-tag px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-medium bg-slate-100 text-slate-800 border border-slate-200/70">
                ${escapeHtml(translateProductText(tag))}
              </span>
            `,
            )
            .join("")}
        </div>

        <!-- Tên điện thoại (tối đa 2 dòng gọn gàng) -->
        <h3
          class="product-card-title mt-2 sm:mt-2.5 font-extrabold text-[13.5px] sm:text-base leading-snug text-black group-hover:text-blue-600 transition-colors line-clamp-2 cursor-pointer"
          title="${escapeHtml(product.name)}"
        >
          ${escapeHtml(product.name)}
        </h3>

        <div class="product-color-swatches mt-1.5 sm:mt-2" aria-label="${escapeHtml(t("product.colors"))}">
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
        <div class="flex flex-wrap gap-1 sm:gap-1.5 mt-2">
          ${(product.variants || [])
            .map((v, idx) => {
              const isSelected = idx === activeIdx;
              const vClass = isSelected
                ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                : "bg-slate-100 text-black border-slate-200 hover:border-blue-400 ";
              return `
                <button
                  type="button"
                  onclick="selectVariant('${escapeHtml(String(product.id))}', ${idx})"
                  class="product-card-variant px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-bold border transition-all duration-200 active:scale-90 cursor-pointer ${vClass}"
                >
                  ${escapeHtml(v.storage)}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>

      <!-- Giá tham khảo & Đánh giá (ghim đáy để các thẻ thẳng hàng) -->
      <div class="product-card-footer mt-auto pt-2.5 sm:pt-3 border-t border-slate-100">
        <div class="${numericPrice === null ?"price-updating-badge" :"product-card-price text-sm sm:text-lg font-extrabold text-red-600 leading-tight"}">
          ${escapeHtml(formatProductPrice(currentVariant.price))}
        </div>
        ${
          priceSourceText
            ? `<p class="product-price-source" title="${escapeHtml(t("product.priceSource"))}: ${escapeHtml(priceSourceText)}">${escapeHtml(t("product.priceSource"))}: ${escapeHtml(priceSourceText)}</p>`
            : ""
        }
        <div class="flex items-center gap-1.5 sm:gap-2 mt-0.5 min-h-[16px]">
          ${
            currentVariant.oldPrice && parseNumericPrice(currentVariant.oldPrice) !== null
              ? `<span class="text-[10px] sm:text-xs text-slate-400 line-through">${escapeHtml(formatProductPrice(currentVariant.oldPrice))}</span>`
              : ""
          }
          ${
            currentVariant.discount
              ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-600">${escapeHtml(currentVariant.discount)}</span>`
              : ""
          }
        </div>

        <div class="product-card-meta-row flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mt-2 sm:mt-2.5 text-[11px]">
          ${
            hasVerifiedRating
              ? `<span class="product-card-rating font-medium text-amber-500">★ ${escapeHtml(String(product.rating))}${product.sold ? ` <span class="text-slate-500 font-normal">(${escapeHtml(product.sold)})</span>` :""}</span>`
              : `<span class="product-no-review">${escapeHtml(t("product.noReviews"))}</span>`
          }
        </div>

        <div class="product-card-actions mt-2.5 sm:mt-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onclick="openDetailModal('${escapeHtml(String(product.id))}')"
            class="product-card-spec-btn product-card-cta-pill cursor-pointer whitespace-nowrap"
          >
            Xem chi tiết
          </button>
          <a
            href="#so-sanh?a=${encodeURIComponent(String(product.id))}"
            onclick="event.stopPropagation()"
            class="product-card-compare-link whitespace-nowrap"
          >
            So sánh <span aria-hidden="true">›</span>
          </a>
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
    !isBrandPageMode() &&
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
      const countShort = `${brandProducts.length} ${currentLanguage === "zh" ? "款" : currentLanguage === "en" ? "models" : "mẫu"}`;
      const viewAllText = currentLanguage === "zh" ? "查看全部" : currentLanguage === "en" ? "View all" : "Xem tất cả";
      return `
        <div class="col-span-full brand-group-header" data-group-brand="${escapeHtml(brand)}">
          <button
            type="button"
            data-brand-select="${escapeHtml(brand)}"
            aria-label="${escapeHtml(displayBrand)}"
            class="brand-group-trigger"
          >
            <span class="brand-group-logo-box">${getBrandLogo(brand)}</span>
            <span class="brand-group-title">${escapeHtml(displayBrand)}</span>
            <span class="brand-group-count">${escapeHtml(countShort)}</span>
          </button>
          <button
            type="button"
            data-brand-select="${escapeHtml(brand)}"
            class="brand-group-view-all"
          >
            <span>${escapeHtml(viewAllText)}</span>
            <span class="brand-group-chevron" aria-hidden="true">›</span>
          </button>
        </div>
        ${brandProducts
          .map((product, idx) => renderProductCardHtml(product, idx, true))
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
        navigateToBrandPage(brand);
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
  performance: svgIcon(
    '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    17,
  ),
  display: svgIcon(
    '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 18h6"/>',
    17,
  ),
  camera: svgIcon(
    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    17,
  ),
  battery: svgIcon(
    '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="m11 9-2 3h3l-1 3 3-4h-3l1-2Z"/>',
    17,
  ),
  connectivity: svgIcon(
    '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>',
    17,
  ),
  features: svgIcon(
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    17,
  ),
  design: svgIcon(
    '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    17,
  ),
};

const DETAIL_FIELD_ICONS = {
  os: svgIcon('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2"/>', 16),
  updatePolicy: svgIcon('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>', 16),
  chipset: svgIcon('<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>', 16),
  cpu: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M12 12 16 8"/><path d="M8 15h8"/>', 16),
  gpu: svgIcon('<rect x="4" y="6" width="16" height="12" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h3M14 14h3"/>', 16),
  ram: svgIcon('<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v8M11 8v8M15 8v8M19 16v2M5 16v2"/>', 16),
  storage: svgIcon('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>', 16),
  availableStorage: svgIcon('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/>', 16),
  externalMemory: svgIcon('<path d="M6 3h8l4 4v14H6V3Z"/><path d="M10 7v3M13 7v3"/>', 16),
  size: svgIcon('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', 16),
  technology: svgIcon('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6M9 11h4"/>', 16),
  resolution: svgIcon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m8 9-2 2 2 2M16 9l2 2-2 2"/>', 16),
  refreshRate: svgIcon('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>', 16),
  brightness: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>', 16),
  colorAndDimming: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z"/>', 16),
  protection: svgIcon('<path d="M12 3 4 7v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V7l-8-4Z"/>', 16),
  rear: svgIcon('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>', 16),
  rearFeatures: svgIcon('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>', 16),
  rearVideo: svgIcon('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3v-4Z"/>', 16),
  front: svgIcon('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>', 16),
  frontVideoAndFeatures: svgIcon('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3v-4Z"/>', 16),
  capacity: svgIcon('<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 10v4M10 10v4"/>', 16),
  wiredCharging: svgIcon('<path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z"/>', 16),
  wirelessCharging: svgIcon('<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M12 17v4"/>', 16),
  reverseCharging: svgIcon('<path d="M7 7h10l-3-3M17 17H7l3 3"/>', 16),
  port: svgIcon('<rect x="7" y="9" width="10" height="6" rx="3"/><path d="M12 5v4M12 15v4"/>', 16),
  network: svgIcon('<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4"/>', 16),
  sim: svgIcon('<path d="M6 3h9l5 5v13H6V3Z"/><rect x="9" y="11" width="6" height="6" rx="1"/>', 16),
  wifi: svgIcon('<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>', 16),
  bluetooth: svgIcon('<path d="m7 7 10 10-5 5V2l5 5L7 17"/>', 16),
  gps: svgIcon('<path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"/><circle cx="12" cy="11" r="2"/>', 16),
  other: svgIcon('<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9a4 4 0 0 1 6 0M10.5 12a2 2 0 0 1 3 0"/>', 16),
  security: svgIcon('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 16),
  sensors: svgIcon('<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49"/>', 16),
  waterDustRating: svgIcon('<path d="M12 2.69 6.34 9.35a7 7 0 1 0 11.32 0L12 2.69Z"/>', 16),
  audio: svgIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>', 16),
  specialFeatures: svgIcon('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>', 16),
  dimensions: svgIcon('<path d="M21 6H3v12h18V6Z"/><path d="M7 6v4M11 6v2M15 6v4M19 6v2"/>', 16),
  weight: svgIcon('<path d="M6 9h12l2 12H4L6 9Z"/><path d="M9 9a3 3 0 0 1 6 0"/>', 16),
  materials: svgIcon('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>', 16),
  colors: svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2"/><circle cx="15" cy="10" r="1.2"/><circle cx="12" cy="15" r="1.2"/>', 16),
  variantNote: svgIcon('<path d="M4 6h16M4 12h16M4 18h10"/>', 16),
};

const DETAIL_SPEC_GROUPS = [
  {
    key: "config",
    titleKey: "tgdd.group.config",
    fields: [
      { key: "os", labelKey: "tgdd.field.os" },
      { key: "chipset", labelKey: "tgdd.field.chipset" },
      { key: "cpu", labelKey: "tgdd.field.cpu" },
      { key: "gpu", labelKey: "tgdd.field.gpu" },
      { key: "ram", labelKey: "tgdd.field.ram" },
      { key: "storage", labelKey: "tgdd.field.storage" },
      { key: "availableStorage", labelKey: "tgdd.field.availableStorage" },
      { key: "externalMemory", labelKey: "tgdd.field.externalMemory" },
    ],
  },
  {
    key: "cameraDisplay",
    titleKey: "tgdd.group.cameraDisplay",
    fields: [
      { key: "screenSize", labelKey: "tgdd.field.screenSize" },
      { key: "displayTech", labelKey: "tgdd.field.displayTech" },
      { key: "resolution", labelKey: "tgdd.field.resolution" },
      { key: "glassProtection", labelKey: "tgdd.field.glassProtection" },
      { key: "rearCamera", labelKey: "tgdd.field.rearCamera" },
      { key: "rearVideo", labelKey: "tgdd.field.rearVideo" },
      { key: "frontCamera", labelKey: "tgdd.field.frontCamera" },
      { key: "frontVideo", labelKey: "tgdd.field.frontVideo" },
    ],
  },
  {
    key: "battery",
    titleKey: "tgdd.group.battery",
    fields: [
      { key: "capacity", labelKey: "tgdd.field.capacity" },
      { key: "chargingPort", labelKey: "tgdd.field.chargingPort" },
      { key: "chargingTech", labelKey: "tgdd.field.chargingTech" },
    ],
  },
  {
    key: "features",
    titleKey: "tgdd.group.features",
    fields: [
      { key: "sensors", labelKey: "tgdd.field.sensors" },
      { key: "security", labelKey: "tgdd.field.security" },
      { key: "waterDust", labelKey: "tgdd.field.waterDust" },
      { key: "audio", labelKey: "tgdd.field.audio" },
      { key: "special", labelKey: "tgdd.field.special" },
    ],
  },
  {
    key: "connectivity",
    titleKey: "tgdd.group.connectivity",
    fields: [
      { key: "network", labelKey: "tgdd.field.network" },
      { key: "sim", labelKey: "tgdd.field.sim" },
      { key: "wifi", labelKey: "tgdd.field.wifi" },
      { key: "bluetooth", labelKey: "tgdd.field.bluetooth" },
      { key: "gps", labelKey: "tgdd.field.gps" },
      { key: "other", labelKey: "tgdd.field.other" },
    ],
  },
  {
    key: "design",
    titleKey: "tgdd.group.design",
    fields: [
      { key: "dimensions", labelKey: "tgdd.field.dimensions" },
      { key: "weight", labelKey: "tgdd.field.weight" },
      { key: "materials", labelKey: "tgdd.field.materials" },
      { key: "releaseDate", labelKey: "tgdd.field.releaseDate" },
      { key: "variantNote", labelKey: "tgdd.field.variantNote" },
    ],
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
  if (
    lines.length === 0 ||
    (lines.length === 1 && /^đang cập nhật!?$/i.test(lines[0]))
  ) {
    return `<span class="spec-value-updating">${escapeHtml(t("specs.updating"))}</span>`;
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

function getDetailTabRows(group, product) {
  const groupData =
    product?.specs?.[group.key] && typeof product.specs[group.key] === "object"
      ? product.specs[group.key]
      : {};
  return group.fields.map((field) => ({
    key: field.key,
    labelKey: field.labelKey,
    lines: normalizeSpecValueLines(groupData[field.key]),
  }));
}

function renderSpecsMetaFooter() {
  // Đã gỡ bỏ thanh thông tin chân modal theo yêu cầu
  return "";
}

function formatTgddValueHtml(key, rawValue, product) {
  if (key === "variantNote" && product?.variantType) {
    const vKey = "variant." + product.variantType;
    return escapeHtml(t(vKey));
  }
  const s = String(rawValue ?? "").trim();
  if (!s || /^đang cập nhật!?$/i.test(s)) {
    return `<span class="tgdd-spec-updating">${escapeHtml(t("specs.updating"))}</span>`;
  }
  return escapeHtml(s);
}

function isUpdatingSpecValue(rawValue) {
  const s = String(rawValue ?? "").trim();
  if (!s) return true;
  return /^(?:đang cập nhật!?|updating!?|更新中[！!]?)$/i.test(s);
}

function showDetailToast(message) {
  let toast = document.getElementById("tw-pd-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "tw-pd-toast";
    toast.className = "tw-pd-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-show");
  if (twPdToastTimer !== null) window.clearTimeout(twPdToastTimer);
  twPdToastTimer = window.setTimeout(() => {
    toast?.classList.remove("is-show");
    twPdToastTimer = null;
  }, 2200);
}

function ensureProductLightbox() {
  let lb = document.getElementById("tw-product-lightbox");
  if (lb) return lb;
  lb = document.createElement("div");
  lb.id = "tw-product-lightbox";
  lb.className = "tw-pd-lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Ảnh sản phẩm phóng to");
  lb.innerHTML = `
    <button type="button" class="tw-pd-lightbox-close" aria-label="Đóng ảnh phóng to">&times;</button>
    <div class="tw-pd-lightbox-inner">
      <img class="tw-pd-lightbox-img" src="" alt="" />
      <div class="tw-pd-lightbox-cap"></div>
    </div>
  `;
  document.body.appendChild(lb);

  const closeLb = () => lb.classList.remove("is-open");
  lb.querySelector(".tw-pd-lightbox-close")?.addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });
  return lb;
}

function openProductLightbox(src, alt, caption) {
  if (!src) return;
  const lb = ensureProductLightbox();
  const img = lb.querySelector(".tw-pd-lightbox-img");
  const cap = lb.querySelector(".tw-pd-lightbox-cap");
  if (img) {
    img.src = src;
    img.alt = alt || "";
  }
  if (cap) cap.textContent = caption || alt || "";
  lb.classList.add("is-open");
}

function getVariantAvailableStorageText(product, storageLabel) {
  const raw = String(product?.specs?.config?.availableStorage || "").trim();
  if (!raw || isUpdatingSpecValue(raw)) return "";
  const normStorage = String(storageLabel || "").replace(/\s+/g, "").toLowerCase();
  const parts = raw.split(/\s*\/\s*/).map((p) => p.trim()).filter(Boolean);
  if (parts.length > 1 && normStorage) {
    const matched = parts.find((p) =>
      p.replace(/\s+/g, "").toLowerCase().includes(normStorage),
    );
    if (matched) return matched;
  }
  return raw.length <= 64 ? raw : "";
}

function renderDetailSpecTabPanel(product) {
  return DETAIL_SPEC_GROUPS.map((group) => {
    const groupData =
      product?.specs?.[group.key] && typeof product.specs[group.key] === "object"
        ? product.specs[group.key]
        : {};
    const visibleRows = group.fields
      .map((field) => {
        if (field.key === "variantNote" && product?.variantType) {
          return {
            label: t(field.labelKey),
            valueHtml: escapeHtml(t("variant." + product.variantType)),
          };
        }
        const raw = groupData[field.key];
        if (isUpdatingSpecValue(raw)) return null;
        return {
          label: t(field.labelKey),
          valueHtml: escapeHtml(String(raw).trim()),
        };
      })
      .filter(Boolean);

    const tableBodyHtml =
      visibleRows.length > 0
        ? visibleRows
            .map(
              (row) => `
                <div class="tw-pd-spec-row" role="row">
                  <div class="tw-pd-spec-label" role="rowheader">${escapeHtml(row.label)}</div>
                  <div class="tw-pd-spec-value" role="cell">${row.valueHtml}</div>
                </div>
              `,
            )
            .join("")
        : `
            <div class="tw-pd-spec-row" role="row">
              <div class="tw-pd-spec-updating" role="cell">${escapeHtml(t("tgdd.groupUpdating"))}</div>
            </div>
          `;

    const iconHtml =
      DETAIL_SPEC_GROUP_ICONS?.[group.key] ||
      (group.key === "config"
        ? DETAIL_SPEC_GROUP_ICONS?.performance
        : group.key === "cameraDisplay"
          ? DETAIL_SPEC_GROUP_ICONS?.camera
          : "") ||
      "";
    return `
      <section class="tw-pd-spec-section" id="tw-pd-group-${escapeHtml(group.key)}" data-pd-section="${escapeHtml(group.key)}">
        <h2 class="tw-pd-spec-heading">
          ${iconHtml ? `<span class="tw-pd-spec-heading-icon" aria-hidden="true">${iconHtml}</span>` : ""}
          <span>${escapeHtml(t(group.titleKey))}</span>
        </h2>
        <div class="tw-pd-spec-table" role="table">${tableBodyHtml}</div>
      </section>
    `;
  }).join("");
}

// Legacy alias kept for compatibility with external callers/tests
function renderDetailSpecSections(product) {
  return renderDetailSpecTabPanel(product);
}

function setActiveDetailTab(nextKey, scrollTabIntoView = true) {
  activeDetailTabKey = nextKey;
  const track = document.getElementById("tw-pd-tabs-track");
  if (!track) return;
  let activeBtn = null;
  track.querySelectorAll("[data-pd-tab]").forEach((btn) => {
    const isActive = btn.dataset.pdTab === nextKey;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    if (isActive) activeBtn = btn;
  });
  if (scrollTabIntoView && activeBtn && track.scrollWidth > track.clientWidth + 2) {
    const targetLeft =
      activeBtn.offsetLeft - track.clientWidth / 2 + activeBtn.offsetWidth / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
}

function teardownDetailScrollSpy() {
  if (twPdScrollSpyHandler) {
    window.removeEventListener("scroll", twPdScrollSpyHandler);
    twPdScrollSpyHandler = null;
  }
}

function syncDetailHeaderOffset() {
  const view = document.getElementById("product-detail-view");
  const header = document.querySelector("header");
  if (!view || !header) return;
  const h = Math.round(header.getBoundingClientRect().height);
  if (h >= 40 && h <= 140) {
    view.style.setProperty("--tw-pd-header-h", `${h}px`);
  }
}

function initDetailScrollSpy() {
  teardownDetailScrollSpy();
  syncDetailHeaderOffset();
  const view = document.getElementById("product-detail-view");
  if (!view) return;
  const sections = Array.from(view.querySelectorAll("[data-pd-section]"));
  if (!sections.length) return;

  let rafPending = false;
  const updateActiveFromScroll = () => {
    rafPending = false;
    if (!document.documentElement.classList.contains("tw-pd-active")) return;
    if (performance.now() < twPdProgrammaticScrollUntil) return;

    syncDetailHeaderOffset();
    const headerH =
      parseFloat(view.style.getPropertyValue("--tw-pd-header-h")) || 56;
    const subbarEl = view.querySelector(".tw-pd-subbar");
    const tabsEl = view.querySelector(".tw-pd-tabs-wrap");
    const probeY =
      headerH +
      (subbarEl?.offsetHeight || 52) +
      (tabsEl?.offsetHeight || 48) +
      36;

    let currentKey = sections[0].dataset.pdSection;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY) {
        currentKey = sec.dataset.pdSection;
      } else {
        break;
      }
    }
    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24;
    if (nearBottom) {
      currentKey = sections[sections.length - 1].dataset.pdSection;
    }

    if (currentKey && currentKey !== activeDetailTabKey) {
      setActiveDetailTab(currentKey, true);
    }
  };

  twPdScrollSpyHandler = () => {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(updateActiveFromScroll);
  };
  window.addEventListener("scroll", twPdScrollSpyHandler, { passive: true });
}

function closeDetailModal(opts = {}) {
  const { updateHash = true, restoreScroll = true } = opts || {};
  const view = document.getElementById("product-detail-view");
  const modal = document.getElementById("detail-modal");
  const lb = document.getElementById("tw-product-lightbox");
  lb?.classList.remove("is-open");

  if (detailModalCloseTimer !== null) {
    window.clearTimeout(detailModalCloseTimer);
    detailModalCloseTimer = null;
  }
  modal?.classList.add("hidden");
  modal?.classList.remove("flex", "is-open", "is-closing");

  const wasActive = document.documentElement.classList.contains("tw-pd-active");
  teardownDetailScrollSpy();
  document.documentElement.classList.remove("tw-pd-active");
  if (view) {
    view.classList.add("hidden");
    view.innerHTML = "";
  }
  currentDetailProductId = null;

  if (updateHash && wasActive) {
    const targetHash = isBrandPageMode()
      ? ""
      : twPdReturnView === "home"
        ? "#trang-chu"
        : twPdReturnView === "news"
          ? "#tin-tuc"
          : "#dien-thoai";
    if (isBrandPageMode()) {
      const cleanUrl = window.location.pathname + window.location.search;
      window.history.replaceState({ view: "phones" }, "", cleanUrl);
    } else if (window.location.hash !== targetHash) {
      window.history.pushState(
        { view: twPdReturnView || "phones", blankTitle: "" },
        "",
        targetHash,
      );
    }
  }

  syncOverlayScrollLock();
  syncBackgroundEffectsPause();

  if (wasActive && restoreScroll) {
    const targetY = Math.max(0, Number(twPdReturnScrollY) || 0);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: "auto" });
    });
  }
}

window.selectModalVariant = function (productId, variantIdx) {
  selectedVariantIndex[productId] = variantIdx;
  renderProducts();
  openDetailModal(productId, false, true, false);
};

function renderRelatedProductsStrip(product) {
  const normBrand = normalizeBrand(product.brand);
  const siblings = allProducts
    .filter(
      (item) =>
        String(item.id) !== String(product.id) &&
        normalizeBrand(item.brand) === normBrand,
    )
    .slice(0, 4);
  if (!siblings.length) return "";
  const brandLabel = getBrandDisplayName(product.brand);
  return `
    <section class="tw-pd-related" aria-label="Mẫu máy cùng hãng khác">
      <div class="tw-pd-related-head">
        <h2 class="tw-pd-related-title">Mẫu máy ${escapeHtml(brandLabel)} khác</h2>
      </div>
      <div class="tw-pd-related-grid">
        ${siblings
          .map((item) => {
            const firstVar =
              Array.isArray(item.variants) && item.variants[0]
                ? item.variants[0]
                : {};
            const itemImg = item.image || fallbackPhoneSvg;
            return `
              <button type="button" class="tw-pd-related-card" data-pd-related-id="${escapeHtml(String(item.id))}">
                <div class="tw-pd-related-img-wrap">
                  <img class="tw-pd-related-img" src="${escapeHtml(itemImg)}" alt="${escapeHtml(item.name)}" loading="lazy" />
                </div>
                <p class="tw-pd-related-name">${escapeHtml(item.name)}</p>
                <span class="tw-pd-related-price">${escapeHtml(formatProductPrice(firstVar.price))}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

window.openDetailModal = function (
  productId,
  resetScroll = true,
  preserveTab = false,
  updateHash = true,
) {
  const product = allProducts.find((p) => String(p.id) === String(productId));
  const view = document.getElementById("product-detail-view");
  if (!product || !view) return;

  if (detailModalCloseTimer !== null) {
    window.clearTimeout(detailModalCloseTimer);
    detailModalCloseTimer = null;
  }

  const wasAlreadyOpen =
    document.documentElement.classList.contains("tw-pd-active");
  if (!wasAlreadyOpen) {
    twPdReturnScrollY = window.scrollY || window.pageYOffset || 0;
    twPdReturnView = currentView || "phones";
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
    ) || productColors[0];
  if (selectedColor) selectedColorIndex[product.id] = selectedColor.index;

  const heroImageSrc = selectedColor?.image || product.image || fallbackPhoneSvg;
  const normBrand = normalizeBrand(product.brand);
  const displayBrand = getBrandDisplayName(product.brand);
  const hasBrandLogoImage = Boolean(normBrand && BRAND_LOGO_IMAGES[normBrand]);
  const numericPrice = parseNumericPrice(currentVariant.price);
  const hasVerifiedRating =
    typeof product.rating === "number" &&
    Number.isFinite(product.rating) &&
    product.rating > 0;
  const availStorageText = getVariantAvailableStorageText(
    product,
    currentVariant.storage,
  );

  const noteObj = product.verifiedNote;
  const noteText =
    noteObj && typeof noteObj === "object"
      ? noteObj[currentLanguage] || noteObj.vi || noteObj.en || ""
      : typeof noteObj === "string"
        ? noteObj
        : "";

  const oldPriceHtml =
    currentVariant.oldPrice &&
    parseNumericPrice(currentVariant.oldPrice) !== null
      ? `<span class="tw-pd-price-old">${escapeHtml(formatProductPrice(currentVariant.oldPrice))}</span>`
      : "";
  const discountHtml = currentVariant.discount
    ? `<span class="tw-pd-discount-badge">${escapeHtml(currentVariant.discount)}</span>`
    : "";
  const sourceLine = `Nguồn giá: Tổng hợp • ${escapeHtml(t("modal.priceNote"))}`;

  const statsHtml = hasVerifiedRating
    ? `<span class="tw-pd-rating"><span class="tw-pd-rating-star" aria-hidden="true">★</span>${escapeHtml(String(product.rating))}</span>${product.sold ? `<span class="tw-pd-stats-dot" aria-hidden="true">•</span><span class="tw-pd-stats-muted">Đã bán ${escapeHtml(String(product.sold))}</span>` : ""}`
    : `<span class="tw-pd-stats-muted">${escapeHtml(t("product.noReviews"))}</span>`;

  const storageHtml =
    variants.length > 1
      ? `
        <div class="tw-pd-option-block">
          <div class="tw-pd-option-label">
            <span>${escapeHtml(t("modal.storageLabel"))}</span>
            ${availStorageText ? `<span class="tw-pd-avail-storage">(Khả dụng: ${escapeHtml(availStorageText)})</span>` : ""}
          </div>
          <div class="tw-pd-storage-pills" role="group" aria-label="${escapeHtml(t("modal.storageLabel"))}">
            ${variants
              .map((variant, idx) => {
                const isSelected = idx === activeIdx;
                return `<button type="button" class="tw-pd-storage-pill${isSelected ? " is-active" : ""}" aria-pressed="${isSelected}" data-pd-variant-idx="${idx}">${escapeHtml(variant.storage)}</button>`;
              })
              .join("")}
          </div>
        </div>
      `
      : variants.length === 1 && currentVariant.storage
        ? `
          <div class="tw-pd-option-block">
            <div class="tw-pd-option-label">
              <span>${escapeHtml(t("modal.version"))}: <strong>${escapeHtml(currentVariant.storage)}</strong></span>
              ${availStorageText ? `<span class="tw-pd-avail-storage">(Khả dụng: ${escapeHtml(availStorageText)})</span>` : ""}
            </div>
          </div>
        `
        : "";

  const colorHtml =
    productColors.length > 0 && selectedColor
      ? `
        <div class="tw-pd-option-block">
          <div class="tw-pd-option-label">
            <span>${escapeHtml(t("modal.colorLabel"))}: <strong id="tw-pd-selected-color">${escapeHtml(translateProductColorName(selectedColor.name))}</strong></span>
          </div>
          <div class="tw-pd-color-swatches" role="group" aria-label="${escapeHtml(t("modal.chooseColor"))}">
            ${productColors
              .map((color) => {
                const isSelected = color.index === selectedColor.index;
                const colorLabel = translateProductColorName(color.name);
                return `
                  <button
                    type="button"
                    class="tw-pd-color-swatch${isSelected ? " is-active" : ""}"
                    style="--swatch-color: ${color.hex}"
                    data-color-index="${color.index}"
                    title="${escapeHtml(colorLabel)}"
                    aria-label="${escapeHtml(colorLabel)}"
                    aria-pressed="${isSelected}"
                  ></button>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

  const tabsHtml = DETAIL_SPEC_GROUPS.map((group) => {
    const isActive = group.key === activeDetailTabKey;
    return `<button type="button" role="tab" class="tw-pd-tab-btn${isActive ? " is-active" : ""}" data-pd-tab="${escapeHtml(group.key)}" aria-selected="${isActive}">${escapeHtml(t(group.titleKey))}</button>`;
  }).join("");

  view.innerHTML = `
    <div class="tw-pd-subbar">
      <div class="tw-pd-subbar-inner">
        <div class="tw-pd-subbar-left">
          <button type="button" class="tw-pd-back-btn" data-pd-back aria-label="Quay lại Di động">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
            <span class="tw-pd-back-text-short">Quay lại</span><span class="tw-pd-back-text-full">&nbsp;Di động</span>
          </button>
          <nav class="tw-pd-breadcrumb" aria-label="Đường dẫn">
            <button type="button" class="tw-pd-bc-link" data-pd-bc-phones>Di động</button>
            <span class="tw-pd-bc-sep" aria-hidden="true">&gt;</span>
            <button type="button" class="tw-pd-bc-link" data-pd-bc-brand>${escapeHtml(displayBrand)}</button>
            <span class="tw-pd-bc-sep" aria-hidden="true">&gt;</span>
            <span class="tw-pd-bc-current">${escapeHtml(product.name)}</span>
          </nav>
          <span class="tw-pd-mobile-title">${escapeHtml(product.name)}</span>
        </div>
        <button type="button" class="tw-pd-share-btn" data-pd-share aria-label="Sao chép liên kết" title="Sao chép liên kết">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span class="tw-pd-share-label">Sao chép liên kết</span>
        </button>
      </div>
    </div>

    <div class="tw-pd-container">
      <div class="tw-pd-grid">
        <aside class="tw-pd-left" id="tw-pd-summary">
          <button type="button" class="tw-pd-hero-btn" data-pd-zoom aria-label="Phóng to ảnh ${escapeHtml(product.name)}">
            <span class="tw-pd-hero-glow" id="tw-pd-hero-glow" style="--tw-pd-glow: ${selectedColor ? getColorRgba(selectedColor.hex, 0.32) : "transparent"}" aria-hidden="true"></span>
            <img id="tw-pd-hero-image" class="tw-pd-hero-img" src="${escapeHtml(heroImageSrc)}" alt="${escapeHtml(product.name)}" decoding="async" />
            <span class="tw-pd-zoom-hint" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/><path d="M11 8v6M8 11h6"/></svg>
            </span>
          </button>

          <div class="tw-pd-identity">
            <div class="tw-pd-brand-row">
              ${hasBrandLogoImage
                ? `<span class="tw-pd-brand-logo" aria-label="${escapeHtml(displayBrand)}" title="${escapeHtml(displayBrand)}">${getBrandLogo(product.brand)}</span>`
                : `<span class="tw-pd-brand-text">${escapeHtml(displayBrand)}</span>`
              }
            </div>
            <h1 class="tw-pd-title">${escapeHtml(product.name)}</h1>
            <div class="tw-pd-stats">${statsHtml}</div>
          </div>

          <div class="tw-pd-price-card">
            <div class="tw-pd-price-main-row">
              <span class="tw-pd-price-current${numericPrice === null ? " is-updating" : ""}">${escapeHtml(formatProductPrice(currentVariant.price))}</span>
              ${oldPriceHtml}
              ${discountHtml}
            </div>
            <p class="tw-pd-price-note">${sourceLine}</p>
            ${noteText ? `<p class="tw-pd-verified-note">${escapeHtml(noteText)}</p>` : ""}
          </div>

          ${storageHtml}
          ${colorHtml}
        </aside>

        <div class="tw-pd-right">
          <div class="tw-pd-tabs-wrap">
            <div id="tw-pd-tabs-track" class="tw-pd-tabs-track" role="tablist" aria-label="Nhóm thông số kỹ thuật">${tabsHtml}</div>
          </div>
          <div class="tw-pd-specs-list" id="tw-pd-specs-list">${renderDetailSpecTabPanel(product)}</div>
          <section id="tw-pd-reviews-section" class="tw-pd-reviews tw-detail-reviews" aria-label="Đánh giá sản phẩm"></section>
        </div>
      </div>

      ${renderRelatedProductsStrip(product)}
    </div>
  `;

  const heroImgEl = view.querySelector("#tw-pd-hero-image");
  if (heroImgEl) {
    heroImgEl.onerror = () => {
      heroImgEl.onerror = null;
      heroImgEl.src = fallbackPhoneSvg;
    };
  }

  view.querySelector("[data-pd-back]")?.addEventListener("click", () => {
    closeDetailModal({ updateHash: true, restoreScroll: true });
  });

  view.querySelector("[data-pd-bc-phones]")?.addEventListener("click", () => {
    if (isBrandPageMode()) {
      window.location.href = "index.html#dien-thoai";
      return;
    }
    closeDetailModal({ updateHash: true, restoreScroll: true });
  });

  view.querySelector("[data-pd-bc-brand]")?.addEventListener("click", () => {
    if (isBrandPageMode()) {
      closeDetailModal({ updateHash: true, restoreScroll: true });
      return;
    }
    if (normBrand && normBrand !== "ALL") {
      selectedBrand = normBrand;
      resetAllSeriesFilters();
      renderBrandButtons();
      renderMobileDrawerBrands();
      renderProducts();
    }
    closeDetailModal({ updateHash: true, restoreScroll: false });
    window.scrollTo({ top: 0, behavior: "auto" });
  });

  view.querySelector("[data-pd-share]")?.addEventListener("click", async () => {
    const shareUrl = window.location.href;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        copied = true;
      }
    } catch {}
    if (!copied) {
      try {
        const tmp = document.createElement("textarea");
        tmp.value = shareUrl;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
        copied = true;
      } catch {}
    }
    showDetailToast(copied ? "Đã sao chép liên kết" : "Không thể sao chép liên kết");
  });

  view.querySelector("[data-pd-zoom]")?.addEventListener("click", () => {
    const currentSrc = view.querySelector("#tw-pd-hero-image")?.src || heroImageSrc;
    const activeColorLabel = view.querySelector("#tw-pd-selected-color")?.textContent || "";
    const cap = activeColorLabel ? `${product.name} — ${activeColorLabel}` : product.name;
    openProductLightbox(currentSrc, product.name, cap);
  });

  view.querySelectorAll("[data-pd-variant-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.pdVariantIdx);
      if (Number.isFinite(idx)) window.selectModalVariant(product.id, idx);
    });
  });

  view.querySelectorAll(".tw-pd-color-swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cIdx = Number(btn.dataset.colorIndex);
      if (Number.isFinite(cIdx)) window.selectProductColor(product.id, cIdx);
    });
  });

  view.querySelectorAll("[data-pd-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextKey = btn.dataset.pdTab;
      if (!nextKey) return;
      setActiveDetailTab(nextKey, true);
      const targetSec = document.getElementById(`tw-pd-group-${nextKey}`);
      if (!targetSec) return;
      syncDetailHeaderOffset();
      const headerH =
        parseFloat(view.style.getPropertyValue("--tw-pd-header-h")) || 56;
      const subbarEl = view.querySelector(".tw-pd-subbar");
      const tabsEl = view.querySelector(".tw-pd-tabs-wrap");
      const offset =
        headerH + (subbarEl?.offsetHeight || 52) + (tabsEl?.offsetHeight || 48) + 14;
      const targetTop = Math.max(
        0,
        targetSec.getBoundingClientRect().top + window.scrollY - offset,
      );
      twPdProgrammaticScrollUntil = performance.now() + 700;
      window.scrollTo({
        top: targetTop,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    });
  });

  view.querySelectorAll("[data-pd-related-id]").forEach((card) => {
    card.addEventListener("click", () => {
      const relId = card.dataset.pdRelatedId;
      if (relId) window.openDetailModal(relId, true, false, true);
    });
  });

  // Hiển thị full-page view
  view.classList.remove("hidden");
  document.documentElement.classList.add("tw-pd-active");
  renderDetailProductReviews(product);

  // Đóng hẳn modal cũ nếu có
  const oldModal = document.getElementById("detail-modal");
  oldModal?.classList.add("hidden");
  oldModal?.classList.remove("flex", "is-open", "is-closing");

  if (updateHash) {
    const nextHash = `#dien-thoai/${encodeURIComponent(String(product.id))}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(
        { view: "phones", detailProductId: String(product.id) },
        "",
        nextHash,
      );
    }
  }

  syncOverlayScrollLock();
  syncBackgroundEffectsPause();
  initDetailScrollSpy();

  if (resetScroll) {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  window.requestAnimationFrame(() => setActiveDetailTab(activeDetailTabKey, false));
};

let activeDetailReviewRating = 5;

async function renderDetailProductReviews(product) {
  const container = document.getElementById("tw-pd-reviews-section") || document.getElementById("detail-reviews-section");
  if (!container || !product?.id) return;

  const sb = window.ThanhWindSupabase;
  if (!sb) {
    container.innerHTML = "";
    return;
  }

  const { escapeHtml: esc, formatDateTime, renderStars } = sb.utils;
  const productId = String(product.id);

  if (!sb.isConfigured()) {
    container.innerHTML = `
      <div class="tw-detail-reviews-head">
        <h4 class="tw-detail-reviews-title">Đánh giá từ người dùng</h4>
        <a href="/feedback.html" class="tws-nav-link" style="padding:0 0.5rem;min-height:28px;font-size:0.78rem;">Góp ý web</a>
      </div>
      <div class="tw-detail-reviews-cta">
        <span>Tính năng đánh giá sản phẩm sẽ hoạt động ngay sau khi kết nối Supabase (<code>js/supabase-config.js</code>).</span>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="tw-detail-reviews-head">
      <h4 class="tw-detail-reviews-title">Đánh giá từ người dùng</h4>
      <a href="/feedback.html" class="tws-nav-link" style="padding:0 0.5rem;min-height:28px;font-size:0.78rem;">Góp ý web</a>
    </div>
    <div id="detail-reviews-form-slot"></div>
    <div id="detail-reviews-list" class="tws-review-list">
      <div class="tws-empty" style="padding:0.9rem;">Đang tải đánh giá...</div>
    </div>
  `;

  try {
    const [session, rows] = await Promise.all([
      sb.getSession().catch(() => null),
      sb.fetchProductReviews(productId),
    ]);

    // Guard nếu người dùng đã chuyển sang xem máy khác trong lúc đang tải
    if (String(currentDetailProductId) !== productId) return;

    const formSlot = container.querySelector("#detail-reviews-form-slot");
    const listSlot = container.querySelector("#detail-reviews-list");
    if (!formSlot || !listSlot) return;

    if (session?.user) {
      activeDetailReviewRating = 5;
      formSlot.innerHTML = `
        <form class="tw-detail-reviews-form" id="detail-review-form">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
            <span style="font-size:0.8rem;font-weight:700;color:#334155;">Đánh giá của bạn</span>
            <div class="tws-stars-picker" id="detail-review-stars"></div>
          </div>
          <textarea
            id="detail-review-comment"
            class="tws-textarea"
            style="min-height:74px;font-size:0.84rem;"
            required
            minlength="3"
            maxlength="2000"
            placeholder="Chia sẻ cảm nhận về màn hình, camera, pin của ${esc(product.name)}..."
          ></textarea>
          <div id="detail-review-alert" class="tws-alert" style="margin:0.5rem 0 0;padding:0.55rem 0.75rem;font-size:0.8rem;"></div>
          <div style="display:flex;justify-content:flex-end;margin-top:0.55rem;">
            <button type="submit" class="tws-btn tws-btn--primary tws-btn--sm" id="detail-review-submit">Gửi đánh giá</button>
          </div>
        </form>
      `;

      const paintStars = () => {
        const starsWrap = formSlot.querySelector("#detail-review-stars");
        if (!starsWrap) return;
        starsWrap.innerHTML = [1, 2, 3, 4, 5]
          .map(
            (n) =>
              `<button type="button" class="tws-star-btn ${n <= activeDetailReviewRating ? "is-active" : ""}" style="width:28px;height:28px;font-size:1.2rem;" data-dstar="${n}" aria-label="${n} sao">★</button>`,
          )
          .join("");
        starsWrap.querySelectorAll("[data-dstar]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeDetailReviewRating = Number(btn.dataset.dstar);
            paintStars();
          });
        });
      };
      paintStars();

      const reviewForm = formSlot.querySelector("#detail-review-form");
      reviewForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const submitBtn = formSlot.querySelector("#detail-review-submit");
        const alertEl = formSlot.querySelector("#detail-review-alert");
        const commentEl = formSlot.querySelector("#detail-review-comment");
        submitBtn.disabled = true;
        alertEl.className = "tws-alert";
        try {
          await sb.submitProductReview({
            productId,
            rating: activeDetailReviewRating,
            comment: commentEl.value,
          });
          await renderDetailProductReviews(product);
        } catch (err) {
          alertEl.className = "tws-alert is-show tws-alert--err";
          alertEl.textContent = err?.message || "Không thể gửi đánh giá.";
          submitBtn.disabled = false;
        }
      });
    } else {
      const nextParam = encodeURIComponent(window.location.pathname + window.location.search + window.location.hash);
      formSlot.innerHTML = `
        <div class="tw-detail-reviews-cta">
          <span>Đăng nhập để chia sẻ đánh giá về mẫu máy này.</span>
          <a href="/login.html?next=${nextParam}" class="tws-btn tws-btn--primary tws-btn--sm">Đăng nhập</a>
        </div>
      `;
    }

    if (!rows.length) {
      listSlot.innerHTML = `<div class="tws-empty" style="padding:0.9rem;">Chưa có đánh giá nào cho ${esc(product.name)}.</div>`;
      return;
    }

    listSlot.innerHTML = rows
      .map(
        (r) => `
          <article class="tws-review-item" style="padding:0.75rem 0.85rem;">
            <div class="tws-review-head">
              <div>
                <div class="tws-review-author" style="font-size:0.83rem;">${esc(r.author_name)}</div>
                <div class="tws-review-meta" style="font-size:0.72rem;">
                  <span class="tws-stars-static">${renderStars(r.rating)}</span>
                  · ${esc(formatDateTime(r.created_at))}
                </div>
              </div>
              ${r.status === "hidden" ? `<span class="tws-badge tws-badge--hidden">Đang ẩn</span>` : ""}
            </div>
            <p class="tws-review-body" style="font-size:0.83rem;">${esc(r.comment)}</p>
          </article>
        `,
      )
      .join("");
  } catch (err) {
    const listSlot = container.querySelector("#detail-reviews-list");
    if (listSlot) {
      listSlot.innerHTML = `<div class="tws-empty" style="padding:0.9rem;">Không tải được đánh giá: ${esc(err?.message || "")}</div>`;
    }
  }
}

window.selectProductColor = function (productId, colorIndex) {
  const product = allProducts.find((item) => String(item.id) === String(productId));
  if (!product) return;

  const selectedColor = getProductColors(product).find(
    (color) => color.index === colorIndex,
  );
  const summary =
    document.getElementById("tw-pd-summary") ||
    document.getElementById("modal-product-summary");
  if (!selectedColor || !summary) return;

  selectedColorIndex[product.id] = selectedColor.index;
  const selectedColorLabel =
    summary.querySelector("#tw-pd-selected-color") ||
    summary.querySelector("#modal-selected-color");
  if (selectedColorLabel) {
    selectedColorLabel.textContent = translateProductColorName(
      selectedColor.name,
    );
  }

  const glow = document.getElementById("tw-pd-hero-glow") || document.getElementById("modal-product-glow");
  if (glow) {
    glow.style.setProperty("--tw-pd-glow", getColorRgba(selectedColor.hex, 0.32));
    glow.style.setProperty("--product-glow", getColorRgba(selectedColor.hex, 0.38));
  }

  const nextImageSrc = selectedColor.image || product.image || fallbackPhoneSvg;
  const heroImage =
    document.getElementById("tw-pd-hero-image") ||
    document.getElementById("modal-header-image");
  if (heroImage) {
    heroImage.src = nextImageSrc;
  }

  summary.querySelectorAll(".tw-pd-color-swatch, .modal-color-swatch").forEach((button) => {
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
  let lastOverlayOpenAtEscape = 0;
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "Escape") return;
      const anyBlockingOverlay =
        Boolean(document.querySelector("#tw-product-lightbox.is-open")) ||
        Boolean(document.querySelector("#tw-auth-backdrop.open, #tw-auth-backdrop.is-open, #tw-auth-backdrop.tw-force-visible")) ||
        Boolean(document.querySelector("#tw-mi-search-overlay.is-open, #tw-mi-search-backdrop.is-open, .tw-search-overlay.is-open")) ||
        Boolean(document.querySelector("#mobile-menu-panel:not(.hidden), #search-modal:not(.hidden), #phones-notice-modal:not(.hidden), #tw-phone-notice-backdrop.open, #pwa-install-guide-modal:not(.hidden)"));
      if (anyBlockingOverlay) {
        lastOverlayOpenAtEscape = performance.now();
      }
    },
    true,
  );

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const lb = document.getElementById("tw-product-lightbox");
    if (lb?.classList.contains("is-open")) {
      lb.classList.remove("is-open");
      return;
    }
    if (performance.now() - lastOverlayOpenAtEscape < 120) return;
    if (document.documentElement.classList.contains("tw-pd-active")) {
      closeDetailModal({ updateHash: true, restoreScroll: true });
      return;
    }
    if (!modal.classList.contains("hidden")) {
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
    mobileBtn.classList.add("hidden");
    mobileBtn.setAttribute("aria-hidden", "true");
    mobileBtn.setAttribute("tabindex", "-1");
  }
  if (headerBtn) {
    headerBtn.classList.add("hidden");
    headerBtn.classList.remove("md:inline-flex");
    headerBtn.setAttribute("aria-hidden", "true");
    headerBtn.setAttribute("tabindex", "-1");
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
    deferredPwaInstallPrompt = null;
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
// POPUP CHÍNH SÁCH COOKIE & TRẢI NGHIỆM THANH WIND (LIQUID GLASS)
// ============================================================
const WEBTT_COOKIE_KEY = "webtt_cookie_consent";
const DEFAULT_COOKIE_PREFS = {
  preferences: true,
  analytics: true,
  marketing: true,
};

function readWebttCookieConsent() {
  try {
    const raw = localStorage.getItem(WEBTT_COOKIE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return {
      preferences: Boolean(parsed.preferences),
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      decision: typeof parsed.decision === "string" ? parsed.decision : "custom",
    };
  } catch (_) {
    return null;
  }
}

function saveWebttCookieConsent(prefs, decision = "custom") {
  const payload = {
    preferences: Boolean(prefs.preferences),
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    decision,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(WEBTT_COOKIE_KEY, JSON.stringify(payload));
  } catch (_) {}
  return payload;
}

function initWebttCookieModal() {
  const modal = document.getElementById("webtt-cookie-modal");
  if (!modal) return;

  const closeBtn = document.getElementById("tw-cookie-close-btn");
  const rejectBtn = document.getElementById("tw-cookie-reject-btn");
  const acceptBtn = document.getElementById("tw-cookie-accept-btn");
  const customizeBtn = document.getElementById("tw-cookie-customize-btn");
  const expandBox = document.getElementById("tw-cookie-expand");
  const switches = Array.from(modal.querySelectorAll("[data-cookie-key]"));

  let state = readWebttCookieConsent() || { ...DEFAULT_COOKIE_PREFS };
  let closeTimer = null;

  const syncSwitches = () => {
    switches.forEach((btn) => {
      const key = btn.dataset.cookieKey;
      const on = Boolean(state[key]);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
  };

  const setExpanded = (expanded) => {
    if (expandBox) expandBox.classList.toggle("hidden", !expanded);
    if (customizeBtn) customizeBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
  };

  const openModal = (expanded = false) => {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    const saved = readWebttCookieConsent();
    state = saved
      ? {
          preferences: saved.preferences,
          analytics: saved.analytics,
          marketing: saved.marketing,
        }
      : { ...DEFAULT_COOKIE_PREFS };
    syncSwitches();
    setExpanded(expanded);
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    window.requestAnimationFrame(() => {
      if (!modal.classList.contains("hidden")) {
        modal.classList.add("is-open");
      }
    });
  };

  const closeModal = () => {
    if (modal.classList.contains("hidden")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (closeTimer) window.clearTimeout(closeTimer);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 220;
    closeTimer = window.setTimeout(() => {
      modal.classList.add("hidden");
      setExpanded(false);
      closeTimer = null;
    }, delay);
  };

  switches.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.cookieKey;
      state[key] = !state[key];
      syncSwitches();
    });
  });

  customizeBtn?.addEventListener("click", () => {
    const isHidden = expandBox?.classList.contains("hidden");
    setExpanded(Boolean(isHidden));
  });

  rejectBtn?.addEventListener("click", () => {
    state = { preferences: false, analytics: false, marketing: false };
    syncSwitches();
    saveWebttCookieConsent(state, "rejected");
    closeModal();
  });

  acceptBtn?.addEventListener("click", () => {
    state = { preferences: true, analytics: true, marketing: true };
    syncSwitches();
    saveWebttCookieConsent(state, "accepted_all");
    closeModal();
  });

  closeBtn?.addEventListener("click", () => {
    saveWebttCookieConsent(state, "custom");
    closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      saveWebttCookieConsent(state, "custom");
      closeModal();
    }
  });

  document.addEventListener("click", (event) => {
    const trigger =
      event.target instanceof Element
        ? event.target.closest("[data-open-webtt-cookie]")
        : null;
    if (!trigger) return;
    event.preventDefault();
    closeTransientLayers();
    openModal(true);
  });

  // Luôn mở đầy đủ popup Cookie ở lần tải trang mới trên Trang chủ (index.html)
  const isHomePage =
    !isBrandPageMode() &&
    /(?:^\/$|\/index\.html$)/i.test(window.location.pathname || "/");
  syncSwitches();
  if (isHomePage && currentView === "home") {
    window.setTimeout(() => openModal(true), 320);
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
  initWebttCookieModal();
  registerPwaServiceWorker();
  if (isBrandPageMode()) {
    window.scrollTo(0, 0);
    const params = new URLSearchParams(window.location.search);
    const requestedBrand = normalizeBrand(params.get("brand") || "");
    if (!requestedBrand || !ALLOWED_BRANDS.includes(requestedBrand)) {
      window.location.replace("index.html#dien-thoai");
      return;
    }
    selectedBrand = requestedBrand;
    currentView = "phones";
  } else {
    const initialRoute = readViewFromLocation();
    switchView(
      initialRoute.view,
      initialRoute.view !== "home" && !initialRoute.detailProductId,
      initialRoute.blankTitle,
      initialRoute.known && !initialRoute.detailProductId ? "replace" : "none",
    );
  }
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

  const filter2026Btn = document.getElementById("filter-new-2026-btn");
  if (filter2026Btn) {
    filter2026Btn.remove();
  }

  try {
    let rawProducts = null;
    const isLocalPreview =
      /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || "") &&
      new URLSearchParams(window.location.search).get("source") !== "supabase";

    if (isLocalPreview) {
      try {
        const res = await fetch(`data/products.json?v=${Date.now()}`, { cache: "no-store" });
        if (res.ok) rawProducts = await res.json();
      } catch (localErr) {
        console.warn("[Local] Không tải được data/products.json, thử Supabase:", localErr?.message || localErr);
      }
    }

    if ((!Array.isArray(rawProducts) || rawProducts.length === 0) && window.ThanhWindSupabase?.isConfigured?.() && window.ThanhWindSupabase?.fetchPublishedProducts) {
      try {
        rawProducts = await window.ThanhWindSupabase.fetchPublishedProducts();
      } catch (sbErr) {
        console.warn("[Supabase] Fallback sang data/products.json:", sbErr?.message || sbErr);
      }
    }
    if (!Array.isArray(rawProducts) || rawProducts.length === 0) {
      const res = await fetch(`data/products.json?v=${Date.now()}`);
      if (!res.ok) throw new Error("Không thể tải data/products.json");
      rawProducts = await res.json();
    }

    // Giữ lại sản phẩm thuộc 12 hãng đang bật (bao gồm Sony, ẩn legacy Huawei)
    allProducts = Array.isArray(rawProducts)
      ? rawProducts.filter((p) =>
          ALLOWED_BRANDS.includes(normalizeBrand(p.brand)) &&
          p.hidden !== true &&
          p.is_legacy !== true &&
          p.is_published !== false,
        )
      : [];

    renderBrandButtons();
    renderMobileDrawerBrands();
    const initialDetailId = parseDetailHash(window.location.hash);
    if (isBrandPageMode()) {
      renderBrandPageHeader();
      renderProducts();
      renderSearchSuggestions(searchInput?.value || "");
      if (initialDetailId) {
        window.openDetailModal(initialDetailId, true, false, false);
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      initFeaturedShowcase();
      renderProducts();
      renderSearchSuggestions(searchInput?.value || "");
      switchView(currentView, false, currentBlankTitle, "none");
      syncNewsGridIfEmpty();
      if (initialDetailId) {
        window.openDetailModal(initialDetailId, true, false, false);
      }
    }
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
const FEATURED_AUTOPLAY_MS = 3000;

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
  renderFeatured2026Hub();
}

function renderLegacyFeaturedStageUnused() {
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
            src="${escapeHtml(safeUrl(imgSrc, "assets/images/logo.png"))}"
            alt="${escapeHtml(productName)}"
            class="featured-card-thumb"
            loading="lazy"
            decoding="async"
            draggable="false"
            onerror="this.onerror=null;this.src='assets/images/logo.png';"
          />
          <div class="min-w-0 flex-1">
            <p class="text-[11px] font-bold uppercase tracking-wider text-blue-600 truncate">
              ${escapeHtml(brandName)}
            </p>
            <h3 class="mt-0.5 text-base font-extrabold text-slate-900 line-clamp-2">
              ${escapeHtml(productName)}
            </h3>
            <p class="mt-1.5 text-sm font-bold text-slate-700">
              ${escapeHtml(priceText)}
            </p>
            <span class="mt-1 inline-flex text-xs font-semibold text-blue-600">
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
                `<button type="button" class="${i === featuredIndex ?"is-active" :""}" data-featured-dot="${i}" aria-label="${escapeHtml(t("featured.gotoSlide", { number: i + 1 }))}"></button>`,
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

// ============================================================
// HUB TRANG CHỦ HỢP NHẤT: HERO + THUMBNAIL STRIP + LƯỚI XEM NHANH 2026
// ============================================================
let hub2026Spotlight = [];
let hub2026Index = 0;
let hub2026Timer = null;
const HUB_2026_AUTOPLAY_MS = 3000;

function formatShortReleaseMonth(releaseDate) {
  const m = String(releaseDate || "").match(/^(\d{4})-(\d{2})/);
  return m ? `${m[2]}/${m[1]}` : "2026";
}

function getHubSummaryPills(product) {
  const pills = [];
  const chip = product?.specs?.config?.chipset;
  const disp = product?.specs?.cameraDisplay?.screenSize || product?.specs?.cameraDisplay?.displayTech;
  const batOrCam =
    product?.specs?.battery?.capacity && product.specs.battery.capacity !== "đang cập nhật!"
      ? product.specs.battery.capacity
      : product?.specs?.cameraDisplay?.rearCamera;
  [chip, disp, batOrCam].forEach((val) => {
    const s = String(val || "").split(/\r?\n/)[0].trim();
    if (s && s !== "đang cập nhật!") {
      pills.push(s.length > 34 ? s.slice(0, 32).trim() + "…" : s);
    }
  });
  return pills.slice(0, 3);
}

function buildHub2026Spotlight() {
  const list2026 = allProducts
    .filter((p) => p?.isNew2026 === true && p?.image)
    .sort((a, b) => String(b.releaseDate || "").localeCompare(String(a.releaseDate || "")));
  const picked = [];
  const seenBrands = new Set();
  for (const p of list2026) {
    const b = normalizeBrand(p.brand);
    if (!seenBrands.has(b)) {
      seenBrands.add(b);
      picked.push(p);
    }
    if (picked.length >= 6) break;
  }
  if (picked.length < 6) {
    for (const p of list2026) {
      if (!picked.includes(p)) picked.push(p);
      if (picked.length >= 6) break;
    }
  }
  return picked;
}

function stopHub2026Timer() {
  if (hub2026Timer) {
    window.clearInterval(hub2026Timer);
    hub2026Timer = null;
  }
}

function restartHub2026Timer() {
  stopHub2026Timer();
  if (
    hub2026Spotlight.length <= 1 ||
    currentView !== "home" ||
    document.hidden ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  hub2026Timer = window.setInterval(() => {
    if (currentView !== "home" || document.hidden) {
      stopHub2026Timer();
      return;
    }
    hub2026Index = (hub2026Index + 1) % hub2026Spotlight.length;
    renderHub2026HeroOnly();
  }, HUB_2026_AUTOPLAY_MS);
}

function renderHub2026HeroOnly() {
  const heroStage = document.getElementById("hub-hero-stage");
  const thumbStrip = document.getElementById("hub-thumb-strip");
  if (!heroStage || !hub2026Spotlight.length) return;

  const product = hub2026Spotlight[hub2026Index] || hub2026Spotlight[0];
  const brandName = getBrandDisplayName(product.brand);
  const relLabel = formatShortReleaseMonth(product.releaseDate);
  const pills = getHubSummaryPills(product);
  const rawPrice = product.variants?.[0]?.price;
  const priceText = formatProductPrice(rawPrice);
  const isUpdating = parseNumericPrice(rawPrice) === null;

  heroStage.innerHTML = `
    <div class="hub-hero-media">
      <img
        src="${escapeHtml(product.image)}"
        alt="${escapeHtml(product.name)}"
        loading="${hub2026Index === 0 ? "eager" : "lazy"}"
        decoding="async"
        onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';"
        class="hub-hero-img"
      />
    </div>
    <div class="hub-hero-info">
      <div class="hub-badge-row">
        <span class="hub-new-badge">${escapeHtml(t("hub.newBadge", { date: relLabel }))}</span>
        <span class="hub-brand-badge">${escapeHtml(brandName)}</span>
      </div>
      <h1 class="hub-hero-title">${escapeHtml(product.name)}</h1>
      ${
        pills.length
          ? `<div class="hub-spec-pills">${pills
              .map((pl) => `<span class="hub-spec-pill">${escapeHtml(pl)}</span>`)
              .join("")}</div>`
          : ""
      }
      <div class="${isUpdating ?"price-updating-badge w-fit" :"hub-hero-price"}">${escapeHtml(priceText)}</div>
      <div class="hub-hero-actions">
        <button type="button" id="hub-hero-detail-btn" class="hub-cta-primary">
          <span>${escapeHtml(t("hub.viewDetails"))}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  `;

  document.getElementById("hub-hero-detail-btn")?.addEventListener("click", () => {
    window.openDetailModal(product.id);
  });

  if (thumbStrip) {
    thumbStrip.querySelectorAll("[data-hub-idx]").forEach((btn) => {
      const active = Number(btn.dataset.hubIdx) === hub2026Index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }
}

function renderFeatured2026Hub() {
  const hubSection = document.getElementById("featured-2026-hub");
  const thumbStrip = document.getElementById("hub-thumb-strip");
  const quickGrid = document.getElementById("hub-2026-grid");
  if (!hubSection) return;

  if (!hub2026Spotlight.length) {
    hub2026Spotlight = buildHub2026Spotlight();
  }
  if (!hub2026Spotlight.length) return;

  renderHub2026HeroOnly();

  if (thumbStrip) {
    thumbStrip.innerHTML = hub2026Spotlight
      .map((p, idx) => {
        const relLabel = formatShortReleaseMonth(p.releaseDate);
        return `
          <button
            type="button"
            role="tab"
            data-hub-idx="${idx}"
            aria-selected="${idx === hub2026Index}"
            class="hub-thumb-btn${idx === hub2026Index ?" is-active" :""}"
          >
            <span class="hub-thumb-img-wrap">
              <img
                src="${escapeHtml(p.image)}"
                alt="${escapeHtml(p.name)}"
                loading="lazy"
                decoding="async"
                onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';"
                class="hub-thumb-img"
              />
            </span>
            <span class="hub-thumb-name">${escapeHtml(p.name)}</span>
            <span class="hub-thumb-date">${escapeHtml(relLabel)}</span>
          </button>
        `;
      })
      .join("");

    thumbStrip.querySelectorAll("[data-hub-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        hub2026Index = Number(btn.dataset.hubIdx) || 0;
        renderHub2026HeroOnly();
        restartHub2026Timer();
      });
    });
  }

  if (quickGrid) {
    const quickList = allProducts
      .filter((p) => p?.isNew2026 === true && p?.image)
      .sort((a, b) => String(b.releaseDate || "").localeCompare(String(a.releaseDate || "")))
      .slice(0, 8);

    quickGrid.innerHTML = quickList
      .map((p) => {
        const brandName = getBrandDisplayName(p.brand);
        const rawPrice = p.variants?.[0]?.price;
        const priceText = formatProductPrice(rawPrice);
        const isUpdating = parseNumericPrice(rawPrice) === null;
        return `
          <button type="button" class="hub-quick-card" data-hub-quick-id="${escapeHtml(String(p.id))}">
            <div class="hub-quick-card-img-wrap">
              <img
                src="${escapeHtml(p.image)}"
                alt="${escapeHtml(p.name)}"
                loading="lazy"
                decoding="async"
                onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';"
                class="hub-quick-card-img"
              />
            </div>
            <span class="product-card-brand-pill mt-2 w-fit">${escapeHtml(brandName)}</span>
            <span class="mt-1.5 text-[13px] font-extrabold leading-snug text-slate-900 line-clamp-2">${escapeHtml(p.name)}</span>
            <span class="mt-auto pt-1.5 ${isUpdating ?"price-updating-badge" :"text-[13px] font-extrabold text-red-600"}">${escapeHtml(priceText)}</span>
          </button>
        `;
      })
      .join("");

    quickGrid.querySelectorAll("[data-hub-quick-id]").forEach((card) => {
      card.addEventListener("click", () => {
        window.openDetailModal(card.dataset.hubQuickId);
      });
    });
  }

  const viewAllBtn = document.getElementById("hub-view-all-2026");
  if (viewAllBtn) {
    viewAllBtn.onclick = () => {
      selectedBrand = "ALL";
      selectedSort = "NEWEST_2026";
      const sortEl = document.getElementById("sort-select");
      if (sortEl) sortEl.value = "NEWEST_2026";
      resetAllSeriesFilters();
      renderBrandButtons();
      renderProducts();
      switchView("phones", true);
    };
  }

  hubSection.onmouseenter = () => stopHub2026Timer();
  hubSection.onmouseleave = () => restartHub2026Timer();
  hubSection.ontouchstart = () => stopHub2026Timer();
  hubSection.ontouchend = () => restartHub2026Timer();
  restartHub2026Timer();
}

// ============================================================
// TASK 5: BANNER HERO TO (5 ẢNH TRONG assets/images/banner/)
// ============================================================
const BANNER_HERO_ITEMS = [
  {
    image: "assets/images/banner/Xiaomi 18 Pro.jpg",
    title: "Xiaomi 18 Pro",
    brand: "Xiaomi",
  },
  {
    image: "assets/images/banner/iPhone Duo.jpg",
    title: "iPhone Duo",
    brand: "Apple",
  },
  {
    image: "assets/images/banner/OPPO Find X10 series.jpg",
    title: "OPPO Find X10 Series",
    brand: "OPPO",
  },
  {
    image: "assets/images/banner/OPPO Find X9s.jpg",
    title: "OPPO Find X9s",
    brand: "OPPO",
  },
  {
    image: "assets/images/banner/Vivo X500 series.jpg",
    title: "Vivo X500 Series",
    brand: "vivo",
  },
];

let bannerHeroIndex = 0;
let bannerHeroTimer = null;

function initBannerHeroSlider() {
  const wrap = document.getElementById("banner-hero-slider");
  if (!wrap) return;

  const viewport = wrap.querySelector(".banner-hero-viewport");
  const dotsWrap = wrap.querySelector(".banner-hero-dots");
  const prevBtn = wrap.querySelector(".banner-hero-nav--prev");
  const nextBtn = wrap.querySelector(".banner-hero-nav--next");
  if (!viewport) return;

  viewport.innerHTML = BANNER_HERO_ITEMS.map((item, idx) => {
    const encoded = item.image.replace(/ /g, "%20");
    return `
      <div class="banner-hero-slide${idx === 0 ?" is-active" :""}" data-banner-idx="${idx}" style="--banner-bg: url('${encoded}')">
        <img
          src="${escapeHtml(item.image)}"
          alt="${escapeHtml(item.title)}"
          loading="${idx === 0 ? "eager" : "lazy"}"
          decoding="async"
          onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';"
        />
      </div>
    `;
  }).join("");

  if (dotsWrap) {
    dotsWrap.innerHTML = BANNER_HERO_ITEMS.map(
      (item, idx) => `
        <button
          type="button"
          class="banner-hero-dot${idx === 0 ?" is-active" :""}"
          data-banner-dot="${idx}"
          aria-label="${escapeHtml(item.title)}"
        ></button>
      `,
    ).join("");
  }

  const showBanner = (nextIdx) => {
    bannerHeroIndex = (nextIdx + BANNER_HERO_ITEMS.length) % BANNER_HERO_ITEMS.length;
    viewport.querySelectorAll(".banner-hero-slide").forEach((s) => {
      s.classList.toggle("is-active", Number(s.dataset.bannerIdx) === bannerHeroIndex);
    });
    dotsWrap?.querySelectorAll(".banner-hero-dot").forEach((d) => {
      d.classList.toggle("is-active", Number(d.dataset.bannerDot) === bannerHeroIndex);
    });
  };

  const stopTimer = () => {
    if (bannerHeroTimer) {
      window.clearInterval(bannerHeroTimer);
      bannerHeroTimer = null;
    }
  };
  const startTimer = () => {
    stopTimer();
    if (document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    bannerHeroTimer = window.setInterval(() => {
      if (currentView !== "home" || document.hidden) return;
      showBanner(bannerHeroIndex + 1);
    }, 3000);
  };

  prevBtn?.addEventListener("click", () => {
    showBanner(bannerHeroIndex - 1);
    startTimer();
  });
  nextBtn?.addEventListener("click", () => {
    showBanner(bannerHeroIndex + 1);
    startTimer();
  });
  dotsWrap?.querySelectorAll("[data-banner-dot]").forEach((dot) => {
    dot.addEventListener("click", () => {
      showBanner(Number(dot.dataset.bannerDot));
      startTimer();
    });
  });

  // Swipe trên điện thoại
  let sx = 0;
  let sy = 0;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    sx = e.clientX;
    sy = e.clientY;
    stopTimer();
  }, { passive: true });
  viewport.addEventListener("pointerup", (e) => {
    if (e.pointerType !== "touch") return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      showBanner(bannerHeroIndex + (dx < 0 ? 1 : -1));
    }
    startTimer();
  }, { passive: true });

  wrap.addEventListener("mouseenter", stopTimer);
  wrap.addEventListener("mouseleave", startTimer);
  startTimer();
}

// ============================================================
// TASK 7: THANH CHỌN HÃNG MOBILE NHẤN GIỮ & RÊ (SCRUBBING)
// ============================================================
let brandScrubBound = false;
function initMobileBrandScrubbing() {
  if (brandScrubBound) return;
  const bar = document.getElementById("brand-filters");
  if (!bar) return;
  brandScrubBound = true;

  let preview = document.getElementById("brand-scrub-preview");
  if (!preview) {
    preview = document.createElement("div");
    preview.id = "brand-scrub-preview";
    preview.className = "brand-scrub-preview";
    preview.setAttribute("aria-hidden", "true");
    document.body.appendChild(preview);
  }

  let holdTimer = null;
  let scrubbing = false;
  let startX = 0;
  let startY = 0;
  let activeBtn = null;
  let autoScrollRaf = 0;
  let lastClientX = 0;

  const stopAutoScroll = () => {
    if (autoScrollRaf) {
      window.cancelAnimationFrame(autoScrollRaf);
      autoScrollRaf = 0;
    }
  };

  const clearHover = () => {
    bar.querySelectorAll(".is-scrub-hover").forEach((el) => el.classList.remove("is-scrub-hover"));
    activeBtn = null;
    preview.classList.remove("is-visible");
  };

  const updateAtPoint = (clientX, clientY) => {
    lastClientX = clientX;
    const el = document.elementFromPoint(clientX, clientY);
    const btn = el instanceof Element ? el.closest("#brand-filters .brand-btn") : null;
    if (btn && btn !== activeBtn) {
      bar.querySelectorAll(".is-scrub-hover").forEach((x) => x.classList.remove("is-scrub-hover"));
      btn.classList.add("is-scrub-hover");
      activeBtn = btn;
      const label = btn.getAttribute("aria-label") || btn.getAttribute("title") || btn.dataset.brand || "";
      preview.textContent = label;
    }
    if (activeBtn) {
      const r = activeBtn.getBoundingClientRect();
      preview.style.left = `${Math.max(48, Math.min(window.innerWidth - 48, r.left + r.width / 2))}px`;
      preview.style.top = `${Math.max(42, r.top - 10)}px`;
      preview.classList.add("is-visible");
    }

    const br = bar.getBoundingClientRect();
    if (!autoScrollRaf) {
      const step = () => {
        if (!scrubbing) { stopAutoScroll(); return; }
        if (lastClientX < br.left + 44) {
          bar.scrollLeft -= 6;
          autoScrollRaf = window.requestAnimationFrame(step);
        } else if (lastClientX > br.right - 44) {
          bar.scrollLeft += 6;
          autoScrollRaf = window.requestAnimationFrame(step);
        } else {
          autoScrollRaf = 0;
        }
      };
      if (lastClientX < br.left + 44 || lastClientX > br.right - 44) {
        autoScrollRaf = window.requestAnimationFrame(step);
      }
    }
  };

  bar.addEventListener("touchstart", (e) => {
    if (window.innerWidth > 767 || e.touches.length !== 1) return;
    const t0 = e.touches[0];
    startX = t0.clientX;
    startY = t0.clientY;
    holdTimer = window.setTimeout(() => {
      scrubbing = true;
      updateAtPoint(startX, startY);
    }, 120);
  }, { passive: true });

  bar.addEventListener("touchmove", (e) => {
    if (e.touches.length !== 1) return;
    const t0 = e.touches[0];
    if (!scrubbing) {
      if (Math.abs(t0.clientY - startY) > 10) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
      return;
    }
    e.preventDefault();
    updateAtPoint(t0.clientX, t0.clientY);
  }, { passive: false });

  const endScrub = () => {
    window.clearTimeout(holdTimer);
    holdTimer = null;
    stopAutoScroll();
    if (!scrubbing) return;
    const chosen = activeBtn;
    scrubbing = false;
    clearHover();
    if (chosen) {
      if (chosen.dataset.brandMore === "1") {
        chosen.click();
        return;
      }
      const brand = chosen.dataset.brand || "ALL";
      if (brand === "ALL") {
        selectedBrand = "ALL";
        resetAllSeriesFilters();
        renderBrandButtons();
        renderMobileDrawerBrands();
        renderProducts();
      } else {
        selectedBrand = brand;
        resetAllSeriesFilters();
        renderBrandButtons();
        renderMobileDrawerBrands();
        renderProducts();
      }
    }
  };

  bar.addEventListener("touchend", endScrub);
  bar.addEventListener("touchcancel", () => {
    window.clearTimeout(holdTimer);
    holdTimer = null;
    scrubbing = false;
    stopAutoScroll();
    clearHover();
  });
}

function initFeaturedShowcase() {
  initBannerHeroSlider();
  initMobileBrandScrubbing();
  hub2026Spotlight = buildHub2026Spotlight();
  hub2026Index = 0;
  renderFeatured2026Hub();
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
    const targetView =
      link.id === "home-brand-link"
        ? "home"
        : link.dataset.viewLink || link.dataset.mobileViewLink || "home";
    if (isBrandPageMode()) {
      event.preventDefault();
      const targetHash =
        targetView === "phones"
          ? "#dien-thoai"
          : targetView === "news"
            ? "#tin-tuc"
            : "#trang-chu";
      window.location.href = `index.html${targetHash}`;
      return;
    }
    event.preventDefault();
    const menuPanel = document.getElementById("mobile-menu-panel");
    if (menuPanel && !menuPanel.classList.contains("hidden")) {
      document.getElementById("mobile-menu-close")?.click();
    }
    switchView(targetView, true);
  });

  window.addEventListener("hashchange", () => {
    const route = readViewFromLocation();
    if (route.detailProductId) {
      if (String(currentDetailProductId) !== String(route.detailProductId)) {
        window.openDetailModal(route.detailProductId, true, false, false);
      }
      return;
    }
    if (document.documentElement.classList.contains("tw-pd-active")) {
      closeDetailModal({ updateHash: false, restoreScroll: true });
    }
    switchView(route.view, false, route.blankTitle, "none");
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
      stopFeaturedTimer();
      stopHub2026Timer();
    } else if (currentView === "home") {
      restartHeroTimer();
      restartFeaturedTimer();
      restartHub2026Timer();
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

// === WEB-TT STABLE LITE V11 JS START ===
(function () {
  if (window.__WEB_TT_STABLE_V11__) return;
  window.__WEB_TT_STABLE_V11__ = true;

  function isOverlayOpen(id) {
    var el = document.getElementById(id);
    return Boolean(el && !el.classList.contains("hidden") && el.getAttribute("aria-hidden") !== "true");
  }

  function unlockScrollIfIdle() {
    if (
      !isOverlayOpen("search-modal") &&
      !isOverlayOpen("mobile-menu-panel") &&
      !isOverlayOpen("phones-notice-modal")
    ) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
  }

  function closeOverlays() {
    var s = document.getElementById("search-modal");
    if (s) {
      s.classList.remove("is-open", "open");
      s.classList.add("hidden");
      s.setAttribute("aria-hidden", "true");
    }
    var p = document.getElementById("mobile-menu-panel");
    var b = document.getElementById("mobile-menu-backdrop");
    var t = document.getElementById("mobile-menu-toggle");
    if (p) {
      p.classList.remove("is-open", "open", "is-closing");
      p.classList.add("hidden");
      p.setAttribute("aria-hidden", "true");
    }
    if (b) {
      b.classList.remove("is-open", "open", "is-closing");
      b.classList.add("hidden");
    }
    if (t) t.setAttribute("aria-expanded", "false");
    unlockScrollIfIdle();
  }

  window.__WEB_TT_CLOSE_OVERLAYS__ = closeOverlays;

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeOverlays();
  });

  window.addEventListener("pageshow", function () {
    if (typeof window.__WEB_TT_SYNC_MODE__ === "function") window.__WEB_TT_SYNC_MODE__();
    unlockScrollIfIdle();
  });

  function optimizeImages() {
    var imgs = document.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      if (!imgs[i].hasAttribute("decoding")) imgs[i].setAttribute("decoding", "async");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", optimizeImages, { once: true });
  } else {
    optimizeImages();
  }
})();
// === WEB-TT STABLE LITE V11 JS END ===
// === WEB-TT CLEAR LIQUID GLASS iOS 27 BRIDGE ===
window.WebTTBridge = {
  getLanguage() {
    return currentLanguage || "vi";
  },
  setLanguage(nextLang) {
    if (typeof setLanguage === "function") {
      setLanguage(nextLang);
    }
  },
  translate(key, values = {}) {
    return typeof t === "function" ? t(key, values) : key;
  },
  toggleTheme() {
    // Light Mode only
    initTheme();
  },
  openAccount() {
    const btn = document.getElementById("account-toggle");
    if (btn) {
      btn.click();
    }
  },
  navigateView(targetView) {
    closeTransientLayers();
    if (isBrandPageMode()) {
      if (targetView === "home") {
        window.location.href = "index.html#trang-chu";
      } else if (targetView === "phones") {
        window.location.href = "index.html#dien-thoai";
      } else if (targetView === "news") {
        window.location.href = "index.html#tin-tuc";
      }
      return;
    }
    if (targetView === "home") {
      selectedBrand = "ALL";
      resetAllSeriesFilters();
      selectedSort = "featured";
      searchQuery = "";
      const searchInput = document.getElementById("search-input");
      if (searchInput) searchInput.value = "";
      const lgSearchInput = document.getElementById("lg27SearchInput");
      if (lgSearchInput) lgSearchInput.value = "";
      const sortFilter = document.getElementById("sort-select");
      if (sortFilter) sortFilter.value = "DEFAULT";
      renderBrandButtons();
      renderMobileDrawerBrands();
      renderProducts();
      switchView("home", true);
      return;
    }
    if (targetView === "phones" || targetView === "news") {
      switchView(targetView, true);
    }
  },
  queryProducts(rawQuery) {
    const q = String(rawQuery || "").trim();
    const normalizedQuery = normalizeSearchText(q);
    if (!normalizedQuery) {
      return {
        total: 0,
        items: [],
        emptyText: t("search.noSuggestions"),
        viewAllText: "",
      };
    }
    if (searchProductIndex.length !== allProducts.length) {
      refreshSearchProductIndex();
    }
    const matches = searchProductIndex
      .map((entry) => ({
        entry,
        score: getProductSearchScore(entry, normalizedQuery),
      }))
      .filter((m) => m.score >= 0)
      .sort((a, b) => b.score - a.score);

    const visible = matches.slice(0, 6).map(({ entry }) => {
      const specText = entry.description
        ? translateProductText(entry.description)
        : entry.storage.join(" / ");
      const priceText = entry.price ? formatPriceByLang(entry.price) : "";
      const nameQuery = entry.normalizedName.includes(normalizedQuery)
        ? q
        : entry.aliases.find((alias) => entry.normalizedName.includes(alias)) ||
          q;
      const subText = [entry.brand, entry.storage.join(" / "), specText]
        .filter(Boolean)
        .join(" • ");
      return {
        id: String(entry.id),
        image: entry.image || fallbackPhoneSvg,
        highlightedNameHtml: renderSearchHighlight(entry.name, nameQuery),
        subText,
        priceText,
      };
    });

    return {
      total: matches.length,
      items: visible,
      emptyText: t("search.noSuggestions"),
      viewAllText: t("search.viewAll", { count: matches.length }),
    };
  },
  openProductDetail(productId) {
    if (typeof window.openDetailModal === "function") {
      window.openDetailModal(productId);
    }
  },
  selectBrand(brand) {
    closeTransientLayers();
    navigateToBrandPage(brand);
  },
  commitSearchToPhones(rawQuery) {
    const q = String(rawQuery || "").trim();
    if (!q) return;
    selectedBrand = "ALL";
    resetAllSeriesFilters();
    searchQuery = q;
    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = q;
    closeTransientLayers();
    switchView("phones", true);
    renderBrandButtons();
    renderMobileDrawerBrands();
    renderProducts();
  },
};
