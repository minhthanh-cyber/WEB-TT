/* WEB-TT: LIGHT MODE CHRISTMAS EFFECTS (SOFT SNOW, SWAYING TREE, BACKGROUND SANTA) */
(function () {
  if (window.__WEB_TT_FX_LIGHT__) return;
  window.__WEB_TT_FX_LIGHT__ = true;

  var canvas = null;
  var ctx = null;
  var flakes = [];
  var rafId = 0;
  var width = 0;
  var height = 0;
  var paused = false;

  function makeFlake(randomY) {
    var r = 1.4 + Math.random() * 2.6;
    return {
      x: Math.random() * (width || window.innerWidth),
      y: randomY ? Math.random() * (height || window.innerHeight) : -12,
      r: r,
      vy: 0.48 + Math.random() * 0.95 + r * 0.12,
      vx: (Math.random() - 0.5) * 0.3,
      swayAmp: 0.35 + Math.random() * 0.75,
      swayFreq: 0.008 + Math.random() * 0.011,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.5 + Math.random() * 0.42,
      whiteMix: Math.random() > 0.38,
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

    var targetCount = width <= 767 ? 28 : 54;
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

      if (f.y > height + 12 || f.x < -16 || f.x > width + 16) {
        flakes[i] = makeFlake(false);
        continue;
      }

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      // Icy blue + white soft snowflakes clearly visible on Light Mode
      if (f.whiteMix) {
        ctx.fillStyle = "rgba(147, 197, 253, " + (f.alpha * 0.68).toFixed(3) + ")";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, " + (f.alpha * 0.92).toFixed(3) + ")";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(255, 255, 255, " + (f.alpha * 0.88).toFixed(3) + ")";
        ctx.fill();
        ctx.strokeStyle = "rgba(147, 197, 253, " + (f.alpha * 0.52).toFixed(3) + ")";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }
    rafId = window.requestAnimationFrame(draw);
  }

  function mountChristmasTree() {
    var treeWrap = document.getElementById("xmas-tree-wrap");
    if (!treeWrap) {
      treeWrap = document.createElement("div");
      treeWrap.id = "xmas-tree-wrap";
      treeWrap.setAttribute("aria-hidden", "true");
      document.body.appendChild(treeWrap);
    }
    treeWrap.innerHTML =
      '<svg class="xmas-tree-svg" viewBox="0 0 120 156" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
          '<linearGradient id="twTreeG1" x1="60" y1="20" x2="60" y2="128" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#22c55e"/>' +
            '<stop offset="55%" stop-color="#15803d"/>' +
            '<stop offset="100%" stop-color="#14532d"/>' +
          '</linearGradient>' +
          '<linearGradient id="twTreeG2" x1="60" y1="12" x2="60" y2="96" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#4ade80"/>' +
            '<stop offset="100%" stop-color="#16a34a"/>' +
          '</linearGradient>' +
          '<linearGradient id="twTreeStar" x1="60" y1="4" x2="60" y2="26" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#fef08a"/>' +
            '<stop offset="100%" stop-color="#f59e0b"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="60" cy="146" rx="34" ry="6" fill="rgba(15,23,42,0.12)"/>' +
        '<rect x="51" y="122" width="18" height="24" rx="3" fill="#7c2d12"/>' +
        '<path d="M16 124 L60 66 L104 124 Q60 132 16 124 Z" fill="url(#twTreeG1)"/>' +
        '<path d="M24 96 L60 44 L96 96 Q60 103 24 96 Z" fill="url(#twTreeG1)"/>' +
        '<path d="M34 66 L60 22 L86 66 Q60 72 34 66 Z" fill="url(#twTreeG2)"/>' +
        '<path d="M60 4 L64 13 L74 14 L66.5 20.5 L68.5 30 L60 25 L51.5 30 L53.5 20.5 L46 14 L56 13 Z" fill="url(#twTreeStar)"/>' +
        '<path d="M35 80 Q60 88 85 78" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>' +
        '<path d="M25 108 Q60 118 95 106" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>' +
        '<circle class="xmas-bulb xmas-bulb--1" cx="51" cy="54" r="3.4" fill="#ef4444"/>' +
        '<circle class="xmas-bulb xmas-bulb--2" cx="69" cy="60" r="3.2" fill="#facc15"/>' +
        '<circle class="xmas-bulb xmas-bulb--3" cx="42" cy="84" r="3.8" fill="#38bdf8"/>' +
        '<circle class="xmas-bulb xmas-bulb--1" cx="62" cy="86" r="3.6" fill="#ef4444"/>' +
        '<circle class="xmas-bulb xmas-bulb--2" cx="80" cy="82" r="3.4" fill="#fb923c"/>' +
        '<circle class="xmas-bulb xmas-bulb--3" cx="35" cy="112" r="4" fill="#facc15"/>' +
        '<circle class="xmas-bulb xmas-bulb--2" cx="56" cy="115" r="3.8" fill="#38bdf8"/>' +
        '<circle class="xmas-bulb xmas-bulb--1" cx="76" cy="112" r="4" fill="#ef4444"/>' +
        '<circle class="xmas-bulb xmas-bulb--3" cx="90" cy="116" r="3.2" fill="#facc15"/>' +
      '</svg>';
  }

  function mountSanta() {
    if (document.getElementById("webtt-santa-flyer")) return;
    var wrap = document.createElement("div");
    wrap.id = "webtt-santa-flyer";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML =
      '<div class="webtt-santa-inner">' +
      '<svg viewBox="0 0 220 72" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="6" cy="40" r="1.8" fill="#e9a825" opacity="0.72"/>' +
        '<circle cx="14" cy="30" r="1.4" fill="#e9a825" opacity="0.58"/>' +
        '<circle cx="11" cy="50" r="1.5" fill="#e9a825" opacity="0.62"/>' +
        '<path d="M12 60 Q50 65 86 58 Q96 56 99 47" stroke="#e9a825" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M24 56 L24 61 M72 55 L72 60" stroke="#e9a825" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M18 39 L78 39 Q86 39 90 48 L82 55 L24 55 Q17 55 18 46 Z" fill="#dc2626"/>' +
        '<path d="M18 39 L78 39" stroke="#e9a825" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="30" cy="35" rx="9" ry="7" fill="#15803d"/>' +
        '<rect x="26" y="28" width="8" height="3" rx="1.5" fill="#e9a825"/>' +
        '<circle cx="52" cy="30" r="9" fill="#dc2626"/>' +
        '<circle cx="55" cy="22" r="5" fill="#fde6d2"/>' +
        '<path d="M51 24 Q56 30 61 24 Z" fill="#ffffff"/>' +
        '<path d="M49 19 Q54 11 45 15 L49 20 Z" fill="#dc2626"/>' +
        '<circle cx="44" cy="15" r="2.1" fill="#ffffff"/>' +
        '<path d="M84 42 Q108 38 132 36 Q156 33 178 33" stroke="#e9a825" stroke-width="1.3" opacity="0.78"/>' +
        '<g fill="#7f4f24">' +
          '<ellipse cx="128" cy="40" rx="13" ry="6.2"/>' +
          '<path d="M119 44 L112 56 M124 45 L120 58 M134 44 L139 57 M138 43 L145 55" stroke="#7f4f24" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M137 36 L142 26" stroke="#7f4f24" stroke-width="4.6" stroke-linecap="round"/>' +
          '<ellipse cx="145" cy="25" rx="5.6" ry="3.6"/>' +
          '<path d="M142 21 L139 14 M141 17 L136 16 M145 21 L147 13 M146 16 L150 15" stroke="#e9a825" stroke-width="1.4" stroke-linecap="round"/>' +
          '<ellipse cx="176" cy="38" rx="13.5" ry="6.5"/>' +
          '<path d="M167 42 L159 55 M172 43 L169 57 M182 42 L187 56 M186 41 L194 53" stroke="#7f4f24" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M185 34 L190 24" stroke="#7f4f24" stroke-width="4.8" stroke-linecap="round"/>' +
          '<ellipse cx="194" cy="23" rx="6" ry="3.8"/>' +
          '<path d="M190 19 L187 12 M189 15 L184 14 M194 19 L196 11 M195 14 L199 13" stroke="#e9a825" stroke-width="1.4" stroke-linecap="round"/>' +
        '</g>' +
        '<circle cx="201" cy="23.5" r="2.6" fill="#e63946"/>' +
      '</svg>' +
      '</div>';
    document.body.appendChild(wrap);
  }

  function init() {
    canvas = document.getElementById("xmas-snow-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "xmas-snow-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
    }
    ctx = canvas.getContext("2d");
    resize();
    mountChristmasTree();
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

    rafId = window.requestAnimationFrame(draw);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
