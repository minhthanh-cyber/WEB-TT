/* ==========================================================================
   WEB-TT — ZEISS PRO FOOTER: AUTO VERSION BADGE & QR ZOOM MODAL
   - Safe ES5, timeout 4s, zero Console errors when offline/CORS
   - Strictly uses .textContent (never innerHTML with external JSON)
   ========================================================================== */
(function initZeissFooter() {
  "use strict";
  if (window.__TW_ZEISS_FOOTER_READY) return;
  window.__TW_ZEISS_FOOTER_READY = true;

  var VERSION_URL = "https://raw.githubusercontent.com/minhthanh-cyber/zeissxprocam/main/version.json";
  var DEFAULT_VERSION = "v1.0.2";
  var modalEl = null;

  function fetchLatestVersion() {
    var badge = document.getElementById("tw-zeiss-version");
    if (!badge) return;
    badge.textContent = DEFAULT_VERSION;

    if (typeof window.fetch !== "function") return;
    var controller = typeof window.AbortController === "function" ? new window.AbortController() : null;
    var timer = controller ? window.setTimeout(function () { try { controller.abort(); } catch (_) {} }, 4000) : null;

    var opts = { cache: "no-cache" };
    if (controller) opts.signal = controller.signal;

    try {
      window.fetch(VERSION_URL, opts)
        .then(function (res) {
          if (!res || !res.ok) return null;
          return res.json();
        })
        .then(function (data) {
          if (!data || typeof data !== "object") return;
          var rawVer = data.version != null ? String(data.version).trim() : "";
          if (rawVer) {
            badge.textContent = /^v/i.test(rawVer) ? rawVer : "v" + rawVer;
          }
          var notes = data.notes || data.changelog || data.releaseNotes || "";
          if (typeof notes === "string" && notes.trim()) {
            badge.setAttribute("title", notes.trim());
          }
        })
        .catch(function () {
          // Silently keep default v1.0.2
        })
        .then(function () {
          if (timer) window.clearTimeout(timer);
        });
    } catch (_) {
      if (timer) window.clearTimeout(timer);
    }
  }

  function ensureZoomModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.id = "tw-zeiss-qr-modal";
    modalEl.className = "tw-zeiss-modal";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.setAttribute("aria-label", "Phóng to mã QR Zeiss Pro");
    modalEl.setAttribute("aria-hidden", "true");

    var card = document.createElement("div");
    card.className = "tw-zeiss-modal-card";

    var head = document.createElement("div");
    head.className = "tw-zeiss-modal-head";

    var title = document.createElement("h4");
    title.className = "tw-zeiss-modal-title";
    title.id = "tw-zeiss-modal-title";
    title.textContent = "Quét mã QR Zeiss Pro";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "tw-zeiss-modal-close";
    closeBtn.setAttribute("aria-label", "Đóng");
    closeBtn.textContent = "×";

    head.appendChild(title);
    head.appendChild(closeBtn);

    var frame = document.createElement("div");
    frame.className = "tw-zeiss-modal-frame";

    var img = document.createElement("img");
    img.id = "tw-zeiss-modal-img";
    img.className = "tw-zeiss-modal-img";
    img.alt = "Mã QR phóng to";
    frame.appendChild(img);

    var hint = document.createElement("p");
    hint.id = "tw-zeiss-modal-hint";
    hint.className = "tw-zeiss-modal-hint";

    card.appendChild(head);
    card.appendChild(frame);
    card.appendChild(hint);
    modalEl.appendChild(card);
    document.body.appendChild(modalEl);

    closeBtn.addEventListener("click", closeZoomModal);
    modalEl.addEventListener("click", function (e) {
      if (e.target === modalEl) closeZoomModal();
    });
    return modalEl;
  }

  function openZoomModal(src, label, hintText) {
    var m = ensureZoomModal();
    var img = document.getElementById("tw-zeiss-modal-img");
    var title = document.getElementById("tw-zeiss-modal-title");
    var hint = document.getElementById("tw-zeiss-modal-hint");
    if (img) {
      img.src = src;
      img.alt = label || "Mã QR Zeiss Pro";
    }
    if (title) title.textContent = label || "Quét mã QR Zeiss Pro";
    if (hint) hint.textContent = hintText || "Mở camera điện thoại và hướng vào mã để quét";
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
  }

  function closeZoomModal() {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
  }

  function bindQrZoom() {
    var triggers = document.querySelectorAll(".tw-zeiss-qr-frame[data-zeiss-qr-zoom]");
    for (var i = 0; i < triggers.length; i++) {
      (function (el) {
        if (el.dataset.twZoomBound === "1") return;
        el.dataset.twZoomBound = "1";
        el.addEventListener("click", function () {
          var innerImg = el.querySelector("img");
          if (!innerImg) return;
          openZoomModal(
            innerImg.getAttribute("src") || "",
            el.getAttribute("data-zeiss-qr-label") || innerImg.getAttribute("alt") || "Zeiss Pro",
            el.getAttribute("data-zeiss-qr-hint") || ""
          );
        });
      })(triggers[i]);
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalEl && modalEl.classList.contains("is-open")) {
      closeZoomModal();
    }
  });

  function boot() {
    bindQrZoom();
    fetchLatestVersion();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
