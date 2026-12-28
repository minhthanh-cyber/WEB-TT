(function () {
  "use strict";
  if (window.__TW_TET_LIXI_COMBO_INIT__) return;
  window.__TW_TET_LIXI_COMBO_INIT__ = true;

  var reduced = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {}
  if (reduced) return;

  /* Don khoa cu neu truoc do nguoi dung tung tat */
  try {
    if (window.localStorage) window.localStorage.removeItem("tw_tet_lixi_enabled");
  } catch (e) {}

  var SVG_NS = "http://www.w3.org/2000/svg";
  var layer = null;
  var timerId = null;
  var burstTimers = [];
  var lastKind = "";

  function isMobileView() {
    var w = window.innerWidth || document.documentElement.clientWidth || 1024;
    return w < 768;
  }

  function isHomeOnly() {
    var p = (window.location.pathname || "/").toLowerCase();
    if (/login\.html|admin/i.test(p)) return false;
    var h = (window.location.hash || "").toLowerCase().trim();
    if (!h || h === "#" || h === "#home") return true;
    if (h === "#trang-chu" || h.indexOf("#trang-chu?") === 0) return true;
    return false;
  }

  function isOverlayOpen() {
    var auth = document.getElementById("tw-auth-backdrop");
    if (auth && window.getComputedStyle) {
      var st = window.getComputedStyle(auth);
      if (st.display !== "none" && st.visibility !== "hidden" && parseFloat(st.opacity) > 0.05) {
        return true;
      }
    }
    var modals = document.querySelectorAll('[aria-modal="true"], .tw-zeiss-modal.is-open, .tw-mc-overlay.is-open, .mobile-menu.open, .mobile-drawer.open');
    for (var i = 0; i < modals.length; i++) {
      var mst = window.getComputedStyle ? window.getComputedStyle(modals[i]) : null;
      if (mst && mst.display !== "none" && mst.visibility !== "hidden" && parseFloat(mst.opacity) > 0.05) {
        return true;
      }
    }
    return false;
  }

  function clearBurstTimers() {
    for (var i = 0; i < burstTimers.length; i++) {
      clearTimeout(burstTimers[i]);
    }
    burstTimers = [];
  }

  function clearLayer() {
    if (!layer) return;
    while (layer.firstChild) {
      layer.removeChild(layer.firstChild);
    }
  }

  function stopLoop() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    clearBurstTimers();
  }

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) {
        el.setAttribute(k, attrs[k]);
      }
    }
    return el;
  }

  function createSakuraBlossom() {
    var svg = svgEl("svg", { viewBox: "0 0 24 24", "class": "tw-lixi-svg", "aria-hidden": "true" });
    var petalPath = "M12 12 C9.2 9.4 7.6 5.4 9.5 3.2 C10.4 2.1 11.4 2.8 12 4.1 C12.6 2.8 13.6 2.1 14.5 3.2 C16.4 5.4 14.8 9.4 12 12 Z";
    var angles = [0, 72, 144, 216, 288];
    for (var i = 0; i < angles.length; i++) {
      svg.appendChild(svgEl("path", {
        d: petalPath,
        fill: "#fbcfe8",
        stroke: "#f472b6",
        "stroke-width": "0.65",
        "stroke-linejoin": "round",
        transform: "rotate(" + angles[i] + " 12 12)"
      }));
    }
    svg.appendChild(svgEl("circle", { cx: "12", cy: "12", r: "2", fill: "#fb7185" }));
    svg.appendChild(svgEl("circle", { cx: "12", cy: "12", r: "0.75", fill: "#fef08a" }));
    return svg;
  }

  function createSakuraPetal() {
    var svg = svgEl("svg", { viewBox: "0 0 24 24", "class": "tw-lixi-svg", "aria-hidden": "true" });
    svg.appendChild(svgEl("path", {
      d: "M12 20 C6.5 16 4.8 9.2 8.2 4.8 C9.8 2.8 11.2 4.1 12 6.2 C12.8 4.1 14.2 2.8 15.8 4.8 C19.2 9.2 17.5 16 12 20 Z",
      fill: "#fecdd3",
      stroke: "#fb7185",
      "stroke-width": "0.7",
      "stroke-linejoin": "round"
    }));
    return svg;
  }

  function createSparkleStar() {
    var svg = svgEl("svg", { viewBox: "0 0 24 24", "class": "tw-lixi-svg", "aria-hidden": "true" });
    svg.appendChild(svgEl("path", {
      d: "M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z",
      fill: "#fbbf24",
      stroke: "#d97706",
      "stroke-width": "0.65",
      "stroke-linejoin": "round"
    }));
    svg.appendChild(svgEl("circle", { cx: "12", cy: "12", r: "1.6", fill: "#fef9c3" }));
    return svg;
  }

  function createFivePointStar() {
    var svg = svgEl("svg", { viewBox: "0 0 24 24", "class": "tw-lixi-svg", "aria-hidden": "true" });
    svg.appendChild(svgEl("path", {
      d: "M12 2 L14.47 8.6 L21.51 8.91 L15.99 13.3 L17.88 20.09 L12 16.2 L6.12 20.09 L8.01 13.3 L2.49 8.91 L9.53 8.6 Z",
      fill: "#facc15",
      stroke: "#d97706",
      "stroke-width": "0.7",
      "stroke-linejoin": "round"
    }));
    return svg;
  }

  function pickKind() {
    var r = Math.random();
    var k = r < 0.36 ? "env" : (r < 0.72 ? "sakura" : "star");
    if (k === lastKind && Math.random() < 0.55) {
      k = k === "env" ? "sakura" : (k === "sakura" ? "star" : "env");
    }
    lastKind = k;
    return k;
  }

  function spawnParticle() {
    if (!layer || document.hidden || !isHomeOnly() || isOverlayOpen()) return;
    var mobile = isMobileView();
    var maxCount = mobile ? 9 : 16;
    if (layer.children.length >= maxCount) return;

    var item = document.createElement("div");
    item.className = "tw-lixi-item";

    var sway = document.createElement("span");
    sway.className = "tw-lixi-sway";

    var kind = pickKind();
    var leftPct = 2 + Math.random() * 94;
    var fallDur = mobile ? (9.5 + Math.random() * 6.0) : (9.0 + Math.random() * 6.0);
    var swayDur = 3.2 + Math.random() * 2.1;
    var drift = mobile ? (8 + Math.random() * 9) : (12 + Math.random() * 14);
    var rot = kind === "env"
      ? (8 + Math.random() * 10)
      : (kind === "sakura" ? (18 + Math.random() * 26) : (14 + Math.random() * 22));
    var op = mobile ? (0.56 + Math.random() * 0.24) : (0.62 + Math.random() * 0.24);
    var dir = Math.random() < 0.5 ? 1 : -1;

    item.style.left = leftPct.toFixed(2) + "%";
    item.style.animationDuration = fallDur.toFixed(2) + "s";
    item.style.setProperty("--tw-lx-op", op.toFixed(2));

    sway.style.setProperty("--tw-lx-dx1", (-drift * dir).toFixed(1) + "px");
    sway.style.setProperty("--tw-lx-dx2", (drift * dir).toFixed(1) + "px");
    sway.style.setProperty("--tw-lx-r1", (-rot * dir).toFixed(1) + "deg");
    sway.style.setProperty("--tw-lx-r2", (rot * dir).toFixed(1) + "deg");
    sway.style.animationDuration = swayDur.toFixed(2) + "s";

    if (kind === "env") {
      var env = document.createElement("span");
      env.className = "tw-lixi-env";
      var w = mobile ? (9 + Math.random() * 3) : (11 + Math.random() * 4);
      env.style.setProperty("--tw-lx-w", w.toFixed(1) + "px");
      env.style.setProperty("--tw-lx-h", (w * 1.4).toFixed(1) + "px");
      sway.appendChild(env);
    } else if (kind === "sakura") {
      var sSize = mobile ? (9 + Math.random() * 3.5) : (10.5 + Math.random() * 4);
      var sEl = Math.random() < 0.58 ? createSakuraBlossom() : createSakuraPetal();
      sEl.style.setProperty("--tw-lx-s", sSize.toFixed(1) + "px");
      sway.appendChild(sEl);
    } else {
      var stSize = mobile ? (7.5 + Math.random() * 3) : (8.5 + Math.random() * 3.5);
      var stEl = Math.random() < 0.6 ? createSparkleStar() : createFivePointStar();
      stEl.style.setProperty("--tw-lx-s", stSize.toFixed(1) + "px");
      sway.appendChild(stEl);
    }

    item.appendChild(sway);
    layer.appendChild(item);

    setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, Math.round((fallDur + 0.4) * 1000));
  }

  function startLoop() {
    if (timerId !== null) return;
    var mobile = isMobileView();
    var intervalMs = mobile ? 1400 : 820;
    var initial = mobile ? 4 : 7;
    for (var i = 0; i < initial; i++) {
      burstTimers.push(setTimeout(spawnParticle, i * (mobile ? 520 : 340)));
    }
    timerId = setInterval(spawnParticle, intervalMs);
  }

  function removeLegacyToggle() {
    var oldBtn = document.getElementById("tw-lixi-toggle");
    if (oldBtn && oldBtn.parentNode) {
      oldBtn.parentNode.removeChild(oldBtn);
    }
  }

  function syncState() {
    removeLegacyToggle();
    if (!document.hidden && isHomeOnly() && !isOverlayOpen()) {
      startLoop();
    } else {
      stopLoop();
      clearLayer();
    }
  }

  function ensureLayer() {
    removeLegacyToggle();
    layer = document.getElementById("tw-lixi-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "tw-lixi-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
  }

  var resizeTick = null;
  function onResize() {
    if (resizeTick) clearTimeout(resizeTick);
    resizeTick = setTimeout(function () {
      stopLoop();
      syncState();
    }, 240);
  }

  function boot() {
    ensureLayer();
    syncState();
    window.addEventListener("hashchange", syncState);
    window.addEventListener("popstate", syncState);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", syncState);
    document.addEventListener("click", function () {
      setTimeout(syncState, 150);
    }, true);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") setTimeout(syncState, 150);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();