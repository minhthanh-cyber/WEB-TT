// ============================================================
// THANH WIND - DỮ LIỆU & LOGIC HIỂN THỊ DANH MỤC ĐIỆN THOẠI
// ============================================================

let allProducts = [];
let selectedBrand = "ALL";
let selectedPrice = "ALL";
let selectedSort = "featured";
let searchQuery = "";
const selectedVariantIndex = {};
const selectedColorIndex = {};
let currentView = "home";
let currentBlankTitle = "";
let heroSlides = [];
let heroIndex = 0;
let heroTimer = null;

// 5 hãng được giữ lại theo đúng thứ tự yêu cầu
const ALLOWED_BRANDS = ["Apple", "Samsung", "Xiaomi", "vivo", "OPPO"];

// Chuẩn hóa tên hãng (hỗ trợ cả "iPhone" lẫn "Apple" về chung nhóm Apple/iPhone)
function normalizeBrand(brand) {
  const b = String(brand || "")
    .trim()
    .toLowerCase();
  if (b === "apple" || b === "iphone") return "Apple";
  if (b === "samsung") return "Samsung";
  if (b === "xiaomi") return "Xiaomi";
  if (b === "vivo") return "vivo";
  if (b === "oppo") return "OPPO";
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

// Logo 5 hãng giữ lại (nhỏ gọn đều hàng, bỏ chữ & số thừa bên ngoài nút hãng)
const BRAND_LOGO_IMAGES = {
  Apple: "assets/brands/apple-iphone.png",
  Samsung: "assets/brands/samsung.png",
  Xiaomi: "assets/brands/xiaomi.png",
  vivo: "assets/brands/vivo.png",
  OPPO: "assets/brands/oppo.png",
};

const BRAND_FALLBACK_SVGS = {
  ALL: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  Apple: `<svg class="h-4 w-auto max-w-[48px] shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.15 1.86-1.02 2.97 1.07.08 2.17-.53 2.84-1.34"/></svg>`,
  Samsung: `<svg class="h-3.5 w-auto max-w-[54px] shrink-0" viewBox="0 0 72 20" fill="none"><text x="36" y="14" text-anchor="middle" fill="currentColor" font-size="10" font-weight="800" letter-spacing="1.2">SAMSUNG</text></svg>`,
  Xiaomi: `<svg class="h-4 w-auto max-w-[48px] shrink-0" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" fill-opacity="0.16"/><path d="M6.5 16V9.8c0-1 .8-1.8 1.8-1.8h4.4c1 0 1.8.8 1.8 1.8V16h-2v-5.7c0-.3-.2-.5-.5-.5H8.8c-.3 0-.5.2-.5.5V16H6.5zm3.2-4.2h1.6V16H9.7v-4.2zM16 8h2v8h-2V8z"/></svg>`,
  vivo: `<svg class="h-3.5 w-auto max-w-[44px] shrink-0" viewBox="0 0 48 20" fill="none"><text x="24" y="14" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">vivo</text></svg>`,
  OPPO: `<svg class="h-3.5 w-auto max-w-[48px] shrink-0" viewBox="0 0 56 20" fill="none"><text x="28" y="14" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800" letter-spacing="1.2">OPPO</text></svg>`,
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
  if (norm === "Apple") return "iPhone";
  return norm || brand;
}

function formatPrice(price) {
  return Number(price).toLocaleString("vi-VN") + "đ";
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
  const lines = splitSpecLines(value);
  return `
    <div class="spec-column flex flex-col items-start text-left">
      <span class="spec-icon">${SPEC_ICONS[iconKey]}</span>
      <span class="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">${label}</span>
      <div class="mt-1.5 space-y-1 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
        ${lines.map((line) => `<p>${line}</p>`).join("")}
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
  <svg class="w-4 h-4 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
  </svg>
`;

const moonIconSvg = `
  <svg class="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
  </svg>
`;

function updateThemeButton() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const isDark = document.documentElement.classList.contains("dark");
  btn.innerHTML = isDark ? moonIconSvg : sunIconSvg;
}

function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
  } else {
    document.documentElement.classList.add("dark");
  }
  updateThemeButton();

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");
      const isDark = document.documentElement.classList.contains("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      updateThemeButton();
    });
  }
}

