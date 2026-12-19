/* WEB-TT V12: LIGHTWEIGHT SNOWFALL & FLYING SANTA (LIGHT / DARK AWARE) */
(function () {
  if (window.__WEB_TT_FX_V12__) return;
  window.__WEB_TT_FX_V12__ = true;

  var canvas = null;
  var ctx = null;
  var flakes = [];
  var rafId = 0;
  var width = 0;
  var height = 0;
  var isDark = document.documentElement.classList.contains("dark");
  var paused = false;

  function makeFlake(randomY) {
    var r = 1.2 + Math.random() * 2.8;
    return {
      x: Math.random() * (width || window.innerWidth),
      y: randomY ? Math.random() * (height || window.innerHeight) : -12,
      r: r,
      vy: 0.55 + Math.random() * 1.15 + r * 0.14,
      vx: (Math.random() - 0.5) * 0.35,
      swayAmp: 0.3 + Math.random() * 0.7,
      swayFreq: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.42 + Math.random() * 0.48
    };
  }

  function resize() {
    if (!canvas || !ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth || document.documentElement.clientWidth;
    height = window.innerHeight || document.documentElement.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var targetCount = width <= 767 ? 30 : 56;
    while (flakes.length < targetCount) flakes.push(makeFlake(true));
    if (flakes.length > targetCount) flakes.length = targetCount;
  }

  function draw() {
    if (paused || !ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.phase += f.swayFreq;
      f.x += f.vx + Math.sin(f.phase) * f.swayAmp;
      f.y += f.vy;

      if (f.y > height + 10 || f.x < -16 || f.x > width + 16) {
        flakes[i] = makeFlake(false);
        continue;
      }

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      if (isDark) {
        ctx.fillStyle = "rgba(255, 255, 255, " + (f.alpha * 0.88).toFixed(3) + ")";
        ctx.fill();
      } else {
        ctx.fillStyle = "rgba(120, 170, 225, " + (f.alpha * 0.56).toFixed(3) + ")";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, " + (f.alpha * 0.85).toFixed(3) + ")";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }
    rafId = window.requestAnimationFrame(draw);
  }

  function mountSanta() {
    if (document.getElementById("webtt-santa-flyer")) return;
    var wrap = document.createElement("div");
    wrap.id = "webtt-santa-flyer";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML =
      '<div class="webtt-santa-inner">' +
      '<svg viewBox="0 0 220 72" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="6" cy="40" r="1.8" fill="var(--wt-sleigh-gold)" opacity="0.8"/>' +
        '<circle cx="14" cy="30" r="1.4" fill="var(--wt-sleigh-gold)" opacity="0.65"/>' +
        '<circle cx="11" cy="50" r="1.5" fill="var(--wt-sleigh-gold)" opacity="0.7"/>' +
        '<path d="M12 60 Q50 65 86 58 Q96 56 99 47" stroke="var(--wt-sleigh-gold)" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M24 56 L24 61 M72 55 L72 60" stroke="var(--wt-sleigh-gold)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M18 39 L78 39 Q86 39 90 48 L82 55 L24 55 Q17 55 18 46 Z" fill="var(--wt-sleigh-fill)"/>' +
        '<path d="M18 39 L78 39" stroke="var(--wt-sleigh-gold)" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="30" cy="35" rx="9" ry="7" fill="#15803d"/>' +
        '<rect x="26" y="28" width="8" height="3" rx="1.5" fill="var(--wt-sleigh-gold)"/>' +
        '<circle cx="52" cy="30" r="9" fill="var(--wt-sleigh-fill)"/>' +
        '<circle cx="55" cy="22" r="5" fill="#fde6d2"/>' +
        '<path d="M51 24 Q56 30 61 24 Z" fill="#ffffff"/>' +
        '<path d="M49 19 Q54 11 45 15 L49 20 Z" fill="var(--wt-sleigh-fill)"/>' +
        '<circle cx="44" cy="15" r="2.1" fill="#ffffff"/>' +
        '<path d="M84 42 Q108 38 132 36 Q156 33 178 33" stroke="var(--wt-sleigh-gold)" stroke-width="1.3" opacity="0.85"/>' +
        '<g fill="var(--wt-deer-fill)">' +
          '<ellipse cx="128" cy="40" rx="13" ry="6.2"/>' +
          '<path d="M119 44 L112 56 M124 45 L120 58 M134 44 L139 57 M138 43 L145 55" stroke="var(--wt-deer-fill)" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M137 36 L142 26" stroke="var(--wt-deer-fill)" stroke-width="4.6" stroke-linecap="round"/>' +
          '<ellipse cx="145" cy="25" rx="5.6" ry="3.6"/>' +
          '<path d="M142 21 L139 14 M141 17 L136 16 M145 21 L147 13 M146 16 L150 15" stroke="var(--wt-sleigh-gold)" stroke-width="1.4" stroke-linecap="round"/>' +
          '<ellipse cx="176" cy="38" rx="13.5" ry="6.5"/>' +
          '<path d="M167 42 L159 55 M172 43 L169 57 M182 42 L187 56 M186 41 L194 53" stroke="var(--wt-deer-fill)" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M185 34 L190 24" stroke="var(--wt-deer-fill)" stroke-width="4.8" stroke-linecap="round"/>' +
          '<ellipse cx="194" cy="23" rx="6" ry="3.8"/>' +
          '<path d="M190 19 L187 12 M189 15 L184 14 M194 19 L196 11 M195 14 L199 13" stroke="var(--wt-sleigh-gold)" stroke-width="1.4" stroke-linecap="round"/>' +
        '</g>' +
        '<circle cx="201" cy="23.5" r="2.6" fill="var(--wt-deer-nose)"/>' +
      '</svg>' +
      '</div>';
    document.body.appendChild(wrap);
  }

  function init() {
    var oldIds = ["xmas-night-actors", "xmas-snow-canvas", "xmas-snow-ground", "xmas-tree-wrap"];
    for (var i = 0; i < oldIds.length; i++) {
      var o = document.getElementById(oldIds[i]);
      if (o && o.parentNode) o.parentNode.removeChild(o);
    }

    canvas = document.getElementById("webtt-snow-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "webtt-snow-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
    }
    ctx = canvas.getContext("2d");
    resize();
    mountSanta();

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") {
        paused = false;
        if (!rafId) rafId = window.requestAnimationFrame(draw);
      } else {
        paused = true;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    });

    if (typeof MutationObserver === "function") {
      new MutationObserver(function () {
        isDark = document.documentElement.classList.contains("dark");
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    }

    rafId = window.requestAnimationFrame(draw);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
