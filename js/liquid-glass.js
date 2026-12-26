// ============================================================================
// APPLE iOS 27 CLEAR LIQUID GLASS DOCK & FLIP POPUP MORPHING (VANILLA JS)
// 100% GPU (translate3d / scale3d / opacity) • 2.5ms Fixed-Timestep • Auto-Sleep
// ============================================================================

(() => {
  "use strict";

  /* 1. Hiệu ứng ánh sáng lướt nhẹ trên các bề mặt .lg-glass (Desktop Hover) */
  let surfaceRaf = 0;
  let surfacePointerX = 0;
  let surfacePointerY = 0;
  let pointedGlass = null;
  let pendingGlass = null;

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      const target = event.target;
      const glass =
        target instanceof Element ? target.closest(".lg-glass") : null;

      if (pointedGlass && pointedGlass !== glass) {
        pointedGlass.classList.remove("is-pointed");
        pointedGlass = null;
      }
      if (!glass) {
        pendingGlass = null;
        return;
      }

      const bounds = glass.getBoundingClientRect();
      surfacePointerX = event.clientX - bounds.left;
      surfacePointerY = event.clientY - bounds.top;
      pendingGlass = glass;

      if (surfaceRaf) return;
      surfaceRaf = window.requestAnimationFrame(() => {
        const g = pendingGlass;
        if (g && g.isConnected) {
          g.style.setProperty("--lg-pointer-x", `${surfacePointerX.toFixed(1)}px`);
          g.style.setProperty("--lg-pointer-y", `${surfacePointerY.toFixed(1)}px`);
          g.classList.add("is-pointed");
          pointedGlass = g;
        }
        surfaceRaf = 0;
      });
    },
    { passive: true },
  );

  document.addEventListener(
    "pointerout",
    (event) => {
      if (!pointedGlass) return;
      const nextTarget = event.relatedTarget;
      if (nextTarget instanceof Node && pointedGlass.contains(nextTarget)) return;
      pendingGlass = null;
      pointedGlass.classList.remove("is-pointed");
      pointedGlass = null;
    },
    { passive: true },
  );

  /* ==========================================================================
     2. HẰNG SỐ VẬT LÝ LÒ XO CHUẨN iOS 27 (2.5ms FIXED-TIMESTEP SUB-STEPPING)
     ========================================================================== */
  const FIXED_DT = 0.0025;
  const MAX_FRAME_DT = 0.032;

  const DOCK_STIFFNESS = 340;
  const DOCK_DAMPING = 23;
  const LIFT_STIFFNESS = 380;
  const LIFT_DAMPING = 26;
  const DOCK_PAD = 3.5;

  const POPUP_OPEN_STIFFNESS = 370;
  const POPUP_OPEN_DAMPING = 24;
  const POPUP_CLOSE_STIFFNESS = 440;
  const POPUP_CLOSE_DAMPING = 30;

  const QUICK_CHIPS_BY_LANG = {
    vi: [
      "iPhone 18 Pro Max",
      "Galaxy S26 Ultra",
      "Xiaomi 18 Pro",
      "Pixel 11 Pro",
      "OnePlus 16",
      "ROG Phone 9 Pro",
    ],
    en: [
      "iPhone 18 Pro Max",
      "Galaxy S26 Ultra",
      "Xiaomi 18 Pro",
      "Pixel 11 Pro",
      "OnePlus 16",
      "ROG Phone 9 Pro",
    ],
    zh: [
      "iPhone 18 Pro Max",
      "Galaxy S26 Ultra",
      "Xiaomi 18 Pro",
      "Pixel 11 Pro",
      "OnePlus 16",
      "ROG Phone 9 Pro",
    ],
  };

  const MENU_BRANDS = [
    { brand: "Apple", slug: "apple", label: "iPhone", logo: "assets/brands/apple-iphone.png" },
    { brand: "Samsung", slug: "samsung", label: "Samsung", logo: "assets/brands/samsung.png" },
    { brand: "Xiaomi", slug: "xiaomi", label: "Xiaomi", logo: "assets/brands/xiaomi.png" },
    { brand: "OPPO", slug: "oppo", label: "OPPO", logo: "assets/brands/oppo.png" },
    { brand: "vivo", slug: "vivo", label: "vivo", logo: "assets/brands/vivo.png" },
    { brand: "Realme", slug: "realme", label: "Realme", logo: "assets/brands/realme.jpg" },
    { brand: "Honor", slug: "honor", label: "Honor", logo: "assets/brands/honor.png" },
    { brand: "OnePlus", slug: "oneplus", label: "OnePlus", logo: "assets/brands/one-plus.jpg" },
    { brand: "Google", slug: "google", label: "Pixel", logo: "assets/brands/google-pixel.webp" },
    { brand: "ROG Phone", slug: "rog-phone", label: "ROG Phone", logo: "assets/brands/rogphone.jpg" },
    { brand: "Motorola", slug: "motorola", label: "Motorola", logo: "assets/brands/motorola.png" },
    { brand: "Sony", slug: "sony", label: "Sony", logo: "assets/brands/sony.webp" },
    { brand: "REDMAGIC", slug: "redmagic", label: "REDMAGIC", logo: "assets/brands/redmagic.webp" },
    { brand: "Huawei", slug: "huawei", label: "Huawei", logo: "assets/brands/huawei.png" },
  ];

  const TAB_KEYS = ["home", "phones", "news", "search", "menu"];

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Tham chiếu phần tử DOM */
  let initialized = false;
  let rootEl = null;
  let scrimEl = null;
  let dockBarEl = null;
  let bubbleEl = null;
  let tabEls = [];

  let popupPosEl = null;
  let popupCardEl = null;
  let searchViewEl = null;
  let menuViewEl = null;
  let searchFormEl = null;
  let searchInputEl = null;
  let searchClearEl = null;
  let quickSectionEl = null;
  let searchChipsEl = null;
  let searchResultsEl = null;

  let menuListEl = null;
  let menuRowBubbleEl = null;
  let menuRowEls = [];
  let menuLoginBtn = null;
  let themeSwitchBtn = null;
  let langPillBtns = [];
  let menuBrandsEl = null;

  /* Trạng thái điều hướng & Popup */
  let currentRouteTab = "home"; // 'home' | 'phones' | 'news'
  let openPopup = null; // 'search' | 'menu' | null
  let renderedPopup = null; // 'search' | 'menu' | null
  let magnetIndex = -1;

  /* Trạng thái vật lý thanh đáy */
  const dockState = {
    metrics: [],
    barWidth: 0,
    baseBubbleWidth: 0,
    measured: false,
    posX: DOCK_PAD,
    velX: 0,
    targetX: DOCK_PAD,
    lift: 1,
    velLift: 0,
    targetLift: 1,
    isPointerDown: false,
    isHoveringMouse: false,
    pointerId: -1,
    dragIndex: -1,
    suppressClickUntil: 0,
    pendingResize: false,
    rafId: 0,
    lastTime: 0,
    accumulator: 0,
  };

  /* Trạng thái vật lý FLIP Popup Morphing */
  const popupState = {
    active: false,
    mode: "idle", // 'idle' | 'opening' | 'closing'
    currentKey: null,
    naturalBox: null,
    x: 0,
    y: 0,
    sx: 0.2,
    sy: 0.2,
    opacity: 0,
    vx: 0,
    vy: 0,
    vsx: 0,
    vsy: 0,
    tx: 0,
    ty: 0,
    tsx: 1,
    tsy: 1,
    rafId: 0,
    lastTime: 0,
    accumulator: 0,
  };

  function getActiveDockIndex() {
    if (openPopup === "search") return 3;
    if (openPopup === "menu") return 4;
    const idx = TAB_KEYS.indexOf(currentRouteTab);
    return idx >= 0 ? idx : 0;
  }

  function syncTabVisualClasses() {
    const activeIdx = getActiveDockIndex();
    tabEls.forEach((btn, idx) => {
      const key = TAB_KEYS[idx];
      const isPopupTab = key === "search" || key === "menu";
      const isActive = idx === activeIdx;
      const isMagnet = idx === magnetIndex;

      btn.classList.toggle("is-active", isActive);
      btn.classList.toggle("is-magnet", isMagnet);

      if (!isPopupTab) {
        if (isActive) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      } else {
        btn.setAttribute(
          "aria-expanded",
          openPopup === key ? "true" : "false",
        );
      }
    });
  }

  /* ==========================================================================
     3. ĐO ĐẠC RESIZEOBSERVER & ĐỘNG CƠ LÒ XO THANH ĐÁY (AUTO-SLEEP)
     ========================================================================== */
  function measureDockTabs(snapImmediate = false) {
    if (!dockBarEl || !bubbleEl || tabEls.length === 0) return false;
    const barWidth = dockBarEl.clientWidth;
    if (barWidth <= 0) return false;

    const metrics = tabEls.map((btn, idx) => {
      const w = btn.offsetWidth || (barWidth - DOCK_PAD * 2) / tabEls.length;
      const left =
        btn.offsetWidth > 0 ? btn.offsetLeft : DOCK_PAD + idx * w;
      return {
        left,
        width: w,
        center: left + w * 0.5,
      };
    });

    const baseW = metrics[0]?.width || (barWidth - DOCK_PAD * 2) / 5;
    dockState.barWidth = barWidth;
    dockState.metrics = metrics;

    if (Math.abs(dockState.baseBubbleWidth - baseW) > 0.05) {
      dockState.baseBubbleWidth = baseW;
      bubbleEl.style.width = `${baseW.toFixed(2)}px`;
    }

    const activeMetric = metrics[getActiveDockIndex()] || metrics[0];
    if (activeMetric && !dockState.isPointerDown && !dockState.isHoveringMouse) {
      dockState.targetX = activeMetric.center - baseW * 0.5;
      if (!dockState.measured || snapImmediate || reducedMotionQuery.matches) {
        dockState.posX = dockState.targetX;
        dockState.velX = 0;
        dockState.lift = 1;
        dockState.velLift = 0;
        dockState.measured = true;
        bubbleEl.style.transform = `translate3d(${dockState.posX.toFixed(3)}px, 0, 0) scale3d(1, 1, 1)`;
      }
    }

    dockState.measured = true;
    return true;
  }

  function stopDockLoop() {
    if (dockState.rafId !== 0) {
      window.cancelAnimationFrame(dockState.rafId);
      dockState.rafId = 0;
    }
    dockState.lastTime = 0;
    dockState.accumulator = 0;
  }

  function tickDockSpring(now) {
    dockState.rafId = 0;
    if (document.hidden || !dockBarEl || !bubbleEl) {
      stopDockLoop();
      return;
    }

    if (!dockState.measured && !measureDockTabs(true)) {
      stopDockLoop();
      return;
    }

    if (reducedMotionQuery.matches) {
      dockState.posX = dockState.targetX;
      dockState.velX = 0;
      dockState.lift = 1;
      dockState.velLift = 0;
      bubbleEl.style.transform = `translate3d(${dockState.posX.toFixed(3)}px, 0, 0) scale3d(1, 1, 1)`;
      stopDockLoop();
      return;
    }

    const rawDt =
      dockState.lastTime > 0 ? (now - dockState.lastTime) / 1000 : 1 / 60;
    dockState.lastTime = now;
    dockState.accumulator += clamp(rawDt, 0.001, MAX_FRAME_DT);

    while (dockState.accumulator >= FIXED_DT) {
      const accX =
        (dockState.targetX - dockState.posX) * DOCK_STIFFNESS -
        dockState.velX * DOCK_DAMPING;
      dockState.velX += accX * FIXED_DT;
      dockState.posX += dockState.velX * FIXED_DT;

      const accLift =
        (dockState.targetLift - dockState.lift) * LIFT_STIFFNESS -
        dockState.velLift * LIFT_DAMPING;
      dockState.velLift += accLift * FIXED_DT;
      dockState.lift += dockState.velLift * FIXED_DT;

      dockState.accumulator -= FIXED_DT;
    }

    const minX = DOCK_PAD;
    const maxX = Math.max(
      DOCK_PAD,
      dockState.barWidth - DOCK_PAD - dockState.baseBubbleWidth,
    );

    /* Co giãn chất lỏng theo vận tốc (tối đa +22% scaleX) + ép đàn hồi ở 2 mép */
    const speedNorm = clamp(Math.abs(dockState.velX) / 1420, 0, 1);
    const velocityStretch = speedNorm * 0.22;

    let edgeSquish = 0;
    if (dockState.posX < minX) {
      edgeSquish = Math.min((minX - dockState.posX) / 40, 0.12);
    } else if (dockState.posX > maxX) {
      edgeSquish = Math.min((dockState.posX - maxX) / 40, 0.12);
    }

    const sx = (1 + velocityStretch - edgeSquish) * dockState.lift;
    const sy = (1 - velocityStretch * 0.44 + edgeSquish * 0.5) * dockState.lift;

    bubbleEl.style.transform = `translate3d(${dockState.posX.toFixed(3)}px, 0, 0) scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;

    const settled =
      !dockState.isPointerDown &&
      !dockState.isHoveringMouse &&
      Math.abs(dockState.targetX - dockState.posX) < 0.07 &&
      Math.abs(dockState.velX) < 0.4 &&
      Math.abs(dockState.targetLift - dockState.lift) < 0.0012 &&
      Math.abs(dockState.velLift) < 0.01;

    if (settled) {
      dockState.posX = dockState.targetX;
      dockState.velX = 0;
      dockState.lift = 1;
      dockState.velLift = 0;
      bubbleEl.style.transform = `translate3d(${dockState.posX.toFixed(3)}px, 0, 0) scale3d(1, 1, 1)`;
      stopDockLoop();
      return;
    }

    dockState.rafId = window.requestAnimationFrame(tickDockSpring);
  }

  function wakeDockSpring() {
    if (document.hidden || !dockBarEl || !bubbleEl) return;
    if (!dockState.measured && !measureDockTabs(true)) return;
    if (dockState.rafId === 0) {
      dockState.lastTime = 0;
      dockState.rafId = window.requestAnimationFrame(tickDockSpring);
    }
  }

  function syncDockToActiveTab(immediate = false) {
    syncTabVisualClasses();
    if (!dockState.measured) measureDockTabs(true);
    const activeMetric = dockState.metrics[getActiveDockIndex()];
    if (!activeMetric) return;

    if (!dockState.isPointerDown) {
      if (!dockState.isHoveringMouse) {
        dockState.targetX =
          activeMetric.center - dockState.baseBubbleWidth * 0.5;
        dockState.targetLift = 1;
      }
      if (immediate || reducedMotionQuery.matches) {
        dockState.posX = dockState.targetX;
        dockState.velX = 0;
        dockState.lift = 1;
        if (bubbleEl) {
          bubbleEl.style.transform = `translate3d(${dockState.posX.toFixed(3)}px, 0, 0) scale3d(1, 1, 1)`;
        }
      } else {
        wakeDockSpring();
      }
    }
  }

  function resolveNearestTab(clientX) {
    if (!dockBarEl || dockState.metrics.length === 0) {
      return { index: 0, localX: DOCK_PAD };
    }
    const rect = dockBarEl.getBoundingClientRect();
    const localX = clamp(clientX - rect.left, 0, rect.width);
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < dockState.metrics.length; i += 1) {
      const dist = Math.abs(localX - dockState.metrics[i].center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return { index: bestIdx, localX };
  }

  /* ==========================================================================
     4. ĐỘNG CƠ POPUP FLIP MORPHING (OPEN 370/24, CLOSE 440/30, INTERRUPTIBLE)
     ========================================================================== */
  function readPopupNaturalBox() {
    if (!popupPosEl) return null;
    const r = popupPosEl.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return null;
    return {
      cx: r.left + r.width * 0.5,
      cy: r.top + r.height * 0.5,
      width: r.width,
      height: r.height,
    };
  }

  function readPopupTriggerBox(popupKey) {
    const idx = popupKey === "search" ? 3 : 4;
    const btn = tabEls[idx];
    if (!btn) return null;
    const r = btn.getBoundingClientRect();
    return {
      cx: r.left + r.width * 0.5,
      cy: r.top + r.height * 0.5,
      width: Math.max(r.width, 44),
      height: Math.max(r.height, 44),
    };
  }

  function stopPopupLoop() {
    if (popupState.rafId !== 0) {
      window.cancelAnimationFrame(popupState.rafId);
      popupState.rafId = 0;
    }
    popupState.lastTime = 0;
    popupState.accumulator = 0;
  }

  function finishPopupClosedDom() {
    popupState.mode = "idle";
    popupState.active = false;
    popupState.currentKey = null;
    popupState.naturalBox = null;
    renderedPopup = null;

    if (popupPosEl) {
      popupPosEl.classList.add("is-hidden");
    popupPosEl.classList.remove("is-search-open", "is-menu-open");
    popupCardEl?.classList.remove("is-search-mode", "is-menu-mode");
    if (rootEl) delete rootEl.dataset.lgPopup;
    delete document.documentElement.dataset.lgSearchOpen;
      popupPosEl.setAttribute("aria-hidden", "true");
    }
    if (popupCardEl) {
      popupCardEl.classList.remove("is-closing");
      popupCardEl.style.opacity = "0";
      popupCardEl.style.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)";
    }
    searchViewEl?.classList.add("is-hidden");
    menuViewEl?.classList.add("is-hidden");
    hideMenuRowBubble();
  }

  function tickPopupSpring(now) {
    popupState.rafId = 0;
    if (!popupCardEl || !popupPosEl) {
      stopPopupLoop();
      return;
    }

    if (reducedMotionQuery.matches) {
      if (popupState.mode === "closing") {
        finishPopupClosedDom();
      } else {
        popupState.x = 0;
        popupState.y = 0;
        popupState.sx = 1;
        popupState.sy = 1;
        popupState.opacity = 1;
        popupCardEl.style.opacity = "1";
        popupCardEl.style.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)";
      }
      stopPopupLoop();
      return;
    }

    const rawDt =
      popupState.lastTime > 0 ? (now - popupState.lastTime) / 1000 : 1 / 60;
    popupState.lastTime = now;
    popupState.accumulator += clamp(rawDt, 0.001, MAX_FRAME_DT);

    const stiffness =
      popupState.mode === "closing"
        ? POPUP_CLOSE_STIFFNESS
        : POPUP_OPEN_STIFFNESS;
    const damping =
      popupState.mode === "closing"
        ? POPUP_CLOSE_DAMPING
        : POPUP_OPEN_DAMPING;

    while (popupState.accumulator >= FIXED_DT) {
      popupState.vx +=
        ((popupState.tx - popupState.x) * stiffness -
          popupState.vx * damping) *
        FIXED_DT;
      popupState.x += popupState.vx * FIXED_DT;

      popupState.vy +=
        ((popupState.ty - popupState.y) * stiffness -
          popupState.vy * damping) *
        FIXED_DT;
      popupState.y += popupState.vy * FIXED_DT;

      popupState.vsx +=
        ((popupState.tsx - popupState.sx) * stiffness -
          popupState.vsx * damping) *
        FIXED_DT;
      popupState.sx += popupState.vsx * FIXED_DT;

      popupState.vsy +=
        ((popupState.tsy - popupState.sy) * stiffness -
          popupState.vsy * damping) *
        FIXED_DT;
      popupState.sy += popupState.vsy * FIXED_DT;

      const targetOp = popupState.mode === "closing" ? 0 : 1;
      const opRate = popupState.mode === "closing" ? 19 : 23;
      popupState.opacity +=
        (targetOp - popupState.opacity) * Math.min(1, opRate * FIXED_DT);

      popupState.accumulator -= FIXED_DT;
    }

    const sx = Math.max(0.05, popupState.sx);
    const sy = Math.max(0.05, popupState.sy);
    const op = clamp(popupState.opacity, 0, 1);

    popupCardEl.style.opacity = op.toFixed(3);
    popupCardEl.style.transform = `translate3d(${popupState.x.toFixed(2)}px, ${popupState.y.toFixed(2)}px, 0) scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;

    const settled =
      Math.abs(popupState.tx - popupState.x) < 0.35 &&
      Math.abs(popupState.ty - popupState.y) < 0.35 &&
      Math.abs(popupState.tsx - popupState.sx) < 0.004 &&
      Math.abs(popupState.tsy - popupState.sy) < 0.004 &&
      Math.abs(popupState.vx) < 2 &&
      Math.abs(popupState.vy) < 2 &&
      Math.abs(popupState.vsx) < 0.03 &&
      Math.abs(popupState.vsy) < 0.03;

    if (settled) {
      stopPopupLoop();
      if (popupState.mode === "closing") {
        finishPopupClosedDom();
      } else {
        popupState.x = 0;
        popupState.y = 0;
        popupState.sx = 1;
        popupState.sy = 1;
        popupState.vx = 0;
        popupState.vy = 0;
        popupState.vsx = 0;
        popupState.vsy = 0;
        popupState.opacity = 1;
        popupCardEl.style.opacity = "1";
        popupCardEl.style.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)";
      }
      return;
    }

    popupState.rafId = window.requestAnimationFrame(tickPopupSpring);
  }

  function wakePopupSpring() {
    if (popupState.rafId === 0) {
      popupState.lastTime = 0;
      popupState.rafId = window.requestAnimationFrame(tickPopupSpring);
    }
  }

  function openMorphPopup(nextKey) {
    if (!popupPosEl || !popupCardEl) return;

    /* Chụp lại toạ độ & kích thước hiển thị thực tế trước khi đổi nội dung (Full Interruptibility) */
    let prevVisual = null;
    if (popupState.active && popupState.naturalBox) {
      const pb = popupState.naturalBox;
      prevVisual = {
        cx: pb.cx + popupState.x,
        cy: pb.cy + popupState.y,
        width: pb.width * popupState.sx,
        height: pb.height * popupState.sy,
        prevNatW: pb.width,
        prevNatH: pb.height,
        prevKey: popupState.currentKey,
      };
    }

    openPopup = nextKey;
    renderedPopup = nextKey;

    scrimEl?.classList.add("is-open");
    scrimEl?.setAttribute("aria-hidden", "false");

    popupPosEl.classList.remove("is-hidden");
    popupPosEl.setAttribute("aria-hidden", "false");
    popupCardEl.classList.remove("is-closing");

    const isSearch = nextKey === "search";
    searchViewEl?.classList.toggle("is-hidden", !isSearch);
    menuViewEl?.classList.toggle("is-hidden", isSearch);
    popupPosEl.classList.toggle("is-search-open", isSearch);
    popupPosEl.classList.toggle("is-menu-open", !isSearch);
    popupCardEl.classList.toggle("is-search-mode", isSearch);
    popupCardEl.classList.toggle("is-menu-mode", !isSearch);
    if (rootEl) rootEl.dataset.lgPopup = isSearch ? "search" : "menu";
    if (isSearch) document.documentElement.dataset.lgSearchOpen = "1";
    else delete document.documentElement.dataset.lgSearchOpen;

    if (isSearch) {
      renderQuickChips();
      renderLivePopupSearch(searchInputEl?.value || "");
      popupCardEl.setAttribute(
        "aria-label",
        window.WebTTBridge?.translate?.("search.title") || "Tìm kiếm",
      );
    } else {
      syncMenuThemeAndLangState();
      hideMenuRowBubble();
      popupCardEl.setAttribute(
        "aria-label",
        window.WebTTBridge?.translate?.("nav.menuShort") || "Menu",
      );
    }

    syncDockToActiveTab(false);

    const nextBox = readPopupNaturalBox();
    const btnBox = readPopupTriggerBox(nextKey);
    if (!nextBox || !btnBox) return;

    if (prevVisual) {
      popupState.x = prevVisual.cx - nextBox.cx;
      popupState.y = prevVisual.cy - nextBox.cy;
      popupState.sx = Math.max(0.08, prevVisual.width / nextBox.width);
      popupState.sy = Math.max(0.08, prevVisual.height / nextBox.height);
      popupState.vsx *= prevVisual.prevNatW / nextBox.width;
      popupState.vsy *= prevVisual.prevNatH / nextBox.height;

      if (prevVisual.prevKey && prevVisual.prevKey !== nextKey) {
        const prevBtn = readPopupTriggerBox(prevVisual.prevKey);
        if (prevBtn) {
          popupState.vx += (btnBox.cx - prevBtn.cx) * 1.65;
        }
        popupState.vsy -= 0.55;
      }
    } else {
      popupState.x = btnBox.cx - nextBox.cx;
      popupState.y = btnBox.cy - nextBox.cy;
      popupState.sx = Math.max(0.08, btnBox.width / nextBox.width);
      popupState.sy = Math.max(0.08, btnBox.height / nextBox.height);
      popupState.opacity = 0.16;
      popupState.vx = 0;
      popupState.vy = 0;
      popupState.vsx = 0;
      popupState.vsy = 0;
    }

    popupState.active = true;
    popupState.mode = "opening";
    popupState.currentKey = nextKey;
    popupState.naturalBox = nextBox;
    popupState.tx = 0;
    popupState.ty = 0;
    popupState.tsx = 1;
    popupState.tsy = 1;

    popupCardEl.style.opacity = popupState.opacity.toFixed(3);
    popupCardEl.style.transform = `translate3d(${popupState.x.toFixed(2)}px, ${popupState.y.toFixed(2)}px, 0) scale3d(${popupState.sx.toFixed(4)}, ${popupState.sy.toFixed(4)}, 1)`;
    wakePopupSpring();

    if (isSearch) {
      window.requestAnimationFrame(() => {
        searchInputEl?.focus({ preventScroll: true });
      });
    }
  }

  function closeMorphPopup() {
    if (openPopup === null && renderedPopup === null) return;
    const closingKey = openPopup || renderedPopup;
    openPopup = null;

    scrimEl?.classList.remove("is-open");
    delete document.documentElement.dataset.lgSearchOpen;
    scrimEl?.setAttribute("aria-hidden", "true");
    popupCardEl?.classList.add("is-closing");

    syncDockToActiveTab(false);

    if (!closingKey || !popupPosEl || !popupCardEl) {
      finishPopupClosedDom();
      return;
    }

    const curBox = readPopupNaturalBox() || popupState.naturalBox;
    const btnBox = readPopupTriggerBox(closingKey);
    if (!curBox || !btnBox) {
      finishPopupClosedDom();
      return;
    }

    popupState.active = true;
    popupState.mode = "closing";
    popupState.naturalBox = curBox;
    popupState.tx = btnBox.cx - curBox.cx;
    popupState.ty = btnBox.cy - curBox.cy;
    popupState.tsx = Math.max(0.08, btnBox.width / curBox.width);
    popupState.tsy = Math.max(0.08, btnBox.height / curBox.height);
    wakePopupSpring();
  }

  /* ==========================================================================
     5. NỘI DUNG POPUP TÌM KIẾM & MENU (BONG BÓNG PHỤ + ĐỒNG BỘ 3 NGÔN NGỮ)
     ========================================================================== */
  function getCurrentLang() {
    const bridgeLang = window.WebTTBridge?.getLanguage?.();
    if (bridgeLang === "vi" || bridgeLang === "en" || bridgeLang === "zh") {
      return bridgeLang;
    }
    const htmlLang = (document.documentElement.lang || "vi").toLowerCase();
    if (htmlLang.startsWith("zh")) return "zh";
    if (htmlLang.startsWith("en")) return "en";
    return "vi";
  }

  function renderQuickChips() {
    if (!searchChipsEl) return;
    const lang = getCurrentLang();
    const chips = QUICK_CHIPS_BY_LANG[lang] || QUICK_CHIPS_BY_LANG.vi;
    searchChipsEl.innerHTML = chips
      .map(
        (chip) =>
          `<button type="button" class="lg27-search-chip" data-lg-chip="${escapeHtml(chip)}">${escapeHtml(chip)}</button>`,
      )
      .join("");
  }

  function renderLivePopupSearch(rawQuery) {
    if (!quickSectionEl || !searchResultsEl || !searchClearEl) return;
    const q = String(rawQuery || "").trim();
    searchClearEl.classList.toggle("is-hidden", q.length === 0);

    if (!q) {
      quickSectionEl.classList.remove("is-hidden");
      searchResultsEl.classList.add("is-hidden");
      searchResultsEl.innerHTML = "";
      if (openPopup === "search") {
        const nextBox = readPopupNaturalBox();
        if (nextBox) popupState.naturalBox = nextBox;
      }
      return;
    }

    quickSectionEl.classList.add("is-hidden");
    searchResultsEl.classList.remove("is-hidden");

    const resultData = window.WebTTBridge?.queryProducts?.(q) || {
      total: 0,
      items: [],
      emptyText: "Không tìm thấy sản phẩm phù hợp.",
      viewAllText: "",
    };

    if (!resultData.items.length) {
      searchResultsEl.innerHTML = `<p class="lg27-search-empty">${escapeHtml(resultData.emptyText)}</p>`;
    } else {
      const rowsHtml = resultData.items
        .map(
          (item) => `
          <button type="button" class="lg27-search-result-item" data-lg-product-id="${escapeHtml(item.id)}">
            <img src="${escapeHtml(item.image)}" alt="" loading="lazy" decoding="async" class="lg27-search-result-thumb" />
            <span class="lg27-search-result-meta">
              <span class="lg27-search-result-name">${item.highlightedNameHtml}</span>
              <span class="lg27-search-result-sub">${escapeHtml(item.subText)}</span>
            </span>
            ${item.priceText ? `<span class="lg27-search-result-price">${escapeHtml(item.priceText)}</span>` : ""}
          </button>
        `,
        )
        .join("");

      const viewAllHtml =
        resultData.total > 0 && resultData.viewAllText
          ? `<button type="button" class="lg27-search-view-all" data-lg-view-all="1">${escapeHtml(resultData.viewAllText)} →</button>`
          : "";

      searchResultsEl.innerHTML = rowsHtml + viewAllHtml;
    }

    if (openPopup === "search") {
      const nextBox = readPopupNaturalBox();
      if (nextBox) popupState.naturalBox = nextBox;
    }
  }

  function showMenuRowBubbleAt(rowEl) {
    if (!menuRowBubbleEl || !rowEl) return;
    menuRowBubbleEl.style.height = `${rowEl.offsetHeight}px`;
    menuRowBubbleEl.style.transform = `translate3d(0, ${rowEl.offsetTop}px, 0)`;
    menuRowBubbleEl.style.opacity = "1";
  }

  function hideMenuRowBubble() {
    if (!menuRowBubbleEl) return;
    menuRowBubbleEl.style.opacity = "0";
  }

  function syncMenuThemeAndLangState() {
    const isDark = document.documentElement.classList.contains("dark");
    if (themeSwitchBtn) {
      themeSwitchBtn.setAttribute("aria-checked", isDark ? "true" : "false");
    }

    const lang = getCurrentLang();
    if (rootEl) {
      rootEl.setAttribute("data-lg-lang", lang);
    }
    langPillBtns.forEach((btn) => {
      const active = btn.dataset.lgLangBtn === lang;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  /* ==========================================================================
     6. XỬ LÝ CHỌN TAB & KHỞI TẠO SỰ KIỆN
     ========================================================================== */
  function activateTabByIndex(index) {
    const key = TAB_KEYS[index];
    if (!key) return;

    if (key === "search" || key === "menu") {
      if (openPopup === key) {
        closeMorphPopup();
      } else {
        openMorphPopup(key);
      }
      return;
    }

    /* Tab điều hướng: Trang chủ / Điện thoại / Tin tức */
    if (openPopup !== null) {
      closeMorphPopup();
    }
    currentRouteTab = key;
    syncDockToActiveTab(false);
    window.WebTTBridge?.navigateView?.(key);
  }

  function initLiquidGlassSystem() {
    if (initialized) return;
    rootEl = document.getElementById("lg27Root");
    scrimEl = document.getElementById("lg27Scrim");
    dockBarEl = document.getElementById("lg27DockBar");
    bubbleEl = document.getElementById("lg27DockBubble");
    popupPosEl = document.getElementById("lg27PopupPositioner");
    popupCardEl = document.getElementById("lg27PopupCard");

    if (!rootEl || !dockBarEl || !bubbleEl) return;

    tabEls = Array.from(dockBarEl.querySelectorAll(".lg27-tab"));
    if (tabEls.length !== 5) return;

    searchViewEl = document.getElementById("lg27SearchView");
    menuViewEl = document.getElementById("lg27MenuView");
    searchFormEl = document.getElementById("lg27SearchForm");
    searchInputEl = document.getElementById("lg27SearchInput");
    searchClearEl = document.getElementById("lg27SearchClear");
    quickSectionEl = document.getElementById("lg27QuickSection");
    searchChipsEl = document.getElementById("lg27SearchChips");
    searchResultsEl = document.getElementById("lg27SearchResults");

    menuListEl = document.getElementById("lg27MenuList");
    menuRowBubbleEl = document.getElementById("lg27MenuRowBubble");
    menuRowEls = Array.from(rootEl.querySelectorAll("[data-lg-menu-row]"));
    menuLoginBtn = document.getElementById("lg27MenuLoginBtn");
    themeSwitchBtn = document.getElementById("lg27ThemeSwitch");
    langPillBtns = Array.from(rootEl.querySelectorAll("[data-lg-lang-btn]"));
    menuBrandsEl = document.getElementById("lg27MenuBrands");

    initialized = true;

    if (menuBrandsEl) {
      menuBrandsEl.innerHTML = MENU_BRANDS.map(
        (item) => `
          <button type="button" class="lg27-menu-brand-chip" data-lg-brand="${escapeHtml(item.brand)}" data-lg-slug="${escapeHtml(item.slug)}" aria-label="${escapeHtml(item.label)}">
            <img src="${escapeHtml(item.logo)}" alt="" loading="lazy" decoding="async" class="lg27-menu-brand-logo" />
            <span class="lg27-menu-brand-name">${escapeHtml(item.label)}</span>
          </button>
        `,
      ).join("");
      menuBrandsEl.addEventListener("click", (e) => {
        const btn =
          e.target instanceof Element
            ? e.target.closest("[data-lg-brand]")
            : null;
        if (!btn) return;
        const slug = btn.getAttribute("data-lg-slug");
        const brand = btn.getAttribute("data-lg-brand");
        if (!slug && !brand) return;
        closeMorphPopup();
        window.location.href = `brand.html?brand=${encodeURIComponent(slug || brand.toLowerCase())}`;
      });
    }

    syncMenuThemeAndLangState();
    renderQuickChips();
    measureDockTabs(true);
    syncTabVisualClasses();

    /* ---------- POINTER EVENTS TRÊN THANH ĐÁY (MOUSE MAGNET & TOUCH SLIDE) ---------- */
    dockBarEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (!dockState.measured) measureDockTabs(true);

      dockState.isPointerDown = true;
      dockState.pointerId = e.pointerId;

      try {
        dockBarEl.setPointerCapture(e.pointerId);
      } catch (_) {}

      const { index, localX } = resolveNearestTab(e.clientX);
      dockState.dragIndex = index;
      magnetIndex = index;
      syncTabVisualClasses();

      const minX = DOCK_PAD;
      const maxX = Math.max(
        DOCK_PAD,
        dockState.barWidth - DOCK_PAD - dockState.baseBubbleWidth,
      );
      const center = dockState.metrics[index]?.center ?? localX;
      const blended =
        e.pointerType === "mouse"
          ? center * 0.65 + localX * 0.35
          : center * 0.45 + localX * 0.55;

      dockState.targetX = clamp(
        blended - dockState.baseBubbleWidth * 0.5,
        minX,
        maxX,
      );
      dockState.targetLift = 1.06;
      wakeDockSpring();
    });

    dockBarEl.addEventListener("pointermove", (e) => {
      if (!dockState.measured && !measureDockTabs(true)) return;
      const minX = DOCK_PAD;
      const maxX = Math.max(
        DOCK_PAD,
        dockState.barWidth - DOCK_PAD - dockState.baseBubbleWidth,
      );
      const { index, localX } = resolveNearestTab(e.clientX);

      if (dockState.isPointerDown && e.pointerId === dockState.pointerId) {
        dockState.dragIndex = index;
        magnetIndex = index;
        syncTabVisualClasses();

        const center = dockState.metrics[index]?.center ?? localX;
        const blended = center * 0.4 + localX * 0.6;
        dockState.targetX = clamp(
          blended - dockState.baseBubbleWidth * 0.5,
          minX - 6,
          maxX + 6,
        );
        dockState.targetLift = 1.06;
        wakeDockSpring();
        return;
      }

      if (e.pointerType === "mouse") {
        dockState.isHoveringMouse = true;
        magnetIndex = index;
        syncTabVisualClasses();

        /* Hút nam châm máy tính: 65% tâm tab + 35% con trỏ chuột */
        const center = dockState.metrics[index]?.center ?? localX;
        const magnetCenter = center * 0.65 + localX * 0.35;
        dockState.targetX = clamp(
          magnetCenter - dockState.baseBubbleWidth * 0.5,
          minX,
          maxX,
        );
        dockState.targetLift = 1.045;
        wakeDockSpring();
      }
    });

    function finishPointer(e, commit) {
      if (!dockState.isPointerDown || e.pointerId !== dockState.pointerId) {
        return;
      }
      try {
        if (dockBarEl.hasPointerCapture?.(e.pointerId)) {
          dockBarEl.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}

      const { index } = resolveNearestTab(e.clientX);
      const chosenIdx = dockState.dragIndex >= 0 ? dockState.dragIndex : index;

      dockState.isPointerDown = false;
      dockState.pointerId = -1;
      dockState.dragIndex = -1;

      if (dockState.pendingResize) {
        dockState.pendingResize = false;
        measureDockTabs(false);
      }

      if (e.pointerType !== "mouse") {
        dockState.isHoveringMouse = false;
        magnetIndex = -1;
      }

      if (commit) {
        dockState.suppressClickUntil = performance.now() + 420;
        activateTabByIndex(chosenIdx);
      }

      const activeMetric = dockState.metrics[getActiveDockIndex()];
      if (activeMetric && !dockState.isHoveringMouse) {
        dockState.targetX =
          activeMetric.center - dockState.baseBubbleWidth * 0.5;
      }
      dockState.targetLift = dockState.isHoveringMouse ? 1.045 : 1;
      syncTabVisualClasses();
      wakeDockSpring();
    }

    dockBarEl.addEventListener("pointerup", (e) => finishPointer(e, true));
    dockBarEl.addEventListener("pointercancel", (e) => finishPointer(e, false));
    dockBarEl.addEventListener("lostpointercapture", (e) =>
      finishPointer(e, false),
    );

    dockBarEl.addEventListener("pointerleave", (e) => {
      if (dockState.isPointerDown) return;
      if (e.pointerType === "mouse") {
        dockState.isHoveringMouse = false;
        magnetIndex = -1;
        syncDockToActiveTab(false);
      }
    });

    /* Bàn phím (Enter / Space -> click detail === 0 & phím mũi tên) */
    dockBarEl.addEventListener("click", (e) => {
      const btn =
        e.target instanceof Element ? e.target.closest(".lg27-tab") : null;
      if (!btn) return;
      const idx = tabEls.indexOf(btn);
      if (idx < 0) return;

      if (e.detail === 0) {
        activateTabByIndex(idx);
        return;
      }
      if (performance.now() < dockState.suppressClickUntil) return;
      activateTabByIndex(idx);
    });

    dockBarEl.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const curBtn =
        document.activeElement instanceof Element
          ? document.activeElement.closest(".lg27-tab")
          : null;
      const curIdx = curBtn ? tabEls.indexOf(curBtn) : getActiveDockIndex();
      if (curIdx < 0) return;
      e.preventDefault();
      const nextIdx =
        (curIdx + (e.key === "ArrowRight" ? 1 : -1) + tabEls.length) %
        tabEls.length;
      tabEls[nextIdx]?.focus();
    });

    /* ---------- SỰ KIỆN POPUP TÌM KIẾM & MENU ---------- */
    scrimEl?.addEventListener("click", () => closeMorphPopup());

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && openPopup !== null) {
        e.preventDefault();
        closeMorphPopup();
      }
    });

    /* Bong bóng phụ chạy theo hàng đang rê chuột trong Popup Menu */
    menuRowEls.forEach((rowEl) => {
      rowEl.addEventListener("pointerenter", () => showMenuRowBubbleAt(rowEl));
      rowEl.addEventListener("focusin", () => showMenuRowBubbleAt(rowEl));
    });
    menuListEl?.addEventListener("pointerleave", hideMenuRowBubble);

    menuLoginBtn?.addEventListener("click", () => {
      closeMorphPopup();
      window.WebTTBridge?.openAccount?.();
    });

    themeSwitchBtn?.addEventListener("click", () => {
      window.WebTTBridge?.toggleTheme?.();
      syncMenuThemeAndLangState();
    });

    langPillBtns.forEach((pill) => {
      pill.addEventListener("click", () => {
        const nextLang = pill.dataset.lgLangBtn;
        if (!nextLang) return;
        window.WebTTBridge?.setLanguage?.(nextLang);
        syncMenuThemeAndLangState();
        renderQuickChips();
        if (openPopup === "search") {
          renderLivePopupSearch(searchInputEl?.value || "");
        }
        measureDockTabs(false);
        wakeDockSpring();
      });
    });

    /* Ô nhập tìm kiếm, chip gợi ý & danh sách kết quả trực tiếp */
    searchInputEl?.addEventListener("input", () => {
      renderLivePopupSearch(searchInputEl.value);
    });

    searchClearEl?.addEventListener("click", () => {
      if (!searchInputEl) return;
      searchInputEl.value = "";
      renderLivePopupSearch("");
      searchInputEl.focus({ preventScroll: true });
    });

    searchChipsEl?.addEventListener("click", (e) => {
      const chipBtn =
        e.target instanceof Element
          ? e.target.closest("[data-lg-chip]")
          : null;
      if (!chipBtn || !searchInputEl) return;
      const kw = chipBtn.getAttribute("data-lg-chip") || "";
      searchInputEl.value = kw;
      renderLivePopupSearch(kw);
      searchInputEl.focus({ preventScroll: true });
    });

    searchResultsEl?.addEventListener("click", (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const productBtn = target.closest("[data-lg-product-id]");
      if (productBtn) {
        const id = productBtn.getAttribute("data-lg-product-id");
        closeMorphPopup();
        if (id) window.WebTTBridge?.openProductDetail?.(id);
        return;
      }

      if (target.closest("[data-lg-view-all]")) {
        const q = (searchInputEl?.value || "").trim();
        closeMorphPopup();
        if (q) {
          currentRouteTab = "phones";
          syncDockToActiveTab(false);
          window.WebTTBridge?.commitSearchToPhones?.(q);
        }
      }
    });

    searchFormEl?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (searchInputEl?.value || "").trim();
      if (!q) return;
      closeMorphPopup();
      currentRouteTab = "phones";
      syncDockToActiveTab(false);
      window.WebTTBridge?.commitSearchToPhones?.(q);
    });

    /* ---------- RESIZEOBSERVER (ĐỔI NGÔN NGỮ / XOAY MÀN HÌNH) ---------- */
    const onLayoutResize = () => {
      if (dockState.isPointerDown) {
        dockState.pendingResize = true;
        return;
      }
      if (measureDockTabs(false)) {
        wakeDockSpring();
      }
      if (openPopup !== null) {
        const nextBox = readPopupNaturalBox();
        if (nextBox) popupState.naturalBox = nextBox;
      }
    };

    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(onLayoutResize);
      ro.observe(dockBarEl);
      tabEls.forEach((btn) => ro.observe(btn));
    }
    window.addEventListener("resize", onLayoutResize, { passive: true });
    window.addEventListener("orientationchange", onLayoutResize, {
      passive: true,
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopDockLoop();
        stopPopupLoop();
      } else {
        measureDockTabs(true);
      }
    });

    /* Theo dõi class .dark trên <html> để đồng bộ nút gạt iOS ngay cả khi bấm từ Header */
    new MutationObserver(() => {
      syncMenuThemeAndLangState();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "lang"],
    });
  }

  /* ==========================================================================
     7. PUBLIC HOOKS ĐỒNG BỘ VỚI js/app.js
     ========================================================================== */
  window.setLiquidNavActiveView = function (viewName, options = {}) {
    if (!initialized) initLiquidGlassSystem();
    const mapped =
      viewName === "phones"
        ? "phones"
        : viewName === "news"
          ? "news"
          : "home";
    currentRouteTab = mapped;
    syncDockToActiveTab(Boolean(options.immediate));
  };

  window.setLiquidNavActive = function (index, options = {}) {
    if (!initialized) initLiquidGlassSystem();
    const key = TAB_KEYS[clamp(Number(index) || 0, 0, 4)] || "home";
    if (key === "home" || key === "phones" || key === "news") {
      currentRouteTab = key;
      syncDockToActiveTab(Boolean(options.immediate));
    }
  };

  window.onLiquidGlassLangChange = function () {
    if (!initialized) initLiquidGlassSystem();
    syncMenuThemeAndLangState();
    renderQuickChips();
    if (openPopup === "search") {
      renderLivePopupSearch(searchInputEl?.value || "");
    }
    window.requestAnimationFrame(() => {
      if (measureDockTabs(false)) {
        wakeDockSpring();
      }
    });
  };

  window.onLiquidGlassThemeChange = function () {
    if (!initialized) initLiquidGlassSystem();
    syncMenuThemeAndLangState();
  };

  window.setLiquidDockOccluded = function (occluded) {
    if (!initialized) initLiquidGlassSystem();
    if (!rootEl) return;
    if (occluded && openPopup !== null) {
      closeMorphPopup();
    }
    rootEl.classList.toggle("is-occluded", Boolean(occluded));
  };

  window.closeLiquidGlassPopup = function () {
    if (initialized) closeMorphPopup();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLiquidGlassSystem, {
      once: true,
    });
  } else {
    initLiquidGlassSystem();
  }
})();
