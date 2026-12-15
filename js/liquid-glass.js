(() => {
  let animationFrame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let pointedGlass = null;
  let pendingGlass = null;

  document.addEventListener(
    "pointermove",
    (event) => {
      const target = event.target;
      const glass =
        target instanceof Element ? target.closest(".lg-glass") : null;

      if (pointedGlass && pointedGlass !== glass) {
        pointedGlass.classList.remove("is-pointed");
        pointedGlass = null;
      }

      if (!glass) {
        pendingGlass = null;
        return;
      }

      const bounds = glass.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
      pendingGlass = glass;

      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        const targetGlass = pendingGlass;
        if (targetGlass?.isConnected) {
          targetGlass.style.setProperty("--lg-pointer-x", `${pointerX}px`);
          targetGlass.style.setProperty("--lg-pointer-y", `${pointerY}px`);
          targetGlass.classList.add("is-pointed");
          pointedGlass = targetGlass;
        }
        animationFrame = 0;
      });
    },
    { passive: true },
  );

  document.addEventListener(
    "pointerout",
    (event) => {
      if (!pointedGlass) return;
      const nextTarget = event.relatedTarget;
      if (
        nextTarget instanceof Node &&
        pointedGlass.contains(nextTarget)
      ) {
        return;
      }

      pendingGlass = null;
      pointedGlass.classList.remove("is-pointed");
      pointedGlass = null;
    },
    { passive: true },
  );
})();