function initHeaderControls() {
  const searchToggle = document.getElementById("search-toggle");
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("search-input");
  const searchClose = document.getElementById("search-close");
  const searchClear = document.getElementById("search-clear");
  const homeLink = document.getElementById("home-brand-link");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenuPanel = document.getElementById("mobile-menu-panel");

  const closeMobileMenu = () => {
    if (!mobileMenuToggle || !mobileMenuPanel) return;
    mobileMenuPanel.classList.add("hidden");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", "Mở menu điều hướng");
  };

  const openMobileMenu = () => {
    if (!mobileMenuToggle || !mobileMenuPanel) return;
    mobileMenuPanel.classList.remove("hidden");
    mobileMenuToggle.setAttribute("aria-expanded", "true");
    mobileMenuToggle.setAttribute("aria-label", "Đóng menu điều hướng");
  };

  const closeSearch = () => {
    if (!searchModal || !searchToggle) return;
    searchModal.classList.add("hidden");
    searchModal.classList.remove("flex");
    searchToggle.setAttribute("aria-expanded", "false");
  };

  const resetHomeView = () => {
    selectedBrand = "ALL";
    selectedPrice = "ALL";
    selectedSort = "featured";
    searchQuery = "";

    if (searchInput) searchInput.value = "";
    const priceFilter = document.getElementById("price-filter");
    const sortFilter = document.getElementById("sort-select");
    if (priceFilter) priceFilter.value = "ALL";
    if (sortFilter) sortFilter.value = "DEFAULT";

    renderBrandButtons();
    renderProducts();
    switchView("home");
    closeSearch();
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (homeLink) {
    homeLink.addEventListener("click", (event) => {
      event.preventDefault();
      resetHomeView();
    });
  }

  if (searchToggle && searchModal && searchInput) {
    searchToggle.addEventListener("click", () => {
      closeMobileMenu();
      searchModal.classList.remove("hidden");
      searchModal.classList.add("flex");
      searchToggle.setAttribute("aria-expanded", "true");
      searchInput.focus();
    });

    searchModal.addEventListener("click", (event) => {
      if (event.target === searchModal) closeSearch();
    });

    if (searchClose) searchClose.addEventListener("click", closeSearch);
    if (searchClear) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        renderProducts();
        searchInput.focus();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        !searchModal.classList.contains("hidden")
      ) {
        closeSearch();
        searchToggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-brand-link]").forEach((link) => {
    link.addEventListener("click", () => {
      selectedBrand = link.dataset.brandLink;
      renderBrandButtons();
      renderProducts();
      switchView("phones");
    });
  });

  if (mobileMenuToggle && mobileMenuPanel) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mobileMenuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) closeMobileMenu();
      else openMobileMenu();
    });

    document.addEventListener("click", (event) => {
      if (
        mobileMenuToggle.getAttribute("aria-expanded") === "true" &&
        !mobileMenuPanel.contains(event.target) &&
        !mobileMenuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        mobileMenuToggle.getAttribute("aria-expanded") === "true"
      ) {
        closeMobileMenu();
        mobileMenuToggle.focus();
      }
    });

    document.querySelectorAll("[data-mobile-view-link]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        if (link.dataset.mobileViewLink === "home") resetHomeView();
        else switchView("phones", true);
        closeMobileMenu();
      });
    });

    document.querySelectorAll("[data-mobile-brand-link]").forEach((link) => {
      link.addEventListener("click", () => {
        selectedBrand = link.dataset.mobileBrandLink;
        renderBrandButtons();
        renderProducts();
        switchView("phones", true);
        closeMobileMenu();
      });
    });

    document.querySelectorAll("[data-mobile-page-link]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        switchView("blank", false, link.dataset.mobilePageLink);
        closeMobileMenu();
      });
    });
  }

  document.querySelectorAll("[data-view-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const view = link.dataset.viewLink;
      if (view === "home") {
        resetHomeView();
      } else {
        switchView("phones", true);
      }
    });
  });

  document.querySelectorAll("[data-page-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      switchView("blank", false, link.dataset.pageLink);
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
}

