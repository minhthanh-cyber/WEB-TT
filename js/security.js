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
