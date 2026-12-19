/* CHRISTMAS THEME EFFECTS - LIGHT & DARK */

(() => {
  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  let snowCanvas = null;
  let snowCtx = null;
  let snowflakes = [];
  let rafId = 0;
  let lastFrameTime = 0;
  let resizeTimer = 0;
  let modeSwitchTimer = 0;
  let viewportWidth = 0;
  let viewportHeight = 0;
  let currentDarkMode = root.classList.contains("dark");
  let isEffectsPaused = false;

  const SNOW_GROUND_SVG = `
    <svg class="xmas-snow-ground-svg" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,44 C180,16 320,58 520,34 C720,10 890,54 1110,30 C1260,14 1365,36 1440,26 L1440,80 L0,80 Z" fill="#dbeafe" fill-opacity="0.72" />
      <path d="M0,54 C210,30 390,68 620,46 C830,26 1020,64 1230,42 C1340,30 1400,46 1440,42 L1440,80 L0,80 Z" fill="#eff6ff" fill-opacity="0.9" />
      <path d="M0,62 C170,46 330,74 560,58 C780,42 980,72 1190,54 C1310,44 1390,58 1440,52 L1440,80 L0,80 Z" fill="#ffffff" />
    </svg>
    <div class="xmas-snow-safe-pad" aria-hidden="true"></div>
  `;

  const CHRISTMAS_TREE_SVG = `
    <svg viewBox="0 0 140 176" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="xmas-tree-tier-1" x1="70" y1="22" x2="70" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#22c55e" />
          <stop offset="100%" stop-color="#15803d" />
        </linearGradient>
        <linearGradient id="xmas-tree-tier-2" x1="70" y1="54" x2="70" y2="114" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#16a34a" />
          <stop offset="100%" stop-color="#166534" />
        </linearGradient>
        <linearGradient id="xmas-tree-tier-3" x1="70" y1="88" x2="70" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#15803d" />
          <stop offset="100%" stop-color="#14532d" />
        </linearGradient>
        <linearGradient id="xmas-star-grad" x1="70" y1="4" x2="70" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="55%" stop-color="#facc15" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
        <linearGradient id="xmas-trunk-grad" x1="60" y1="146" x2="80" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#92400e" />
          <stop offset="100%" stop-color="#451a03" />
        </linearGradient>
      </defs>

      <!-- Snow shadow under tree -->
      <ellipse cx="70" cy="167" rx="34" ry="5.5" fill="#94a3b8" fill-opacity="0.28" />

      <!-- Trunk -->
      <rect x="61" y="146" width="18" height="21" rx="3.5" fill="url(#xmas-trunk-grad)" />

      <!-- Bottom tier -->
      <path d="M70 84 L125 148 Q128 152 122 152 L18 152 Q12 152 15 148 Z" fill="url(#xmas-tree-tier-3)" />
      <!-- Middle tier -->
      <path d="M70 50 L113 110 Q116 114 110 114 L30 114 Q24 114 27 110 Z" fill="url(#xmas-tree-tier-2)" />
      <!-- Top tier -->
      <path d="M70 22 L101 72 Q103 75 98 75 L42 75 Q37 75 39 72 Z" fill="url(#xmas-tree-tier-1)" />

      <!-- Soft snow highlights on branch edges -->
      <path d="M40 73 Q55 77 70 72 Q85 77 100 73" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.72" />
      <path d="M29 112 Q50 117 70 111 Q90 117 111 112" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round" stroke-opacity="0.72" />
      <path d="M17 150 Q45 155 70 149 Q95 155 123 150" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" stroke-opacity="0.76" />

      <!-- Golden tinsel garlands -->
      <path d="M51 58 Q70 68 89 56" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.9" />
      <path d="M38 95 Q70 109 102 93" stroke="#fde047" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.9" />
      <path d="M26 132 Q70 148 114 130" stroke="#fde047" stroke-width="2.8" stroke-linecap="round" stroke-opacity="0.9" />

      <!-- Red & Gold Baubles -->
      <circle cx="57" cy="63" r="4.2" fill="#ef4444" />
      <circle cx="55.8" cy="61.6" r="1.2" fill="#fecaca" />
      <circle cx="82" cy="61" r="4" fill="#f59e0b" />
      <circle cx="80.8" cy="59.8" r="1.1" fill="#fef3c7" />

      <circle cx="47" cy="98" r="4.8" fill="#f59e0b" />
      <circle cx="45.6" cy="96.5" r="1.3" fill="#fef3c7" />
      <circle cx="72" cy="102" r="5" fill="#dc2626" />
      <circle cx="70.5" cy="100.5" r="1.4" fill="#fecaca" />
      <circle cx="94" cy="97" r="4.5" fill="#ef4444" />
      <circle cx="92.8" cy="95.7" r="1.2" fill="#fecaca" />

      <circle cx="38" cy="136" r="5.2" fill="#dc2626" />
      <circle cx="36.4" cy="134.4" r="1.5" fill="#fecaca" />
      <circle cx="63" cy="140" r="5" fill="#f59e0b" />
      <circle cx="61.6" cy="138.6" r="1.4" fill="#fef3c7" />
      <circle cx="88" cy="139" r="5.2" fill="#ef4444" />
      <circle cx="86.5" cy="137.4" r="1.5" fill="#fecaca" />
      <circle cx="107" cy="135" r="4.5" fill="#f59e0b" />
      <circle cx="105.8" cy="133.8" r="1.2" fill="#fef3c7" />

      <!-- Multi-color LED lights (glowing & twinkling in Dark Mode) -->
      <circle class="xmas-led xmas-led--gold xmas-led--a" cx="69" cy="44" r="2.6" fill="#fde047" />
      <circle class="xmas-led xmas-led--teal xmas-led--b" cx="63" cy="59" r="2.5" fill="#2dd4bf" />
      <circle class="xmas-led xmas-led--red xmas-led--c" cx="76" cy="67" r="2.6" fill="#fb7185" />
      <circle class="xmas-led xmas-led--teal xmas-led--a" cx="55" cy="84" r="2.7" fill="#2dd4bf" />
      <circle class="xmas-led xmas-led--gold xmas-led--b" cx="85" cy="83" r="2.7" fill="#fde047" />
      <circle class="xmas-led xmas-led--red xmas-led--c" cx="60" cy="105" r="2.8" fill="#fb7185" />
      <circle class="xmas-led xmas-led--teal xmas-led--b" cx="84" cy="106" r="2.8" fill="#2dd4bf" />
      <circle class="xmas-led xmas-led--gold xmas-led--a" cx="48" cy="124" r="2.9" fill="#fde047" />
      <circle class="xmas-led xmas-led--red xmas-led--b" cx="74" cy="126" r="2.9" fill="#fb7185" />
      <circle class="xmas-led xmas-led--teal xmas-led--c" cx="98" cy="124" r="2.9" fill="#2dd4bf" />
      <circle class="xmas-led xmas-led--gold xmas-led--c" cx="51" cy="144" r="2.8" fill="#fde047" />
      <circle class="xmas-led xmas-led--teal xmas-led--a" cx="99" cy="143" r="2.8" fill="#2dd4bf" />

      <!-- Top Star -->
      <path class="xmas-tree-star" d="M70 4 L73.9 12.6 L83.3 13.7 L76.3 20.1 L78.2 29.4 L70 24.7 L61.8 29.4 L63.7 20.1 L56.7 13.7 L66.1 12.6 Z" fill="url(#xmas-star-grad)" stroke="#fef9c3" stroke-width="0.9" stroke-linejoin="round" />
    </svg>
  `;

  const SANTA_SLEIGH_SVG = `
    <svg viewBox="0 0 260 88" fill="none" aria-hidden="true">
      <!-- Golden reins -->
      <path d="M102 44 Q142 50 182 42" stroke="#fcd34d" stroke-width="1.3" stroke-opacity="0.85" />
      <path d="M102 48 Q162 56 226 43" stroke="#fcd34d" stroke-width="1.3" stroke-opacity="0.85" />

      <!-- Gift sack -->
      <path d="M28 45 C22 33 34 24 46 28 C53 31 54 45 48 52 Z" fill="#991b1b" />
      <rect x="33" y="23" width="9" height="8" rx="1.5" fill="#3b82f6" />
      <rect x="42" y="26" width="8" height="7" rx="1.5" fill="#facc15" />

      <!-- Santa body & hat -->
      <circle cx="67" cy="36" r="8" fill="#dc2626" />
      <circle cx="69" cy="24" r="5.5" fill="#fed7aa" />
      <path d="M64 25 C65 31 73 31 74 25 Z" fill="#ffffff" />
      <path d="M62 21 Q68 10 77 18 L74 22 L63 22 Z" fill="#dc2626" />
      <rect x="62" y="20" width="13" height="3" rx="1.5" fill="#ffffff" />
      <circle cx="77" cy="18" r="2.2" fill="#ffffff" />

      <!-- Sleigh body & golden runner -->
      <path d="M22 44 C26 57 44 62 78 60 C92 59 102 51 103 43 L87 43 C84 49 74 51 54 51 L41 44 Z" fill="#b91c1c" stroke="#facc15" stroke-width="1.5" />
      <path d="M14 68 L94 68 C105 68 112 61 108 55" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" />
      <path d="M36 60 L34 68 M76 60 L74 68" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" />

      <!-- Reindeer 1 (back) -->
      <g transform="translate(154 24)">
        <ellipse cx="26" cy="22" rx="13" ry="6.5" fill="#92400e" />
        <path d="M34 20 L39 10 L46 11 L43 16 L37 23 Z" fill="#92400e" />
        <path d="M40 10 L38 3 M40 6 L43 4 M42 10 L45 4" stroke="#d97706" stroke-width="1.4" stroke-linecap="round" />
        <path d="M17 26 L11 36 M21 27 L20 37 M32 26 L36 36 M36 25 L43 32" stroke="#78350f" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="13" cy="20" r="2" fill="#fef3c7" />
      </g>

      <!-- Reindeer 2 (lead / Rudolph) -->
      <g transform="translate(198 21)">
        <ellipse cx="26" cy="22" rx="13.5" ry="6.8" fill="#b45309" />
        <path d="M35 20 L40 10 L48 11 L44 16 L38 23 Z" fill="#b45309" />
        <path d="M41 10 L39 2 M41 6 L44 3 M43 10 L47 3" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round" />
        <path d="M17 26 L10 36 M22 27 L21 37 M33 26 L38 36 M37 25 L45 31" stroke="#92400e" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="13" cy="20" r="2" fill="#fef3c7" />
        <circle cx="48" cy="12" r="2.6" fill="#ef4444" />
        <circle cx="48" cy="12" r="4.8" fill="#ef4444" fill-opacity="0.35" />
      </g>
    </svg>
  `;

  function isMobileViewport() {
    return window.innerWidth < 640;
  }

  function ensureEffectContainers() {
    let backdrop = document.getElementById("xmas-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "xmas-backdrop";
      backdrop.setAttribute("aria-hidden", "true");
      backdrop.innerHTML = `
        <div id="xmas-light-sky"></div>
        <div id="xmas-dark-sky">
          <div id="xmas-stars"></div>
        </div>
      `;
      document.body.prepend(backdrop);
    } else if (!document.getElementById("xmas-stars")) {
      const darkSky = document.getElementById("xmas-dark-sky");
      if (darkSky) {
        const starsEl = document.createElement("div");
        starsEl.id = "xmas-stars";
        darkSky.appendChild(starsEl);
      }
    }

    let nightActors = document.getElementById("xmas-night-actors");
    if (!nightActors) {
      nightActors = document.createElement("div");
      nightActors.id = "xmas-night-actors";
      nightActors.setAttribute("aria-hidden", "true");
      backdrop.after(nightActors);
    }

    snowCanvas = document.getElementById("xmas-snow-canvas");
    if (!snowCanvas) {
      snowCanvas = document.createElement("canvas");
      snowCanvas.id = "xmas-snow-canvas";
      snowCanvas.setAttribute("aria-hidden", "true");
      nightActors.after(snowCanvas);
    }

    let snowGround = document.getElementById("xmas-snow-ground");
    if (!snowGround) {
      snowGround = document.createElement("div");
      snowGround.id = "xmas-snow-ground";
      snowGround.setAttribute("aria-hidden", "true");
      snowCanvas.after(snowGround);
    }
    if (!snowGround.querySelector(".xmas-snow-ground-svg")) {
      snowGround.innerHTML = SNOW_GROUND_SVG;
    }

    let treeWrap = document.getElementById("xmas-tree-wrap");
    if (!treeWrap) {
      treeWrap = document.createElement("div");
      treeWrap.id = "xmas-tree-wrap";
      treeWrap.setAttribute("aria-hidden", "true");
      snowGround.after(treeWrap);
    }
    if (!treeWrap.querySelector("svg")) {
      treeWrap.innerHTML = CHRISTMAS_TREE_SVG;
    }
  }

  function populateStars() {
    const starsContainer = document.getElementById("xmas-stars");
    if (!starsContainer || starsContainer.children.length > 0) return;

    const starCount = isMobileViewport() ? 36 : 68;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < starCount; i += 1) {
      const star = document.createElement("span");
      const size = (Math.random() * 2 + 1).toFixed(1);
      star.className = "xmas-star";
      star.style.setProperty("--star-size", `${size}px`);
      star.style.setProperty(
        "--star-color",
        Math.random() > 0.25 ? "#ffffff" : "#93c5fd",
      );
      star.style.top = `${(Math.random() * 92).toFixed(2)}%`;
      star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      star.style.setProperty(
        "--star-duration",
        `${(Math.random() * 3 + 2.2).toFixed(1)}s`,
      );
      star.style.setProperty(
        "--star-delay",
        `${(Math.random() * -4).toFixed(1)}s`,
      );
      fragment.appendChild(star);
    }
    starsContainer.appendChild(fragment);
  }

  function populateNightActors() {
    const nightActors = document.getElementById("xmas-night-actors");
    if (!nightActors || nightActors.children.length > 0) return;

    const fragment = document.createDocumentFragment();
    const meteorConfigs = [
      { top: "7%", left: "86%", duration: "8.2s", delay: "-1.5s" },
      { top: "14%", left: "62%", duration: "9.8s", delay: "-5.2s" },
      { top: "5%", left: "44%", duration: "10.6s", delay: "-8.4s" },
      { top: "20%", left: "92%", duration: "11.4s", delay: "-3.6s" },
    ];

    meteorConfigs.forEach((config) => {
      const meteor = document.createElement("span");
      meteor.className = "xmas-shooting-star";
      meteor.style.setProperty("--top", config.top);
      meteor.style.setProperty("--left", config.left);
      meteor.style.setProperty("--fall-duration", config.duration);
      meteor.style.setProperty("--fall-delay", config.delay);
      fragment.appendChild(meteor);
    });

    const santa = document.createElement("div");
    santa.className = "xmas-santa-flight";
    santa.innerHTML = SANTA_SLEIGH_SVG;
    fragment.appendChild(santa);

    nightActors.appendChild(fragment);
  }

  function createSnowflake(randomY = false) {
    const mobile = isMobileViewport();
    const radius = mobile
      ? Math.random() * 1.9 + 1.1
      : Math.random() * 2.6 + 1.3;
    return {
      x: Math.random() * (viewportWidth || window.innerWidth),
      y: randomY
        ? Math.random() * (viewportHeight || window.innerHeight)
        : -radius * 2 - Math.random() * 24,
      radius,
      speedY: mobile ? Math.random() * 24 + 26 : Math.random() * 34 + 30,
      driftX: Math.random() * 10 - 5,
      swayAmp: Math.random() * 16 + 8,
      swayFreq: Math.random() * 1.1 + 0.6,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.42,
    };
  }

  function resizeSnowCanvas() {
    if (!snowCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;

    snowCanvas.width = Math.floor(viewportWidth * dpr);
    snowCanvas.height = Math.floor(viewportHeight * dpr);
    snowCtx = snowCanvas.getContext("2d");
    if (snowCtx) {
      snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const targetCount = isMobileViewport() ? 38 : 80;
    if (snowflakes.length === 0) {
      for (let i = 0; i < targetCount; i += 1) {
        snowflakes.push(createSnowflake(true));
      }
    } else if (snowflakes.length > targetCount) {
      snowflakes.length = targetCount;
    } else {
      while (snowflakes.length < targetCount) {
        snowflakes.push(createSnowflake(true));
      }
    }
  }

  function drawSnowflakes(dt) {
    if (!snowCtx || !viewportWidth || !viewportHeight) return;
    snowCtx.clearRect(0, 0, viewportWidth, viewportHeight);

    const dark = currentDarkMode;
    for (let i = 0; i < snowflakes.length; i += 1) {
      const flake = snowflakes[i];
      if (dt > 0) {
        flake.phase += flake.swayFreq * dt;
        flake.y += flake.speedY * dt;
        flake.x +=
          (flake.driftX + Math.sin(flake.phase) * flake.swayAmp) * dt;

        if (flake.y - flake.radius > viewportHeight) {
          snowflakes[i] = createSnowflake(false);
          continue;
        }
        if (flake.x < -12) flake.x = viewportWidth + 10;
        else if (flake.x > viewportWidth + 12) flake.x = -10;
      }

      if (!dark) {
        // Subtle icy halo improves visibility on bright surfaces without expensive shadowBlur
        snowCtx.fillStyle = `rgba(148, 184, 224, ${(flake.alpha * 0.34).toFixed(3)})`;
        snowCtx.beginPath();
        snowCtx.arc(flake.x, flake.y, flake.radius + 0.9, 0, Math.PI * 2);
        snowCtx.fill();
      }

      const opacity = dark ? flake.alpha * 0.85 : flake.alpha;
      snowCtx.fillStyle = `rgba(255, 255, 255, ${opacity.toFixed(3)})`;
      snowCtx.beginPath();
      snowCtx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      snowCtx.fill();
    }
  }

  function tickSnow(timestamp) {
    if (isEffectsPaused || reducedMotionQuery.matches) {
      rafId = 0;
      lastFrameTime = 0;
      return;
    }

    const dt = lastFrameTime
      ? Math.min((timestamp - lastFrameTime) / 1000, 0.05)
      : 0.016;
    lastFrameTime = timestamp;

    drawSnowflakes(dt);
    rafId = window.requestAnimationFrame(tickSnow);
  }

  function stopSnowLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastFrameTime = 0;
  }

  function startSnowLoop() {
    if (isEffectsPaused) return;
    if (reducedMotionQuery.matches) {
      stopSnowLoop();
      drawSnowflakes(0);
      return;
    }
    if (!rafId) {
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tickSnow);
    }
  }

  function resetNightActorAnimations() {
    const nightActors = document.getElementById("xmas-night-actors");
    if (!nightActors) return;
    const animated = nightActors.querySelectorAll(
      ".xmas-shooting-star, .xmas-santa-flight",
    );
    animated.forEach((node) => {
      node.style.animation = "none";
      void node.offsetWidth;
      node.style.animation = "";
    });
  }

  function syncThemeEffects() {
    const nextDark = root.classList.contains("dark");
    root.dataset.themeEffects = nextDark ? "dark" : "light";

    if (nextDark !== currentDarkMode) {
      currentDarkMode = nextDark;
      if (modeSwitchTimer) {
        window.clearTimeout(modeSwitchTimer);
        modeSwitchTimer = 0;
      }
      if (nextDark) {
        resetNightActorAnimations();
      }
      modeSwitchTimer = window.setTimeout(() => {
        modeSwitchTimer = 0;
        drawSnowflakes(0);
      }, 60);
    }
  }

  let pauseEffectModals = [];

  function syncMotionState() {
    const modalOpen = pauseEffectModals.some(
      (modal) => !modal.classList.contains("hidden"),
    );
    const hidden = document.visibilityState === "hidden" || document.hidden;
    isEffectsPaused = hidden || modalOpen;
    root.classList.toggle("effects-paused", isEffectsPaused);

    if (isEffectsPaused || reducedMotionQuery.matches) {
      stopSnowLoop();
      if (reducedMotionQuery.matches && !isEffectsPaused) {
        drawSnowflakes(0);
      }
    } else {
      startSnowLoop();
    }
  }

  function handleResize() {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeTimer = 0;
      resizeSnowCanvas();
      if (reducedMotionQuery.matches) drawSnowflakes(0);
    }, 150);
  }

  function initChristmasEffects() {
    pauseEffectModals = Array.from(
      document.querySelectorAll("[data-pause-background-effects]"),
    );
    ensureEffectContainers();
    populateStars();
    populateNightActors();
    resizeSnowCanvas();
    syncThemeEffects();
    syncMotionState();

    const themeObserver = new MutationObserver((mutations) => {
      if (mutations.some((mutation) => mutation.attributeName === "class")) {
        syncThemeEffects();
      }
    });
    themeObserver.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const modalObserver = new MutationObserver(syncMotionState);
    pauseEffectModals.forEach((modal) => {
      modalObserver.observe(modal, {
        attributes: true,
        attributeFilter: ["class"],
      });
    });

    document.addEventListener("visibilitychange", syncMotionState);
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener(
      "pagehide",
      () => {
        stopSnowLoop();
        if (resizeTimer) {
          window.clearTimeout(resizeTimer);
          resizeTimer = 0;
        }
        if (modeSwitchTimer) {
          window.clearTimeout(modeSwitchTimer);
          modeSwitchTimer = 0;
        }
      },
      { passive: true },
    );

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", syncMotionState);
    } else if (reducedMotionQuery.addListener) {
      reducedMotionQuery.addListener(syncMotionState);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChristmasEffects, {
      once: true,
    });
  } else {
    initChristmasEffects();
  }
})();

