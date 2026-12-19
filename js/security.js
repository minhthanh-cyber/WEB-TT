(() => {
  "use strict";

  const host = String(window.location.hostname || "").toLowerCase();
  const protocol = window.location.protocol;
  const isLocalDev =
    protocol === "file:" ||
    host === "" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host.endsWith(".localhost");

  if (isLocalDev) return;

  let warnedOnce = false;
  if (!warnedOnce && typeof console !== "undefined" && typeof console.info === "function") {
    warnedOnce = true;
    console.info(
      "%cCảnh báo: Mã nguồn thuộc bản quyền của website. Vui lòng không sao chép trái phép.",
      "color:#2563eb;font-weight:700;font-size:13px;",
    );
  }

  function isEditableField(target) {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest(
        'input, textarea, [contenteditable="true"], [contenteditable=""]',
      ),
    );
  }

  document.addEventListener(
    "keydown",
    (event) => {
      const key = String(event.key || "").toLowerCase();
      const isF12 = event.key === "F12" || event.keyCode === 123;

      const isWinLinuxInspectOrSource =
        event.ctrlKey &&
        !event.altKey &&
        ((event.shiftKey && (key === "i" || key === "j" || key === "c")) ||
          (!event.shiftKey && (key === "u" || key === "s")));

      const isMacInspectOrSource =
        event.metaKey &&
        ((event.altKey &&
          (key === "i" || key === "j" || key === "c" || key === "u")) ||
          (!event.altKey && !event.shiftKey && key === "s"));

      if (isF12 || isWinLinuxInspectOrSource || isMacInspectOrSource) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true,
  );

  document.addEventListener(
    "contextmenu",
    (event) => {
      if (isEditableField(event.target)) return;
      event.preventDefault();
    },
    false,
  );

  document.addEventListener(
    "dragstart",
    (event) => {
      if (event.target instanceof Element && event.target.closest("img")) {
        event.preventDefault();
      }
    },
    false,
  );
})();

// === WEB-TT SECURITY HARDENING V1 JS START ===
(() => {
  if (window.__WEB_TT_SEC_V1__) return;
  window.__WEB_TT_SEC_V1__ = true;

  // 1. Chong nhung iframe tu ten mien khac (ket hop X-Frame-Options & frame-ancestors)
  try {
    if (
      window.top !== window.self &&
      window.top.location.origin !== window.location.origin
    ) {
      window.top.location.replace(window.location.href);
    }
  } catch (_) {
    if (window.top !== window.self) {
      document.documentElement.style.visibility = "hidden";
    }
  }

  function isEditableTarget(target) {
    if (!target || typeof target.closest !== "function") return false;
    return Boolean(
      target.closest(
        'input, textarea, select, [contenteditable="true"], [contenteditable=""]',
      ),
    );
  }

  // 2. Han che chuot phai ben ngoai o nhap lieu (giu nguyen dan/copy o Tim kiem & Dang nhap)
  document.addEventListener(
    "contextmenu",
    (e) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    },
    true,
  );

  // 3. Han che phim tat mo DevTools / xem ma nguon / luu trang (khong chan copy/paste o input)
  document.addEventListener(
    "keydown",
    (e) => {
      const key = (e.key || "").toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const isDevToolsShortcut =
        key === "f12" ||
        (mod && e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
        (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c"));
      const isSourceOrSave =
        mod && (key === "u" || key === "s") && !isEditableTarget(e.target);

      if (isDevToolsShortcut || isSourceOrSave) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );

  // 4. Han che keo tha anh san pham
  document.addEventListener(
    "dragstart",
    (e) => {
      const target = e.target;
      if (
        target &&
        (target.tagName === "IMG" || (target.closest && target.closest("img")))
      ) {
        e.preventDefault();
      }
    },
    true,
  );

  // 5. Giam lo log debug tren ban chay that (giu warn/error de chan doan loi)
  const host = (window.location.hostname || "").toLowerCase();
  const isLocal =
    host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "";
  if (!isLocal && window.console) {
    const noop = () => {};
    try {
      window.console.log = noop;
      window.console.debug = noop;
      window.console.info = noop;
    } catch (_) {}
  }
})();
// === WEB-TT SECURITY HARDENING V1 JS END ===
