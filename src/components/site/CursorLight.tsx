import { useEffect, useState, useRef } from "react";

export function CursorLight() {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const rafId = useRef<number | null>(null);
  const posRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only enable cursor light for fine pointers (desktops/laptops, not touchscreens)
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(() => {
          setPosition({ x: posRef.current.x, y: posRef.current.y });
          rafId.current = null;
        });
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [isVisible]);

  if (!position) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {/* Wide ambient spotlight illuminating backgrounds, grid lines and dark sections */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(7, 148, 254, 0.13), rgba(56, 189, 248, 0.05) 35%, transparent 70%)`,
        }}
      />
      {/* Focused bright light halo directly surrounding the cursor */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: "280px",
          height: "280px",
          background:
            "radial-gradient(circle, rgba(7, 148, 254, 0.22) 0%, rgba(56, 189, 248, 0.08) 50%, transparent 75%)",
          filter: "blur(12px)",
        }}
      />
    </div>
  );
}
