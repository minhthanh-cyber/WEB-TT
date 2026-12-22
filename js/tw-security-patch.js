/* ==========================================================================
   WEB-TT (Thanh Wind) — Security Hardening & Anti-Inspection Deterrent
   - Localhost / 127.0.0.1: van cho phep F12 debug & preview trong VS Code
   - Production: chan phim tat F12/Ctrl+Shift+I/J/C/K/Ctrl+U/Ctrl+S, chuot phai
     ngoai o nhap lieu, keo anh, im lang console.log/debug/info, chong clickjacking
   - Luu y: day la lop ran de phia client; bao mat goc nam o Supabase RLS & Vercel
   ========================================================================== */
(function initTwSecurityPatch() {
  if (window.__TW_SECURITY_PATCH_READY) return;
  window.__TW_SECURITY_PATCH_READY = true;

  var isLocalDev = false;
  try {
    isLocalDev =
      /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname) ||
      window.location.protocol === 'file:';
  } catch (_) {}

  // 1. Chong nhung iframe trai phep (Clickjacking fallback — bo qua localhost de VS Code preview hoat dong)
  try {
    if (!isLocalDev && window.top !== window.self) {
      window.top.location = window.self.location;
    }
  } catch (_) {}

  // 2. Helper chong XSS dung chung
  window.twEscapeHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  window.twIsSafeUrl = function (url) {
    if (!url) return false;
    var trimmed = String(url).trim();
    if (/^(javascript|vbscript|data:text\/html)/i.test(trimmed)) return false;
    return /^(https?:\/\/|\/|\.\/|\.\.\/|#)/i.test(trimmed);
  };

  function isEditableTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = (el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (el.isContentEditable) return true;
    if (typeof el.closest === 'function' && el.closest('[contenteditable="true"]')) return true;
    return false;
  }

  // 3. Lop ran de tren moi truong production (khong gay do trinh duyet dien thoai)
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
        (mod && !isEditableTarget(e.target) && (k === 's' || code === 83));

      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        return false;
      }
    }, true);

    // Tat chuot phai ngoai o nhap lieu (van cho phep dan email/mat khau o form dang nhap & tim kiem)
    document.addEventListener('contextmenu', function (e) {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    }, true);

    // Han che keo-tha luu truc tiep anh .webp / logo
    document.addEventListener('dragstart', function (e) {
      var el = e.target;
      if (el && (el.tagName === 'IMG' || (el.closest && el.closest('img')))) {
        e.preventDefault();
      }
    }, true);

    // Canh bao 1 lan & tat console.log/debug/info/trace/table de tranh lo log noi bo
    try {
      if (window.console) {
        var noop = function () {};
        if (typeof console.warn === 'function') {
          console.warn('%cCẢNH BÁO BẢO MẬT — Thanh Wind (WEB-TT)', 'color:#dc2626;font-size:17px;font-weight:800;');
          console.warn('Khu vực này dành cho phát triển. Vui lòng không sao chép trái phép hoặc dán mã lạ vào trình duyệt.');
        }
        ['log', 'debug', 'info', 'trace', 'table'].forEach(function (m) {
          try { console[m] = noop; } catch (_) {}
        });
      }
    } catch (_) {}
  }

  // 4. Hardening tat ca the <a>: chong Reverse Tabnabbing & href javascript:/vbscript:
  function hardenLinks(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var links = scope.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = (a.getAttribute('href') || '').trim();
      if (/^(javascript|vbscript):/i.test(href)) {
        a.setAttribute('href', '#');
      }
      if (a.getAttribute('target') === '_blank') {
        var rel = (a.getAttribute('rel') || '').toLowerCase();
        var parts = rel ? rel.split(/\s+/) : [];
        if (parts.indexOf('noopener') === -1) parts.push('noopener');
        if (parts.indexOf('noreferrer') === -1) parts.push('noreferrer');
        a.setAttribute('rel', parts.join(' ').trim());
      }
    }
  }

  // 5. Loc ky tu dieu khien/HTML tag doc hai trong o tim kiem (giu nguyen tieng Viet co dau)
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.matches) return;
    if (el.matches('#search-input, .search-input, input[type="search"]')) {
      var val = el.value || '';
      var cleaned = val.replace(/[\u0000-\u001F\u007F<>]/g, '');
      if (cleaned.length > 120) cleaned = cleaned.slice(0, 120);
      if (cleaned !== val) el.value = cleaned;
    }
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { hardenLinks(document); });
  } else {
    hardenLinks(document);
  }

  if (typeof MutationObserver === 'function') {
    var mo = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1) hardenLinks(added[j]);
        }
      }
    });
    if (document.documentElement) {
      mo.observe(document.documentElement, { childList: true, subtree: true });
    }
  }
})();
