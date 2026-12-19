// ============================================================
// LIQUID GLASS iOS 27 — SPRING PHYSICS DOCK & SURFACE GLOW
// ============================================================

(() => {
  if (!document.documentElement.classList.contains("is-app")) {
    window.setLiquidNavActive = window.setLiquidNavActive || function () {};
    return;
  }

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
        const targetGlass = pendingGlass;
        if (targetGlass?.isConnected) {
          targetGlass.style.setProperty(
            "--lg-pointer-x",
            `${surfacePointerX.toFixed(1)}px`,
          );
          targetGlass.style.setProperty(
            "--lg-pointer-y",
            `${surfacePointerY.toFixed(1)}px`,
          );
          targetGlass.classList.add("is-pointed");
          pointedGlass = targetGlass;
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
      if (nextTarget instanceof Node && pointedGlass.contains(nextTarget)) {
        return;
      }
      pendingGlass = null;
      pointedGlass.classList.remove("is-pointed");
      pointedGlass = null;
    },
    { passive: true },
  );

  // 2. Engine vật lý lò xo iOS 27 cho thanh điều hướng viên thuốc #liquidNav
  const STIFFNESS = 340;
  const DAMPING = 23;
  const JELLY_POWER = 0.65;
  const PAD = 3.5;
  const FIXED_DT = 0.0025;
  const MAX_FRAME_DT = 0.032;
  const MAGNET_RATIO = 0.5;
  const MAX_EDGE_SQUISH = 0.18;
  const LIFT_PRESS = 1.1;
  const LIFT_HOVER = 1.05;
  const LIFT_REST = 1.0;

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  let initialized = false;
  let bar = null;
  let bubble = null;
  let tabs = [];

  let activeIndex = 0;
  let hoveredIndex = -1;
  let barLeft = 0;
  let barTop = 0;
  let barWidth = 0;
  let barHeight = 0;
  let bubbleWidth = 0;
  let bubbleHeight = 0;
  let maxSlotX = 0;
  let hasMeasuredOnce = false;
  let pendingResizeMeasure = false;

  // Biến trạng thái vật lý
  let posX = 0;
  let velX = 0;
  let targetX = 0;
  let currentLift = LIFT_REST;
  let liftVel = 0;
  let targetLift = LIFT_REST;
  let currentSquish = 0;
  let targetSquish = 0;
  let squishDir = 0; // -1 ép mép trái, +1 ép mép phải, 0 bình thường

  // Biến trạng thái tương tác & vòng lặp rAF tiết kiệm pin
  let isPointerDown = false;
  let isPointerOver = false;
  let activePointerId = null;
  let suppressPointerClickUntil = 0;
  let rafId = 0;
  let lastFrameTime = 0;
  let accumulator = 0;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function updateTabClasses() {
    tabs.forEach((tab, idx) => {
      const isAct = idx === activeIndex;
      const isHov = idx === hoveredIndex;
      tab.classList.toggle("is-active", isAct);
      tab.classList.toggle("is-hovered", isHov);
      if (isAct) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });
  }

  function applyBubbleTransform(x, scaleX, scaleY) {
    if (!bubble) return;
    bubble.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale3d(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)}, 1)`;

    if (maxSlotX > 0) {
      const progress = clamp(x / maxSlotX, 0, 1);
      const glintX = 24 + progress * 52;
      bubble.style.setProperty("--glint-x", `${glintX.toFixed(1)}%`);
    }
  }

  function measureDock(forceSnap = false) {
    if (!bar || !bubble || tabs.length === 0) return false;
    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      barWidth = 0;
      barHeight = 0;
      bubbleWidth = 0;
      return false;
    }

    const widthChanged = Math.abs(rect.width - barWidth) > 0.5;
    const heightChanged = Math.abs(rect.height - barHeight) > 0.5;
    barLeft = rect.left;
    barTop = rect.top;

    if (!widthChanged && !heightChanged && hasMeasuredOnce && !forceSnap) {
      return true;
    }

    barWidth = rect.width;
    barHeight = rect.height;
    const innerWidth = Math.max(0, barWidth - PAD * 2);
    const innerHeight = Math.max(0, barHeight - PAD * 2);
    bubbleWidth = innerWidth / tabs.length;
    bubbleHeight = innerHeight;
    maxSlotX = Math.max(0, innerWidth - bubbleWidth);

    bubble.style.width = `${bubbleWidth.toFixed(2)}px`;
    bubble.style.height = `${bubbleHeight.toFixed(2)}px`;

    const slotTarget = activeIndex * bubbleWidth;
    if (!hasMeasuredOnce || forceSnap || reducedMotionQuery.matches) {
      posX = slotTarget;
      targetX = slotTarget;
      velX = 0;
      currentLift = LIFT_REST;
      targetLift = LIFT_REST;
      currentSquish = 0;
      targetSquish = 0;
      applyBubbleTransform(posX, 1, 1);
    } else if (!isPointerDown) {
      targetX = slotTarget;
    }

    hasMeasuredOnce = true;
    return true;
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastFrameTime = 0;
    accumulator = 0;
  }

  function tick(now) {
    rafId = 0;

    if (document.hidden || !bar || !bubble) {
      stopLoop();
      return;
    }

    if (bubbleWidth <= 0 && !measureDock(true)) {
      stopLoop();
      return;
    }

    if (reducedMotionQuery.matches) {
      posX = clamp(targetX, 0, maxSlotX);
      velX = 0;
      currentLift = LIFT_REST;
      liftVel = 0;
      currentSquish = 0;
      applyBubbleTransform(posX, 1, 1);
      stopLoop();
      return;
    }

    const rawDt = lastFrameTime > 0 ? (now - lastFrameTime) / 1000 : 1 / 60;
    lastFrameTime = now;
    const frameDt = clamp(rawDt, 0.001, MAX_FRAME_DT);
    accumulator += frameDt;

    while (accumulator >= FIXED_DT) {
      // Lò xo vị trí X
      const forceX = (targetX - posX) * STIFFNESS;
      const accelX = forceX - velX * DAMPING;
      velX += accelX * FIXED_DT;
      posX += velX * FIXED_DT;

      // Lò xo độ nổi lift (1.10 nhấn / 1.05 rê / 1.0 nghỉ)
      const forceLift = (targetLift - currentLift) * 420;
      const accelLift = forceLift - liftVel * 30;
      liftVel += accelLift * FIXED_DT;
      currentLift += liftVel * FIXED_DT;

      // Nội suy mượt độ ép 2 mép edgeSquish
      currentSquish += (targetSquish - currentSquish) * Math.min(1, FIXED_DT * 24);

      accumulator -= FIXED_DT;
    }

    // Biến dạng thạch lỏng theo vận tốc + độ ép mép
    const speedNorm = clamp(Math.abs(velX) / 920, 0, 1);
    const jellyStretch = speedNorm * JELLY_POWER * 0.26;
    const scaleX = currentLift * (1 + jellyStretch - currentSquish);
    const scaleY = currentLift * (1 - jellyStretch * 0.56 + currentSquish * 0.52);

    // Giữ tâm bong bóng sát mép khi bị ép đàn hồi để không hở viền
    const squishOffset = squishDir * currentSquish * bubbleWidth * 0.22;
    applyBubbleTransform(posX + squishOffset, scaleX, scaleY);

    const isInteracting = isPointerDown || isPointerOver;
    const isSettled =
      !isInteracting &&
      Math.abs(targetX - posX) < 0.05 &&
      Math.abs(velX) < 0.35 &&
      Math.abs(targetLift - currentLift) < 0.0015 &&
      Math.abs(liftVel) < 0.01 &&
      Math.abs(currentSquish) < 0.0015;

    if (isSettled) {
      posX = targetX;
      velX = 0;
      currentLift = LIFT_REST;
      liftVel = 0;
      currentSquish = 0;
      targetSquish = 0;
      squishDir = 0;
      applyBubbleTransform(posX, 1, 1);
      stopLoop();
      return;
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function wakeLoop() {
    if (document.hidden || !bar || !bubble) return;
    if (bubbleWidth <= 0 && !measureDock(true)) return;
    if (!rafId) {
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function updateBarPointerGlow(clientX, clientY, visible) {
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    barLeft = rect.left;
    barTop = rect.top;
    const localX = clamp(clientX - barLeft, 0, rect.width);
    const localY = clamp(clientY - barTop, 0, rect.height);
    bar.style.setProperty("--pointer-x", `${localX.toFixed(1)}px`);
    bar.style.setProperty("--pointer-y", `${localY.toFixed(1)}px`);
    bar.style.setProperty("--glow-opacity", visible ? "1" : "0");

    if (bubble && rect.height > 0) {
      const glintY = clamp((localY / rect.height) * 70 + 10, 14, 78);
      bubble.style.setProperty("--glint-y", `${glintY.toFixed(1)}%`);
    }
  }

  function updatePointerDragTarget(clientX) {
    if (bubbleWidth <= 0 && !measureDock(true)) return;
    const rawX = clientX - barLeft - PAD - bubbleWidth * 0.5;
    const nearestIdx = clamp(
      Math.round(rawX / Math.max(1, bubbleWidth)),
      0,
      tabs.length - 1,
    );
    hoveredIndex = nearestIdx;
    updateTabClasses();

    // Lực hút từ tính nhẹ về tâm tab gần nhất (magnetRadius = bubbleWidth * 0.5)
    const slotCenter = nearestIdx * bubbleWidth;
    const magnetRadius = bubbleWidth * MAGNET_RATIO;
    const dist = rawX - slotCenter;
    let magnetizedX = rawX;
    if (Math.abs(dist) < magnetRadius && magnetRadius > 0) {
      const pull = (1 - Math.abs(dist) / magnetRadius) * 0.34;
      magnetizedX = rawX - dist * pull;
    }

    // Độ ép đàn hồi 2 mép tối đa 0.18
    if (magnetizedX < 0) {
      const over = -magnetizedX;
      targetSquish = Math.min(
        MAX_EDGE_SQUISH,
        (over / Math.max(1, bubbleWidth)) * 0.3,
      );
      squishDir = -1;
      targetX = -Math.min(bubbleWidth * 0.06, over * 0.12);
    } else if (magnetizedX > maxSlotX) {
      const over = magnetizedX - maxSlotX;
      targetSquish = Math.min(
        MAX_EDGE_SQUISH,
        (over / Math.max(1, bubbleWidth)) * 0.3,
      );
      squishDir = 1;
      targetX = maxSlotX + Math.min(bubbleWidth * 0.06, over * 0.12);
    } else {
      targetSquish = 0;
      squishDir = 0;
      targetX = magnetizedX;
    }
  }

  function emitTabAction(index) {
    const tab = tabs[index];
    if (!tab) return;
    const action = tab.dataset.liquidAction || "";
    if (typeof window.onLiquidNavSelect === "function") {
      window.onLiquidNavSelect(index, action, tab);
    }
    bar?.dispatchEvent(
      new CustomEvent("liquidnav:select", {
        bubbles: true,
        detail: { index, action, button: tab },
      }),
    );
  }

  function selectTab(index, options = {}) {
    if (!tabs.length) return;
    const { triggerAction = false, immediate = false } = options;
    const nextIndex = clamp(Number(index) || 0, 0, tabs.length - 1);
    activeIndex = nextIndex;
    updateTabClasses();

    if (bubbleWidth > 0 || measureDock(true)) {
      targetX = activeIndex * bubbleWidth;
      targetSquish = 0;
      squishDir = 0;
      if (immediate || reducedMotionQuery.matches) {
        posX = targetX;
        velX = 0;
        currentLift = LIFT_REST;
        targetLift = LIFT_REST;
        currentSquish = 0;
        applyBubbleTransform(posX, 1, 1);
      } else {
        wakeLoop();
      }
    }

    if (triggerAction) {
      emitTabAction(activeIndex);
    }
  }

  function finishPointerInteraction(clientX, shouldCommit) {
    if (!isPointerDown) return;
    const pointerIdToRelease = activePointerId;
    isPointerDown = false;
    activePointerId = null;
    targetSquish = 0;
    squishDir = 0;

    if (bar && pointerIdToRelease !== null) {
      try {
        if (bar.hasPointerCapture?.(pointerIdToRelease)) {
          bar.releasePointerCapture(pointerIdToRelease);
        }
      } catch (_) {
        // Ignore release errors if capture was already lost
      }
    }

    if (pendingResizeMeasure) {
      pendingResizeMeasure = false;
      measureDock(false);
    }

    if (shouldCommit && typeof clientX === "number" && bubbleWidth > 0) {
      const rawCenter = clientX - barLeft - PAD;
      const chosenIdx = clamp(
        Math.floor(rawCenter / Math.max(1, bubbleWidth)),
        0,
        tabs.length - 1,
      );
      suppressPointerClickUntil = performance.now() + 420;
      if (!isPointerOver) {
        hoveredIndex = -1;
        targetLift = LIFT_REST;
        bar?.style.setProperty("--glow-opacity", "0");
      } else {
        targetLift = LIFT_HOVER;
      }
      selectTab(chosenIdx, { triggerAction: true });
    } else {
      hoveredIndex = -1;
      isPointerOver = false;
      targetLift = LIFT_REST;
      bar?.style.setProperty("--glow-opacity", "0");
      targetX = activeIndex * bubbleWidth;
      updateTabClasses();
      wakeLoop();
    }
  }

  function initLiquidGlassDock() {
    if (initialized) return;
    bar = document.getElementById("liquidNav");
    bubble = document.getElementById("liquidBubble");
    if (!bar || !bubble) return;

    tabs = Array.from(bar.querySelectorAll(".tab-item"));
    if (tabs.length === 0) return;
    initialized = true;

    const initialActive = tabs.findIndex((t) =>
      t.classList.contains("is-active"),
    );
    activeIndex = initialActive >= 0 ? initialActive : 0;
    updateTabClasses();
    measureDock(true);

    // Tương tác chạm / kéo chuột mượt với setPointerCapture bọc try/catch
    bar.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      measureDock(false);
      isPointerDown = true;
      activePointerId = event.pointerId;
      if (event.pointerType !== "touch") {
        isPointerOver = true;
      }

      try {
        bar.setPointerCapture(event.pointerId);
      } catch (_) {
        // Fallback an toàn cho trình duyệt không hỗ trợ pointer capture
      }

      targetLift = LIFT_PRESS;
      updateBarPointerGlow(event.clientX, event.clientY, true);
      updatePointerDragTarget(event.clientX);
      wakeLoop();
    });

    bar.addEventListener("pointermove", (event) => {
      if (isPointerDown) {
        if (activePointerId !== null && event.pointerId !== activePointerId) {
          return;
        }
        updateBarPointerGlow(event.clientX, event.clientY, true);
        updatePointerDragTarget(event.clientX);
        wakeLoop();
        return;
      }

      if (event.pointerType === "touch") return;
      isPointerOver = true;
      targetLift = LIFT_HOVER;
      updateBarPointerGlow(event.clientX, event.clientY, true);

      if (bubbleWidth > 0 || measureDock(false)) {
        const localCenter = event.clientX - barLeft - PAD;
        hoveredIndex = clamp(
          Math.floor(localCenter / Math.max(1, bubbleWidth)),
          0,
          tabs.length - 1,
        );
        updateTabClasses();
      }
      wakeLoop();
    });

    bar.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      isPointerOver = true;
      if (!isPointerDown) {
        targetLift = LIFT_HOVER;
        updateBarPointerGlow(event.clientX, event.clientY, true);
        wakeLoop();
      }
    });

    bar.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "touch") return;
      isPointerOver = false;
      if (!isPointerDown) {
        hoveredIndex = -1;
        targetLift = LIFT_REST;
        bar.style.setProperty("--glow-opacity", "0");
        updateTabClasses();
        wakeLoop();
      }
    });

    bar.addEventListener("pointerup", (event) => {
      if (activePointerId !== null && event.pointerId !== activePointerId) {
        return;
      }
      if (event.pointerType === "touch") {
        isPointerOver = false;
      }
      finishPointerInteraction(event.clientX, true);
    });

    const cancelActiveDrag = (event) => {
      if (
        event?.pointerId !== undefined &&
        activePointerId !== null &&
        event.pointerId !== activePointerId
      ) {
        return;
      }
      finishPointerInteraction(null, false);
    };

    bar.addEventListener("pointercancel", cancelActiveDrag);
    bar.addEventListener("lostpointercapture", cancelActiveDrag);
    window.addEventListener("blur", () => finishPointerInteraction(null, false));

    // Hỗ trợ bàn phím (Enter / Space -> click e.detail === 0 & phím mũi tên) không kích hoạt trùng 2 lần
    bar.addEventListener("click", (event) => {
      const btn =
        event.target instanceof Element
          ? event.target.closest(".tab-item")
          : null;
      if (!btn) return;

      const idx = tabs.indexOf(btn);
      if (idx < 0) return;

      // Bàn phím Enter/Space hoặc gọi .click() bằng mã có event.detail === 0
      if (event.detail === 0) {
        selectTab(idx, { triggerAction: true });
        return;
      }

      // Chặn click trùng ngay sau khi pointerup vừa xử lý xong
      if (performance.now() < suppressPointerClickUntil) {
        return;
      }
      selectTab(idx, { triggerAction: true });
    });

    bar.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const currentBtn =
        document.activeElement instanceof Element
          ? document.activeElement.closest(".tab-item")
          : null;
      const currentIdx = currentBtn ? tabs.indexOf(currentBtn) : activeIndex;
      if (currentIdx < 0) return;

      event.preventDefault();
      const dir = event.key === "ArrowRight" ? 1 : -1;
      const nextIdx = (currentIdx + dir + tabs.length) % tabs.length;
      tabs[nextIdx]?.focus();
      selectTab(nextIdx, { triggerAction: true });
    });

    // Đo lại thông minh bằng ResizeObserver + resize (không phá lúc đang kéo)
    const handleResize = () => {
      if (isPointerDown) {
        pendingResizeMeasure = true;
        return;
      }
      if (measureDock(false)) {
        wakeLoop();
      }
    };

    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(handleResize);
      ro.observe(bar);
    }
    window.addEventListener("resize", handleResize, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        finishPointerInteraction(null, false);
        stopLoop();
      } else if (measureDock(true)) {
        wakeLoop();
      }
    });

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", () => {
        if (reducedMotionQuery.matches) {
          selectTab(activeIndex, { triggerAction: false, immediate: true });
          stopLoop();
        }
      });
    }
  }

  // Xuất hàm đồng bộ toàn cục cho js/app.js
  window.setLiquidNavActive = function (index, options = {}) {
    if (!initialized) initLiquidGlassDock();
    selectTab(index, {
      triggerAction: Boolean(options.triggerAction),
      immediate: Boolean(options.immediate),
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLiquidGlassDock, {
      once: true,
    });
  } else {
    initLiquidGlassDock();
  }
})();
