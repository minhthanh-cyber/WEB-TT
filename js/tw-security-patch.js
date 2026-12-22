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