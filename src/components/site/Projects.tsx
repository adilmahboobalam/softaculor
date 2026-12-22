import { Link } from "@tanstack/react-router";
import { useEffect, useState, useRef, useCallback } from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** Every project .webp (1200px wide) has a 480px copy next to it, named `<name>-480.webp`. */
const projectSrcSet = (image: string) =>
  image.endsWith(".webp") ? `${image.replace(".webp", "-480.webp")} 480w, ${image} 1200w` : undefined;

export function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article className="reveal-edge group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={p.image}
          srcSet={projectSrcSet(p.image)}
          sizes="(min-width: 768px) 420px, 85vw"
          alt={`${p.title} — ${p.category} build by Softaculor`}
          loading="lazy"
          decoding="async"
          width={768}
          height={480}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-primary hover:text-white"
            aria-label={`Visit website for ${p.title}`}
          >
            Visit Website <ExternalLink className="size-3" />
          </a>
        )}
        {p.featured && !p.link && (
          <span className="absolute top-4 right-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-sm">
            Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
            {p.category}
          </span>
        </div>
        <h3 className="mt-3 text-xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {p.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {p.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProjectSlider({ items }: { items: Project[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const checkScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);

    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 380;
    const index = Math.round(el.scrollLeft / cardWidth);
    setCurrentIndex(Math.min(items.length - 1, Math.max(0, index)));
  }, [items.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    checkScroll();
    let frame: number | null = null;
    const scheduleCheck = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        checkScroll();
      });
    };
    el.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    return () => {
      el.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [checkScroll]);

  const scroll = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 400;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  // Subtle auto-advance every 5 seconds if user is not hovering/touching
  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const interval = setInterval(() => {
      const el = containerRef.current;
      if (!el || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
      const bounds = el.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const firstCard = el.firstElementChild as HTMLElement | null;
        const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 400;
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, items.length]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Slider Track */}
      <div
        ref={containerRef}
        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-4 -mx-1 px-1"
      >
        {items.map((p) => (
          <div key={p.slug} className="w-[85vw] sm:w-[380px] md:w-[420px] flex-none snap-start">
            <ProjectCard project={p} />
          </div>
        ))}
      </div>

      {/* Navigation Controls & Progress Indicator */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/60 pt-6">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="font-bold text-foreground font-mono">
            {String(currentIndex + 1).padStart(2, "0")}
          </span>
          <div className="h-1.5 w-28 sm:w-44 rounded-full bg-border overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 rounded-full"
              style={{
                width: `${items.length > 0 ? ((currentIndex + 1) / items.length) * 100 : 0}%`,
              }}
            />
          </div>
          <span className="font-mono">{String(items.length).padStart(2, "0")}</span>
          <span className="hidden sm:inline text-xs text-muted-foreground">builds</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Previous project"
            className={cn(
              "reveal-edge-sm flex size-11 items-center justify-center rounded-full border border-border bg-card transition-all shadow-sm",
              canScrollLeft
                ? "hover:border-primary hover:text-primary hover:bg-accent/40 active:scale-95 text-foreground cursor-pointer"
                : "opacity-40 cursor-not-allowed text-muted-foreground",
            )}
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Next project"
            className={cn(
              "reveal-edge-sm flex size-11 items-center justify-center rounded-full border border-border bg-card transition-all shadow-sm",
              canScrollRight
                ? "hover:border-primary hover:text-primary hover:bg-accent/40 active:scale-95 text-foreground cursor-pointer"
                : "opacity-40 cursor-not-allowed text-muted-foreground",
            )}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </div>
  );
}
