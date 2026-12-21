// ============================================================================
// THANH WIND — APPLE iOS 27 LIQUID GLASS MORPHING ENGINE (MOBILE ONLY <= 767px)
// Vanilla JS • Fixed-Timestep 2.5ms • Auto-Sleep • Zero Dark Mode • VI/EN/ZH
// ============================================================================

(() => {
  "use strict";

  const MOBILE_QUERY = "(max-width: 767px)";
  const mqlMobile = window.matchMedia ? window.matchMedia(MOBILE_QUERY) : null;
  const mqlReduced = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  const FIXED_DT = 0.0025;
  const MAX_FRAME_DT = 0.032;

  const STORAGE_KEYS = {
    motion: "webtt_ios27_motion",
    accent: "webtt_ios27_accent",
    clarity: "webtt_ios27_clarity",
  };

  const SPRING_PRESETS = {
    ios27: { stiffness: 420, damping: 29, jelly: 0.45 },
    soft: { stiffness: 300, damping: 18, jelly: 0.9 },
    reduce: { stiffness: 520, damping: 46, jelly: 0.0 },
  };

  const DEFAULT_CLARITY = 0.25;
  const DEFAULT_ACCENT = "blue";
  const DEFAULT_MOTION = "ios27";

  const TAB_KEYS = ["home", "phones", "news", "search", "menu"];

  const MENU_BRANDS = [
    { brand: "Apple", slug: "apple", label: "iPhone", logo: "assets/brands/apple-iphone.png" },
    { brand: "Samsung", slug: "samsung", label: "Samsung", logo: "assets/brands/samsung.png" },
    { brand: "Xiaomi", slug: "xiaomi", label: "Xiaomi", logo: "assets/brands/xiaomi.png" },
    { brand: "vivo", slug: "vivo", label: "vivo", logo: "assets/brands/vivo.png" },
    { brand: "OPPO", slug: "oppo", label: "OPPO", logo: "assets/brands/oppo.png" },
    { brand: "Google", slug: "google", label: "Pixel", logo: "assets/brands/google-pixel.webp" },
    { brand: "OnePlus", slug: "oneplus", label: "OnePlus", logo: "assets/brands/one-plus.jpg" },
    { brand: "ROG Phone", slug: "rog-phone", label: "ROG Phone", logo: "assets/brands/rogphone.jpg" },
    { brand: "Honor", slug: "honor", label: "Honor", logo: "assets/brands/honor.png" },
    { brand: "Realme", slug: "realme", label: "Realme", logo: "assets/brands/realme.jpg" },
  ];

  const QUICK_CHIPS = [
    "iPhone 18 Pro Max",
    "Galaxy S26 Ultra",
    "Xiaomi 18 Pro",
    "Pixel 11 Pro",
    "OnePlus 16",
    "ROG Phone 9 Pro",
  ];

  // Đầy đủ khóa i18n cho mọi nhãn mới trên 3 ngôn ngữ (0 chữ Việt lọt sang EN/ZH)
  const IOS27_I18N = {
    vi: {
      "ios27.menu.title": "Tùy chỉnh & Menu",
      "ios27.search.title": "Tìm kiếm nhanh",
      "ios27.filter.title": "Lọc & Sắp xếp",
      "ios27.filter.button": "Lọc nhanh",
      "ios27.close": "Đóng",
      "ios27.accent.label": "Màu nhấn",
      "ios27.accent.blue": "Xanh Thanh Wind",
      "ios27.accent.crimson": "Đỏ Đô",
      "ios27.clarity.label": "Độ phủ kính",
      "ios27.motion.label": "Độ đàn hồi lò xo",
      "ios27.motion.ios27": "iOS 27",
      "ios27.motion.soft": "Mềm dẻo",
      "ios27.motion.reduce": "Giảm",
      "ios27.lang.label": "Ngôn ngữ",
      "ios27.account.label": "Tài khoản / Đăng nhập",
      "ios27.cookie.label": "Tùy chọn Cookie",
      "ios27.brands.label": "Hãng điện thoại",
      "ios27.search.placeholder": "Tìm điện thoại, hãng, chip...",
      "ios27.search.quick": "Gợi ý nhanh",
      "ios27.search.clear": "Xóa từ khóa",
      "ios27.search.empty": "Không tìm thấy sản phẩm phù hợp.",
      "ios27.sort.label": "Thứ tự hiển thị",
      "ios27.sort.default": "Nổi bật nhất",
      "ios27.sort.asc": "Giá thấp → cao",
      "ios27.sort.desc": "Giá cao → thấp",
      "ios27.sort.allModels": "Tất cả model",
      "ios27.toast.accentBlue": "Đã chuyển màu nhấn: Xanh Thanh Wind",
      "ios27.toast.accentCrimson": "Đã chuyển màu nhấn: Đỏ Đô",
      "ios27.toast.motionIos27": "Chuyển động: iOS 27 chuẩn",
      "ios27.toast.motionSoft": "Chuyển động: Lò xo mềm dẻo",
      "ios27.toast.motionReduce": "Chuyển động: Đã giảm",
      "ios27.toast.sortApplied": "Đã cập nhật sắp xếp",
    },
    en: {
      "ios27.menu.title": "Customize & Menu",
      "ios27.search.title": "Quick Search",
      "ios27.filter.title": "Filter & Sort",
      "ios27.filter.button": "Quick Filter",
      "ios27.close": "Close",
      "ios27.accent.label": "Accent Color",
      "ios27.accent.blue": "Thanh Wind Blue",
      "ios27.accent.crimson": "Deep Crimson",
      "ios27.clarity.label": "Glass Clarity",
      "ios27.motion.label": "Spring Physics",
      "ios27.motion.ios27": "iOS 27",
      "ios27.motion.soft": "Bouncy",
      "ios27.motion.reduce": "Reduced",
      "ios27.lang.label": "Language",
      "ios27.account.label": "Account / Sign in",
      "ios27.cookie.label": "Cookie Preferences",
      "ios27.brands.label": "Phone Brands",
      "ios27.search.placeholder": "Search phones, brands, chips...",
      "ios27.search.quick": "Quick Suggestions",
      "ios27.search.clear": "Clear search",
      "ios27.search.empty": "No matching products found.",
      "ios27.sort.label": "Sort Order",
      "ios27.sort.default": "Featured",
      "ios27.sort.asc": "Price: Low → High",
      "ios27.sort.desc": "Price: High → Low",
      "ios27.sort.allModels": "All models",
      "ios27.toast.accentBlue": "Accent color: Thanh Wind Blue",
      "ios27.toast.accentCrimson": "Accent color: Deep Crimson",
      "ios27.toast.motionIos27": "Motion: iOS 27 Standard",
      "ios27.toast.motionSoft": "Motion: Bouncy Spring",
      "ios27.toast.motionReduce": "Motion: Reduced",
      "ios27.toast.sortApplied": "Sort order updated",
    },
    zh: {
      "ios27.menu.title": "个性化与菜单",
      "ios27.search.title": "快速搜索",
      "ios27.filter.title": "筛选与排序",
      "ios27.filter.button": "快捷筛选",
      "ios27.close": "关闭",
      "ios27.accent.label": "主题强调色",
      "ios27.accent.blue": "Thanh Wind 蓝",
      "ios27.accent.crimson": "深绯红",
      "ios27.clarity.label": "玻璃透明度",
      "ios27.motion.label": "弹簧物理预设",
      "ios27.motion.ios27": "iOS 27",
      "ios27.motion.soft": "柔弹",
      "ios27.motion.reduce": "减弱",
      "ios27.lang.label": "界面语言",
      "ios27.account.label": "账户 / 登录",
      "ios27.cookie.label": "Cookie 偏好设置",
      "ios27.brands.label": "手机品牌",
      "ios27.search.placeholder": "搜索手机、品牌、芯片...",
      "ios27.search.quick": "热门搜索",
      "ios27.search.clear": "清除关键词",
      "ios27.search.empty": "未找到匹配的产品。",
      "ios27.sort.label": "显示顺序",
      "ios27.sort.default": "热门推荐",
      "ios27.sort.asc": "价格从低到高",
      "ios27.sort.desc": "价格从高到低",
      "ios27.sort.allModels": "全部机型",
      "ios27.toast.accentBlue": "强调色已切换：Thanh Wind 蓝",
      "ios27.toast.accentCrimson": "强调色已切换：深绯红",
      "ios27.toast.motionIos27": "动效已切换：iOS 27 标准",
      "ios27.toast.motionSoft": "动效已切换：柔弹弹簧",
      "ios27.toast.motionReduce": "动效已切换：减弱模式",
      "ios27.toast.sortApplied": "排序方式已更新",
    },
  };

  function getLang() {
    const b = window.WebTTBridge?.getLanguage?.();
    if (b === "vi" || b === "en" || b === "zh") return b;
    const htmlLang = String(document.documentElement.lang || "vi").toLowerCase();
    if (htmlLang.startsWith("zh")) return "zh";
    if (htmlLang.startsWith("en")) return "en";
    return "vi";
  }

  function tx(key) {
    const lang = getLang();
    return IOS27_I18N[lang]?.[key] ?? IOS27_I18N.vi[key] ?? key;
  }

  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function safeGetStorage(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSetStorage(key, val) {
    try {
      localStorage.setItem(key, String(val));
    } catch (_) {}
  }

  function readPresetName() {
    if (mqlReduced.matches) return "reduce";
    const stored = safeGetStorage(STORAGE_KEYS.motion, DEFAULT_MOTION);
    return SPRING_PRESETS[stored] ? stored : DEFAULT_MOTION;
  }

  function readAccent() {
    const stored = safeGetStorage(STORAGE_KEYS.accent, DEFAULT_ACCENT);
    return stored === "crimson" ? "crimson" : "blue";
  }

  function readClarity() {
    const raw = parseFloat(safeGetStorage(STORAGE_KEYS.clarity, String(DEFAULT_CLARITY)));
    return Number.isFinite(raw) ? clamp(raw, 0.08, 0.62) : DEFAULT_CLARITY;
  }

  // Trạng thái chung
  let active = false;
  let currentMotion = DEFAULT_MOTION;
  let currentAccent = DEFAULT_ACCENT;
  let currentClarity = DEFAULT_CLARITY;
  let currentRouteTab = "home";
  let vesselMode = null; // 'search' | 'menu' | 'filter' | null
  let lastTriggerEl = null;

  // Tham chiếu DOM tạo động cho mobile
  let ambientEl = null;
  let scrimEl = null;
  let vesselEl = null;
  let ghostEl = null;
  let stageEl = null;
  let innerPillEl = null;
  let toastHostEl = null;
  let filterTriggerBtn = null;

  let dockBarCleanup = null;
  let brandBarCleanup = null;
  let domObserver = null;
  let cookieObserver = null;
  let langObserver = null;
  let listeners = [];
  let glassElsTouched = [];
  let originalSetActiveView = null;
  let originalSetActive = null;
  let originalOnLangChange = null;

  function on(target, type, fn, opts) {
    if (!target) return;
    target.addEventListener(type, fn, opts);
    listeners.push(() => target.removeEventListener(type, fn, opts));
  }

  function getActiveSpring() {
    if (mqlReduced.matches) return SPRING_PRESETS.reduce;
    return SPRING_PRESETS[currentMotion] || SPRING_PRESETS.ios27;
  }

  // ============================================================================
  // 1. CENTRAL FIXED-TIMESTEP 2.5ms SPRING SCHEDULER (AUTO-SLEEP + BATTERY SAFE)
  // ============================================================================
  const springTasks = new Set();
  let schedulerRaf = 0;
  let schedulerLast = 0;
  let schedulerAcc = 0;

  function stopScheduler() {
    if (schedulerRaf !== 0) {
      window.cancelAnimationFrame(schedulerRaf);
      schedulerRaf = 0;
    }
    schedulerLast = 0;
    schedulerAcc = 0;
  }

  function runScheduler(now) {
    schedulerRaf = 0;
    if (!active || document.hidden || springTasks.size === 0) {
      stopScheduler();
      return;
    }

    const rawDt = schedulerLast > 0 ? (now - schedulerLast) / 1000 : 1 / 60;
    schedulerLast = now;
    schedulerAcc += clamp(rawDt, 0.001, MAX_FRAME_DT);

    while (schedulerAcc >= FIXED_DT) {
      springTasks.forEach((task) => {
        if (typeof task.step === "function") task.step(FIXED_DT);
      });
      schedulerAcc -= FIXED_DT;
    }

    springTasks.forEach((task) => {
      const done = task.render();
      if (done) springTasks.delete(task);
    });

    if (springTasks.size > 0 && active && !document.hidden) {
      schedulerRaf = window.requestAnimationFrame(runScheduler);
    } else {
      stopScheduler();
    }
  }

  function wakeScheduler(task) {
    if (!active || document.hidden) return;
    if (task) springTasks.add(task);
    if (schedulerRaf === 0 && springTasks.size > 0) {
      schedulerLast = 0;
      schedulerRaf = window.requestAnimationFrame(runScheduler);
    }
  }

  // ============================================================================
  // 2. TOAST .ios-toast
  // ============================================================================
  function showToast(message) {
    if (!active || !toastHostEl || !message) return;
    const node = document.createElement("div");
    node.className = "ios-toast liquid-glass";
    node.textContent = message;
    toastHostEl.appendChild(node);
    window.requestAnimationFrame(() => node.classList.add("is-show"));
    window.setTimeout(() => {
      node.classList.remove("is-show");
      window.setTimeout(() => node.remove(), 260);
    }, 2100);
  }

  // ============================================================================
  // 3. APPLY DESIGN TOKENS (LIGHT MODE ONLY)
  // ============================================================================
  function applyVisualTokens() {
    const root = document.documentElement;
    root.setAttribute("data-ios27-accent", currentAccent);
    root.setAttribute("data-ios27-motion", currentMotion);
    root.setAttribute("data-ios27-reduced", mqlReduced.matches ? "true" : "false");
    root.style.setProperty("--clarity", String(currentClarity.toFixed(2)));
  }

  function markLiquidGlassSurfaces() {
    const selectors = [
      "header.lg-glass--header",
      "#banner-hero-slider",
      "#hub-hero-stage",
      "#filter-panel",
      "#product-grid article.product-card",
      ".hub-quick-card",
      "#lg27DockBar",
      "#webtt-cookie-modal .tw-cookie-panel",
    ];
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (!el.classList.contains("liquid-glass")) {
          el.classList.add("liquid-glass");
          glassElsTouched.push(el);
        }
      });
    });
    const bubble = document.getElementById("lg27DockBubble");
    if (bubble && !bubble.classList.contains("gliding-bubble")) {
      bubble.classList.add("gliding-bubble");
      glassElsTouched.push(bubble);
    }
  }

  function clearLiquidGlassSurfaces() {
    glassElsTouched.forEach((el) => {
      if (el && el.classList) {
        el.classList.remove("liquid-glass", "gliding-bubble");
        el.style.removeProperty("--rim-angle");
        el.style.removeProperty("--touch-x");
        el.style.removeProperty("--touch-y");
        el.style.removeProperty("--touch-glow");
      }
    });
    glassElsTouched = [];
  }

  // ============================================================================
  // 4. SPECULAR RIM & TOUCH BLOOM ON .liquid-glass (MOBILE POINTER EVENTS)
  // ============================================================================
  let activeBloomEl = null;

  function updateGlassPointer(el, clientX, clientY, glowVal) {
    if (!el || !el.isConnected) return;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    const lx = clientX - r.left;
    const ly = clientY - r.top;
    const cx = r.width * 0.5;
    const cy = r.height * 0.5;
    const angle = (Math.atan2(ly - cy, lx - cx) * 180) / Math.PI + 90;
    el.style.setProperty("--touch-x", `${lx.toFixed(1)}px`);
    el.style.setProperty("--touch-y", `${ly.toFixed(1)}px`);
    el.style.setProperty("--rim-angle", `${angle.toFixed(1)}deg`);
    el.style.setProperty("--touch-glow", String(glowVal));
  }

  function releaseGlassBloom() {
    if (activeBloomEl) {
      activeBloomEl.style.setProperty("--touch-glow", "0");
      activeBloomEl = null;
    }
  }

  // ============================================================================
  // 5. INNER GLASS PILL FOR .sub-target ROWS INSIDE #morphVessel
  // ============================================================================
  const innerPillState = { y: 0, vy: 0, ty: 0, h: 44, active: false };
  const innerPillTask = {
    step(dt) {
      const p = getActiveSpring();
      const acc = (innerPillState.ty - innerPillState.y) * p.stiffness - innerPillState.vy * p.damping;
      innerPillState.vy += acc * dt;
      innerPillState.y += innerPillState.vy * dt;
    },
    render() {
      if (!innerPillEl) return true;
      innerPillEl.style.height = `${innerPillState.h.toFixed(1)}px`;
      innerPillEl.style.transform = `translate3d(0, ${innerPillState.y.toFixed(2)}px, 0)`;
      if (
        Math.abs(innerPillState.ty - innerPillState.y) < 0.15 &&
        Math.abs(innerPillState.vy) < 0.5
      ) {
        innerPillState.y = innerPillState.ty;
        innerPillState.vy = 0;
        innerPillEl.style.transform = `translate3d(0, ${innerPillState.y.toFixed(2)}px, 0)`;
        return true;
      }
      return false;
    },
  };

  function glideInnerPillTo(targetEl) {
    if (!innerPillEl || !stageEl || !targetEl) return;
    const sr = stageEl.getBoundingClientRect();
    const tr = targetEl.getBoundingClientRect();
    const nextY = tr.top - sr.top + stageEl.scrollTop;
    innerPillState.h = tr.height;
    innerPillState.ty = nextY;
    if (!innerPillState.active) {
      innerPillState.y = nextY;
      innerPillState.vy = 0;
      innerPillState.active = true;
    }
    innerPillEl.classList.add("is-visible");
    wakeScheduler(innerPillTask);
  }

  function hideInnerPill() {
    innerPillState.active = false;
    if (innerPillEl) innerPillEl.classList.remove("is-visible");
  }

  // ============================================================================
  // 6. POPUP MORPHING VESSEL (FULL INTERRUPTIBILITY + GHOST CROSSFADE + BLUR)
  // ============================================================================
  const vesselState = {
    mode: "idle", // 'idle' | 'opening' | 'open' | 'closing'
    x: 0,
    y: 28,
    sx: 0.25,
    sy: 0.25,
    opacity: 0,
    vx: 0,
    vy: 0,
    vsx: 0,
    vsy: 0,
    tx: 0,
    ty: 0,
    tsx: 1,
    tsy: 1,
    to: 1,
    natBox: null,
  };

  function readRectCenter(el) {
    if (!el || !el.isConnected) return null;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return null;
    return {
      cx: r.left + r.width * 0.5,
      cy: r.top + r.height * 0.5,
      w: r.width,
      h: r.height,
    };
  }

  function setScrollLock(locked) {
    document.documentElement.classList.toggle("ios27-scroll-locked", locked);
    document.body.classList.toggle("ios27-scroll-locked", locked);
  }

  function finalizeVesselClosed() {
    vesselState.mode = "idle";
    vesselState.opacity = 0;
    vesselMode = null;
    if (vesselEl) {
      vesselEl.classList.remove("is-open", "is-animating");
      vesselEl.setAttribute("aria-hidden", "true");
      vesselEl.style.opacity = "0";
      vesselEl.style.transform = "translate3d(0, 28px, 0) scale3d(0.92, 0.92, 1)";
    }
    if (scrimEl) {
      scrimEl.classList.remove("is-open");
      scrimEl.setAttribute("aria-hidden", "true");
    }
    if (ghostEl) {
      ghostEl.classList.remove("is-visible");
      ghostEl.innerHTML = "";
    }
    hideInnerPill();
    setScrollLock(false);
    syncDockActiveClasses();
  }

  const vesselTask = {
    step(dt) {
      const p = getActiveSpring();
      const stiffness = vesselState.mode === "closing" ? p.stiffness * 1.16 : p.stiffness;
      const damping = vesselState.mode === "closing" ? Math.max(p.damping, 32) : p.damping;

      vesselState.vx += ((vesselState.tx - vesselState.x) * stiffness - vesselState.vx * damping) * dt;
      vesselState.x += vesselState.vx * dt;

      vesselState.vy += ((vesselState.ty - vesselState.y) * stiffness - vesselState.vy * damping) * dt;
      vesselState.y += vesselState.vy * dt;

      vesselState.vsx += ((vesselState.tsx - vesselState.sx) * stiffness - vesselState.vsx * damping) * dt;
      vesselState.sx += vesselState.vsx * dt;

      vesselState.vsy += ((vesselState.tsy - vesselState.sy) * stiffness - vesselState.vsy * damping) * dt;
      vesselState.sy += vesselState.vsy * dt;

      const fadeSpeed = vesselState.mode === "closing" ? 13 : 10;
      vesselState.opacity += (vesselState.to - vesselState.opacity) * Math.min(1, dt * fadeSpeed);
    },
    render() {
      if (!vesselEl) return true;
      if (mqlReduced.matches || currentMotion === "reduce") {
        if (vesselState.mode === "closing") {
          finalizeVesselClosed();
          return true;
        }
        vesselState.x = 0;
        vesselState.y = 0;
        vesselState.sx = 1;
        vesselState.sy = 1;
        vesselState.opacity = 1;
        vesselEl.style.opacity = "1";
        vesselEl.style.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)";
        vesselState.mode = "open";
        vesselEl.classList.remove("is-animating");
        return true;
      }

      const sx = clamp(vesselState.sx, 0.08, 1.18);
      const sy = clamp(vesselState.sy, 0.08, 1.18);
      const op = clamp(vesselState.opacity, 0, 1);
      vesselEl.style.opacity = op.toFixed(3);
      vesselEl.style.transform = `translate3d(${vesselState.x.toFixed(2)}px, ${vesselState.y.toFixed(2)}px, 0) scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;

      const settled =
        Math.abs(vesselState.tx - vesselState.x) < 0.35 &&
        Math.abs(vesselState.ty - vesselState.y) < 0.35 &&
        Math.abs(vesselState.tsx - vesselState.sx) < 0.004 &&
        Math.abs(vesselState.tsy - vesselState.sy) < 0.004 &&
        Math.abs(vesselState.vx) < 2 &&
        Math.abs(vesselState.vy) < 2;

      if (settled) {
        if (vesselState.mode === "closing") {
          finalizeVesselClosed();
        } else {
          vesselState.mode = "open";
          vesselState.x = 0;
          vesselState.y = 0;
          vesselState.sx = 1;
          vesselState.sy = 1;
          vesselEl.style.opacity = "1";
          vesselEl.style.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)";
          vesselEl.classList.remove("is-animating");
        }
        return true;
      }
      return false;
    },
  };

  function closeMorphVessel() {
    if (!vesselEl || vesselMode === null) return;
    const prevBtn = lastTriggerEl;
    vesselMode = null;
    vesselState.mode = "closing";
    vesselState.to = 0;
    scrimEl?.classList.remove("is-open");
    scrimEl?.setAttribute("aria-hidden", "true");
    vesselEl.classList.remove("is-open");
    vesselEl.classList.add("is-animating");
    vesselEl.setAttribute("aria-hidden", "true");
    hideInnerPill();
    setScrollLock(false);
    syncDockActiveClasses();

    const nat = readRectCenter(vesselEl) || vesselState.natBox;
    const btn = readRectCenter(prevBtn);
    if (nat && btn) {
      vesselState.tx = btn.cx - nat.cx;
      vesselState.ty = btn.cy - nat.cy;
      vesselState.tsx = Math.max(0.12, btn.w / nat.w);
      vesselState.tsy = Math.max(0.12, btn.h / nat.h);
    } else {
      vesselState.tx = 0;
      vesselState.ty = 36;
      vesselState.tsx = 0.88;
      vesselState.tsy = 0.88;
    }
    wakeScheduler(vesselTask);
  }

  function renderVesselSearchContent() {
    if (!stageEl) return;
    const currentQ = document.getElementById("search-input")?.value || "";
    stageEl.innerHTML = `
      <div class="ios27-vessel-head">
        <h3 class="ios27-vessel-title">${escapeHtml(tx("ios27.search.title"))}</h3>
        <button type="button" class="ios27-vessel-close" data-ios27-close aria-label="${escapeHtml(tx("ios27.close"))}">&times;</button>
      </div>
      <form id="ios27SearchForm" autocomplete="off">
        <div class="ios27-search-bar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
          <input id="ios27SearchInput" type="search" class="ios27-search-input" value="${escapeHtml(currentQ)}" placeholder="${escapeHtml(tx("ios27.search.placeholder"))}" aria-label="${escapeHtml(tx("ios27.search.title"))}" />
          <button type="button" id="ios27SearchClear" class="ios27-search-clear${currentQ ? "" : " hidden"}" aria-label="${escapeHtml(tx("ios27.search.clear"))}">&times;</button>
        </div>
      </form>
      <div id="ios27QuickWrap" class="${currentQ ? "hidden" : ""}">
        <p style="margin:0 0 6px;font-size:11.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(tx("ios27.search.quick"))}</p>
        <div class="ios27-chip-wrap">
          ${QUICK_CHIPS.map((c) => `<button type="button" class="ios27-chip" data-ios27-chip="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}
        </div>
      </div>
      <div id="ios27SearchResults" class="ios27-search-list${currentQ ? "" : " hidden"}"></div>
    `;

    const input = stageEl.querySelector("#ios27SearchInput");
    const clearBtn = stageEl.querySelector("#ios27SearchClear");
    const quickWrap = stageEl.querySelector("#ios27QuickWrap");
    const resultsWrap = stageEl.querySelector("#ios27SearchResults");
    const form = stageEl.querySelector("#ios27SearchForm");

    const updateResults = (raw) => {
      const q = String(raw || "").trim();
      clearBtn?.classList.toggle("hidden", !q);
      quickWrap?.classList.toggle("hidden", Boolean(q));
      resultsWrap?.classList.toggle("hidden", !q);
      if (!q || !resultsWrap) return;

      const data = window.WebTTBridge?.queryProducts?.(q) || { total: 0, items: [], emptyText: tx("ios27.search.empty"), viewAllText: "" };
      if (!data.items || !data.items.length) {
        resultsWrap.innerHTML = `<p style="margin:8px 2px;font-size:12.5px;color:#475569;">${escapeHtml(tx("ios27.search.empty"))}</p>`;
        return;
      }
      resultsWrap.innerHTML =
        data.items
          .map(
            (item) => `
            <button type="button" class="ios27-search-item sub-target" data-ios27-pid="${escapeHtml(item.id)}">
              <img src="${escapeHtml(item.image)}" alt="" class="ios27-search-thumb" loading="lazy" />
              <span class="ios27-search-meta">
                <span class="ios27-search-name">${item.highlightedNameHtml}</span>
                <span class="ios27-search-sub">${escapeHtml(item.subText)}</span>
              </span>
              ${item.priceText ? `<span class="ios27-search-price">${escapeHtml(item.priceText)}</span>` : ""}
            </button>`,
          )
          .join("") +
        (data.total > 0 && data.viewAllText
          ? `<button type="button" class="btn-pill-primary" data-ios27-view-all="1" style="width:100%;margin-top:4px;">${escapeHtml(data.viewAllText)} →</button>`
          : "");
    };

    if (currentQ) updateResults(currentQ);

    input?.addEventListener("input", () => updateResults(input.value));
    clearBtn?.addEventListener("click", () => {
      if (!input) return;
      input.value = "";
      updateResults("");
      input.focus({ preventScroll: true });
    });
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (input?.value || "").trim();
      if (!q) return;
      closeMorphVessel();
      currentRouteTab = "phones";
      window.WebTTBridge?.commitSearchToPhones?.(q);
    });
    stageEl.querySelectorAll("[data-ios27-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!input) return;
        input.value = btn.getAttribute("data-ios27-chip") || "";
        updateResults(input.value);
      });
    });
    resultsWrap?.addEventListener("click", (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const pidBtn = target.closest("[data-ios27-pid]");
      if (pidBtn) {
        const pid = pidBtn.getAttribute("data-ios27-pid");
        closeMorphVessel();
        if (pid) window.WebTTBridge?.openProductDetail?.(pid);
        return;
      }
      if (target.closest("[data-ios27-view-all]")) {
        const q = (input?.value || "").trim();
        closeMorphVessel();
        if (q) window.WebTTBridge?.commitSearchToPhones?.(q);
      }
    });

    window.requestAnimationFrame(() => input?.focus({ preventScroll: true }));
  }

  function renderVesselMenuContent() {
    if (!stageEl) return;
    const lang = getLang();
    const clarityPct = Math.round(currentClarity * 100);

    stageEl.innerHTML = `
      <div class="ios27-vessel-head">
        <h3 class="ios27-vessel-title">${escapeHtml(tx("ios27.menu.title"))}</h3>
        <button type="button" class="ios27-vessel-close" data-ios27-close aria-label="${escapeHtml(tx("ios27.close"))}">&times;</button>
      </div>

      <div class="sub-target sub-target--static sub-target--stack">
        <div class="ios27-row-head">
          <span>${escapeHtml(tx("ios27.accent.label"))}</span>
        </div>
        <div class="ios27-seg-group ios27-seg-group--2">
          <button type="button" class="ios27-seg-btn ios27-accent-btn${currentAccent === "blue" ? " is-selected" : ""}" data-ios27-accent="blue">
            <span class="ios27-accent-dot ios27-accent-dot--blue"></span>
            <span>${escapeHtml(tx("ios27.accent.blue"))}</span>
          </button>
          <button type="button" class="ios27-seg-btn ios27-accent-btn${currentAccent === "crimson" ? " is-selected" : ""}" data-ios27-accent="crimson">
            <span class="ios27-accent-dot ios27-accent-dot--crimson"></span>
            <span>${escapeHtml(tx("ios27.accent.crimson"))}</span>
          </button>
        </div>
      </div>

      <div class="sub-target sub-target--static sub-target--stack">
        <div class="ios27-row-head">
          <span>${escapeHtml(tx("ios27.clarity.label"))}</span>
          <span id="ios27ClarityVal" class="ios27-row-value">${clarityPct}%</span>
        </div>
        <input id="ios27ClaritySlider" type="range" min="8" max="62" step="1" value="${clarityPct}" class="ios-slider" aria-label="${escapeHtml(tx("ios27.clarity.label"))}" />
      </div>

      <div class="sub-target sub-target--static sub-target--stack">
        <div class="ios27-row-head">
          <span>${escapeHtml(tx("ios27.motion.label"))}</span>
        </div>
        <div class="ios27-seg-group">
          <button type="button" class="ios27-seg-btn${currentMotion === "ios27" ? " is-selected" : ""}" data-ios27-motion="ios27">${escapeHtml(tx("ios27.motion.ios27"))}</button>
          <button type="button" class="ios27-seg-btn${currentMotion === "soft" ? " is-selected" : ""}" data-ios27-motion="soft">${escapeHtml(tx("ios27.motion.soft"))}</button>
          <button type="button" class="ios27-seg-btn${currentMotion === "reduce" ? " is-selected" : ""}" data-ios27-motion="reduce">${escapeHtml(tx("ios27.motion.reduce"))}</button>
        </div>
      </div>

      <div class="sub-target sub-target--static sub-target--stack">
        <div class="ios27-row-head">
          <span>${escapeHtml(tx("ios27.lang.label"))}</span>
        </div>
        <div class="ios27-seg-group">
          <button type="button" class="ios27-seg-btn${lang === "vi" ? " is-selected" : ""}" data-ios27-lang="vi">VI</button>
          <button type="button" class="ios27-seg-btn${lang === "en" ? " is-selected" : ""}" data-ios27-lang="en">EN</button>
          <button type="button" class="ios27-seg-btn${lang === "zh" ? " is-selected" : ""}" data-ios27-lang="zh">ZH</button>
        </div>
      </div>

      <button type="button" class="sub-target" data-ios27-account="1">
        <span class="ios27-row-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
          <span>${escapeHtml(tx("ios27.account.label"))}</span>
        </span>
        <span aria-hidden="true">›</span>
      </button>

      <button type="button" class="sub-target" data-ios27-cookie="1">
        <span class="ios27-row-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.5"/></svg>
          <span>${escapeHtml(tx("ios27.cookie.label"))}</span>
        </span>
        <span aria-hidden="true">›</span>
      </button>

      <div>
        <p style="margin:2px 0 6px;font-size:11.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(tx("ios27.brands.label"))}</p>
        <div class="ios27-brands-grid">
          ${MENU_BRANDS.map(
            (b) => `
            <button type="button" class="ios27-brand-chip" data-ios27-brand-slug="${escapeHtml(b.slug)}">
              <img src="${escapeHtml(b.logo)}" alt="" loading="lazy" />
              <span>${escapeHtml(b.label)}</span>
            </button>`,
          ).join("")}
        </div>
      </div>
    `;

    // Accent color
    stageEl.querySelectorAll("[data-ios27-accent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-ios27-accent") === "crimson" ? "crimson" : "blue";
        currentAccent = next;
        safeSetStorage(STORAGE_KEYS.accent, next);
        applyVisualTokens();
        stageEl.querySelectorAll("[data-ios27-accent]").forEach((b) => {
          b.classList.toggle("is-selected", b.getAttribute("data-ios27-accent") === next);
        });
        showToast(tx(next === "crimson" ? "ios27.toast.accentCrimson" : "ios27.toast.accentBlue"));
      });
    });

    // Clarity slider
    const slider = stageEl.querySelector("#ios27ClaritySlider");
    const valLabel = stageEl.querySelector("#ios27ClarityVal");
    slider?.addEventListener("input", () => {
      const pct = clamp(Number(slider.value) || 25, 8, 62);
      currentClarity = pct / 100;
      safeSetStorage(STORAGE_KEYS.clarity, currentClarity.toFixed(2));
      applyVisualTokens();
      if (valLabel) valLabel.textContent = `${pct}%`;
    });

    // Spring physics presets
    stageEl.querySelectorAll("[data-ios27-motion]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-ios27-motion");
        if (!SPRING_PRESETS[next]) return;
        currentMotion = next;
        safeSetStorage(STORAGE_KEYS.motion, next);
        applyVisualTokens();
        stageEl.querySelectorAll("[data-ios27-motion]").forEach((b) => {
          b.classList.toggle("is-selected", b.getAttribute("data-ios27-motion") === next);
        });
        const keyMap = {
          ios27: "ios27.toast.motionIos27",
          soft: "ios27.toast.motionSoft",
          reduce: "ios27.toast.motionReduce",
        };
        showToast(tx(keyMap[next]));
      });
    });

    // Language switch
    stageEl.querySelectorAll("[data-ios27-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-ios27-lang");
        if (!nextLang) return;
        window.WebTTBridge?.setLanguage?.(nextLang);
        syncFilterTriggerText();
        renderVesselMenuContent();
      });
    });

    // Account
    stageEl.querySelector("[data-ios27-account]")?.addEventListener("click", () => {
      closeMorphVessel();
      window.WebTTBridge?.openAccount?.();
    });

    // Cookie preferences reopen
    stageEl.querySelector("[data-ios27-cookie]")?.addEventListener("click", () => {
      closeMorphVessel();
      const trigger = document.querySelector("[data-open-webtt-cookie]");
      if (trigger) trigger.click();
    });

    // Brands navigation
    stageEl.querySelectorAll("[data-ios27-brand-slug]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slug = btn.getAttribute("data-ios27-brand-slug");
        closeMorphVessel();
        if (slug) window.location.href = `brand.html?brand=${encodeURIComponent(slug)}`;
      });
    });
  }

  function renderVesselFilterContent() {
    if (!stageEl) return;
    const sortSel = document.getElementById("sort-select");
    const currentSort = sortSel ? sortSel.value : "DEFAULT";

    stageEl.innerHTML = `
      <div class="ios27-vessel-head">
        <h3 class="ios27-vessel-title">${escapeHtml(tx("ios27.filter.title"))}</h3>
        <button type="button" class="ios27-vessel-close" data-ios27-close aria-label="${escapeHtml(tx("ios27.close"))}">&times;</button>
      </div>

      <div class="sub-target sub-target--static sub-target--stack">
        <div class="ios27-row-head"><span>${escapeHtml(tx("ios27.sort.label"))}</span></div>
        <div class="ios27-seg-group">
          <button type="button" class="ios27-seg-btn${currentSort === "DEFAULT" ? " is-selected" : ""}" data-ios27-sort="DEFAULT">${escapeHtml(tx("ios27.sort.default"))}</button>
          <button type="button" class="ios27-seg-btn${currentSort === "PRICE_ASC" ? " is-selected" : ""}" data-ios27-sort="PRICE_ASC">${escapeHtml(tx("ios27.sort.asc"))}</button>
          <button type="button" class="ios27-seg-btn${currentSort === "PRICE_DESC" ? " is-selected" : ""}" data-ios27-sort="PRICE_DESC">${escapeHtml(tx("ios27.sort.desc"))}</button>
        </div>
      </div>

      <div>
        <p style="margin:2px 0 6px;font-size:11.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(tx("ios27.brands.label"))}</p>
        <div class="ios27-brands-grid">
          ${MENU_BRANDS.map(
            (b) => `
            <button type="button" class="ios27-brand-chip" data-ios27-brand-slug="${escapeHtml(b.slug)}">
              <img src="${escapeHtml(b.logo)}" alt="" loading="lazy" />
              <span>${escapeHtml(b.label)}</span>
            </button>`,
          ).join("")}
        </div>
      </div>

      <button type="button" class="btn-pill-secondary" data-ios27-all-models="1" style="width:100%;">${escapeHtml(tx("ios27.sort.allModels"))}</button>
    `;

    stageEl.querySelectorAll("[data-ios27-sort]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-ios27-sort") || "DEFAULT";
        if (sortSel) {
          sortSel.value = val;
          sortSel.dispatchEvent(new Event("change", { bubbles: true }));
        }
        showToast(tx("ios27.toast.sortApplied"));
        closeMorphVessel();
      });
    });

    stageEl.querySelectorAll("[data-ios27-brand-slug]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slug = btn.getAttribute("data-ios27-brand-slug");
        closeMorphVessel();
        if (slug) window.location.href = `brand.html?brand=${encodeURIComponent(slug)}`;
      });
    });

    stageEl.querySelector("[data-ios27-all-models]")?.addEventListener("click", () => {
      closeMorphVessel();
      window.WebTTBridge?.navigateView?.("phones");
    });
  }

  function openMorphVessel(mode, triggerEl) {
    if (!active || !vesselEl || !stageEl || !scrimEl) return;
    if (vesselMode === mode) {
      closeMorphVessel();
      return;
    }

    // Close legacy popup from liquid-glass.js if open
    if (typeof window.closeLiquidGlassPopup === "function") {
      window.closeLiquidGlassPopup();
    }

    // Ghost crossfade + blur when switching mid-flight (Full Interruptibility)
    let prevVisual = null;
    if (vesselMode !== null && ghostEl && stageEl.innerHTML.trim()) {
      ghostEl.innerHTML = stageEl.innerHTML;
      ghostEl.classList.add("is-visible");
      window.setTimeout(() => ghostEl?.classList.remove("is-visible"), 220);
      const pr = readRectCenter(vesselEl);
      if (pr) prevVisual = pr;
    }

    vesselMode = mode;
    lastTriggerEl = triggerEl || lastTriggerEl;

    if (mode === "search") renderVesselSearchContent();
    else if (mode === "filter") renderVesselFilterContent();
    else renderVesselMenuContent();

    stageEl.querySelector("[data-ios27-close]")?.addEventListener("click", closeMorphVessel);

    // Highlight .sub-target smoothly with #innerGlassPill
    stageEl.querySelectorAll(".sub-target").forEach((row) => {
      row.addEventListener("pointerdown", () => glideInnerPillTo(row), { passive: true });
    });

    vesselEl.classList.add("is-open", "is-animating");
    vesselEl.setAttribute("aria-hidden", "false");
    scrimEl.classList.add("is-open");
    scrimEl.setAttribute("aria-hidden", "false");
    setScrollLock(true);
    syncDockActiveClasses();

    const nat = readRectCenter(vesselEl);
    const trig = prevVisual || readRectCenter(triggerEl);
    vesselState.natBox = nat;

    if (nat && trig && !mqlReduced.matches && currentMotion !== "reduce") {
      vesselState.x = trig.cx - nat.cx;
      vesselState.y = trig.cy - nat.cy;
      vesselState.sx = clamp(trig.w / nat.w, 0.14, 1.05);
      vesselState.sy = clamp(trig.h / nat.h, 0.14, 1.05);
      vesselState.opacity = 0.2;
      vesselState.vx = 0;
      vesselState.vy = 0;
      vesselState.vsx = 0;
      vesselState.vsy = 0;
    } else {
      vesselState.x = 0;
      vesselState.y = 0;
      vesselState.sx = 1;
      vesselState.sy = 1;
      vesselState.opacity = 1;
    }

    vesselState.tx = 0;
    vesselState.ty = 0;
    vesselState.tsx = 1;
    vesselState.tsy = 1;
    vesselState.to = 1;
    vesselState.mode = "opening";

    vesselEl.style.opacity = vesselState.opacity.toFixed(3);
    vesselEl.style.transform = `translate3d(${vesselState.x.toFixed(2)}px, ${vesselState.y.toFixed(2)}px, 0) scale3d(${vesselState.sx.toFixed(4)}, ${vesselState.sy.toFixed(4)}, 1)`;
    wakeScheduler(vesselTask);
  }

  // ============================================================================
  // 7. CREATE GLIDING BAR (FIXED-TIMESTEP SPRING + SQUASH-AND-STRETCH)
  // ============================================================================
  function createGlidingBar({ barEl, bubbleEl, itemSelector, pad = 3.5, onCommit, isOverlay = false }) {
    if (!barEl || !bubbleEl) return null;

    let metrics = [];
    let barWidth = 0;
    let baseWidth = 0;
    let activeIdx = 0;
    let posX = pad;
    let velX = 0;
    let targetX = pad;
    let lift = 1;
    let velLift = 0;
    let targetLift = 1;
    let isDown = false;
    let pointerId = -1;
    let dragIdx = -1;
    let suppressClickUntil = 0;
    let visible = !isOverlay;

    const getItems = () => Array.from(barEl.querySelectorAll(itemSelector));

    const measure = (snap = false) => {
      const items = getItems();
      if (!items.length) return false;
      barWidth = barEl.clientWidth || barEl.scrollWidth;
      metrics = items.map((el) => {
        const w = el.offsetWidth || 56;
        const left = el.offsetLeft;
        return { el, left, width: w, center: left + w * 0.5 };
      });
      if (!isOverlay) {
        baseWidth = metrics[0].width;
        bubbleEl.style.width = `${baseWidth.toFixed(2)}px`;
        const m = metrics[clamp(activeIdx, 0, metrics.length - 1)];
        if (m && !isDown) {
          targetX = m.center - baseWidth * 0.5;
          if (snap) {
            posX = targetX;
            velX = 0;
            lift = 1;
            bubbleEl.style.transform = `translate3d(${posX.toFixed(2)}px, 0, 0) scale3d(1, 1, 1)`;
          }
        }
      }
      return true;
    };

    const resolveAt = (clientX) => {
      if (!metrics.length) measure(true);
      const r = barEl.getBoundingClientRect();
      const localX = clientX - r.left + barEl.scrollLeft;
      let best = 0;
      let bestDist = Infinity;
      for (let i = 0; i < metrics.length; i += 1) {
        const d = Math.abs(localX - metrics[i].center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      }
      return { index: best, localX };
    };

    const task = {
      step(dt) {
        const p = getActiveSpring();
        velX += ((targetX - posX) * p.stiffness - velX * p.damping) * dt;
        posX += velX * dt;
        velLift += ((targetLift - lift) * p.stiffness - velLift * p.damping) * dt;
        lift += velLift * dt;
      },
      render() {
        const p = getActiveSpring();
        const speedNorm = clamp(Math.abs(velX) / 1350, 0, 1);
        const stretch = speedNorm * 0.24 * p.jelly;
        const sx = (1 + stretch) * lift;
        const sy = (1 - stretch * 0.42) * lift;
        bubbleEl.style.transform = `translate3d(${posX.toFixed(2)}px, 0, 0) scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;
        if (isOverlay) {
          bubbleEl.style.opacity = visible ? "1" : "0";
        }
        const done =
          !isDown &&
          Math.abs(targetX - posX) < 0.08 &&
          Math.abs(velX) < 0.4 &&
          Math.abs(targetLift - lift) < 0.002;
        if (done) {
          posX = targetX;
          velX = 0;
          lift = 1;
          bubbleEl.style.transform = `translate3d(${posX.toFixed(2)}px, 0, 0) scale3d(1, 1, 1)`;
          if (isOverlay && !isDown) {
            visible = false;
            bubbleEl.style.opacity = "0";
          }
          return true;
        }
        return false;
      },
    };

    const setActive = (idx, snap = false) => {
      activeIdx = clamp(idx, 0, Math.max(0, metrics.length - 1));
      if (!metrics.length && !measure(true)) return;
      const m = metrics[activeIdx];
      if (!m) return;
      if (isOverlay) {
        baseWidth = m.width;
        bubbleEl.style.width = `${baseWidth.toFixed(2)}px`;
        targetX = m.left;
      } else {
        targetX = m.center - baseWidth * 0.5;
      }
      targetLift = 1;
      if (snap || mqlReduced.matches || currentMotion === "reduce") {
        posX = targetX;
        velX = 0;
        lift = 1;
        bubbleEl.style.transform = `translate3d(${posX.toFixed(2)}px, 0, 0) scale3d(1, 1, 1)`;
      } else {
        wakeScheduler(task);
      }
    };

    const localCleanup = [];
    const bind = (type, fn, opts) => {
      barEl.addEventListener(type, fn, opts);
      localCleanup.push(() => barEl.removeEventListener(type, fn, opts));
    };

    if (!isOverlay) {
      // Bottom Capsule Nav: capture phase để tránh xung đột với liquid-glass.js trên mobile
      measure(true);

      bind(
        "pointerdown",
        (e) => {
          if (!active) return;
          e.stopImmediatePropagation();
          measure(false);
          isDown = true;
          pointerId = e.pointerId;
          try {
            barEl.setPointerCapture(e.pointerId);
          } catch (_) {}
          const { index, localX } = resolveAt(e.clientX);
          dragIdx = index;
          const m = metrics[index];
          const blended = (m ? m.center : localX) * 0.45 + localX * 0.55;
          const maxX = Math.max(pad, barWidth - pad - baseWidth);
          targetX = clamp(blended - baseWidth * 0.5, pad - 4, maxX + 4);
          targetLift = 1.07;
          wakeScheduler(task);
        },
        { capture: true },
      );

      bind(
        "pointermove",
        (e) => {
          if (!active || !isDown || e.pointerId !== pointerId) return;
          e.stopImmediatePropagation();
          const { index, localX } = resolveAt(e.clientX);
          dragIdx = index;
          const m = metrics[index];
          const blended = (m ? m.center : localX) * 0.4 + localX * 0.6;
          const maxX = Math.max(pad, barWidth - pad - baseWidth);
          targetX = clamp(blended - baseWidth * 0.5, pad - 6, maxX + 6);
          targetLift = 1.07;
          wakeScheduler(task);
        },
        { capture: true },
      );

      const finish = (e, commit) => {
        if (!active || !isDown || e.pointerId !== pointerId) return;
        e.stopImmediatePropagation();
        try {
          if (barEl.hasPointerCapture?.(e.pointerId)) {
            barEl.releasePointerCapture(e.pointerId);
          }
        } catch (_) {}
        const chosen = dragIdx >= 0 ? dragIdx : resolveAt(e.clientX).index;
        isDown = false;
        pointerId = -1;
        dragIdx = -1;
        targetLift = 1;
        if (commit) {
          suppressClickUntil = performance.now() + 420;
          if (typeof onCommit === "function") onCommit(chosen, metrics[chosen]?.el || null);
        } else {
          setActive(activeIdx, false);
        }
        wakeScheduler(task);
      };

      bind("pointerup", (e) => finish(e, true), { capture: true });
      bind("pointercancel", (e) => finish(e, false), { capture: true });
      bind(
        "click",
        (e) => {
          if (!active) return;
          const item = e.target instanceof Element ? e.target.closest(itemSelector) : null;
          if (!item) return;
          e.stopImmediatePropagation();
          if (e.detail === 0) {
            const idx = getItems().indexOf(item);
            if (idx >= 0 && typeof onCommit === "function") onCommit(idx, item);
            return;
          }
          if (performance.now() < suppressClickUntil) {
            e.preventDefault();
          }
        },
        { capture: true },
      );
    } else {
      // Brand bar overlay glide pill (không chặn click/scroll ngang mặc định)
      measure(true);
      bind(
        "touchmove",
        (e) => {
          if (!active || !e.touches.length) return;
          if (!barEl.querySelector(".is-scrub-hover")) return;
          const { index } = resolveAt(e.touches[0].clientX);
          const m = metrics[index];
          if (!m) return;
          visible = true;
          isDown = true;
          baseWidth = m.width;
          bubbleEl.style.width = `${baseWidth.toFixed(2)}px`;
          targetX = m.left;
          targetLift = 1.05;
          wakeScheduler(task);
        },
        { passive: true },
      );
      const endBrand = () => {
        isDown = false;
        targetLift = 1;
        wakeScheduler(task);
      };
      bind("touchend", endBrand, { passive: true });
      bind("touchcancel", endBrand, { passive: true });
    }

    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => measure(false)) : null;
    if (ro) ro.observe(barEl);

    return {
      measure,
      setActive,
      destroy() {
        ro?.disconnect();
        localCleanup.forEach((fn) => fn());
        if (isOverlay && bubbleEl.parentNode) bubbleEl.remove();
        else bubbleEl.style.transform = "";
      },
    };
  }

  function syncDockActiveClasses() {
    const dockBar = document.getElementById("lg27DockBar");
    if (!dockBar) return;
    const tabs = Array.from(dockBar.querySelectorAll(".lg27-tab"));
    let idx = TAB_KEYS.indexOf(currentRouteTab);
    if (vesselMode === "search") idx = 3;
    else if (vesselMode === "menu") idx = 4;
    if (idx < 0) idx = 0;

    tabs.forEach((btn, i) => {
      const activeTab = i === idx;
      btn.classList.toggle("is-active", activeTab);
      if (i < 3) {
        if (activeTab) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      } else {
        btn.setAttribute("aria-expanded", activeTab && vesselMode !== null ? "true" : "false");
      }
    });
    dockBarCleanup?.setActive(idx, false);
  }

  // ============================================================================
  // 8. FILTER TRIGGER BUTTON (MOBILE ONLY, INSIDE .sort-toolbar-row)
  // ============================================================================
  function syncFilterTriggerText() {
    if (!filterTriggerBtn) return;
    const span = filterTriggerBtn.querySelector("span");
    if (span) span.textContent = tx("ios27.filter.button");
  }

  function mountFilterTrigger() {
    if (filterTriggerBtn && filterTriggerBtn.isConnected) return;
    const row = document.querySelector(".sort-toolbar-row");
    if (!row) return;
    filterTriggerBtn = document.createElement("button");
    filterTriggerBtn.type = "button";
    filterTriggerBtn.className = "ios27-filter-trigger";
    filterTriggerBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span>${escapeHtml(tx("ios27.filter.button"))}</span>`;
    filterTriggerBtn.addEventListener("click", () => {
      openMorphVessel("filter", filterTriggerBtn);
    });
    row.insertBefore(filterTriggerBtn, row.firstChild);
  }

  // ============================================================================
  // 9. SPRING TAP FEEDBACK ON PRODUCT CARDS (GIỮ NGUYÊN MODAL TGDĐ 6 NHÓM)
  // ============================================================================
  function attachCardSpringFeedback() {
    const pressEl = (target, scaleDown) => {
      if (!target || mqlReduced.matches || currentMotion === "reduce") return;
      target.style.transition = "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)";
      target.style.transform = scaleDown ? "scale3d(0.965, 0.965, 1)" : "";
    };
    on(
      document,
      "pointerdown",
      (e) => {
        if (!active || e.pointerType === "mouse") return;
        const card =
          e.target instanceof Element
            ? e.target.closest("#product-grid article.product-card, .hub-quick-card, #hub-hero-detail-btn")
            : null;
        if (card) pressEl(card, true);
      },
      { passive: true },
    );
    const releaseAll = () => {
      document
        .querySelectorAll("#product-grid article.product-card, .hub-quick-card, #hub-hero-detail-btn")
        .forEach((el) => {
          if (el.style.transform) pressEl(el, false);
        });
    };
    on(document, "pointerup", releaseAll, { passive: true });
    on(document, "pointercancel", releaseAll, { passive: true });
  }

  // ============================================================================
  // 10. COOKIE MODAL MORPH ENHANCEMENT (KHÔNG ĐỔI LOGIC CHỈ MỞ Ở index.html)
  // ============================================================================
  function bindCookieMorph() {
    const cookieModal = document.getElementById("webtt-cookie-modal");
    if (!cookieModal) return;
    cookieObserver = new MutationObserver(() => {
      if (!active) return;
      if (cookieModal.classList.contains("is-open")) {
        const panel = cookieModal.querySelector(".tw-cookie-panel");
        if (panel && !mqlReduced.matches && currentMotion !== "reduce") {
          panel.style.transform = "translate3d(0, 12px, 0) scale3d(0.96, 0.96, 1)";
          panel.style.transition = "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)";
          window.requestAnimationFrame(() => {
            panel.style.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)";
          });
        }
      }
    });
    cookieObserver.observe(cookieModal, { attributes: true, attributeFilter: ["class"] });
  }

  // ============================================================================
  // 11. MOUNT / TEARDOWN STRICTLY GUARDED BY (max-width: 767px)
  // ============================================================================
  function mountDom() {
    // 1. Ambient pastel orbs (dưới tuyết rơi & cây thông Noel)
    ambientEl = document.createElement("div");
    ambientEl.id = "ios27AmbientLayer";
    ambientEl.className = "ambient-layer";
    ambientEl.setAttribute("aria-hidden", "true");
    ambientEl.innerHTML =
      '<div class="ambient-orb ambient-orb--sky"></div>' +
      '<div class="ambient-orb ambient-orb--rose"></div>' +
      '<div class="ambient-orb ambient-orb--lavender"></div>';
    document.body.insertBefore(ambientEl, document.body.firstChild);

    // 2. Morph scrim + vessel
    scrimEl = document.createElement("div");
    scrimEl.id = "morphScrim";
    scrimEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(scrimEl);

    vesselEl = document.createElement("div");
    vesselEl.id = "morphVessel";
    vesselEl.className = "liquid-glass";
    vesselEl.setAttribute("role", "dialog");
    vesselEl.setAttribute("aria-modal", "true");
    vesselEl.setAttribute("aria-hidden", "true");
    vesselEl.innerHTML =
      '<div id="vesselGhost" aria-hidden="true"></div>' +
      '<div id="innerGlassPill" aria-hidden="true"></div>' +
      '<div id="vesselStage"></div>';
    document.body.appendChild(vesselEl);

    ghostEl = vesselEl.querySelector("#vesselGhost");
    stageEl = vesselEl.querySelector("#vesselStage");
    innerPillEl = vesselEl.querySelector("#innerGlassPill");

    // 3. Toast host
    toastHostEl = document.createElement("div");
    toastHostEl.id = "ios27ToastHost";
    toastHostEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastHostEl);
  }

  function setupMobile() {
    if (active) return;
    active = true;

    currentMotion = readPresetName();
    currentAccent = readAccent();
    currentClarity = readClarity();
    applyVisualTokens();

    mountDom();
    markLiquidGlassSurfaces();
    mountFilterTrigger();

    // Pointer rim + bloom
    on(
      document,
      "pointerdown",
      (e) => {
        if (!active) return;
        const g = e.target instanceof Element ? e.target.closest(".liquid-glass") : null;
        if (g) {
          activeBloomEl = g;
          updateGlassPointer(g, e.clientX, e.clientY, 0.9);
        }
      },
      { passive: true },
    );
    on(
      document,
      "pointermove",
      (e) => {
        if (!active || !activeBloomEl) return;
        updateGlassPointer(activeBloomEl, e.clientX, e.clientY, 0.85);
      },
      { passive: true },
    );
    on(document, "pointerup", releaseGlassBloom, { passive: true });
    on(document, "pointercancel", releaseGlassBloom, { passive: true });

    on(scrimEl, "click", closeMorphVessel);
    on(document, "keydown", (e) => {
      if (e.key === "Escape" && vesselMode !== null) {
        e.preventDefault();
        closeMorphVessel();
      }
    });

    on(document, "visibilitychange", () => {
      if (document.hidden) stopScheduler();
    });

    // Gliding bar cho bottom capsule nav (5 mục)
    const dockBar = document.getElementById("lg27DockBar");
    const dockBubble = document.getElementById("lg27DockBubble");
    if (dockBar && dockBubble) {
      dockBarCleanup = createGlidingBar({
        barEl: dockBar,
        bubbleEl: dockBubble,
        itemSelector: ".lg27-tab",
        pad: 3.5,
        onCommit(idx, tabEl) {
          const key = TAB_KEYS[idx];
          if (!key) return;
          if (key === "search" || key === "menu") {
            openMorphVessel(key, tabEl);
            return;
          }
          if (vesselMode !== null) closeMorphVessel();
          currentRouteTab = key;
          syncDockActiveClasses();
          window.WebTTBridge?.navigateView?.(key);
        },
      });
    }

    // Gliding pill cho thanh chọn hãng mobile
    const brandBar = document.getElementById("brand-filters");
    if (brandBar) {
      const glidePill = document.createElement("div");
      glidePill.className = "ios27-brand-glide-pill";
      glidePill.setAttribute("aria-hidden", "true");
      brandBar.appendChild(glidePill);
      brandBarCleanup = createGlidingBar({
        barEl: brandBar,
        bubbleEl: glidePill,
        itemSelector: ".brand-btn",
        isOverlay: true,
      });
    }

    // Hook đồng bộ với js/app.js
    originalSetActiveView = window.setLiquidNavActiveView;
    originalSetActive = window.setLiquidNavActive;
    originalOnLangChange = window.onLiquidGlassLangChange;

    window.setLiquidNavActiveView = function (viewName, opts) {
      currentRouteTab = viewName === "phones" ? "phones" : viewName === "news" ? "news" : "home";
      syncDockActiveClasses();
      if (typeof originalSetActiveView === "function") {
        originalSetActiveView(viewName, opts);
      }
    };
    window.setLiquidNavActive = function (idx, opts) {
      const key = TAB_KEYS[clamp(Number(idx) || 0, 0, 4)] || "home";
      if (key === "home" || key === "phones" || key === "news") {
        currentRouteTab = key;
        syncDockActiveClasses();
      }
      if (typeof originalSetActive === "function") originalSetActive(idx, opts);
    };
    window.onLiquidGlassLangChange = function (lang) {
      syncFilterTriggerText();
      if (vesselMode === "menu") renderVesselMenuContent();
      else if (vesselMode === "filter") renderVesselFilterContent();
      else if (vesselMode === "search") renderVesselSearchContent();
      dockBarCleanup?.measure(false);
      if (typeof originalOnLangChange === "function") originalOnLangChange(lang);
    };

    // Theo dõi DOM re-render (renderProducts / renderFeatured2026Hub / renderBrandButtons)
    const grid = document.getElementById("product-grid");
    const heroStage = document.getElementById("hub-hero-stage");
    domObserver = new MutationObserver(() => {
      if (!active) return;
      markLiquidGlassSurfaces();
      brandBarCleanup?.measure(false);
    });
    if (grid) domObserver.observe(grid, { childList: true });
    if (heroStage) domObserver.observe(heroStage, { childList: true });

    langObserver = new MutationObserver(() => {
      if (!active) return;
      syncFilterTriggerText();
    });
    langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    bindCookieMorph();
    attachCardSpringFeedback();
    syncDockActiveClasses();
  }

  function teardownMobile() {
    if (!active) return;
    active = false;
    stopScheduler();
    springTasks.clear();
    vesselMode = null;
    lastTriggerEl = null;

    setScrollLock(false);

    listeners.forEach((off) => off());
    listeners = [];

    dockBarCleanup?.destroy();
    dockBarCleanup = null;
    brandBarCleanup?.destroy();
    brandBarCleanup = null;

    domObserver?.disconnect();
    domObserver = null;
    cookieObserver?.disconnect();
    cookieObserver = null;
    langObserver?.disconnect();
    langObserver = null;

    if (originalSetActiveView) window.setLiquidNavActiveView = originalSetActiveView;
    if (originalSetActive) window.setLiquidNavActive = originalSetActive;
    if (originalOnLangChange) window.onLiquidGlassLangChange = originalOnLangChange;

    clearLiquidGlassSurfaces();

    ambientEl?.remove();
    ambientEl = null;
    scrimEl?.remove();
    scrimEl = null;
    vesselEl?.remove();
    vesselEl = null;
    ghostEl = null;
    stageEl = null;
    innerPillEl = null;
    toastHostEl?.remove();
    toastHostEl = null;
    filterTriggerBtn?.remove();
    filterTriggerBtn = null;

    // Gỡ thuộc tính style riêng mobile khỏi <html> để desktop nguyên bản 100%
    const root = document.documentElement;
    root.removeAttribute("data-ios27-accent");
    root.removeAttribute("data-ios27-motion");
    root.removeAttribute("data-ios27-reduced");
    root.style.removeProperty("--clarity");

    if (typeof window.setLiquidNavActiveView === "function") {
      window.setLiquidNavActiveView(currentRouteTab, { immediate: true });
    }
  }

  function syncViewport() {
    const isMobileNow = mqlMobile ? mqlMobile.matches : window.innerWidth <= 767;
    if (isMobileNow) setupMobile();
    else teardownMobile();
  }

  // Expose tiny debug/API hook (không ảnh hưởng desktop)
  window.WebTTiOS27 = {
    isActive: () => active,
    showToast,
    openVessel: (mode, el) => openMorphVessel(mode, el),
    closeVessel: () => closeMorphVessel(),
    getI18n: () => IOS27_I18N,
  };

  function boot() {
    syncViewport();
    if (mqlMobile) {
      if (mqlMobile.addEventListener) mqlMobile.addEventListener("change", syncViewport);
      else if (mqlMobile.addListener) mqlMobile.addListener(syncViewport);
    }
    if (mqlReduced && typeof mqlReduced.addEventListener === "function") {
      mqlReduced.addEventListener("change", () => {
        if (!active) return;
        applyVisualTokens();
      });
    }
    window.addEventListener("resize", syncViewport, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
