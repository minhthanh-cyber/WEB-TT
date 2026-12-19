/* WEB-TT THEME EFFECTS ENGINE (V10)
 * - Light mode: tuyet roi + ong gia Noel tuong tac
 * - Dark mode : tuyet roi + sao bang + ong gia Noel tuong tac
 */
(() => {
  if (window.__WEB_TT_THEME_FX_V10__) return;
  window.__WEB_TT_THEME_FX_V10__ = true;

  const MESSAGES = {
    vi: [
      "Ho Ho Ho! Chúc bạn Giáng Sinh an lành! 🎁",
      "Chạm nữa đi, tuyết rơi dày hơn đó ❄️",
      "Nhớ mặc ấm nha, chúc một ngày thật vui! ✨",
      "Kéo hoặc nhấp đúp để mình bay vút nào! 🦌",
    ],
    en: [
      "Ho Ho Ho! Merry Christmas to you! 🎁",
      "Tap again for extra snowflakes! ❄️",
      "Stay warm and enjoy your day! ✨",
      "Drag or double-tap for turbo sleigh! 🦌",
    ],
    zh: [
      "Ho Ho Ho! 祝你圣诞快乐！🎁",
      "再点一下会有更多雪花哦 ❄️",
      "天气冷注意保暖，天天开心！✨",
      "拖动或双击让我加速起飞！🦌",
    ],
  };

  const SANTA_SVG =
    '<svg class="webtt-santa-svg" viewBox="0 0 184 74" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M84 36 C100 32, 114 34, 132 33" stroke="#d4a04a" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M12 56 Q28 65 56 64 L88 64 Q102 64 106 51" stroke="#c9933b" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
    '<path d="M31 54 L31 63 M62 54 L62 63 M82 54 L82 62" stroke="#c9933b" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M14 40 Q18 28 28 32 Q32 42 40 43 L80 43 Q91 43 93 34 L96 36 Q93 55 77 56 L28 56 Q16 56 14 40 Z" fill="#b42318"/>' +
    '<path d="M16 40 Q20 31 28 34" stroke="#f5d078" stroke-width="2" stroke-linecap="round" fill="none"/>' +
    '<path d="M30 49 L80 49" stroke="#f5d078" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M23 41 C18 24, 34 18, 42 29 L43 41 Z" fill="#067647"/>' +
    '<rect x="27" y="21" width="9" height="8" rx="1.5" fill="#f79009"/>' +
    '<path d="M31.5 21 V29 M27 25 H36" stroke="#ffffff" stroke-width="1.3"/>' +
    '<path d="M46 43 C46 28, 69 28, 70 43 Z" fill="#d92d20"/>' +
    '<path d="M46 41 H70" stroke="#1f2937" stroke-width="3"/>' +
    '<rect x="55.5" y="39" width="5" height="4" rx="0.8" fill="#f5d078"/>' +
    '<circle cx="58" cy="24" r="7.2" fill="#fbd1b7"/>' +
    '<path d="M51 24 C50 32, 66 34, 65 24 C63 29, 53 29, 51 24 Z" fill="#ffffff"/>' +
    '<path d="M51 20 C52 9, 64 9, 66 20 Z" fill="#d92d20"/>' +
    '<rect x="49.5" y="18.5" width="17" height="4" rx="2" fill="#ffffff"/>' +
    '<circle cx="48.5" cy="13.5" r="2.8" fill="#ffffff"/>' +
    '<circle cx="60.5" cy="23.2" r="1.1" fill="#1f2937"/>' +
    '<path d="M67 34 L77 27" stroke="#d92d20" stroke-width="4.2" stroke-linecap="round"/>' +
    '<circle cx="78.5" cy="26" r="2.4" fill="#ffffff"/>' +
    '<path d="M128 45 L123 60 M135 45 L133 61 M151 44 L154 60 M158 43 L165 58" stroke="#6f4328" stroke-width="3" stroke-linecap="round"/>' +
    '<ellipse cx="144" cy="40" rx="18" ry="9" fill="#8c5a3c"/>' +
    '<circle cx="126" cy="36" r="3" fill="#ffffff"/>' +
    '<path d="M155 34 C157 24, 163 21, 168 24 L173 28 L167 32 L159 38 Z" fill="#8c5a3c"/>' +
    '<path d="M161 22 L157 11 M158.5 16 L154 14 M163 21 L166 10 M164.5 15 L169 13" stroke="#5c3a21" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="173.5" cy="28" r="3.1" fill="#ef4444"/>' +
    '<circle cx="174.4" cy="27" r="0.9" fill="#ffe4e6"/>' +
    '<circle cx="164" cy="25.5" r="1.2" fill="#1f2937"/>' +
    '</svg>';

  const isDark = () => document.documentElement.classList.contains("dark");
  const getLang = () => {
    const l = (document.documentElement.lang || "vi").toLowerCase();
    return l.startsWith("en") ? "en" : l.startsWith("zh") ? "zh" : "vi";
  };
  const isReduced = () =>
    Boolean(window.matchMedia) &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let darkState = isDark();
  let canvas = null;
  let ctx = null;
  let flakes = [];
  let stars = [];
  let bursts = [];
  let nextStarIn = 1.8;
  let lastFrame = performance.now();

  let santaLayer = null;
  let santaBtn = null;
  let bubble = null;
  let bubbleText = null;
  let snoozeBtn = null;
  let santaDir = 1;
  let santaX = -160;
  let santaBaseY = 98;
  let santaBobPhase = 0;
  let santaSpeed = 72;
  let hoverSlow = false;
  let turboLeft = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let dragMoved = false;
  let suppressClickUntil = 0;
  let bubbleTimer = null;
  let snoozeTimer = null;
  let giftsCount = 0;
  let msgIdx = 0;

  const getSantaDims = () => (width <= 767 ? { w: 104, h: 41 } : { w: 132, h: 52 });
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const pickSantaLane = () => {
    const minY = width <= 767 ? 84 : 96;
    const maxY = Math.max(minY + 32, Math.min(width <= 767 ? 180 : 240, height * 0.28));
    return minY + Math.random() * (maxY - minY);
  };

  const createFlake = (randomY) => {
    const depth = Math.random();
    return {
      x: Math.random() * (width || 1280),
      y: randomY ? Math.random() * (height || 720) : -10 - Math.random() * 60,
      r: 1.2 + depth * 2.5,
      vy: (20 + depth * 32) * (isReduced() ? 0.55 : 1),
      vx: -5 + Math.random() * 10,
      swayAmp: 8 + depth * 16,
      swayFreq: 0.65 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.4 + depth * 0.46,
    };
  };

  const syncFlakeCount = () => {
    const area = (width * height) / (1280 * 720);
    const base = width <= 767 ? 38 : 62;
    const target = clamp(Math.round(base * Math.max(0.65, Math.min(1.4, area))), 28, 86);
    while (flakes.length < target) flakes.push(createFlake(true));
    if (flakes.length > target) flakes.length = target;
  };

  const resizeCanvas = (force) => {
    if (!canvas || !ctx) return;
    const nextW = window.innerWidth || document.documentElement.clientWidth || 1280;
    const nextH = window.innerHeight || document.documentElement.clientHeight || 720;
    if (!force && width && nextW === width && Math.abs(nextH - height) < 120) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = nextW;
    height = nextH;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncFlakeCount();
    santaBaseY = clamp(santaBaseY, 72, Math.max(120, height - 140));
  };

  const spawnShootingStar = () => {
    const startX = Math.random() * width * 0.82;
    const startY = Math.random() * height * 0.42;
    const angle = (22 + Math.random() * 14) * (Math.PI / 180);
    const speed = 500 + Math.random() * 260;
    stars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 90 + Math.random() * 80,
      life: 0,
      maxLife: 0.72 + Math.random() * 0.38,
    });
  };

  const spawnBurst = (cx, cy, count, turbo) => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (turbo ? 40 : 58) + Math.random() * (turbo ? 85 : 135);
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - (turbo ? 10 : 30),
        r: 1.4 + Math.random() * 2.5,
        life: 0,
        maxLife: 0.5 + Math.random() * 0.42,
        hue: i % 3 === 0 ? "gold" : i % 3 === 1 ? "red" : "snow",
      });
    }
    if (bursts.length > 120) bursts.splice(0, bursts.length - 120);
  };

  const spawnFloatPlus = (x, y) => {
    const tag = document.createElement("div");
    tag.className = "webtt-santa-float-plus";
    tag.textContent = `+1 🎁 (${giftsCount})`;
    tag.style.left = `${clamp(x - 28, 12, width - 96)}px`;
    tag.style.top = `${clamp(y - 14, 16, height - 48)}px`;
    document.body.appendChild(tag);
    requestAnimationFrame(() => {
      tag.style.transform = "translate3d(0, -32px, 0)";
      tag.style.opacity = "0";
    });
    setTimeout(() => tag.remove(), 900);
  };

  const positionBubble = (sy) => {
    if (!bubble) return;
    const { w } = getSantaDims();
    const bw = Math.min(250, width - 24);
    const preferLeft = santaX + w * 0.5 > width * 0.56;
    const bx = preferLeft
      ? clamp(santaX + w - bw, 12, width - bw - 12)
      : clamp(santaX, 12, width - bw - 12);
    const by = sy < 118 ? sy + (width <= 767 ? 46 : 56) : Math.max(12, sy - 58);
    bubble.style.left = `${Math.round(bx)}px`;
    bubble.style.top = `${Math.round(by)}px`;
  };

  const showBubble = (sy) => {
    if (!bubble || !bubbleText) return;
    const pool = MESSAGES[getLang()] || MESSAGES.vi;
    bubbleText.textContent = pool[msgIdx % pool.length];
    msgIdx++;
    positionBubble(sy);
    bubble.classList.add("is-visible");
    if (bubbleTimer) clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      if (bubble) bubble.classList.remove("is-visible");
    }, 3400);
  };

  const cheerSanta = (clientX, clientY) => {
    if (!santaBtn) return;
    giftsCount += 1;
    const { w, h } = getSantaDims();
    const cx = typeof clientX === "number" ? clientX : santaX + w * 0.5;
    const cy = typeof clientY === "number" ? clientY : santaBaseY + h * 0.5;
    spawnBurst(cx, cy, 16, false);
    spawnFloatPlus(cx, cy);
    santaBtn.classList.remove("is-cheering");
    void santaBtn.offsetWidth;
    santaBtn.classList.add("is-cheering");
    setTimeout(() => santaBtn && santaBtn.classList.remove("is-cheering"), 490);
    showBubble(santaBaseY + Math.sin(santaBobPhase) * 6);
  };

  const initSanta = () => {
    if (document.getElementById("webtt-santa-layer")) return;
    santaLayer = document.createElement("div");
    santaLayer.id = "webtt-santa-layer";
    santaLayer.setAttribute("aria-label", "Ông già Noel");

    santaBtn = document.createElement("button");
    santaBtn.id = "webtt-santa-actor";
    santaBtn.type = "button";
    santaBtn.setAttribute("aria-label", "Chạm vào ông già Noel");
    santaBtn.innerHTML = `<span class="webtt-santa-sprite">${SANTA_SVG}</span>`;

    bubble = document.createElement("div");
    bubble.id = "webtt-santa-bubble";
    bubble.setAttribute("role", "status");
    bubble.setAttribute("aria-live", "polite");

    bubbleText = document.createElement("span");
    bubbleText.id = "webtt-santa-bubble-text";

    snoozeBtn = document.createElement("button");
    snoozeBtn.id = "webtt-santa-snooze";
    snoozeBtn.type = "button";
    snoozeBtn.setAttribute("aria-label", "Tạm ẩn ông già Noel");
    snoozeBtn.textContent = "×";

    bubble.appendChild(bubbleText);
    bubble.appendChild(snoozeBtn);
    santaLayer.appendChild(santaBtn);
    santaLayer.appendChild(bubble);
    document.body.appendChild(santaLayer);

    santaBaseY = pickSantaLane();
    santaX = -getSantaDims().w - 20;

    santaBtn.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") hoverSlow = true;
    });
    santaBtn.addEventListener("pointerleave", () => {
      hoverSlow = false;
    });

    santaBtn.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      dragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOffsetX = e.clientX - santaX;
      dragOffsetY = e.clientY - santaBaseY;
      if (santaBtn.setPointerCapture) {
        try { santaBtn.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    santaBtn.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      e.stopPropagation();
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 10) dragMoved = true;
      if (dragMoved) {
        const { w, h } = getSantaDims();
        santaX = clamp(e.clientX - dragOffsetX, -w * 0.4, width - w * 0.6);
        santaBaseY = clamp(e.clientY - dragOffsetY, 64, height - h - 92);
        if (dx !== 0) santaDir = dx > 0 ? 1 : -1;
        santaBtn.classList.toggle("is-facing-left", santaDir < 0);
        if (bubble && bubble.classList.contains("is-visible")) positionBubble(santaBaseY);
      }
    });

    const endDrag = (e) => {
      if (!dragging) return;
      e.stopPropagation();
      dragging = false;
      if (dragMoved) {
        suppressClickUntil = performance.now() + 280;
        turboLeft = 1.6;
        const { w, h } = getSantaDims();
        spawnBurst(santaX + w * 0.5, santaBaseY + h * 0.5, 10, true);
      }
    };
    santaBtn.addEventListener("pointerup", endDrag);
    santaBtn.addEventListener("pointercancel", endDrag);

    santaBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (performance.now() < suppressClickUntil) return;
      cheerSanta(e.clientX, e.clientY);
    });

    santaBtn.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      turboLeft = 2.5;
      const { w, h } = getSantaDims();
      spawnBurst(santaX + w * 0.5, santaBaseY + h * 0.5, 14, true);
    });

    snoozeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (bubble) bubble.classList.remove("is-visible");
      if (santaLayer) santaLayer.classList.add("is-snoozed");
      if (snoozeTimer) clearTimeout(snoozeTimer);
      snoozeTimer = setTimeout(() => {
        if (santaLayer) santaLayer.classList.remove("is-snoozed");
      }, 20000);
    });
  };

  const renderFrame = (now) => {
    const dt = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
    lastFrame = now;

    if (document.visibilityState === "visible" && ctx) {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swayFreq * dt;
        f.x += (f.vx + Math.sin(f.phase) * f.swayAmp * 0.35) * dt;
        f.y += f.vy * dt;

        if (f.y > height + 10) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -16) f.x = width + 12;
        else if (f.x > width + 16) f.x = -12;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (darkState) {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(2)})`;
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(148, 179, 219, ${(f.alpha * 0.58).toFixed(2)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(191, 214, 242, ${(f.alpha * 0.4).toFixed(2)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      if (darkState) {
        nextStarIn -= dt;
        if (nextStarIn <= 0 && stars.length < 2) {
          spawnShootingStar();
          nextStarIn = 3.2 + Math.random() * 3.8;
        }
        for (let i = stars.length - 1; i >= 0; i--) {
          const s = stars[i];
          s.life += dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.life >= s.maxLife || s.x > width + 120 || s.y > height + 120) {
            stars.splice(i, 1);
            continue;
          }
          const t = s.life / s.maxLife;
          const fade = Math.sin(t * Math.PI);
          const mag = Math.hypot(s.vx, s.vy) || 1;
          const tx = s.x - (s.vx / mag) * s.len;
          const ty = s.y - (s.vy / mag) * s.len;

          const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
          grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * fade).toFixed(2)})`);
          grad.addColorStop(0.28, `rgba(218, 224, 234, ${(0.45 * fade).toFixed(2)})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${(0.98 * fade).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 1.7, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (stars.length) {
        stars.length = 0;
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 120 * dt;
        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        const a = (1 - b.life / b.maxLife) * 0.9;
        if (b.hue === "gold") ctx.fillStyle = `rgba(245, 184, 65, ${a.toFixed(2)})`;
        else if (b.hue === "red") ctx.fillStyle = `rgba(229, 62, 62, ${a.toFixed(2)})`;
        else ctx.fillStyle = darkState ? `rgba(255, 255, 255, ${a.toFixed(2)})` : `rgba(118, 162, 222, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const overlayOpen = document.documentElement.classList.contains("webtt-dock-hidden");
      if (santaBtn && santaLayer && !santaLayer.classList.contains("is-snoozed") && !overlayOpen) {
        const { w } = getSantaDims();
        santaBobPhase += dt * 2.2;
        if (!dragging) {
          let speedMul = 1;
          if (hoverSlow) speedMul = 0.24;
          else if (turboLeft > 0) {
            turboLeft = Math.max(0, turboLeft - dt);
            speedMul = 2.7;
            if (Math.random() < 0.4) {
              spawnBurst(santaDir > 0 ? santaX + 10 : santaX + w - 10, santaBaseY + 22, 1, true);
            }
          }
          if (isReduced()) speedMul *= 0.65;

          santaX += santaDir * santaSpeed * speedMul * dt;
          if (santaDir > 0 && santaX > width + 32) {
            santaDir = -1;
            santaBaseY = pickSantaLane();
            santaSpeed = width <= 767 ? 52 + Math.random() * 16 : 68 + Math.random() * 22;
          } else if (santaDir < 0 && santaX < -w - 32) {
            santaDir = 1;
            santaBaseY = pickSantaLane();
            santaSpeed = width <= 767 ? 52 + Math.random() * 16 : 68 + Math.random() * 22;
          }
          santaBtn.classList.toggle("is-facing-left", santaDir < 0);
        }

        const sy = santaBaseY + Math.sin(santaBobPhase) * 6;
        santaBtn.style.transform = `translate3d(${santaX.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
        if (bubble && bubble.classList.contains("is-visible")) positionBubble(sy);
      } else if (overlayOpen && bubble) {
        bubble.classList.remove("is-visible");
      }
    }

    requestAnimationFrame(renderFrame);
  };

  const syncThemeState = () => {
    const nextDark = isDark();
    if (nextDark !== darkState) {
      darkState = nextDark;
      if (!darkState) stars.length = 0;
      else nextStarIn = 1.0;
    }
  };

  const boot = () => {
    canvas = document.getElementById("webtt-fx-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "webtt-fx-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.insertBefore(canvas, document.body.firstChild);
    }
    ctx = canvas.getContext("2d");
    resizeCanvas(true);
    initSanta();
    syncThemeState();

    window.addEventListener("resize", () => resizeCanvas(false), { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(() => resizeCanvas(true), 120), { passive: true });
    if (typeof MutationObserver === "function") {
      new MutationObserver(syncThemeState).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    lastFrame = performance.now();
    requestAnimationFrame(renderFrame);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
