/* ==========================================================================
   WEB-TT (Thanh Wind) — Move Dual QR Cards into Footer Empty Space
   - Di chuyen node goc (giu nguyen su kien click, ID, ngon ngu & ma QR)
   - Khong chinh sua truc tiep cau truc HTML goc de tranh vo the long nhau
   ========================================================================== */
(function initTwQrFooterCompact() {
  if (window.__TW_QR_FOOTER_READY) return;
  window.__TW_QR_FOOTER_READY = true;

  var APPLIED_FLAG = 'twQrFooterApplied';

  function textOf(el) {
    return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
  }

  function isExcludedScope(el) {
    if (!el || typeof el.closest !== 'function') return true;
    return !!el.closest('header, nav, #mobile-menu-panel, #tw-auth-backdrop, #news-modal, #article-modal');
  }

  function findActionButton(rx, scope) {
    var nodes = (scope || document).querySelectorAll('button, a, [role="button"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (isExcludedScope(el)) continue;
      var t = textOf(el);
      if (t.length > 48) continue;
      if (rx.test(t)) return el;
    }
    return null;
  }

  function hasQrMedia(el) {
    if (!el) return false;
    return !!el.querySelector('canvas, img[src*="qr" i], img[alt*="qr" i], [class*="qr" i] img, [class*="qr" i] svg, [class*="qr" i] canvas, img, svg');
  }

  function findQrCardForButton(btn, otherBtn) {
    var cur = btn;
    var steps = 0;
    while (cur && cur.parentElement && cur.parentElement !== document.body && steps < 8) {
      if (hasQrMedia(cur) && (!otherBtn || !cur.contains(otherBtn))) {
        return cur;
      }
      cur = cur.parentElement;
      steps++;
    }
    return null;
  }

  function lowestCommonAncestor(a, b) {
    if (!a || !b) return null;
    var set = [];
    var cur = a;
    while (cur) {
      set.push(cur);
      cur = cur.parentElement;
    }
    cur = b;
    while (cur) {
      if (set.indexOf(cur) !== -1) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function markQrMedia(card) {
    if (!card) return;
    var media = card.querySelector('canvas, img[src*="qr" i], img[alt*="qr" i], img[class*="qr" i], svg[class*="qr" i]');
    if (!media) {
      // Chon anh/svg lon nhat (bo qua icon Android/iOS nho)
      var candidates = card.querySelectorAll('img, svg, canvas');
      var best = null;
      var bestArea = 0;
      for (var i = 0; i < candidates.length; i++) {
        var c = candidates[i];
        var rect = c.getBoundingClientRect();
        var area = (rect.width || 0) * (rect.height || 0);
        if (area > bestArea) {
          bestArea = area;
          best = c;
        }
      }
      media = best || candidates[0] || null;
    }
    if (!media) return;
    media.classList.add('tw-qr-media');
    var parent = media.parentElement;
    if (parent && parent !== card && parent.children.length === 1 && !textOf(parent)) {
      parent.classList.add('tw-qr-media-box');
    }
  }

  function findFooterColumns() {
    var footers = document.querySelectorAll('footer, .site-footer, #footer, #site-footer');
    var targetFooter = null;
    for (var i = footers.length - 1; i >= 0; i--) {
      var ft = textOf(footers[i]);
      if (/KẾT NỐI|CONNECT|联系|thanhwindofficial/i.test(ft) && /THANH WIND/i.test(ft)) {
        targetFooter = footers[i];
        break;
      }
    }
    if (!targetFooter) return null;

    // Tim node nho nhat chua email lien he hoac tieu de KET NOI
    var rightAnchor = null;
    var candidates = targetFooter.querySelectorAll('h1, h2, h3, h4, h5, p, a, span, div');
    for (var j = 0; j < candidates.length; j++) {
      var el = candidates[j];
      var t = textOf(el);
      if (/thanhwindofficial@gmail.com/i.test(t) || /^(KẾT NỐI|CONNECT|关注我们)$/i.test(t)) {
        if (!rightAnchor || el.compareDocumentPosition(rightAnchor) === 0 || rightAnchor.contains(el)) {
          rightAnchor = el;
        }
      }
    }
    if (!rightAnchor) return null;

    var rightCol = rightAnchor;
    var safety = 0;
    while (rightCol.parentElement && rightCol.parentElement !== targetFooter && safety < 10) {
      if (/THANH WIND/i.test(textOf(rightCol.parentElement)) && !/THANH WIND/i.test(textOf(rightCol))) {
        break;
      }
      rightCol = rightCol.parentElement;
      safety++;
    }

    var footerMain = rightCol.parentElement;
    if (!footerMain) return null;

    var leftCol = null;
    for (var k = 0; k < footerMain.children.length; k++) {
      var ch = footerMain.children[k];
      if (ch === rightCol) continue;
      if (/THANH WIND/i.test(textOf(ch)) && !/Đã đăng ký bản quyền|copyright|GÓP Ý/i.test(textOf(ch))) {
        leftCol = ch;
        break;
      }
    }
    if (!leftCol) {
      // Fallback neu leftCol co chua chung voi dong text khac
      for (var m = 0; m < footerMain.children.length; m++) {
        var ch2 = footerMain.children[m];
        if (ch2 !== rightCol && /THANH WIND/i.test(textOf(ch2))) {
          leftCol = ch2;
          break;
        }
      }
    }
    if (!leftCol) return null;

    return {
      footer: targetFooter,
      footerMain: footerMain,
      leftCol: leftCol,
      rightCol: rightCol
    };
  }

  function applyCompactQrToFooter() {
    if (document.documentElement.dataset[APPLIED_FLAG] === '1') return true;

    var androidBtn = findActionButton(/Cài cho Android|Install.*Android|下载 Android/i);
    var iosBtn = findActionButton(/Hướng dẫn iOS|iOS Guide|Install.*iOS|iOS 指南/i);
    if (!androidBtn || !iosBtn) return false;

    var androidCard = findQrCardForButton(androidBtn, iosBtn);
    var iosCard = findQrCardForButton(iosBtn, androidBtn);
    if (!androidCard || !iosCard || androidCard === iosCard) return false;

    var footerInfo = findFooterColumns();
    if (!footerInfo) return false;

    var lca = lowestCommonAncestor(androidCard, iosCard);
    if (!lca) return false;

    // Tim khung lon chua "Tai ung dung Thanh Wind" de thu gon lai sau khi chuyen QR
    var pwaCard = lca;
    var pwaSafety = 0;
    while (pwaCard && pwaCard !== document.body && pwaSafety < 8) {
      var pText = textOf(pwaCard);
      if (/Tải ứng dụng Thanh Wind|Ứng dụng PWA|Download Thanh Wind/i.test(pText)) {
        break;
      }
      pwaCard = pwaCard.parentElement;
      pwaSafety++;
    }

    var originalQrHolder = null;
    if (pwaCard && lca !== pwaCard && pwaCard.contains(lca)) {
      originalQrHolder = lca;
    }

    // Gan class chuan cho 2 the QR truoc khi di chuyen
    markQrMedia(androidCard);
    markQrMedia(iosCard);
    androidCard.classList.add('tw-qr-compact-card');
    iosCard.classList.add('tw-qr-compact-card');

    // Tao wrapper nhom 2 QR + slot dat o giua Footer
    var qrSlot = document.createElement('div');
    qrSlot.className = 'tw-footer-qr-slot';

    var qrGroup = document.createElement('div');
    qrGroup.className = 'tw-qr-compact-group';
    qrGroup.appendChild(androidCard);
    qrGroup.appendChild(iosCard);
    qrSlot.appendChild(qrGroup);

    // An cot trong cu o khoi PWA tren (neu con lai node rong)
    if (originalQrHolder && originalQrHolder !== pwaCard) {
      var parentCheck = originalQrHolder;
      var emptySteps = 0;
      while (parentCheck && parentCheck !== pwaCard && emptySteps < 3) {
        if (!textOf(parentCheck) && !parentCheck.querySelector('img, svg, canvas, button, a')) {
          parentCheck.classList.add('tw-qr-old-holder-hidden');
        }
        parentCheck = parentCheck.parentElement;
        emptySteps++;
      }
    }

    // Thu gon khung PWA ben tren
    if (pwaCard && pwaCard !== document.body && !footerInfo.footer.contains(pwaCard)) {
      pwaCard.classList.add('tw-pwa-slim');
      for (var s = 0; s < pwaCard.children.length; s++) {
        var child = pwaCard.children[s];
        if (!child.classList.contains('tw-qr-old-holder-hidden') && textOf(child)) {
          child.classList.add('tw-pwa-slim-body');
          break;
        }
      }
    }

    // Chen slot 2 ma QR vao dung khoang trang giua THANH WIND va KET NOI trong Footer
    var fm = footerInfo.footerMain;
    footerInfo.footer.classList.add('tw-footer-compact');
    fm.classList.add('tw-footer-main-3col');
    footerInfo.leftCol.classList.add('tw-footer-left-col');
    footerInfo.rightCol.classList.add('tw-footer-right-col');

    // An cac spacer rong & giu nguyen hang ban quyen full-width neu nam chung container
    for (var x = 0; x < fm.children.length; x++) {
      var sib = fm.children[x];
      if (sib === footerInfo.leftCol || sib === footerInfo.rightCol) continue;
      var sibTxt = textOf(sib);
      if (!sibTxt && !sib.querySelector('img, svg, canvas, a, button')) {
        sib.classList.add('tw-empty-spacer-hidden');
      } else if (/Đã đăng ký bản quyền|copyright|GÓP Ý|CHÍNH SÁCH BẢO MẬT/i.test(sibTxt)) {
        sib.classList.add('tw-footer-bottom-span');
      }
    }

    fm.insertBefore(qrSlot, footerInfo.rightCol);
    document.documentElement.dataset[APPLIED_FLAG] = '1';
    return true;
  }

  function start() {
    if (applyCompactQrToFooter()) return;
    if (typeof MutationObserver !== 'function' || !document.body) return;
    var timer = null;
    var mo = new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (applyCompactQrToFooter()) {
          mo.disconnect();
        }
      }, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 10000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