function getHeroSlides() {
  return [
    {
      image: "assets/images/banner/Xiaomi 18 Pro series.jpg",
      mobilePosition: "center 30%",
      badge: "Flagship Mới",
      title: "Xiaomi 18 Pro Series",
      description:
        "Cụm camera Leica thế hệ mới, hiệu năng đỉnh cao và trải nghiệm flagship toàn diện.",
      brand: "Xiaomi",
    },
    {
      image: "assets/images/banner/xiaomi-17-ultra-backround.webp",
      mobilePosition: "72% 35%",
      badge: "Camera Leica 1\"",
      title: "Xiaomi 17 Ultra 5G",
      description:
        "Cảm biến Leica 1-inch cùng ống kính Tele 200MP cho từng khung hình sắc nét.",
      brand: "Xiaomi",
    },
    {
      image: "assets/images/banner/OPPO Find X10 series.jpg",
      mobilePosition: "68% 32%",
      badge: "Hasselblad Camera",
      title: "OPPO Find X10 Series",
      description:
        "Thiết kế sang trọng và nhiếp ảnh chân dung Hasselblad đậm chất nghệ thuật.",
      brand: "OPPO",
    },
    {
      image: "assets/images/banner/Vivo X500 series.jpg",
      mobilePosition: "66% 34%",
      badge: "Ống kính ZEISS",
      title: "vivo X500 Series",
      description:
        "Màn hình 1.5K 144Hz và chân dung chuẩn ZEISS cho trải nghiệm sống động.",
      brand: "vivo",
    },
    {
      image: "assets/images/banner/HyperOS 4.jpg",
      mobilePosition: "58% 32%",
      badge: "Hệ điều hành mới",
      title: "Xiaomi HyperOS 4",
      description:
        "Giao diện mượt mà, kết nối thông minh và tối ưu AI cho mọi thiết bị.",
      brand: "Xiaomi",
    },
  ];
}

