(() => {
  'use strict';

  const STATIC_HIDE_SELECTORS = ["#xmas-snow-canvas","#xmas-snow-ground","#webtt-santa-flyer"];
  const BG_IMG_REL = "assets/images/noel-giangsinh.jpg";

  const curScript = document.currentScript;
  function resolveBgUrl() {
    if (curScript && curScript.src) {
      try {
        return new URL('../' + BG_IMG_REL.replace(/^\.?\//, ''), curScript.src).href;
      } catch {}
    }
    return './' + BG_IMG_REL.replace(/^\.?\//, '');
  }
  const BG_IMG_URL = resolveBgUrl();

  // Từ khóa bảo vệ tuyệt đối mũ Noel trên logo, logo, thương hiệu & cây thông
  const PROTECT_RE = /(\bhat\b|santa[-_]?hat|noel[-_]?hat|xmas[-_]?hat|santa[-_]?cap|noel[-_]?cap|mu[-_\s]?noel|munoel|logo|brand|\btree\b|cay[-_\s]?thong|xmas[-_]?tree|christmas[-_]?tree|noel[-_]?tree|tw-noel-|tw-snow-|tw-fs-|tw-pwa-|tw-phone-notice|tw-app-qr|cookie|consent|tw-auth|tw-portal)/i;
  const OLD_SNOW_RE = /(?:^|[-_\s])(snow|snows|snowfall|snowflake|snowflakes|snow-canvas|snowcanvas|tuyet|winter[-_]?snow|falling[-_]?snow)(?:$|[-_\s])/i;
  const OLD_SANTA_RE = /(santa[-_\s]?(sleigh|sled|fly|flying|run|ride|ride-bar|marquee|track|across|animation|container|wrapper|reindeer)|sleigh|reindeer|tuan[-_\s]?loc|ong[-_\s]?gia[-_\s]?noel|xe[-_\s]?tuan[-_\s]?loc|christmas[-_\s]?(fly|sleigh|ride|marquee)|noel[-_\s]?(fly|sleigh|ride|marquee)|xmas[-_\s]?(fly|sleigh|ride|marquee))/i;
  const SANTA_LEAF_RE = /(^|[-_\s])santa($|[-_\s])/i;

  let bgEl = null;
  let snowEl = null;
  let hiddenOldCount = 0;

  function isHomeRoute() {
    const p = String(window.location.pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
    const isRoot = p === '/' || p === '/index.html' || p.endsWith('/index.html');
    if (!isRoot) return false;
    const h = (window.location.hash || '').toLowerCase().trim();
    return h === '' || h === '#' || h === '#trang-chu' || h === '#home' || h === '#top';
  }

  function isLowMemDevice() {
    try {
      if (navigator.connection && navigator.connection.saveData) return true;
      if (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2) return true;
    } catch {}
    return false;
  }

  function elMeta(el) {
    if (!el || el.nodeType !== 1) return '';
    return [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('alt') || '',
      el.getAttribute('title') || '',
      el.getAttribute('aria-label') || '',
      el.getAttribute('src') || ''
    ].join(' ').toLowerCase();
  }

  function isProtectedEl(el) {
    if (!el || el.nodeType !== 1) return true;
    if (el.id === 'tw-noel-bg' || el.id === 'tw-noel-bg-img' || el.id === 'tw-noel-bg-veil' || el.id === 'tw-noel-snow') return true;
    if (el.closest && el.closest('#tw-noel-bg, #tw-noel-snow, .tw-fs-pill, .tw-fs-popup, .tw-pwa-popup, .tw-pwa-modal-backdrop, .tw-phone-notice-backdrop, #tw-auth-backdrop, #tw-portal-backdrop, #tw-app-qr-section')) {
      return true;
    }
    const meta = elMeta(el);
    if (PROTECT_RE.test(meta)) return true;

    // Nếu phần tử là container chứa logo, mũ Noel hoặc cây thông thì KHÔNG được ẩn container đó
    if (el.querySelector) {
      const hasProtectedChild = el.querySelector('[class*="hat" i], [id*="hat" i], [class*="mu-noel" i], [id*="mu-noel" i], [class*="logo" i], [id*="logo" i], [class*="tree" i], [id*="tree" i], [class*="cay-thong" i]');
      if (hasProtectedChild) return true;
    }

    // Nếu nằm trong thẻ logo/brand/mũ Noel của header thì giữ nguyên tuyệt đối
    const inLogo = el.closest && el.closest('[class*="logo" i], [id*="logo" i], [class*="brand" i], [class*="hat" i], [id*="hat" i], [class*="mu-noel" i], [class*="tree" i]');
    if (inLogo) return true;
    return false;
  }

  function collectHorizontalKeyframes() {
    const names = new Set();
    try {
      for (const sheet of document.styleSheets) {
        let rules;
        try { rules = sheet.cssRules; } catch { continue; }
        if (!rules) continue;
        for (const r of rules) {
          if (r.type !== 7 || !r.name) continue; // CSSKeyframesRule = 7
          if (/^twNoelFall/i.test(r.name)) continue;
          const body = (r.cssText || '').toLowerCase();
          const movesX = /translatex\(|translate3d\(\s*-?\d|translate\(\s*-?\d|(^|[{;\s])(left|right)\s*:/.test(body);
          if (movesX && /(santa|sleigh|reindeer|noel|xmas|christmas|fly|sled|ride|tuan|across|glide)/i.test(r.name)) {
            names.add(r.name.toLowerCase());
          }
        }
      }
    } catch {}
    return names;
  }

  function hideOldNode(el) {
    if (!el || !el.isConnected || el.classList.contains('tw-old-noel-hidden')) return;
    if (isProtectedEl(el)) return;
    el.classList.add('tw-old-noel-hidden');
    if (el.tagName === 'CANVAS') {
      try {
        const ctx = el.getContext && el.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, el.width, el.height);
      } catch {}
    }
    hiddenOldCount++;
  }

  function cleanupOldSnowAndSanta() {
    // 1. Theo selector tĩnh quét từ HTML/CSS
    for (const sel of STATIC_HIDE_SELECTORS) {
      try {
        document.querySelectorAll(sel).forEach((el) => hideOldNode(el));
      } catch {}
    }

    // 2. Canvas tuyết cũ (full-viewport pointer-events:none hoặc tên chứa snow/tuyet)
    document.querySelectorAll('canvas').forEach((cv) => {
      if (isProtectedEl(cv)) return;
      const meta = elMeta(cv);
      if (OLD_SNOW_RE.test(meta) || OLD_SANTA_RE.test(meta)) {
        hideOldNode(cv);
        return;
      }
      const cs = getComputedStyle(cv);
      const r = cv.getBoundingClientRect();
      if (cs.position === 'fixed' && cs.pointerEvents === 'none' && r.width >= window.innerWidth * 0.7 && r.height >= window.innerHeight * 0.5) {
        hideOldNode(cv);
      }
    });

    // 3. Phần tử tuyết cũ & ông già Noel / xe tuần lộc di chuyển ngang
    const horizAnims = collectHorizontalKeyframes();
    const candidates = document.querySelectorAll('[class], [id], img[alt], img[src], svg, marquee');
    for (const el of candidates) {
      if (el.classList.contains('tw-old-noel-hidden')) continue;
      const tag = el.tagName.toUpperCase();
      if (['HTML', 'BODY', 'MAIN', 'HEADER', 'NAV', 'FOOTER', 'SCRIPT', 'STYLE', 'LINK'].includes(tag)) continue;
      if (isProtectedEl(el)) continue;

      const meta = elMeta(el);
      const isOldSnow = OLD_SNOW_RE.test(meta);
      const isOldSanta = OLD_SANTA_RE.test(meta);
      const txt = (el.childElementCount === 0 || tag === 'SPAN' || tag === 'DIV') ? (el.textContent || '').trim() : '';
      const isSantaEmoji = txt.length > 0 && txt.length <= 24 && /[🎅🦌🛷]/.test(txt);

      if (isOldSnow || isOldSanta || isSantaEmoji) {
        hideOldNode(el);
        continue;
      }

      if (tag === 'MARQUEE' && /(santa|noel|sleigh|reindeer|🎅|🦌)/i.test(el.textContent || '')) {
        hideOldNode(el);
        continue;
      }

      // Leaf santa element (vd: <img class="santa-img"> ngoài vùng logo/header)
      if (SANTA_LEAF_RE.test(meta) && !el.closest('header, nav')) {
        hideOldNode(el);
        continue;
      }

      // Phần tử đang chạy keyframe ngang Noel/Santa
      if (horizAnims.size > 0 && el.childElementCount <= 6) {
        const animName = (getComputedStyle(el).animationName || '').toLowerCase();
        if (animName && animName !== 'none') {
          const hit = animName.split(',').some((n) => horizAnims.has(n.trim()));
          if (hit) hideOldNode(el);
        }
      }
    }
  }

  function ensureNoelScene() {
    if (!document.body) return;
    if (!bgEl) {
      bgEl = document.createElement('div');
      bgEl.id = 'tw-noel-bg';
      bgEl.setAttribute('aria-hidden', 'true');
      bgEl.innerHTML = `<img id="tw-noel-bg-img" src="${BG_IMG_URL}" alt="" decoding="async" fetchpriority="high" /><div id="tw-noel-bg-veil"></div>`;
      document.body.insertBefore(bgEl, document.body.firstChild);
    }
    if (!snowEl) {
      snowEl = document.createElement('div');
      snowEl.id = 'tw-noel-snow';
      snowEl.setAttribute('aria-hidden', 'true');
      snowEl.innerHTML = '<div class="tw-snow-layer tw-snow-l1"></div><div class="tw-snow-layer tw-snow-l2"></div><div class="tw-snow-layer tw-snow-l3"></div>';
      document.body.appendChild(snowEl);
    }
  }

  function syncHomeState() {
    const home = isHomeRoute();
    document.documentElement.setAttribute('data-tw-noel-home', home ? '1' : '0');
    if (home) {
      ensureNoelScene();
    }
  }

  function syncVisibilityState() {
    document.documentElement.classList.toggle('tw-app-hidden', Boolean(document.hidden));
  }

  window.WebTTNoel = {
    status: () => ({
      isHome: isHomeRoute(),
      bgImage: BG_IMG_URL,
      bgLoaded: Boolean(document.getElementById('tw-noel-bg-img')?.complete && document.getElementById('tw-noel-bg-img')?.naturalWidth > 0),
      lowMemMode: isLowMemDevice(),
      hiddenOldElements: hiddenOldCount,
      staticHideSelectors: STATIC_HIDE_SELECTORS
    }),
    setVeil: (opacity) => {
      const a = Math.max(0, Math.min(0.85, Number(opacity)));
      if (!Number.isNaN(a)) {
        document.documentElement.style.setProperty('--tw-noel-veil', `rgba(255, 255, 255, ${a})`);
      }
      return document.documentElement.style.getPropertyValue('--tw-noel-veil');
    }
  };

  function boot() {
    if (isLowMemDevice()) document.documentElement.classList.add('tw-noel-lowmem');
    syncVisibilityState();
    syncHomeState();
    cleanupOldSnowAndSanta();
    // Quét lại nhẹ 1 lần sau 700ms phòng script Noel cũ tạo DOM trễ (KHÔNG dùng MutationObserver)
    setTimeout(cleanupOldSnowAndSanta, 700);
    window.addEventListener('hashchange', syncHomeState);
    window.addEventListener('popstate', syncHomeState);
    window.addEventListener('pageshow', () => {
      syncVisibilityState();
      syncHomeState();
    });
    document.addEventListener('visibilitychange', syncVisibilityState);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();