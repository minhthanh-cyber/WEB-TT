// ============================================================================
// THANH WIND — CLIENT SECURITY GUARD (HEALTHY PROTECTION, VN / EN / CN TOAST)
// No debugger loops • No obfuscation • Editable inputs remain fully usable
// ============================================================================
(() => {
  "use strict";

  if (window.__WEB_TT_SEC_GUARD__) return;
  window.__WEB_TT_SEC_GUARD__ = true;

  const MESSAGES = {
    vi: {
      protected: "Nội dung trang web được bảo vệ.",
      shortcutBlocked: "Phím tắt này đã bị vô hiệu hóa.",
      consoleNotice:
        "Cảnh báo: Mã nguồn thuộc bản quyền của Thanh Wind. Vui lòng không sao chép trái phép.",
    },
    en: {
      protected: "This website content is protected.",
      shortcutBlocked: "This keyboard shortcut is disabled.",
      consoleNotice:
        "Notice: Source code belongs to Thanh Wind. Unauthorized copying is prohibited.",
    },
    zh: {
      protected: "本网站内容受版权保护。",
      shortcutBlocked: "此快捷键已被禁用。",
      consoleNotice: "提示：源代码归 Thanh Wind 所有，请勿未经授权复制。",
    },
  };

  function getCurrentLang() {
    try {
      const stored = String(
        localStorage.getItem("site_lang") ||
          localStorage.getItem("webtt_lang") ||
          localStorage.getItem("lg_nav_lang") ||
          localStorage.getItem("lang") ||
          "",
      )
        .trim()
        .toLowerCase();
      if (stored.startsWith("zh") || stored === "cn") return "zh";
      if (stored.startsWith("en")) return "en";
      if (stored.startsWith("vi") || stored === "vn") return "vi";
    } catch (_) {}
    const htmlLang = String(document.documentElement.lang || "").toLowerCase();
    if (htmlLang.startsWith("zh")) return "zh";
    if (htmlLang.startsWith("en")) return "en";
    return "vi";
  }

  function msg(key) {
    const lang = getCurrentLang();
    return MESSAGES[lang]?.[key] || MESSAGES.vi[key] || "";
  }

  const host = String(window.location.hostname || "").toLowerCase();
  const protocol = window.location.protocol;
  const isLocalDev =
    protocol === "file:" ||
    host === "" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host.endsWith(".localhost");

  // 1. Chống nhúng iframe từ tên miền khác (kết hợp X-Frame-Options & frame-ancestors)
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

  let toastTimer = 0;
  function showToast(text) {
    if (!document.body || !text) return;
    let el = document.getElementById("webtt-sec-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "webtt-sec-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add("is-show");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-show");
    }, 1500);
  }

  function isEditableTarget(target) {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest(
        'input, textarea, select, [contenteditable="true"], [contenteditable=""]',
      ),
    );
  }

  // 2. Chặn chuột phải bên ngoài ô nhập liệu (vẫn cho copy/paste trong tìm kiếm & đăng nhập)
  document.addEventListener(
    "contextmenu",
    (event) => {
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
      showToast(msg("protected"));
    },
    true,
  );

  // 3. Chặn phím tắt kiểm tra/xem nguồn/lưu trang (giữ nguyên thao tác gõ/dán trong input)
  document.addEventListener(
    "keydown",
    (event) => {
      const key = String(event.key || "").toUpperCase();
      const mod = event.ctrlKey || event.metaKey;
      const isF12 = key === "F12" || event.keyCode === 123;
      const isDevToolsShortcut =
        isF12 ||
        (mod &&
          event.shiftKey &&
          (key === "I" || key === "J" || key === "C" || key === "K")) ||
        (event.metaKey &&
          event.altKey &&
          (key === "I" || key === "J" || key === "C"));
      const isSourceOrSave =
        mod && (key === "U" || key === "S") && !isEditableTarget(event.target);

      if (isDevToolsShortcut || isSourceOrSave) {
        event.preventDefault();
        event.stopImmediatePropagation();
        showToast(msg("shortcutBlocked"));
        return false;
      }
      return true;
    },
    true,
  );

  // 4. Chặn kéo thả ảnh
  document.addEventListener(
    "dragstart",
    (event) => {
      if (event.target instanceof Element && event.target.closest("img")) {
        event.preventDefault();
      }
    },
    true,
  );

  // 5. Cảnh báo bản quyền 1 lần & giảm log debug trên môi trường production (giữ warn/error)
  if (!isLocalDev && typeof window.console !== "undefined") {
    if (typeof window.console.info === "function") {
      window.console.info(
        `%c${msg("consoleNotice")}`,
        "color:#2563eb;font-weight:700;font-size:13px;",
      );
    }
    const noop = () => {};
    try {
      window.console.log = noop;
      window.console.debug = noop;
      window.console.info = noop;
    } catch (_) {}
  }
})();
