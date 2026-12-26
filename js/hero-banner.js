(() => {
  'use strict';

  const STATIC_HERO_SELECTORS = [];
  const STATIC_ARROW_SELECTORS = [];
  const STATIC_AUTOPLAY_PATCHED = true;
  const AUTO_MS = 3000;

  const NAME_HERO_RE = /(hero|banner|carousel|slider|slideshow|showcase|promo[-_]?(?:banner|slide)|thumb[-_]?(?:slider|banner)|swiper|splide|glide)/i;
  const SKIP_AREA_RE = /(product|phone|card|modal|lightbox|gallery|cookie|consent|search|header|nav|footer|bottom[-_]?nav|tab[-_]?bar|auth|portal|pwa|news|tin[-_]?tuc|article|tw-noel|tw-fs|tw-phone-notice|tree|cay[-_]?thong)/i;
  const ARROW_NAME_RE = /(prev|next|previous|forward|arrow|chevron|slider[-_]?btn|carousel[-_]?btn|hero[-_]?btn|banner[-_]?btn|swiper[-_]?button|splide__arrow|glide__arrow|truoc|sau)/i;
  const DOT_NAME_RE = /(dot|dots|bullet|indicator|pagination|page[-_]?btn|pager)/i;
  const ARROW_GLYPH_RE = /^[<>‹›←→«»❮❯⟨⟩]$/;

  let heroBox = null;
  let nextBtnRef = null;
  let dotsButtons = [];
  let autoTimer = null;
  let isTouching = false;
  let lastManualSlideAt = 0;
  let manualDotIdx = 0;

  function isHomeRoute() {
    const p = String(window.location.pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
    const isRoot = p === '/' || p === '/index.html' || p.endsWith('/index.html');
    if (!isRoot) return false;
    const h = (window.location.hash || '').toLowerCase().trim();
    return h === '' || h === '#' || h === '#trang-chu' || h === '#home' || h === '#top';
  }

  function elMeta(el) {
    if (!el || el.nodeType !== 1) return '';
    return [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('aria-label') || '',
      el.getAttribute('title') || '',
      el.getAttribute('data-action') || '',
      el.getAttribute('data-slide') || '',
      el.getAttribute('data-dir') || '',
      el.getAttribute('role') || ''
    ].join(' ').toLowerCase();
  }

  function isVisibleEl(el) {
    if (!el || !el.isConnected) return false;
    let cur = el;
    while (cur && cur.nodeType === 1 && cur !== document.documentElement) {
      const cs = getComputedStyle(cur);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') <= 0.04) {
        return false;
      }
      cur = cur.parentElement;
    }
    const r = el.getBoundingClientRect();
    return r.width > 120 && r.height > 80;
  }

  function findDotsGroup(box) {
    const boxRect = box.getBoundingClientRect();
    let best = null;
    let bestScore = 0;
    const groups = box.querySelectorAll('div, ul, ol, nav');
    for (const g of groups) {
      if (g === box) continue;
      if (g.querySelector('img')) continue;
      const children = [...g.children].filter((c) => !c.classList.contains('tw-hero-arrow-hidden'));
      if (children.length < 2 || children.length > 14) continue;
      const gr = g.getBoundingClientRect();
      if (gr.width === 0 || gr.height === 0 || gr.height > 44) continue;
      if (gr.bottom < boxRect.bottom - 72) continue; // ở vùng đáy khung
      const meta = elMeta(g);
      const smallItems = children.every((c) => {
        const cr = c.getBoundingClientRect();
        return cr.width > 0 && cr.width <= 64 && cr.height <= 28;
      });
      if (!smallItems && !DOT_NAME_RE.test(meta)) continue;
      const centerDist = Math.abs((gr.left + gr.right) / 2 - (boxRect.left + boxRect.right) / 2);
      const score = (DOT_NAME_RE.test(meta) ? 50 : 0) + (centerDist < 90 ? 30 : 0) + children.length;
      if (score > bestScore) {
        bestScore = score;
        best = g;
      }
    }
    return best;
  }

  function isLikelyArrowButton(btn, box, dotsGroup) {
    if (!btn || btn.nodeType !== 1) return false;
    if (dotsGroup && dotsGroup.contains(btn)) return false;
    if (btn.querySelector('img')) return false;
    if (SKIP_AREA_RE.test(elMeta(btn))) return false;

    const meta = elMeta(btn);
    if (DOT_NAME_RE.test(meta) && !ARROW_NAME_RE.test(meta)) return false;
    const txt = (btn.textContent || '').trim();

    if (ARROW_GLYPH_RE.test(txt)) return true;
    if (ARROW_NAME_RE.test(meta)) return true;

    const r = btn.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || r.width > 68 || r.height > 68) return false;
    const hasIcon = Boolean(btn.querySelector('svg, i')) || txt.length <= 2;
    if (!hasIcon) return false;

    const cy = (r.top + r.bottom) / 2;
    const midOk = cy >= br.top + br.height * 0.22 && cy <= br.top + br.height * 0.78;
    const nearLeft = r.left - br.left <= Math.max(56, br.width * 0.14);
    const nearRight = br.right - r.right <= Math.max(56, br.width * 0.14);
    return midOk && (nearLeft || nearRight);
  }

  function classifyArrowDir(btn, box) {
    const meta = elMeta(btn);
    const txt = (btn.textContent || '').trim();
    if (/next|forward|right|sau|[>›→»❯⟩]/.test(meta + ' ' + txt)) return 'next';
    if (/prev|previous|back|left|truoc|[<‹←«❮⟨]/.test(meta + ' ' + txt)) return 'prev';
    const r = btn.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    return ((r.left + r.right) / 2) >= ((br.left + br.right) / 2) ? 'next' : 'prev';
  }

  function findHeroBox() {
    // 1. Selector tĩnh từ Node scan
    for (const sel of STATIC_HERO_SELECTORS) {
      try {
        for (const el of document.querySelectorAll(sel)) {
          if (isVisibleEl(el) && el.querySelector('img, [style*="background-image"]')) {
            return el;
          }
        }
      } catch {}
    }

    // 2. Quét tên class/id liên quan hero/slider/carousel/banner
    let best = null;
    let bestScore = -1;
    const all = document.querySelectorAll('section, div, article');
    for (const el of all) {
      if (['BODY', 'HTML', 'MAIN', 'HEADER', 'NAV', 'FOOTER'].includes(el.tagName)) continue;
      if (el.id === 'dien-thoai' || el.closest('#dien-thoai, header, nav, footer, .tw-fs-popup, #tw-auth-backdrop, #tw-portal-backdrop')) continue;
      const meta = elMeta(el);
      if (SKIP_AREA_RE.test(meta) && !NAME_HERO_RE.test(meta)) continue;
      if (!isVisibleEl(el)) continue;

      const r = el.getBoundingClientRect();
      if (r.width < Math.min(260, window.innerWidth * 0.72) || r.height < 130 || r.height > 760) continue;
      const imgs = [...el.querySelectorAll('img')].filter((im) => {
        const ir = im.getBoundingClientRect();
        return ir.width >= r.width * 0.5 && ir.height >= 60;
      });
      const hasBgSlide = Boolean(el.querySelector('[style*="background-image"]'));
      if (!imgs.length && !hasBgSlide) continue;
      if (el.querySelectorAll('a').length > 20) continue; // bỏ qua khối chứa danh sách sản phẩm

      const dots = findDotsGroup(el);
      const btns = [...el.querySelectorAll('button, [role="button"], a')].filter((b) => isLikelyArrowButton(b, el, dots));
      const isNamed = NAME_HERO_RE.test(meta);
      if (!isNamed && !(dots && btns.length >= 2)) continue;

      // Ưu tiên khung gọn vừa khít slider (chứa đủ dots + arrows + ảnh)
      let score = 0;
      if (isNamed) score += 40;
      if (dots) score += 45;
      if (btns.length >= 2) score += 40;
      if (imgs.length >= 2) score += 20;
      score -= el.querySelectorAll('div').length * 0.3; // ưu tiên node trong cùng

      if (score > bestScore) {
        bestScore = score;
        best = el;
      }
    }
    return best;
  }

  function applyFullBleed(box) {
    if (!box) return;
    box.classList.add('tw-hero-box');
    const bcs = getComputedStyle(box);
    if (bcs.position === 'static') box.classList.add('tw-hero-rel');

    const dotsGroup = findDotsGroup(box);
    if (dotsGroup) {
      dotsGroup.classList.add('tw-hero-dots');
      const dcs = getComputedStyle(dotsGroup);
      if (dcs.position !== 'absolute' && dcs.position !== 'fixed') {
        dotsGroup.classList.add('tw-hero-dots-float');
      }
      dotsButtons = [...dotsGroup.querySelectorAll('button, [role="button"], a, span, li')].filter((c) => {
        if (c === dotsGroup) return false;
        const p = c.parentElement;
        return p === dotsGroup || (p && p.parentElement === dotsGroup && p.tagName === 'LI');
      });
      dotsButtons.forEach((d, idx) => {
        if (d.dataset.twHeroDotBound !== '1') {
          d.dataset.twHeroDotBound = '1';
          d.addEventListener('click', () => {
            manualDotIdx = idx;
            lastManualSlideAt = Date.now();
          });
        }
      });
    }

    // Ẩn đúng 2 nút <- & -> (giữ trong DOM để autoplay kích hoạt .click() an toàn)
    const arrowSet = new Set();
    for (const sel of STATIC_ARROW_SELECTORS) {
      try {
        box.querySelectorAll(sel).forEach((el) => {
          if ((!dotsGroup || !dotsGroup.contains(el)) && !el.querySelector('img')) arrowSet.add(el);
        });
      } catch {}
    }
    box.querySelectorAll('button, [role="button"], a').forEach((b) => {
      if (isLikelyArrowButton(b, box, dotsGroup)) arrowSet.add(b);
    });
    nextBtnRef = null;
    for (const btn of arrowSet) {
      btn.classList.add('tw-hero-arrow-hidden');
      btn.setAttribute('aria-hidden', 'true');
      btn.setAttribute('tabindex', '-1');
      if (classifyArrowDir(btn, box) === 'next') nextBtnRef = btn;
    }

    // Đánh dấu ảnh banner & toàn bộ wrapper slide từ img đi lên tới box
    const slides = box.querySelectorAll('[style*="background-image"]');
    slides.forEach((s) => {
      if (s === box || (dotsGroup && dotsGroup.contains(s))) return;
      s.classList.add('tw-hero-bg-slide', 'tw-hero-slide');
      markAncestors(s, box, dotsGroup);
    });

    const boxRect = box.getBoundingClientRect();
    box.querySelectorAll('img').forEach((im) => {
      if (dotsGroup && dotsGroup.contains(im)) return;
      const ir = im.getBoundingClientRect();
      // Bỏ qua icon nhỏ (logo badge góc, v.v.)
      const naturalLarge = im.naturalWidth >= 240;
      const layoutLarge = ir.width >= Math.max(180, boxRect.width * 0.45) || (ir.width === 0 && naturalLarge);
      if (!layoutLarge && !naturalLarge) return;

      im.classList.add('tw-hero-img');
      markAncestors(im, box, dotsGroup);
    });

    syncLockedHeight(box);
  }

  function markAncestors(node, box, dotsGroup) {
    let cur = node.parentElement;
    let step = 0;
    while (cur && cur !== box && step < 5) {
      if (dotsGroup && dotsGroup.contains(cur)) break;
      const tag = cur.tagName.toUpperCase();
      if (tag === 'A' || tag === 'PICTURE') {
        cur.classList.add('tw-hero-slide-inner');
      } else {
        const cs = getComputedStyle(cur);
        if (step === 0) {
          cur.classList.add('tw-hero-slide');
        } else if (cs.display === 'flex' || cs.display === 'inline-flex' || cs.display === 'grid') {
          cur.classList.add('tw-hero-track', 'tw-hero-stretch');
        } else {
          cur.classList.add('tw-hero-viewport');
        }
        if ((cs.display === 'flex' || cs.display === 'inline-flex') && cs.alignItems !== 'stretch') {
          cur.classList.add('tw-hero-stretch');
        }
      }
      cur = cur.parentElement;
      step++;
    }
    const bcs = getComputedStyle(box);
    if ((bcs.display === 'flex' || bcs.display === 'inline-flex') && bcs.alignItems !== 'stretch') {
      box.classList.add('tw-hero-stretch');
    }
  }

  function syncLockedHeight(box) {
    if (!box || !isVisibleEl(box)) return;
    box.classList.remove('tw-hero-lock-h');
    box.style.removeProperty('--tw-hero-h');

    const boxH = Math.round(box.getBoundingClientRect().height);
    if (boxH < 120) return;

    const firstImg = [...box.querySelectorAll('.tw-hero-img')].find((im) => {
      const r = im.getBoundingClientRect();
      return r.width > 80 && r.height > 20;
    });
    if (firstImg) {
      const imgH = Math.round(firstImg.getBoundingClientRect().height);
      if (imgH < boxH - 4) {
        box.style.setProperty('--tw-hero-h', boxH + 'px');
        box.classList.add('tw-hero-lock-h');
      }
    }
  }

  function getActiveDotIndex() {
    for (let i = 0; i < dotsButtons.length; i++) {
      const d = dotsButtons[i];
      const cls = String(d.className || '').toLowerCase();
      if (d.getAttribute('aria-current') === 'true' || d.getAttribute('aria-selected') === 'true' || /\b(active|current|selected|is-active)\b/.test(cls)) {
        return i;
      }
    }
    return manualDotIdx;
  }

  function advanceSlide() {
    if (!heroBox || !isHomeRoute() || document.hidden || isTouching) return;
    if (!isVisibleEl(heroBox)) return;
    if (Date.now() - lastManualSlideAt < AUTO_MS - 350) return;

    if (nextBtnRef && nextBtnRef.isConnected) {
      nextBtnRef.click();
      return;
    }
    if (dotsButtons.length >= 2) {
      const nextIdx = (getActiveDotIndex() + 1) % dotsButtons.length;
      manualDotIdx = nextIdx;
      dotsButtons[nextIdx].click();
    }
  }

  function startAutoFallback() {
    if (STATIC_AUTOPLAY_PATCHED) return;
    stopAutoFallback();
    autoTimer = setInterval(advanceSlide, AUTO_MS);
  }

  function stopAutoFallback() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function initHero() {
    if (!isHomeRoute()) return;
    // Bỏ qua slider trang chủ mới (#tw-banner-container) vì đã tự quản lý full-bleed <picture>, arrows & autoplay
    if (document.getElementById('tw-banner-container')) return;
    const found = findHeroBox();
    if (!found) return;
    heroBox = found;
    applyFullBleed(heroBox);

    if (heroBox.dataset.twHeroTouchBound !== '1') {
      heroBox.dataset.twHeroTouchBound = '1';
      heroBox.addEventListener('touchstart', () => { isTouching = true; }, { passive: true });
      heroBox.addEventListener('touchend', () => {
        isTouching = false;
        lastManualSlideAt = Date.now();
      }, { passive: true });
      heroBox.addEventListener('touchcancel', () => { isTouching = false; }, { passive: true });
    }

    startAutoFallback();
  }

  window.WebTTHero = {
    status: () => {
      const im = heroBox ? heroBox.querySelector('.tw-hero-img') : null;
      return {
        found: Boolean(heroBox),
        boxRect: heroBox ? heroBox.getBoundingClientRect().toJSON() : null,
        imgRect: im ? im.getBoundingClientRect().toJSON() : null,
        hiddenArrows: heroBox ? heroBox.querySelectorAll('.tw-hero-arrow-hidden').length : 0,
        dotsCount: dotsButtons.length,
        staticAutoplayPatched: STATIC_AUTOPLAY_PATCHED,
        fallbackTimerRunning: Boolean(autoTimer),
        intervalMs: AUTO_MS,
        objectPosition: getComputedStyle(document.documentElement).getPropertyValue('--tw-hero-pos').trim()
      };
    },
    setPosition: (pos) => {
      document.documentElement.style.setProperty('--tw-hero-pos', String(pos || 'center center'));
      return getComputedStyle(document.documentElement).getPropertyValue('--tw-hero-pos').trim();
    },
    startAuto: () => {
      stopAutoFallback();
      autoTimer = setInterval(advanceSlide, AUTO_MS);
      return 'auto-started-3000ms';
    },
    stopAuto: () => {
      stopAutoFallback();
      return 'auto-stopped';
    }
  };

  function boot() {
    initHero();
    // Thử lại nhẹ vài lần phòng JS trang chủ render banner sau DOMContentLoaded (không dùng MutationObserver)
    [220, 650, 1300].forEach((ms) => {
      setTimeout(() => {
        if (!heroBox || !heroBox.isConnected) initHero();
        else applyFullBleed(heroBox);
      }, ms);
    });
    window.addEventListener('resize', () => {
      if (heroBox) syncLockedHeight(heroBox);
    }, { passive: true });
    window.addEventListener('hashchange', () => {
      if (isHomeRoute()) {
        setTimeout(initHero, 120);
      } else {
        stopAutoFallback();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isHomeRoute() && heroBox && !STATIC_AUTOPLAY_PATCHED && !autoTimer) {
        startAutoFallback();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();