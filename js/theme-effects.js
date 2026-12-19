/* WEB-TT THEME EFFECTS DISABLED (V11 LITE) */
(function () {
  var ids = [
    "webtt-fx-canvas",
    "webtt-santa-layer",
    "webtt-santa-bubble",
    "xmas-night-actors",
    "xmas-snow-canvas",
    "xmas-snow-ground",
    "xmas-tree-wrap"
  ];
  function cleanup() {
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", cleanup, { once: true });
  } else {
    cleanup();
  }
})();
