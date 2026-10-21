import { useEffect } from "react";

/**
 * Windows 10 Start Menu / Fluent Design Proximity Edge Glow Manager
 *
 * Tracks the cursor position and dynamically updates CSS variables
 * (--reveal-x, --reveal-y, --reveal-opacity, --reveal-surface-opacity)
 * on nearby interactive elements (.reveal-edge, .reveal-edge-sm, [data-reveal]).
 *
 * Proximity calculation illuminates the nearest edge before entry,
 * follows the cursor in real time at 60-120fps via requestAnimationFrame,
 * and smoothly fades out on exit.
 */
export function ProximityReveal() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame: number | null = null;
    let clientX = -9999;
    let clientY = -9999;
    let isTracking = false;

    const activeElements = new Set<HTMLElement>();

    const clearAll = () => {
      activeElements.forEach((el) => {
        el.style.setProperty("--reveal-opacity", "0");
        el.style.setProperty("--reveal-surface-opacity", "0");
      });
      activeElements.clear();
      isTracking = false;
    };

    const update = () => {
      frame = null;
      if (!fine.matches || reduced.matches || !isTracking) {
        clearAll();
        return;
      }

      // Query all reveal targets currently mounted in the document
      const elements = document.querySelectorAll<HTMLElement>(
        ".reveal-edge, .reveal-edge-sm, [data-reveal]"
      );

      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const currentActive = new Set<HTMLElement>();

      for (const el of elements) {
        if (!el) continue;
        const rect = el.getBoundingClientRect();

        // Skip elements completely off-screen beyond margin
        if (
          rect.bottom < -120 ||
          rect.top > viewportHeight + 120 ||
          rect.right < -120 ||
          rect.left > viewportWidth + 120
        ) {
          if (activeElements.has(el)) {
            el.style.setProperty("--reveal-opacity", "0");
            el.style.setProperty("--reveal-surface-opacity", "0");
          }
          continue;
        }

        const isSmall =
          el.classList.contains("reveal-edge-sm") ||
          el.getAttribute("data-reveal") === "sm";

        // Proximity detection radius in pixels:
        // Smaller targets (buttons, chips, pills) use 60px; cards & tiles use 110px.
        const proximity = isSmall ? 60 : 110;

        // Euclidean distance from cursor to element rectangle
        const dx = Math.max(rect.left - clientX, 0, clientX - rect.right);
        const dy = Math.max(rect.top - clientY, 0, clientY - rect.bottom);
        const dist = Math.hypot(dx, dy);

        if (dist <= proximity) {
          const relX = clientX - rect.left;
          const relY = clientY - rect.top;

          // Inside element (dist === 0): full hover intensity.
          // In proximity (0 < dist <= proximity): smooth quadratic approach.
          const ratio = Math.max(0, 1 - dist / proximity);
          const opacity = dist === 0 ? 1 : ratio * ratio * 0.85;
          const surfaceOpacity = dist === 0 ? 1 : 0;

          el.style.setProperty("--reveal-x", `${relX.toFixed(1)}px`);
          el.style.setProperty("--reveal-y", `${relY.toFixed(1)}px`);
          el.style.setProperty("--reveal-opacity", opacity.toFixed(3));
          el.style.setProperty("--reveal-surface-opacity", surfaceOpacity.toFixed(3));

          currentActive.add(el);
          activeElements.add(el);
        } else if (activeElements.has(el)) {
          el.style.setProperty("--reveal-opacity", "0");
          el.style.setProperty("--reveal-surface-opacity", "0");
          activeElements.delete(el);
        }
      }

      // Deactivate any elements that moved out of proximity
      activeElements.forEach((el) => {
        if (!currentActive.has(el)) {
          el.style.setProperty("--reveal-opacity", "0");
          el.style.setProperty("--reveal-surface-opacity", "0");
          activeElements.delete(el);
        }
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!fine.matches || reduced.matches) return;
      clientX = e.clientX;
      clientY = e.clientY;
      isTracking = true;

      if (frame !== null) return;
      frame = requestAnimationFrame(update);
    };

    const onMouseLeave = () => {
      clearAll();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("blur", clearAll);
    reduced.addEventListener("change", clearAll);
    fine.addEventListener("change", clearAll);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("blur", clearAll);
      reduced.removeEventListener("change", clearAll);
      fine.removeEventListener("change", clearAll);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
      clearAll();
    };
  }, []);

  return null;
}

// Re-export as CursorLight for backward-compatibility with tests & root
export const CursorLight = ProximityReveal;
