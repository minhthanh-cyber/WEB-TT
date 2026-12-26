/* WEB-TT (Thanh Wind) — Client Security Hardening & Anti-Inspection Deterrent */
(function initTwSecurityPatch() {
  if (window.__TW_SECURITY_PATCH_READY) return;
  window.__TW_SECURITY_PATCH_READY = true;

  var isLocalDev = false;
  try {
    isLocalDev = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname) || window.location.protocol === 'file:';
  } catch (_) {}

  try { if (!isLocalDev && window.top !== window.self) window.top.location = window.self.location; } catch (_) {}

  window.twEscapeHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  window.twIsSafeUrl = function (url) {
    if (!url) return false;
    var t = String(url).trim();
    if (/^(javascript|vbscript|data:text\/html)/i.test(t)) return false;
    return /^(https?:\/\/|\/|\.\/|\.\.\/|#)/i.test(t);
  };
  function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = (el.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable || (el.closest && !!el.closest('[contenteditable="true"]'));
  }

  if (!isLocalDev) {
    window.addEventListener('keydown', function (e) {
      var k = String(e.key || '').toLowerCase();
      var code = e.keyCode || e.which || 0;
      var mod = e.ctrlKey || e.metaKey;
      var blocked =
        k === 'f12' || code === 123 ||
        (mod && e.shiftKey && (k === 'i' || k === 'j' || k === 'c' || k === 'k' || code === 73 || code === 74 || code === 67 || code === 75)) ||
        (mod && e.altKey && (k === 'i' || k === 'j' || k === 'c' || k === 'k')) ||
        (mod && (k === 'u' || code === 85)) ||
        (mod && !isEditable(e.target) && (k === 's' || code === 83));
      if (blocked) {
        e.preventDefault(); e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        return false;
      }
    }, true);

    document.addEventListener('contextmenu', function (e) { if (!isEditable(e.target)) e.preventDefault(); }, true);
    document.addEventListener('dragstart', function (e) {
      if (e.target && (e.target.tagName === 'IMG' || (e.target.closest && e.target.closest('img')))) e.preventDefault();
    }, true);

    try {
      if (window.console) {
        var noop = function () {};
        if (typeof console.warn === 'function') {
          console.warn('%cCẢNH BÁO BẢO MẬT — Thanh Wind', 'color:#dc2626;font-size:16px;font-weight:800;');
          console.warn('Khu vực này dành cho phát triển. Vui lòng không sao chép hoặc dán mã lạ vào trình duyệt.');
        }
        ['log', 'debug', 'info', 'trace', 'table'].forEach(function (m) { try { console[m] = noop; } catch (_) {} });
      }
    } catch (_) {}
  }

  function hardenLinks(root) {
    var scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll('a[href]').forEach(function (a) {
      if (/^(javascript|vbscript):/i.test((a.getAttribute('href') || '').trim())) a.setAttribute('href', '#');
      if (a.getAttribute('target') === '_blank') {
        var parts = (a.getAttribute('rel') || '').toLowerCase().split(/\s+/).filter(Boolean);
        if (parts.indexOf('noopener') === -1) parts.push('noopener');
        if (parts.indexOf('noreferrer') === -1) parts.push('noreferrer');
        a.setAttribute('rel', parts.join(' '));
      }
    });
  }

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el && el.matches && el.matches('#search-input, #tw-mi-search-input, input[type="search"]')) {
      var val = el.value || '';
      var cleaned = val.replace(/[\u0000-\u001F\u007F<>]/g, '').slice(0, 120);
      if (cleaned !== val) el.value = cleaned;
    }
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { hardenLinks(document); });
  else hardenLinks(document);

  if (typeof MutationObserver === 'function' && document.documentElement) {
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) { if (n.nodeType === 1) hardenLinks(n); });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();

