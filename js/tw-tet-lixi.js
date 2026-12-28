(function () {
  "use strict";
  if (window.__TW_TET_LIXI_INIT__) return;
  window.__TW_TET_LIXI_INIT__ = true;

  var STORAGE_KEY = "tw_tet_lixi_enabled";
  var reduced = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {}
  if (reduced) return;

  var layer = null;
  var toggleBtn = null;
  var timerId = null;
  var burstTimers = [];
  var enabled = true;
  try {
    if (window.localStorage && window.localStorage.getItem(STORAGE_KEY) === "0") {
      enabled = false;
    }
  } catch (e) {}

  function isMobileView() {
    var w = window.innerWidth || document.documentElement.clientWidth || 1024;
    return w < 768;
  }

  function isAllowedRoute() {
    var h = (window.location.hash || "").toLowerCase().trim();
    if (!h || h === "#" || h === "#trang-chu" || h === "#home") return true;
    if (h === "#dien-thoai" || h.indexOf("#dien-thoai/") === 0 || h.indexOf("#dien-thoai?") === 0) return true;
    if (h === "#di-dong" || h.indexOf("#di-dong/") === 0 || h.indexOf("#di-dong?") === 0) return true;
    if (h === "#tin-tuc" || h.indexOf("#tin-tuc/") === 0 || h.indexOf("#tin-tuc?") === 0) return true;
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
    var modals = document.querySelectorAll('[aria-modal="true"], .tw-zeiss-modal.is-open, .tw-mc-overlay.is-open');
    for (var i = 0; i < modals.length; i++) {
      var mst = window.getComputedStyle ? window.getComputedStyle(modals[i]) : null;
      if (mst && mst.display !== "none" && mst.visibility !== "hidden") {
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

  function spawnEnvelope() {
    if (!layer || !enabled || document.hidden || !isAllowedRoute() || isOverlayOpen()) return;
    var mobile = isMobileView();
    var maxCount = mobile ? 6 : 12;
    if (layer.children.length >= maxCount) return;

    var item = document.createElement("div");
    item.className = "tw-lixi-item";

    var card = document.createElement("div");
    card.className = "tw-lixi-card";

    var width = mobile ? (14 + Math.random() * 5) : (18 + Math.random() * 8);
    var height = width * 1.4;
    var leftPct = 2 + Math.random() * 94;
    var fallDur = mobile ? (6.8 + Math.random() * 3.2) : (6.0 + Math.random() * 3.8);
    var swayDur = 2.0 + Math.random() * 1.8;
    var drift = mobile ? (8 + Math.random() * 10) : (12 + Math.random() * 16);
    var rot = mobile ? (10 + Math.random() * 12) : (12 + Math.random() * 18);
    var op = mobile ? (0.68 + Math.random() * 0.22) : (0.76 + Math.random() * 0.2);

    item.style.left = leftPct.toFixed(2) + "%";
    item.style.animationDuration = fallDur.toFixed(2) + "s";
    item.style.setProperty("--tw-lx-op", op.toFixed(2));

    card.style.setProperty("--tw-lx-w", width.toFixed(1) + "px");
    card.style.setProperty("--tw-lx-h", height.toFixed(1) + "px");
    card.style.setProperty("--tw-lx-drift", drift.toFixed(1) + "px");
    card.style.setProperty("--tw-lx-rot", rot.toFixed(1) + "deg");
    card.style.animationDuration = swayDur.toFixed(2) + "s";

    item.appendChild(card);
    layer.appendChild(item);

    setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, Math.round((fallDur + 0.35) * 1000));
  }

  function startLoop() {
    if (timerId !== null) return;
    var mobile = isMobileView();
    var intervalMs = mobile ? 1050 : 540;
    var burstCount = mobile ? 3 : 5;
    for (var i = 0; i < burstCount; i++) {
      burstTimers.push(setTimeout(spawnEnvelope, i * (mobile ? 420 : 240)));
    }
    timerId = setInterval(spawnEnvelope, intervalMs);
  }

  function syncToggleUI() {
    if (!toggleBtn) return;
    var onAllowed = isAllowedRoute();
    var blocked = isOverlayOpen();
    if (!onAllowed || blocked) {
      toggleBtn.classList.add("is-hidden");
    } else {
      toggleBtn.classList.remove("is-hidden");
    }
    if (enabled) {
      toggleBtn.classList.remove("is-off");
      toggleBtn.setAttribute("aria-pressed", "true");
      toggleBtn.setAttribute("title", "Tắt hiệu ứng mưa lì xì");
      toggleBtn.setAttribute("aria-label", "Tắt hiệu ứng mưa lì xì");
    } else {
      toggleBtn.classList.add("is-off");
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.setAttribute("title", "Bật hiệu ứng mưa lì xì");
      toggleBtn.setAttribute("aria-label", "Bật hiệu ứng mưa lì xì");
    }
  }

  function syncState() {
    syncToggleUI();
    if (enabled && !document.hidden && isAllowedRoute() && !isOverlayOpen()) {
      startLoop();
    } else {
      stopLoop();
      clearLayer();
    }
  }

  function createElements() {
    if (!document.getElementById("tw-lixi-layer")) {
      layer = document.createElement("div");
      layer.id = "tw-lixi-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    } else {
      layer = document.getElementById("tw-lixi-layer");
    }

    if (!document.getElementById("tw-lixi-toggle")) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.id = "tw-lixi-toggle";
      var ico = document.createElement("span");
      ico.className = "tw-lixi-ico";
      ico.setAttribute("aria-hidden", "true");
      var lbl = document.createElement("span");
      lbl.className = "tw-lixi-label";
      lbl.textContent = "Lì xì";
      toggleBtn.appendChild(ico);
      toggleBtn.appendChild(lbl);
      toggleBtn.addEventListener("click", function () {
        enabled = !enabled;
        try {
          if (window.localStorage) {
            window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
          }
        } catch (e) {}
        syncState();
      });
      document.body.appendChild(toggleBtn);
    } else {
      toggleBtn = document.getElementById("tw-lixi-toggle");
    }
  }

  var resizeTick = null;
  function onResize() {
    if (resizeTick) clearTimeout(resizeTick);
    resizeTick = setTimeout(function () {
      stopLoop();
      syncState();
    }, 220);
  }

  function boot() {
    createElements();
    syncState();
    window.addEventListener("hashchange", syncState);
    window.addEventListener("popstate", syncState);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", syncState);
    document.addEventListener("click", function () {
      setTimeout(syncState, 120);
    }, true);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") setTimeout(syncState, 120);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();