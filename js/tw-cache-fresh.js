(function () {
  "use strict";
  if (window.__TW_CACHE_FRESH_INIT__) return;
  window.__TW_CACHE_FRESH_INIT__ = true;

  var ACTIVE_CACHE = "web-tt-clean-20261229-102811";
  var BUILD_KEY = "tw_web_build_id";
  var host = (window.location.hostname || "").toLowerCase();
  var isLocal = host === "localhost" || host === "127.0.0.1" || host === "[::1]";

  function readLocalBuild() {
    var meta = document.querySelector('meta[name="tw-build"]');
    return meta ? (meta.getAttribute("content") || "") : "20261228-152204";
  }

  function cleanOldCaches() {
    if (!window.caches || typeof window.caches.keys !== "function") return;
    try {
      window.caches.keys().then(function (keys) {
        for (var i = 0; i < keys.length; i++) {
          if (keys[i] !== ACTIVE_CACHE) {
            window.caches.delete(keys[i]);
          }
        }
      }).catch(function () {});
    } catch (e) {}
  }

  // Trên localhost: không đăng ký SW để preview không bao giờ bị cache kẹt
  if (isLocal) {
    if ("serviceWorker" in navigator && navigator.serviceWorker.getRegistrations) {
      navigator.serviceWorker.getRegistrations().then(function (regs) {
        for (var i = 0; i < regs.length; i++) {
          regs[i].unregister();
        }
      }).catch(function () {});
    }
    return;
  }

  var currentBuild = readLocalBuild();
  try {
    var prevBuild = window.localStorage ? window.localStorage.getItem(BUILD_KEY) : null;
    if (prevBuild !== currentBuild) {
      cleanOldCaches();
      if (window.localStorage) window.localStorage.setItem(BUILD_KEY, currentBuild);
    }
  } catch (e) {}

  var swReg = null;
  if ("serviceWorker" in navigator && navigator.serviceWorker.register) {
    window.addEventListener("load", function () {
      try {
        navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" })
          .then(function (reg) {
            swReg = reg;
            if (reg && typeof reg.update === "function") {
              reg.update().catch(function () {});
            }
          })
          .catch(function () {});
      } catch (e) {}
    });
  }

  // Toast báo cập nhật tinh tế (chỉ hiện khi tab mở sẵn ngủ lâu > 15 phút & thật sự có bản mới)
  var toastShown = false;
  function showUpdateToast() {
    if (toastShown || !document.body || document.getElementById("tw-update-toast")) return;
    toastShown = true;

    var bar = document.createElement("div");
    bar.id = "tw-update-toast";
    bar.setAttribute("role", "status");
    bar.style.cssText =
      "position:fixed;left:50%;bottom:20px;transform:translate3d(-50%,0,0);z-index:9994;" +
      "display:inline-flex;align-items:center;gap:10px;padding:8px 10px 8px 16px;" +
      "border-radius:999px;background:#1d1d1f;color:#ffffff;font-family:inherit;" +
      "font-size:13px;font-weight:500;line-height:1.2;white-space:nowrap;" +
      "box-shadow:0 12px 32px rgba(0,0,0,0.22);max-width:calc(100vw - 24px);";

    var txt = document.createElement("span");
    txt.textContent = "Đã có phiên bản mới";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Cập nhật";
    btn.style.cssText =
      "border:none;border-radius:999px;background:#0071e3;color:#ffffff;cursor:pointer;" +
      "padding:6px 12px;font-family:inherit;font-size:12.5px;font-weight:600;line-height:1;";
    btn.addEventListener("click", function () {
      cleanOldCaches();
      window.location.reload();
    });

    var close = document.createElement("button");
    close.type = "button";
    close.setAttribute("aria-label", "Đóng");
    close.textContent = "×";
    close.style.cssText =
      "border:none;background:transparent;color:rgba(255,255,255,0.68);cursor:pointer;" +
      "padding:2px 6px;font-size:16px;line-height:1;";
    close.addEventListener("click", function () {
      if (bar.parentNode) bar.parentNode.removeChild(bar);
    });

    bar.appendChild(txt);
    bar.appendChild(btn);
    bar.appendChild(close);
    document.body.appendChild(bar);
  }

  var hiddenAt = 0;
  var checking = false;
  var lastCheckAt = 0;

  function checkForNewDeploy() {
    if (checking || toastShown || typeof window.fetch !== "function") return;
    var now = Date.now();
    if (now - lastCheckAt < 60000) return;
    lastCheckAt = now;
    checking = true;

    window.fetch("./index.html?__tw_chk=" + now, { cache: "no-store", credentials: "same-origin" })
      .then(function (res) {
        if (!res || !res.ok) return "";
        return res.text();
      })
      .then(function (html) {
        checking = false;
        if (!html) return;
        var m = html.match(/<meta\s+[^>]*name=["']tw-build["'][^>]*content=["']([^"']+)["']/i) ||
                html.match(/<meta\s+[^>]*content=["']([^"']+)["'][^>]*name=["']tw-build["']/i);
        var remoteBuild = m ? m[1] : "";
        if (remoteBuild && remoteBuild !== currentBuild) {
          cleanOldCaches();
          if (swReg && typeof swReg.update === "function") {
            swReg.update().catch(function () {});
          }
          showUpdateToast();
        }
      })
      .catch(function () {
        checking = false;
      });
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      hiddenAt = Date.now();
      return;
    }
    if (hiddenAt > 0 && Date.now() - hiddenAt > 15 * 60 * 1000) {
      // Chờ 800ms cho tab vẽ lại mượt rồi mới kiểm tra ngầm -> không lag khi vừa mở lại tab
      setTimeout(checkForNewDeploy, 800);
    }
  });

  window.addEventListener("pageshow", function (ev) {
    if (ev && ev.persisted) {
      setTimeout(checkForNewDeploy, 600);
    }
  });
})();