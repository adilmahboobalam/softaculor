import { useEffect, useRef } from "react";

export function CursorLight() {
  const lightRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const light = lightRef.current;
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;
    let x = 0;
    let y = 0;
    const hide = () => {
      if (light) light.style.opacity = "0";
    };
    const move = (event: PointerEvent) => {
      if (!light || !fine.matches || reduced.matches) return;
      x = event.clientX;
      y = event.clientY;
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        light.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
        light.style.opacity = "1";
        frame = null;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", hide);
    reduced.addEventListener("change", hide);
    fine.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", hide);
      reduced.removeEventListener("change", hide);
      fine.removeEventListener("change", hide);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={lightRef}
      aria-hidden="true"
      className="cursor-light pointer-events-none fixed left-0 top-0 z-40"
    />
  );
}
