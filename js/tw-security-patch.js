/* ==========================================================================
   WEB-TT (Thanh Wind) — Client-Side Security Hardening Patch
   - Chong Reverse Tabnabbing (rel="noopener noreferrer" cho link _blank)
   - Chong Clickjacking (frame-busting fallback)
   - Loc XSS / ky tu dieu khien nguy hiem trong input tim kiem & URL
   ========================================================================== */
(function initTwSecurityPatch() {
  if (window.__TW_SECURITY_PATCH_READY) return;
  window.__TW_SECURITY_PATCH_READY = true;

  // 1. Frame-busting fallback chong nhung iframe trai phep
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location;
    }
  } catch (_) {}

  // 2. Helper escape HTML chong XSS dung chung cho toan app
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

  // 3. Tu dong hardening moi the <a target="_blank"> va chan href="javascript:..."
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

  // 4. Loc ky tu dieu khien/HTML tag doc hai trong o tim kiem (giu nguyen tieng Viet co dau)
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.matches) return;
    if (el.matches('#search-input, .search-input, input[type="search"]')) {
      var val = el.value || '';
      var cleaned = val.replace(/[\u0000-\u001F\u007F<>]/g, '');
      if (cleaned.length > 120) cleaned = cleaned.slice(0, 120);
      if (cleaned !== val) {
        el.value = cleaned;
      }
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