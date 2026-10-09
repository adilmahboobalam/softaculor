import { useEffect } from "react";

const SELECTOR =
  "main section > div > *, main section > ul > *, main section > ol > *, main section > article, main section > form, main section > img";

export function useReveal(key: string) {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) =>
        !el.closest(".grid-lines") &&
        !el.classList.contains("grid-lines") &&
        !el.closest("[data-no-reveal]"),
    );
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: "0px 0px 80px 0px" },
    );
    els.forEach((el) => {
      const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.classList.remove("reveal", "is-visible");
        el.style.removeProperty("--d");
      });
    };
  }, [key]);
}