/* TW_DEVTOOLS_GUARD_V2_START */
(function () {
  "use strict";
  try {
    var host = (window.location.hostname || "").toLowerCase();
    var isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "[::1]" ||
      window.location.protocol === "file:";
    if (isLocal) return;

    if (window.__TW_DEVTOOLS_GUARD_V2__) return;
    window.__TW_DEVTOOLS_GUARD_V2__ = true;

    function isEditable(el) {
      if (!el || !el.tagName) return false;
      var tag = el.tagName.toUpperCase();
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        !!el.isContentEditable
      );
    }

    var toastTimer = null;
    function showSecToast(msg) {
      if (!document.body) return;
      var el = document.getElementById("tw-sec-toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "tw-sec-toast";
        el.setAttribute("role", "alert");
        el.style.cssText =
          "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);" +
          "z-index:2147483647;background:rgba(29,29,31,0.94);color:#fff;" +
          "padding:10px 18px;border-radius:999px;font-size:13.5px;font-weight:600;" +
          "box-shadow:0 8px 28px rgba(0,0,0,0.28);backdrop-filter:blur(12px);" +
          "-webkit-backdrop-filter:blur(12px);max-width:92vw;text-align:center;" +
          "pointer-events:none;transition:opacity 0.2s ease;opacity:0;";
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.opacity = "1";
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        if (el) el.style.opacity = "0";
      }, 2400);
    }

    document.addEventListener(
      "keydown",
      function (e) {
        var key = (e.key || "").toUpperCase();
        var ctrl = !!e.ctrlKey;
        var meta = !!e.metaKey;
        var shift = !!e.shiftKey;
        var alt = !!e.altKey;
        var mod = ctrl || meta;

        var block =
          key === "F12" ||
          e.keyCode === 123 ||
          (ctrl && shift && (key === "I" || key === "J" || key === "C" || key === "K")) ||
          (meta && alt && (key === "I" || key === "J" || key === "C" || key === "K" || key === "U")) ||
          (mod && !shift && !alt && (key === "U" || key === "S"));

        if (block) {
          e.preventDefault();
          e.stopPropagation();
          showSecToast("Thao tác này đã được hạn chế để bảo vệ nội dung trang.");
          return false;
        }
      },
      true
    );

    document.addEventListener(
      "contextmenu",
      function (e) {
        if (isEditable(e.target)) return;
        e.preventDefault();
        showSecToast("Nội dung được bảo vệ — chuột phải đã tạm khóa.");
        return false;
      },
      true
    );

    document.addEventListener(
      "dragstart",
      function (e) {
        if (e.target && e.target.tagName && e.target.tagName.toUpperCase() === "IMG") {
          e.preventDefault();
        }
      },
      true
    );

    try {
      console.clear();
      console.log(
        "%cDỪNG LẠI!",
        "color:#dc2626;font-size:36px;font-weight:800;font-family:sans-serif;"
      );
      console.log(
        "%cĐây là tính năng dành cho nhà phát triển. Không dán mã lạ hoặc sao chép mã nguồn trái phép từ Thanh Wind (WEB-TT).",
        "color:#1d1d1f;font-size:15px;font-weight:500;font-family:sans-serif;"
      );
    } catch (_) {}

    var isTouchMobile =
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") ||
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);

    if (!isTouchMobile) {
      var hits = 0;
      var shield = null;

      function setShield(show) {
        if (!document.body) return;
        if (show) {
          if (!shield) {
            shield = document.createElement("div");
            shield.id = "tw-devtools-shield";
            shield.style.cssText =
              "position:fixed;inset:0;z-index:2147483646;" +
              "background:rgba(255,255,255,0.94);backdrop-filter:blur(18px);" +
              "-webkit-backdrop-filter:blur(18px);display:flex;align-items:center;" +
              "justify-content:center;padding:24px;text-align:center;color:#1d1d1f;" +
              "font-family:system-ui,-apple-system,sans-serif;";
            shield.innerHTML =
              '<div style="max-width:440px;">' +
              '<div style="font-size:22px;font-weight:700;margin-bottom:10px;">Vui lòng đóng công cụ nhà phát triển</div>' +
              '<div style="font-size:15px;line-height:1.6;color:#6e6e73;">' +
              'Hệ thống phát hiện DevTools đang mở. Hãy đóng cửa sổ kiểm tra để tiếp tục xem trang (hoặc nhấn Ctrl+0 nếu bạn đang phóng to trình duyệt).</div>' +
              "</div>";
            document.body.appendChild(shield);
          }
          shield.style.display = "flex";
        } else if (shield) {
          shield.style.display = "none";
        }
      }

      setInterval(function () {
        var wDiff = window.outerWidth - window.innerWidth;
        var hDiff = window.outerHeight - window.innerHeight;
        var suspect = wDiff > 280 || hDiff > 260;
        if (suspect) {
          hits++;
          if (hits >= 2) setShield(true);
        } else {
          hits = 0;
          setShield(false);
        }
      }, 1000);
    }
  } catch (_) {}
})();
/* TW_DEVTOOLS_GUARD_V2_END */
