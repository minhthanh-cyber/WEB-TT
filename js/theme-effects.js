/* LOCKED THEME EFFECTS - DO NOT OVERWRITE */

(() => {
  const root = document.documentElement;
  const breezeContainer = document.querySelector(
    "#breeze-landscape .breeze-leaves",
  );
  const spaceFx = document.getElementById("space-fx");

  const leafPalettes = [
    { light: "#bbf7d0", main: "#4ade80", dark: "#16a34a" },
    { light: "#a7f3d0", main: "#34d399", dark: "#059669" },
    { light: "#d9f99d", main: "#84cc16", dark: "#4d7c0f" },
    { light: "#86efac", main: "#22c55e", dark: "#15803d" },
  ];

  function createLeaves() {
    if (!breezeContainer || breezeContainer.children.length > 0) return;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 16; i += 1) {
      const leaf = document.createElement("span");
      const palette = leafPalettes[i % leafPalettes.length];
      leaf.className = "breeze-leaf";
      leaf.style.setProperty(
        "--leaf-size",
        `${(Math.random() * 10 + 13).toFixed(1)}px`,
      );
      leaf.style.setProperty(
        "--leaf-top",
        `${(Math.random() * 72 + 4).toFixed(1)}%`,
      );
      leaf.style.setProperty(
        "--leaf-duration",
        `${(Math.random() * 6 + 9).toFixed(1)}s`,
      );
      leaf.style.setProperty(
        "--leaf-delay",
        `${(Math.random() * -12).toFixed(1)}s`,
      );
      leaf.style.setProperty(
        "--leaf-rotation",
        `${Math.floor(Math.random() * 70 - 35)}deg`,
      );
      leaf.style.setProperty(
        "--leaf-opacity",
        (Math.random() * 0.25 + 0.62).toFixed(2),
      );
      leaf.style.setProperty("--leaf-light", palette.light);
      leaf.style.setProperty("--leaf-main", palette.main);
      leaf.style.setProperty("--leaf-dark", palette.dark);
      fragment.appendChild(leaf);
    }
    breezeContainer.appendChild(fragment);
  }

  function createCosmicEffects() {
    if (!spaceFx || spaceFx.children.length > 0) return;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 70; i += 1) {
      const star = document.createElement("span");
      const size = (Math.random() * 2.2 + 1).toFixed(1);
      star.className = "cosmic-star";
      star.style.setProperty("--star-size", `${size}px`);
      star.style.setProperty("--star-color", Math.random() > 0.25 ? "#ffffff" : "#93c5fd");
      star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
      star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      star.style.setProperty(
        "--duration",
        `${(Math.random() * 3 + 2).toFixed(1)}s`,
      );
      star.style.setProperty("--delay", `${(Math.random() * 4).toFixed(1)}s`);
      fragment.appendChild(star);
    }

    const meteorConfigs = [
      { top: "6%", left: "82%", duration: "5.5s", delay: "0.5s" },
      { top: "14%", left: "95%", duration: "6.8s", delay: "2.4s" },
      { top: "4%", left: "58%", duration: "6.2s", delay: "4.1s" },
      { top: "24%", left: "92%", duration: "7.5s", delay: "5.8s" },
      { top: "10%", left: "42%", duration: "5.8s", delay: "7.3s" },
      { top: "20%", left: "72%", duration: "6.5s", delay: "9.0s" },
    ];

    meteorConfigs.forEach((config) => {
      const meteor = document.createElement("span");
      meteor.className = "shooting-star";
      meteor.style.setProperty("--top", config.top);
      meteor.style.setProperty("--left", config.left);
      meteor.style.setProperty("--fall-duration", config.duration);
      meteor.style.setProperty("--fall-delay", config.delay);
      fragment.appendChild(meteor);
    });

    spaceFx.appendChild(fragment);
  }

  function syncThemeEffects() {
    root.dataset.themeEffects = root.classList.contains("dark") ? "dark" : "light";
  }

  createLeaves();
  createCosmicEffects();
  syncThemeEffects();

  const observer = new MutationObserver((mutations) => {
    if (mutations.some((mutation) => mutation.attributeName === "class")) {
      syncThemeEffects();
    }
  });

  observer.observe(root, { attributes: true, attributeFilter: ["class"] });

  const pauseEffectModals = Array.from(
    document.querySelectorAll("[data-pause-background-effects]"),
  );
  const modalObserver = new MutationObserver(syncMotionState);

  function syncMotionState() {
    const modalOpen = pauseEffectModals.some(
      (modal) => !modal.classList.contains("hidden"),
    );
    root.classList.toggle("effects-paused", document.hidden || modalOpen);
  }

  pauseEffectModals.forEach((modal) => {
    modalObserver.observe(modal, {
      attributes: true,
      attributeFilter: ["class"],
    });
  });
  document.addEventListener("visibilitychange", syncMotionState);
  syncMotionState();
})();