function restartHeroTimer() {
  if (heroTimer) window.clearInterval(heroTimer);
  if (currentView !== "home" || heroSlides.length < 2) return;
  heroTimer = window.setInterval(() => {
    showHeroSlide((heroIndex + 1) % heroSlides.length);
  }, 12000);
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
  if (badge) badge.textContent = slide.badge;
  if (description) description.textContent = slide.description;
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
        <div class="hero-slide ${index === heroIndex ? "active" : ""}">
          <img src="${slide.image}" alt="${slide.title}" style="--mobile-pos: ${slide.mobilePosition}" />
        </div>
      `,
    )
    .join("");
  if (dots) {
    dots.innerHTML = heroSlides
      .map(
        (_, index) =>
          `<button type="button" class="hero-dot ${index === heroIndex ? "active" : ""}" data-slide="${index}" aria-label="Chuyển tới slide ${index + 1}"></button>`,
      )
      .join("");
    dots.querySelectorAll("[data-slide]").forEach((dot) => {
      dot.addEventListener("click", () => showHeroSlide(Number(dot.dataset.slide)));
    });
  }

  const prev = document.getElementById("hero-prev");
  const next = document.getElementById("hero-next");
  const cta = document.getElementById("hero-cta");
  if (prev) prev.onclick = () => showHeroSlide(heroIndex - 1);
  if (next) next.onclick = () => showHeroSlide(heroIndex + 1);
  if (cta) {
    cta.onclick = () => {
      if (heroSlides[heroIndex]?.brand) {
        selectedBrand = heroSlides[heroIndex].brand;
        renderBrandButtons();
        renderProducts();
      }
      switchView("phones", true);
    };
  }
  showHeroSlide(heroIndex);
}

function updateViewNavigation() {
  document.querySelectorAll("[data-nav-view]").forEach((link) => {
    link.classList.toggle("active", link.dataset.navView === currentView);
  });
  document.querySelectorAll("[data-nav-page]").forEach((link) => {
    const pageGroup =
      currentView === "blank"
        ? ["Tin tức công nghệ", "Tất cả tin tức"].includes(currentBlankTitle)
          ? "news"
          : "other"
        : "";
    link.classList.toggle("active", link.dataset.navPage === pageGroup);
  });
}

function switchView(view, scrollToPhones = false, blankTitle = "") {
  currentView = ["phones", "blank"].includes(view) ? view : "home";
  if (currentView === "blank") currentBlankTitle = blankTitle || "Trang nội dung";
  const hero = document.getElementById("home-hero-section");
  const phones = document.getElementById("phones-section");
  const blankPage = document.getElementById("blank-page-section");
  const blankTitleElement = document.getElementById("blank-page-title");
  if (hero) hero.classList.toggle("hidden", currentView !== "home");
  if (phones) phones.classList.toggle("hidden", currentView !== "phones");
  if (blankPage) blankPage.classList.toggle("hidden", currentView !== "blank");
  if (blankTitleElement && currentView === "blank") {
    blankTitleElement.textContent = currentBlankTitle;
  }
  updateViewNavigation();

  if (currentView === "home") {
    renderHero();
    restartHeroTimer();
  } else {
    if (heroTimer) window.clearInterval(heroTimer);
    heroTimer = null;
    if (scrollToPhones && phones) {
      phones?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (currentView === "blank" && blankPage) {
      blankPage.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

// ============================================================
// 2. THANH LỌC 5 HÃNG: IPHONE, SAMSUNG, XIAOMI, VIVO, OPPO
// ============================================================
function renderBrandButtons() {
  let container =
    document.getElementById("brand-filters") ||
    document.getElementById("brand-filter-container");

  if (!container) {
    const priceSelect = document.getElementById("price-filter");
    if (priceSelect && priceSelect.closest("section")) {
      container = priceSelect.closest("section").querySelector("div");
    }
  }
  if (!container) return;

  const allItem = {
    value: "ALL",
    label: "Tất cả hãng",
    count: allProducts.length,
  };
  const brandItems = ALLOWED_BRANDS.map((b) => ({
    value: b,
    label: b === "Apple" ? "iPhone" : b,
    count: allProducts.filter((p) => normalizeBrand(p.brand) === b).length,
  }));

  container.className = "grid w-full grid-cols-3 gap-2 md:grid-cols-6 md:gap-2.5";

  const allBtnHtml = (() => {
    const isActive = selectedBrand === "ALL";
    const activeClasses = isActive
      ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25"
      : "bg-slate-100 text-black border-slate-200 hover:bg-blue-50 hover:border-blue-300 dark:bg-slate-900/80 dark:text-white dark:border-blue-500/25 dark:hover:border-blue-400";

    return `
      <button
        type="button"
        data-brand="${allItem.value}"
        title="${allItem.label} (${allItem.count})"
        class="brand-btn brand-all-btn w-full min-w-0 h-11 inline-flex items-center justify-center gap-1 px-1 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${activeClasses}"
      >
        ${getBrandLogo(allItem.value)}
        <span class="brand-all-copy">
          <span>${allItem.label}</span>
          <span class="brand-all-count">(${allItem.count})</span>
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

  container.querySelectorAll(".brand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedBrand = btn.dataset.brand;
      renderBrandButtons();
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

  if (searchQuery.trim() !== "") {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        getBrandDisplayName(p.brand).toLowerCase().includes(q) ||
        (p.highlights && p.highlights.some((h) => h.toLowerCase().includes(q))),
    );
  }

  if (selectedPrice !== "ALL") {
    list = list.filter((p) => {
      const basePrice = p.variants?.[0]?.price || 0;
      if (selectedPrice === "UNDER_15") return basePrice < 15000000;
      if (selectedPrice === "15_TO_30")
        return basePrice >= 15000000 && basePrice <= 30000000;
      if (selectedPrice === "ABOVE_30") return basePrice > 30000000;
      return true;
    });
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

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered = getFilteredProducts();

  const countBadge = document.getElementById("product-count");
  if (countBadge) {
    countBadge.textContent = `${filtered.length} sản phẩm`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full">
        ${statusMessage("Danh mục đang được cập nhật. Vui lòng quay lại sau.")}
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((product, index) => {
      const activeIdx = selectedVariantIndex[product.id] || 0;
      const currentVariant =
        product.variants?.[activeIdx] || product.variants?.[0] || {};
      const displayBrand = getBrandDisplayName(product.brand);

      return `
        <article
          style="animation-delay: ${index * 65}ms"
          class="animate-card opacity-0 group rounded-3xl p-4 bg-white border border-slate-200/90 hover:border-blue-400 dark:bg-slate-950/75 dark:border-blue-500/25 dark:hover:border-blue-400/60 backdrop-blur-md shadow-sm hover:shadow-xl hover:shadow-blue-950/10 hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <!-- Nhãn nổi bật & Logo hãng -->
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                ${product.badge || "Chính hãng"}
              </span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-blue-200">
                ${getBrandLogo(product.brand)}
                <span>${displayBrand}</span>
              </span>
            </div>

            <!-- Khung ô vuông 1:1 hiển thị vừa vặn toàn bộ ảnh sản phẩm -->
            <div
              onclick="openDetailModal('${product.id}')"
              class="aspect-square w-full rounded-2xl bg-white border border-slate-100 dark:border-blue-500/20 flex items-center justify-center p-2.5 overflow-hidden cursor-pointer"
            >
              <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';"
                class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <!-- 2 Điểm nhấn thông số -->
            <div class="flex flex-wrap gap-1.5 mt-3">
              ${(product.highlights || [])
                .map(
                  (tag) => `
                  <span class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200 border border-slate-200/70 dark:border-blue-500/20">
                    ${tag}
                  </span>
                `,
                )
                .join("")}
            </div>

            <!-- Tên điện thoại -->
            <h3
              onclick="openDetailModal('${product.id}')"
              class="mt-2.5 font-extrabold text-base text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 cursor-pointer"
              title="${product.name}"
            >
              ${product.name}
            </h3>

            <div class="product-color-swatches mt-2" aria-label="Các màu sắc">
              ${getProductColors(product)
                .map(
                  (color) => `
                    <span
                      class="product-color-swatch"
                      style="--swatch-color: ${color.hex}"
                      title="${escapeHtml(color.name)}"
                      aria-label="${escapeHtml(color.name)}"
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
                      onclick="selectVariant('${product.id}', ${idx})"
                      class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-all duration-200 active:scale-90 cursor-pointer ${vClass}"
                    >
                      ${v.storage}
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>

          <!-- Giá bán & Đánh giá -->
          <div class="mt-4 pt-3 border-t border-slate-100 dark:border-blue-500/15">
            <div class="text-lg font-extrabold text-red-600 dark:text-rose-400 leading-tight">
              ${formatPrice(currentVariant.price || 0)}
            </div>
            <div class="flex items-center gap-2 mt-0.5 min-h-[20px]">
              ${
                currentVariant.oldPrice
                  ? `<span class="text-xs text-slate-400 line-through">${formatPrice(currentVariant.oldPrice)}</span>`
                  : ""
              }
              ${
                currentVariant.discount
                  ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-300">${currentVariant.discount}</span>`
                  : ""
              }
            </div>

            <div class="flex items-center justify-between mt-3 text-xs">
              <span class="font-semibold text-amber-500">
                ★ ${product.rating || 4.9}
                <span class="text-slate-500 dark:text-slate-400 font-normal">(${product.sold || "1,0k"})</span>
              </span>
              <button
                type="button"
                onclick="openDetailModal('${product.id}')"
                class="font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Thông số →
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

window.selectVariant = function (productId, variantIdx) {
  selectedVariantIndex[productId] = variantIdx;
  renderProducts();
};

// ============================================================
// 4. CỬA SỔ XEM THÔNG SỐ KỸ THUẬT CHI TIẾT (MODAL)
// ============================================================
window.openDetailModal = function (productId) {
  const product = allProducts.find((p) => p.id === productId);
  const modal = document.getElementById("detail-modal");
  if (!product || !modal) return;

  const activeIdx = selectedVariantIndex[product.id] || 0;
  const currentVariant =
    product.variants?.[activeIdx] || product.variants?.[0] || {};
  const productColors = getProductColors(product);
  const selectedColor =
    productColors.find(
      (color) => color.index === selectedColorIndex[product.id],
    ) ||
    productColors[0];
  if (selectedColor) selectedColorIndex[product.id] = selectedColor.index;
  const specs = product.specs || {};
  const displayBrand = getBrandDisplayName(product.brand);

  const modalBrand = document.getElementById("modal-brand");
  const modalName = document.getElementById("modal-name");
  const modalBody = document.getElementById("modal-body");

  if (modalBrand) {
    modalBrand.innerHTML = `<span class="inline-flex items-center gap-1.5">${getBrandLogo(product.brand)} ${displayBrand}</span>`;
  }
  if (modalName) {
    modalName.textContent = product.name;
  }
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="flex flex-col sm:flex-row items-center gap-4 p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-blue-500/20">
        <div class="modal-product-image-wrap relative w-32 h-32 shrink-0">
          <div
            class="modal-product-glow"
            style="--product-glow: ${selectedColor ? getColorRgba(selectedColor.hex, 0.38) : "transparent"}"
            aria-hidden="true"
          ></div>
          <div class="absolute inset-2 z-10 rounded-xl bg-white/90 p-2 flex items-center justify-center">
            <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null; this.src='${fallbackPhoneSvg}';" class="w-full h-full object-contain" />
          </div>
        </div>
        <div class="text-center sm:text-left">
          <span class="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold bg-blue-600 text-white mb-1.5">
            Phiên bản ${currentVariant.storage || ""}
          </span>
          <div class="text-2xl font-extrabold text-red-600 dark:text-rose-400">
            ${formatPrice(currentVariant.price || 0)}
          </div>
          ${
            currentVariant.oldPrice
              ? `<div class="text-xs text-slate-400 line-through mt-0.5">${formatPrice(currentVariant.oldPrice)}</div>`
              : ""
          }
          ${
            productColors.length
              ? `
                <div class="mt-2">
                  <p class="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Màu sắc:
                    <span id="modal-selected-color" class="font-bold text-slate-900 dark:text-white">${escapeHtml(selectedColor.name)}</span>
                  </p>
                  <div
                    class="modal-color-options mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2.5"
                    role="group"
                    aria-label="Chọn màu sản phẩm"
                  >
                    ${productColors
                      .map(
                        (color) => `
                          <button
                            type="button"
                            class="modal-color-swatch${color.index === selectedColor.index ? " is-active" : ""}"
                            style="--swatch-color: ${color.hex}"
                            data-color-index="${color.index}"
                            title="${escapeHtml(color.name)}"
                            aria-label="${escapeHtml(color.name)}"
                            aria-pressed="${color.index === selectedColor.index}"
                            onclick="selectProductColor('${product.id}', ${color.index})"
                          ></button>
                        `,
                      )
                      .join("")}
                  </div>
                </div>
              `
              : ""
          }
        </div>
      </div>

      <div class="modal-spec-grid grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 text-black dark:text-white">
        ${renderSpecColumn("screen", "Màn hình", specs.screen)}
        ${renderSpecColumn("camera", "Camera", specs.camera)}
        ${renderSpecColumn("chip", "Vi xử lý", specs.chip)}
        ${renderSpecColumn("battery", "Pin & Sạc", specs.battery)}
      </div>
    `;
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

window.selectProductColor = function (productId, colorIndex) {
  const product = allProducts.find((item) => item.id === productId);
  if (!product) return;

  const selectedColor = getProductColors(product).find(
    (color) => color.index === colorIndex,
  );
  const modalBody = document.getElementById("modal-body");
  if (!selectedColor || !modalBody) return;

  selectedColorIndex[product.id] = selectedColor.index;
  const selectedColorLabel = modalBody.querySelector("#modal-selected-color");
  if (selectedColorLabel) selectedColorLabel.textContent = selectedColor.name;

  const glow = modalBody.querySelector(".modal-product-glow");
  if (glow) {
    glow.style.setProperty(
      "--product-glow",
      getColorRgba(selectedColor.hex, 0.38),
    );
  }

  modalBody.querySelectorAll(".modal-color-swatch").forEach((button) => {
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
    modal.classList.add("hidden");
    modal.classList.remove("flex");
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
// 5. KHỞI TẠO ỨNG DỤNG
// ============================================================
async function initApp() {
  initTheme();
  initHeaderControls();
  switchView("home");
  initModalEvents();

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (searchQuery.trim()) switchView("phones");
      renderProducts();
    });
  }

  const priceFilter = document.getElementById("price-filter");
  if (priceFilter) {
    priceFilter.addEventListener("change", (e) => {
      selectedPrice = e.target.value;
      renderProducts();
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

    // Chỉ giữ lại sản phẩm thuộc 5 hãng: iPhone (Apple), Samsung, Xiaomi, vivo, OPPO
    // Không xóa mất bất kỳ sản phẩm mới nào thuộc 5 hãng này trong data/products.json
    allProducts = Array.isArray(rawProducts)
      ? rawProducts.filter((p) =>
          ALLOWED_BRANDS.includes(normalizeBrand(p.brand)),
        )
      : [];

    renderBrandButtons();
    renderProducts();
    switchView("home");
  } catch (err) {
    console.error(err);
    const grid = document.getElementById("product-grid");
    if (grid) {
      grid.innerHTML = `
        <div class="col-span-full">
          ${statusMessage("Danh mục đang được cập nhật. Vui lòng quay lại sau.")}
        </div>
      `;
    }
  }
}

document.addEventListener("DOMContentLoaded", initApp);