// === WEB-TT APPLE WINTER EFFECTS V1 JS START ===
(() => {
  if (window.__WEB_TT_APPLE_WINTER_V1__) return;
  window.__WEB_TT_APPLE_WINTER_V1__ = true;

  const REDUCED_MOTION =
    Boolean(window.matchMedia) &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const MESSAGES = {
    vi: [
      "Ho ho ho! Giáng sinh an lành!",
      "Chúc bạn mùa đông thật ấm áp!",
      "Cảm ơn bạn đã ghé Thanh Wind!",
      "Chạm tiếp để gọi thêm tuyết lấp lánh!",
      "Quà Noel đang bay tới rồi đây!",
    ],
    en: [
      "Ho ho ho! Merry Christmas!",
      "Wishing you a cozy winter!",
      "Thanks for visiting Thanh Wind!",
      "Tap again for extra sparkles!",
      "Holiday magic is on the way!",
    ],
    zh: [
      "呵呵呵！圣诞快乐！",
      "祝你这个冬天温暖愉快！",
      "感谢访问 Thanh Wind！",
      "再点一次召唤雪花魔法！",
      "圣诞礼物正在派送中！",
    ],
  };

  const SANTA_SVG = `
    <span class="webtt-santa-svg-wrap" aria-hidden="true">
      <svg viewBox="0 0 214 74" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="webttSleighGrad" x1="28" y1="28" x2="96" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f43f5e"/>
            <stop offset="55%" stop-color="#e11d48"/>
            <stop offset="100%" stop-color="#be123c"/>
          </linearGradient>
          <linearGradient id="webttHatGrad" x1="48" y1="8" x2="66" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fb7185"/>
            <stop offset="100%" stop-color="#dc2626"/>
          </linearGradient>
        </defs>
        <!-- Vet sao duoi xe -->
        <circle cx="10" cy="40" r="2.2" fill="#93c5fd" opacity="0.8"/>
        <circle cx="19" cy="34" r="1.5" fill="#fde047" opacity="0.9"/>
        <circle cx="24" cy="46" r="1.8" fill="#bfdbfe" opacity="0.75"/>
        <!-- Hop qua tren xe -->
        <rect x="33" y="24" width="13" height="12" rx="2.5" fill="#0ea5e9"/>
        <rect x="38.5" y="24" width="2.2" height="12" fill="#fde047"/>
        <rect x="33" y="28.8" width="13" height="2.2" fill="#fde047"/>
        <rect x="40" y="19" width="10" height="9" rx="2" fill="#22c55e" transform="rotate(-12 45 23.5)"/>
        <rect x="44" y="19" width="1.8" height="9" fill="#fef08a" transform="rotate(-12 45 23.5)"/>
        <!-- Ong gia Noel -->
        <circle cx="62" cy="24" r="6.8" fill="#fed7aa"/>
        <path d="M55.5 26.5c0 4.8 3.2 8.2 6.8 8.2 3.7 0 6.7-3.2 6.7-8.2-2.2 1.2-4.4 1.6-6.7 1.6-2.4 0-4.6-.4-6.8-1.6z" fill="#ffffff"/>
        <circle cx="64.5" cy="23.2" r="0.95" fill="#1e293b"/>
        <circle cx="60.4" cy="23.2" r="0.9" fill="#1e293b"/>
        <circle cx="67.2" cy="25.2" r="1.3" fill="#fda4af" opacity="0.8"/>
        <!-- Mu Noel -->
        <path d="M54.5 19.8c1-7 6.8-11 12.2-10.2-1.8 2.4-2.4 5.2-2 10.2H54.5z" fill="url(#webttHatGrad)"/>
        <rect x="53.5" y="18.2" width="15.5" height="4" rx="2" fill="#ffffff"/>
        <circle cx="48.5" cy="14" r="2.7" fill="#ffffff"/>
        <path d="M65.8 9.8c-5.8-1.2-12.5.4-16 3.7" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Than ao Noel & tay vay -->
        <path d="M52 38c1.2-6 5-9.5 10.5-9.5s9.2 3.5 10 9.5H52z" fill="#dc2626"/>
        <rect x="60.5" y="29" width="3.5" height="9" rx="1" fill="#ffffff"/>
        <path d="M70 33l8-6" stroke="#dc2626" stroke-width="4.2" stroke-linecap="round"/>
        <circle cx="79.2" cy="26.2" r="2.4" fill="#ffffff"/>
        <!-- Day cuong vang -->
        <path d="M89 41c18-2 36 0 60-6" stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>
        <path d="M89 44c22-1 45 0 74-5" stroke="#fcd34d" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>
        <!-- Than xe truot tuyet -->
        <path d="M29 36c6 0 11 1 18 1h36c6 0 10-3.5 11.5-8.5 2.5 5 1 19.5-7 22.5H41c-8.5 0-12.5-6-12-15z" fill="url(#webttSleighGrad)"/>
        <path d="M30 36h53c5.5 0 9.5-2.6 11-7" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>
        <!-- Thanh truot duoi -->
        <path d="M24 58h65c7 0 11.5-3.2 12-8.2" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
        <path d="M40 50.5v7.5M74 50.5v7.5" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Tuan loc phu phia sau -->
        <g transform="translate(115, 22)" opacity="0.88">
          <ellipse cx="18" cy="20" rx="11.5" ry="6.4" fill="#92400e"/>
          <path d="M26 17l5-8.5" stroke="#92400e" stroke-width="5.2" stroke-linecap="round"/>
          <ellipse cx="34" cy="9" rx="5.2" ry="3.5" fill="#92400e"/>
          <path d="M31 6l-2.5-5M32.5 5.5l1.5-5.5" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M10 25l-4.5 9M25 25l5.5 9.5" stroke="#78350f" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <!-- Tuan loc dan dau -->
        <g transform="translate(152, 20)">
          <path d="M5 17c-2-1-4 0-3 2.5" stroke="#fef3c7" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="18" cy="20.5" rx="12.5" ry="7" fill="#b45309"/>
          <path d="M27 17.5l5.5-9" stroke="#b45309" stroke-width="5.8" stroke-linecap="round"/>
          <ellipse cx="36" cy="8.5" rx="6" ry="3.8" fill="#b45309"/>
          <circle cx="42" cy="8.5" r="2.7" fill="#fb7185"/>
          <circle cx="42" cy="8.5" r="5.2" fill="#fb7185" opacity="0.24"/>
          <circle cx="37.2" cy="7.2" r="0.9" fill="#0f172a"/>
          <!-- Gac tuan loc -->
          <path d="M33.2 5.2l-2.8-6.5M32 1.8l-3.4-.8M35 5.2l1.8-6.5M36.1 1.5l3.2-.6" stroke="#78350f" stroke-width="1.7" stroke-linecap="round"/>
          <!-- Vong co vang -->
          <path d="M26 14.5l5.8 3.2" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="32.2" cy="18" r="1.7" fill="#fde047"/>
          <!-- Chan chay -->
          <path d="M10 26l-6.5 9.5M14 27l-2.5 9M25 26l6 9.5M28 24.5l9 6.5" stroke="#92400e" stroke-width="2.7" stroke-linecap="round"/>
        </g>
      </svg>
    </span>
  `;

  function getLang() {
    const htmlLang = (document.documentElement.lang || "vi").toLowerCase();
    if (htmlLang.startsWith("en")) return "en";
    if (htmlLang.startsWith("zh")) return "zh";
    return "vi";
  }

  function isDarkMode() {
    return document.documentElement.classList.contains("dark");
  }

  function isOverlayOpen() {
    return document.documentElement.classList.contains("webtt-dock-hidden");
  }

  function isMobileViewport() {
    return window.innerWidth <= 767;
  }

  function getHeaderClearance() {
    const header = document.querySelector("header");
    if (header) {
      const rect = header.getBoundingClientRect();
      if (rect.height > 20 && rect.height < 140) {
        return Math.max(rect.bottom, rect.height) + 8;
      }
    }
    return isMobileViewport() ? 68 : 82;
  }

  function playGentleBell() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [1318.5, 1760].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.085 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.36);
      });
      window.setTimeout(() => {
        try { ctx.close(); } catch (_) {}
      }, 650);
    } catch (_) {}
  }

  function hideLegacySnowElements() {
    try {
      const selectors = [
        'canvas[id*="snow" i]:not(#webtt-apple-snow)',
        'canvas[class*="snow" i]:not(#webtt-apple-snow)',
        '.snowflake',
        '.snowflakes',
        '.snow-flake',
        '.snow-layer',
        '.snow-overlay',
        '.snow-container',
        '#snowfall',
        '.snowfall',
        '#snow-canvas',
      ];
      document.querySelectorAll(selectors.join(",")).forEach((el) => {
        const tag = el.tagName;
        if (
          tag === "HTML" ||
          tag === "BODY" ||
          tag === "MAIN" ||
          tag === "HEADER" ||
          tag === "FOOTER"
        ) {
          return;
        }
        el.style.setProperty("display", "none", "important");
      });
    } catch (_) {}
  }

  function initWinterEffects() {
    if (!document.body) return;
    hideLegacySnowElements();

    // 1. Canvas tuyet roi nhe GPU
    const canvas = document.createElement("canvas");
    canvas.id = "webtt-apple-snow";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let vw = window.innerWidth || 360;
    let vh = window.innerHeight || 640;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let flakes = [];
    let sparkles = [];
    let rafId = 0;
    let lastTs = 0;
    let lastTrailTs = 0;
    let toastTimer = null;
    let msgCursor = 0;
    let resizeTimer = null;

    function createFlake(randomY) {
      const isMobile = vw <= 767;
      const r = isMobile ? 1.3 + Math.random() * 2.5 : 1.5 + Math.random() * 3.1;
      return {
        x: Math.random() * vw,
        y: randomY ? Math.random() * vh : -10 - Math.random() * 28,
        r,
        vy: (isMobile ? 22 : 28) + Math.random() * (isMobile ? 34 : 42) + r * 4,
        driftAmp: 10 + Math.random() * 18,
        driftFreq: 0.4 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.48,
        isStar: Math.random() < 0.16 && r > 2.1,
        tintBlue: Math.random() < 0.42,
      };
    }

    function resizeCanvas() {
      vw = window.innerWidth || 360;
      vh = window.innerHeight || 640;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = vw <= 767 ? 28 : vw <= 1180 ? 40 : 52;
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    // 2. Lop Ong gia Noel bay ngang & tuong tac
    let santaLayer = null;
    let santaBtn = null;
    let santaToast = null;

    const santa = {
      active: false,
      dir: 1,
      x: -240,
      y: 90,
      baseY: 90,
      w: vw <= 767 ? 122 : 158,
      h: vw <= 767 ? 46 : 60,
      startTs: 0,
      duration: 14000,
      nextPassAt: performance.now() + 2100,
      hopUntil: 0,
    };

    function spawnBurst(cx, cy, count, isGiftBurst) {
      const dark = isDarkMode();
      const palette = dark
        ? ["#ffffff", "#93c5fd", "#fde047", "#fb7185"]
        : ["#0071e3", "#38bdf8", "#f59e0b", "#e11d48"];

      for (let i = 0; i < count; i++) {
        if (sparkles.length > 95) sparkles.shift();
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 38 + Math.random() * 115;
        sparkles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 22,
          life: 0,
          maxLife: 0.65 + Math.random() * 0.55,
          size: 2.2 + Math.random() * 2.8,
          color: palette[i % palette.length],
          kind: "spark",
        });
      }

      if (isGiftBurst) {
        for (let g = 0; g < 2; g++) {
          if (sparkles.length > 95) sparkles.shift();
          sparkles.push({
            x: cx + (g === 0 ? -12 : 14),
            y: cy + 6,
            vx: (g === 0 ? -1 : 1) * (18 + Math.random() * 24),
            vy: 35 + Math.random() * 25,
            life: 0,
            maxLife: 1.85,
            size: 9,
            color: g === 0 ? "#e11d48" : "#0071e3",
            kind: "gift",
          });
        }
      }
    }

    function showGreetingToast(anchorX, anchorY) {
      if (!santaToast) return;
      const list = MESSAGES[getLang()] || MESSAGES.vi;
      const text = list[msgCursor % list.length];
      msgCursor += 1;
      santaToast.textContent = text;

      const approxW = Math.min(280, Math.max(185, text.length * 7.6 + 28));
      const minX = 14;
      const maxX = Math.max(minX, vw - approxW - 14);
      const tx = Math.min(maxX, Math.max(minX, anchorX - approxW / 2));
      const headerFloor = getHeaderClearance();
      const ty = Math.min(vh - 110, Math.max(headerFloor, anchorY + 8));

      santaToast.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(1)`;
      santaToast.classList.add("is-visible");

      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        if (!santaToast) return;
        santaToast.classList.remove("is-visible");
        santaToast.style.transform = `translate3d(${tx.toFixed(1)}px, ${(ty - 8).toFixed(1)}px, 0) scale(0.94)`;
      }, 2500);
    }

    function startSantaPass(nowTs) {
      if (!santaBtn || REDUCED_MOTION) return;
      santa.w = vw <= 767 ? 122 : 158;
      santa.h = vw <= 767 ? 46 : 60;
      santa.dir = Math.random() < 0.6 ? 1 : -1;
      const topMin = getHeaderClearance();
      const band = vw <= 767 ? Math.min(72, vh * 0.1) : Math.min(110, vh * 0.14);
      santa.baseY = topMin + Math.random() * band;
      santa.startTs = nowTs;
      santa.duration = vw <= 767
        ? 10500 + Math.random() * 2500
        : 14500 + Math.random() * 3500;
      santa.active = true;
      santaBtn.setAttribute("data-dir", String(santa.dir));
      santaBtn.classList.add("is-flying");
    }

    if (!REDUCED_MOTION) {
      santaLayer = document.createElement("div");
      santaLayer.id = "webtt-santa-layer";

      santaBtn = document.createElement("button");
      santaBtn.id = "webtt-santa-btn";
      santaBtn.type = "button";
      santaBtn.setAttribute("aria-label", "Santa Claus");
      santaBtn.setAttribute("data-dir", "1");
      santaBtn.innerHTML = SANTA_SVG;

      santaToast = document.createElement("div");
      santaToast.id = "webtt-santa-toast";
      santaToast.setAttribute("role", "status");
      santaToast.setAttribute("aria-live", "polite");

      santaLayer.appendChild(santaBtn);
      santaLayer.appendChild(santaToast);
      document.body.appendChild(santaLayer);

      santaBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!santa.active || isOverlayOpen()) return;
        const cx = santa.x + santa.w * 0.5;
        const cy = santa.y + santa.h * 0.48;
        santa.hopUntil = performance.now() + 440;
        spawnBurst(cx, cy, 18, true);
        showGreetingToast(cx, santa.y + santa.h);
        playGentleBell();
        try {
          if (typeof navigator.vibrate === "function") navigator.vibrate(10);
        } catch (_) {}
      });
    }

    function drawSnowflakeShape(x, y, r, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, r * 0.34);
      ctx.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-r * 1.15, 0);
        ctx.lineTo(r * 1.15, 0);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
      ctx.restore();
    }

    function renderFrame(ts, dt, animate) {
      ctx.clearRect(0, 0, vw, vh);
      const dark = isDarkMode();

      // Ve tuyet roi
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (animate) {
          f.y += f.vy * dt;
          f.x += Math.sin(ts * 0.001 * f.driftFreq + f.phase) * f.driftAmp * dt;
          if (f.y > vh + 12) {
            f.y = -10;
            f.x = Math.random() * vw;
          }
          if (f.x > vw + 14) f.x = -12;
          else if (f.x < -14) f.x = vw + 12;
        }

        if (dark) {
          const core = f.tintBlue
            ? `rgba(147, 197, 253, ${(f.alpha * 0.78).toFixed(2)})`
            : `rgba(241, 245, 249, ${(f.alpha * 0.85).toFixed(2)})`;
          if (f.isStar) {
            drawSnowflakeShape(f.x, f.y, f.r, core);
          } else {
            ctx.beginPath();
            ctx.fillStyle = core;
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Light mode: vien xanh bang nhe de tuyet noi ro tren nen trang xanh
          const halo = `rgba(125, 185, 248, ${(f.alpha * 0.42).toFixed(2)})`;
          const core = f.tintBlue
            ? `rgba(96, 165, 250, ${(f.alpha * 0.56).toFixed(2)})`
            : `rgba(255, 255, 255, ${(Math.min(1, f.alpha + 0.1)).toFixed(2)})`;
          if (f.isStar) {
            drawSnowflakeShape(f.x, f.y, f.r, `rgba(59, 130, 246, ${(f.alpha * 0.52).toFixed(2)})`);
          } else {
            ctx.beginPath();
            ctx.fillStyle = halo;
            ctx.arc(f.x, f.y, f.r + 1.15, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.fillStyle = core;
            ctx.arc(f.x, f.y, f.r * 0.85, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Cap nhat ong gia Noel
      if (animate && santaBtn && !REDUCED_MOTION) {
        if (!santa.active) {
          if (ts >= santa.nextPassAt && !isOverlayOpen()) {
            startSantaPass(ts);
          }
        } else {
          const progress = (ts - santa.startTs) / santa.duration;
          if (progress >= 1) {
            santa.active = false;
            santaBtn.classList.remove("is-flying");
            santaBtn.style.transform = "translate3d(-320px, -120px, 0)";
            santa.nextPassAt = ts + 16000 + Math.random() * 8000;
          } else {
            const startX = santa.dir === 1 ? -santa.w - 30 : vw + 30;
            const endX = santa.dir === 1 ? vw + 30 : -santa.w - 30;
            santa.x = startX + (endX - startX) * progress;

            let hopOffset = 0;
            if (ts < santa.hopUntil) {
              const hp = 1 - (santa.hopUntil - ts) / 440;
              hopOffset = -Math.sin(hp * Math.PI) * 18;
            }
            const wave = Math.sin(progress * Math.PI * 5) * (vw <= 767 ? 5 : 8);
            santa.y = santa.baseY + wave + hopOffset;
            santaBtn.style.transform = `translate3d(${santa.x.toFixed(1)}px, ${santa.y.toFixed(1)}px, 0)`;

            if (!isOverlayOpen() && ts - lastTrailTs > 130) {
              lastTrailTs = ts;
              if (sparkles.length < 90) {
                const tailX = santa.dir === 1 ? santa.x + 12 : santa.x + santa.w - 12;
                const tailY = santa.y + santa.h * 0.56 + (Math.random() - 0.5) * 12;
                sparkles.push({
                  x: tailX,
                  y: tailY,
                  vx: -santa.dir * (10 + Math.random() * 14),
                  vy: 8 + Math.random() * 14,
                  life: 0,
                  maxLife: 0.72,
                  size: 1.6 + Math.random() * 1.6,
                  color: dark ? "#93c5fd" : "#38bdf8",
                  kind: "trail",
                });
              }
            }
          }
        }
      }

      // Ve tia sang lap lanh & hop qua roi khi tuong tac
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const p = sparkles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        const ratio = 1 - p.life / p.maxLife;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.kind === "spark") p.vy += 120 * dt;
        if (p.kind === "gift") {
          p.vy += 45 * dt;
          ctx.save();
          ctx.globalAlpha = Math.max(0, ratio);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.life * 2.4);
          const s = p.size;
          ctx.fillStyle = p.color;
          ctx.fillRect(-s / 2, -s / 2, s, s);
          ctx.fillStyle = "#fde047";
          ctx.fillRect(-s / 2, -1, s, 2);
          ctx.fillRect(-1, -s / 2, 2, s);
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = Math.max(0, ratio);
          ctx.beginPath();
          ctx.fillStyle = p.color;
          ctx.arc(p.x, p.y, p.size * Math.max(0.35, ratio), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    function loop(ts) {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      renderFrame(ts, dt, true);
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (REDUCED_MOTION) {
        renderFrame(performance.now(), 0.016, false);
        return;
      }
      if (!rafId && !document.hidden) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(loop);
      }
    }

    resizeCanvas();
    startLoop();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden) {
        startLoop();
      }
    });

    window.addEventListener("resize", () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeCanvas();
        if (REDUCED_MOTION) renderFrame(performance.now(), 0.016, false);
      }, 150);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWinterEffects, { once: true });
  } else {
    initWinterEffects();
  }
})();
// === WEB-TT APPLE WINTER EFFECTS V1 JS END ===
