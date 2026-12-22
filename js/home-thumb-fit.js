/* WEB-TT — Home Thumbnail Auto-Fit & Adaptive Banner (2026-12-22) */
(function () {
  'use strict';
  if (window.__webttHomeThumbFitInit) return;
  window.__webttHomeThumbFitInit = true;

  const THUMB_SELECTOR = [
    '#hub-hero-stage .hub-hero-img',
    '#hub-thumb-strip .hub-thumb-img',
    '#hub-2026-grid .hub-quick-card-img',
    '#home-view-container .featured-card-thumb',
  ].join(', ');

  const BANNER_IMG_SELECTOR = '#banner-hero-slider .banner-hero-slide img';
  const TARGET_FILL = 0.94;
  const MIN_ZOOM_TRIGGER = 0.90;
  const MAX_SCALE = 1.55;
  const BANNER_COVER_MAX_GAP = 1.28;

  const fitCache = new Map();
  let measureCanvas = null;
  let measureCtx = null;

  function getCtx() {
    if (!measureCanvas) {
      measureCanvas = document.createElement('canvas');
      measureCtx = measureCanvas.getContext('2d', { willReadFrequently: true });
    }
    return measureCtx;
  }

  function isLightOrTransparent(data, idx) {
    const a = data[idx + 3];
    if (a < 36) return true;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    return r >= 238 && g >= 238 && b >= 238;
  }

  function computeFit(img) {
    const key = img.currentSrc || img.getAttribute('src') || '';
    if (!key || /^data:/i.test(key)) return { s: 1, tx: 0, ty: 0 };
    if (fitCache.has(key)) return fitCache.get(key);

    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh) return { s: 1, tx: 0, ty: 0 };

    const maxSide = 72;
    const cw = nw >= nh ? maxSide : Math.max(16, Math.round((nw / nh) * maxSide));
    const ch = nh >= nw ? maxSide : Math.max(16, Math.round((nh / nw) * maxSide));

    const ctx = getCtx();
    if (!ctx) return { s: 1, tx: 0, ty: 0 };

    try {
      measureCanvas.width = cw;
      measureCanvas.height = ch;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, 0, 0, cw, ch);
      const { data } = ctx.getImageData(0, 0, cw, ch);

      // Chỉ auto-zoom nếu ít nhất 3/4 góc là nền trắng hoặc trong suốt (tránh cắt ảnh nền màu/tối)
      const corners = [
        0,
        (cw - 1) * 4,
        (ch - 1) * cw * 4,
        ((ch - 1) * cw + (cw - 1)) * 4,
      ];
      let bgCornerCount = 0;
      for (let i = 0; i < corners.length; i++) {
        if (isLightOrTransparent(data, corners[i])) bgCornerCount++;
      }
      if (bgCornerCount < 3) {
        const res = { s: 1, tx: 0, ty: 0 };
        fitCache.set(key, res);
        return res;
      }

      let minX = cw;
      let maxX = -1;
      let minY = ch;
      let maxY = -1;
      for (let y = 0; y < ch; y++) {
        for (let x = 0; x < cw; x++) {
          const idx = (y * cw + x) * 4;
          if (!isLightOrTransparent(data, idx)) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX < minX || maxY < minY) {
        const res = { s: 1, tx: 0, ty: 0 };
        fitCache.set(key, res);
        return res;
      }

      // Quy đổi bounding box sang tọa độ khung vuông 1:1 (object-fit: contain)
      const drawW = nw >= nh ? 1 : nw / nh;
      const drawH = nh >= nw ? 1 : nh / nw;
      const offX = (1 - drawW) / 2;
      const offY = (1 - drawH) / 2;

      const bx1 = offX + (minX / cw) * drawW;
      const bx2 = offX + ((maxX + 1) / cw) * drawW;
      const by1 = offY + (minY / ch) * drawH;
      const by2 = offY + ((maxY + 1) / ch) * drawH;

      const bw = bx2 - bx1;
      const bh = by2 - by1;
      const maxDim = Math.max(bw, bh);

      if (maxDim < 0.08 || maxDim >= MIN_ZOOM_TRIGGER) {
        const res = { s: 1, tx: 0, ty: 0 };
        fitCache.set(key, res);
        return res;
      }

      const s = Math.min(MAX_SCALE, TARGET_FILL / maxDim);
      const cx = (bx1 + bx2) / 2;
      const cy = (by1 + by2) / 2;

      // Căn giữa lại đối tượng, chặn tràn sát mép
      let tx = (0.5 - cx) * s;
      let ty = (0.5 - cy) * s;

      const safePad = 0.025;
      const minTx = safePad - (0.5 + (bx1 - 0.5) * s);
      const maxTx = (1 - safePad) - (0.5 + (bx2 - 0.5) * s);
      const minTy = safePad - (0.5 + (by1 - 0.5) * s);
      const maxTy = (1 - safePad) - (0.5 + (by2 - 0.5) * s);

      if (minTx <= maxTx) tx = Math.max(minTx, Math.min(maxTx, tx));
      else tx = 0;
      if (minTy <= maxTy) ty = Math.max(minTy, Math.min(maxTy, ty));
      else ty = 0;

      const res = {
        s: Number(s.toFixed(3)),
        tx: Number((tx * 100).toFixed(2)),
        ty: Number((ty * 100).toFixed(2)),
      };
      fitCache.set(key, res);
      return res;
    } catch {
      return { s: 1, tx: 0, ty: 0 };
    }
  }

  function applyThumbFit(img) {
    if (!img || !img.isConnected) return;
    const src = img.currentSrc || img.getAttribute('src') || '';
    if (!src || /^data:/i.test(src)) {
      img.style.removeProperty('--tw-fit-scale');
      img.style.removeProperty('--tw-fit-tx');
      img.style.removeProperty('--tw-fit-ty');
      return;
    }
    if (!img.complete || !img.naturalWidth) {
      if (img.dataset.twFitWaitSrc !== src) {
        img.dataset.twFitWaitSrc = src;
        img.addEventListener('load', () => applyThumbFit(img), { once: true });
      }
      return;
    }
    const fit = computeFit(img);
    img.style.setProperty('--tw-fit-scale', String(fit.s));
    img.style.setProperty('--tw-fit-tx', fit.tx + '%');
    img.style.setProperty('--tw-fit-ty', fit.ty + '%');
    img.dataset.twFitDone = src;
  }

  function applyBannerFit(img) {
    if (!img || !img.isConnected) return;
    const slide = img.closest('.banner-hero-slide');
    const viewport = img.closest('.banner-hero-viewport');
    if (!slide || !viewport) return;
    if (!img.complete || !img.naturalWidth || !img.naturalHeight) {
      if (!img.dataset.twBannerWait) {
        img.dataset.twBannerWait = '1';
        img.addEventListener('load', () => {
          delete img.dataset.twBannerWait;
          applyBannerFit(img);
        }, { once: true });
      }
      return;
    }
    const vpAR = viewport.clientWidth > 0 && viewport.clientHeight > 0
      ? viewport.clientWidth / viewport.clientHeight
      : (window.innerWidth < 768 ? 2.0 : 2.35);
    const natAR = img.naturalWidth / img.naturalHeight;
    const ratioGap = Math.max(natAR / vpAR, vpAR / natAR);
    const shouldCover = ratioGap <= BANNER_COVER_MAX_GAP;
    slide.classList.toggle('is-banner-cover', shouldCover);
    slide.classList.toggle('is-banner-wide', !shouldCover);
  }

  function scanAll() {
    document.querySelectorAll(THUMB_SELECTOR).forEach(applyThumbFit);
    document.querySelectorAll(BANNER_IMG_SELECTOR).forEach(applyBannerFit);
  }

  let rafPending = false;
  function scheduleScan() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      scanAll();
    });
  }

  function start() {
    scanAll();
    const home = document.getElementById('home-view-container') || document.body;
    const mo = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'childList' && m.addedNodes.length) {
          scheduleScan();
          return;
        }
        if (m.type === 'attributes' && m.target && m.target.tagName === 'IMG') {
          scheduleScan();
          return;
        }
      }
    });
    mo.observe(home, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        document.querySelectorAll(BANNER_IMG_SELECTOR).forEach(applyBannerFit);
      }, 120);
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
