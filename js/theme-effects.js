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

// === WEB-TT LEAN EFFECTS V6 JS START ===
(() => {
  if (window.__WEB_TT_LEAN_FX_V6__) return;
  window.__WEB_TT_LEAN_FX_V6__ = true;
  if (document.documentElement.classList.contains("webtt-seasonal-on")) return;

  const cleanHeavyDecor = () => {
    document.querySelectorAll(
      '#webtt-apple-snow, #webtt-santa-layer, canvas[id*="snow" i], canvas[class*="snow" i], .snowflake, .snowflakes, #snowfall, .snowfall, #snow-canvas, .holiday-decor',
    ).forEach((el) => {
      if (/^(HTML|BODY|MAIN|HEADER|FOOTER)$/i.test(el.tagName)) return;
      el.remove();
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", cleanHeavyDecor, { once: true });
  } else {
    cleanHeavyDecor();
  }
})();
// === WEB-TT LEAN EFFECTS V6 JS END ===
