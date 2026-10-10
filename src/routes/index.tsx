import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useRef, useCallback } from "react";
import {
  ArrowRight,
  Compass,
  Target,
  Gauge,
  MessagesSquare,
  Check,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { services, projects, projectCategories, faqs } from "@/lib/site";
import { ButtonLink, SectionHead, FaqList, CtaBand } from "@/components/site/Layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Softaculor — Web Development, SEO, Design & Meta Ads Agency" },
      { name: "description", content: "Softaculor builds high-performing websites, improves search visibility, creates brand design and runs Facebook & Instagram ads." },
      { property: "og:title", content: "Softaculor — Digital Agency" },
      { property: "og:description", content: "Web development, SEO, graphic design and Meta ads for growing businesses." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const typewriterServices = [
  "Custom Next.js & React Web Apps",
  "High-Converting WooCommerce Stores",
  "Custom WordPress Theme Solutions",
  "Enterprise Drupal & Cloud Platforms",
  "Technical SEO & Speed Optimization",
  "High-ROI Meta & Social Ad Campaigns",
  "Full-Stack SaaS Admin Dashboards",
  "Modern UI/UX & Brand Design Systems",
];

function useTypewriter(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        setIsPaused(false);
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, 36);
      } else {
        // Natural reading pause: 1200ms with flowing shimmer so it never looks frozen
        setIsPaused(true);
        timeout = setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, 1200);
      }
    } else {
      if (text.length > 0) {
        setIsPaused(false);
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length - 1));
        }, 14);
      } else {
        // Quick 100ms breath before instantly starting the next keyword
        setIsPaused(true);
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }, 100);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words]);

  return { text, isPaused };
}

const values = [
  { icon: Compass, title: "Strategy-led execution", text: "Every project starts with your goals, not a template." },
  { icon: Target, title: "Design with purpose", text: "Visuals that guide visitors toward action." },
  { icon: Gauge, title: "Performance-focused", text: "Fast, clean builds that respect your visitors' time." },
  { icon: MessagesSquare, title: "Transparent communication", text: "Clear updates, honest timelines, no jargon." },
];

const steps = [
  ["Discover", "Understand the client's business, audience, and objectives."],
  ["Strategize", "Define the scope, priorities, creative direction, and implementation plan."],
  ["Create", "Design, develop, optimize, and review the agreed deliverables."],
  ["Improve", "Measure performance, gather feedback, and identify opportunities for improvement."],
];

function Home() {
  const [filter, setFilter] = useState<string>("All");
  const { text: typedService, isPaused } = useTypewriter(typewriterServices);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <>
      <section className="relative flex h-screen min-h-[660px] max-h-[920px] items-center justify-center overflow-hidden bg-navy-gradient text-navy-foreground">
        <div className="grid-lines absolute inset-0" />
        <div data-no-reveal className="container-x relative mx-auto max-w-4xl text-center py-20 md:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-navy-muted backdrop-blur-sm mb-6 animate-rise">
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            Web Development • SEO • Graphic Design • Meta Ads
          </div>
          <h1 className="animate-rise text-4xl font-extrabold leading-[1.12] sm:text-6xl md:text-7xl">
            <span className="block text-white">We Build &amp; Scale</span>
            <span className="mt-3 block min-h-[2.5em] sm:min-h-[1.3em]">
              <span className="gradient-shimmer-text bg-gradient-to-r from-primary via-blue-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(7,148,254,0.3)]">
                {typedService}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "ml-1.5 inline-block h-[0.85em] w-[3px] sm:w-[4px] rounded-full bg-white align-baseline shadow-[0_0_10px_#38bdf8,0_0_22px_rgba(7,148,254,0.95)] transition-opacity",
                  isPaused ? "typewriter-cursor" : "opacity-100"
                )}
              />
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-rise text-base sm:text-lg md:text-xl text-navy-muted leading-relaxed">
            Softaculor helps ambitious businesses build powerful websites, strengthen their online visibility, create memorable brand experiences, and reach the right customers through strategic digital advertising.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact">Start Your Project <ArrowRight className="size-4" /></ButtonLink>
            <ButtonLink to="/portfolio" variant="ghost">Explore Our Work</ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div key={v.title}>
            <v.icon className="size-7 text-primary" />
            <h3 className="mt-4 font-bold">{v.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-surface py-24">
        <div className="container-x">
          <SectionHead eyebrow="What we do" title="Four services. One focused team." text="Everything you need to launch, be found and grow online." />
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}
                className={cn("group relative overflow-hidden rounded-3xl border p-8 transition-all hover:-translate-y-1 hover:shadow-card",
                  i === 0 ? "bg-navy-gradient text-navy-foreground" : "bg-card")}>
                <span className="text-sm font-bold text-primary">0{i + 1}</span>
                <s.icon className="mt-6 size-10 text-primary" />
                <h3 className="mt-5 text-2xl font-extrabold">{s.name}</h3>
                <p className={cn("mt-2", i === 0 ? "text-navy-muted" : "text-muted-foreground")}>{s.short}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.deliverables.slice(0, 3).map((d) => (
                    <li key={d} className={cn("rounded-full px-3 py-1 text-xs font-semibold", i === 0 ? "bg-navy-foreground/10" : "bg-accent text-accent-foreground")}>{d}</li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore Service <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHead
            eyebrow="Featured builds"
            title="Work across Next.js, WordPress & Drupal"
            text="Explore selected builds from our 23 production platforms delivered worldwide."
          />
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all self-start md:self-auto"
          >
            Explore all 23 projects <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                filter === c
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "border-border bg-card hover:border-primary/50 text-foreground"
              )}
            >
              {c} {c === "All" ? `(${projects.length})` : `(${projects.filter((p) => p.category === c).length})`}
            </button>
          ))}
        </div>
        <ProjectSlider key={filter} items={shown} />
      </section>

      <section className="bg-navy-gradient py-24 text-navy-foreground">
        <div className="container-x">
          <p className="eyebrow">Our process</p>
          <h2 className="mt-3 max-w-xl text-3xl font-extrabold md:text-5xl">A clear path from idea to results</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <div key={t} className="border-t border-navy-foreground/15 pt-6">
                <span className="text-4xl font-extrabold text-primary">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm text-navy-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-24 lg:grid-cols-2">
        <SectionHead eyebrow="Why Softaculor" title="Thoughtful work, clearly communicated." text="We don't promise miracles. We promise careful execution and honest advice." />
        <ul className="space-y-4">
          {["Thoughtful execution on every detail", "Clear, regular communication", "Consistent brand presentation", "Responsive design across every device", "Performance awareness from the first line of code"].map((t) => (
            <li key={t} className="flex items-center gap-4 rounded-2xl border bg-card p-5 font-semibold">
              <span className="grid size-8 place-items-center rounded-full bg-accent text-primary"><Check className="size-4" /></span>{t}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface py-24">
        <div className="container-x max-w-3xl">
          <SectionHead eyebrow="FAQ" title="Common questions" center />
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const p = project;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={p.image}
          alt={`${p.title} — ${p.category} build by Softaculor`}
          loading="lazy"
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
            aria-label={`Visit live app for ${p.title}`}
          >
            Live App <ExternalLink className="size-3" />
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

export function ProjectSlider({ items }: { items: typeof projects }) {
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
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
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
      if (!el) return;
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
          <div
            key={p.slug}
            className="w-[85vw] sm:w-[380px] md:w-[420px] flex-none snap-start"
          >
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
              "flex size-11 items-center justify-center rounded-full border border-border bg-card transition-all shadow-sm",
              canScrollLeft
                ? "hover:border-primary hover:text-primary hover:bg-accent/40 active:scale-95 text-foreground cursor-pointer"
                : "opacity-40 cursor-not-allowed text-muted-foreground"
            )}
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Next project"
            className={cn(
              "flex size-11 items-center justify-center rounded-full border border-border bg-card transition-all shadow-sm",
              canScrollRight
                ? "hover:border-primary hover:text-primary hover:bg-accent/40 active:scale-95 text-foreground cursor-pointer"
                : "opacity-40 cursor-not-allowed text-muted-foreground"
            )}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectGrid({ items }: { items: typeof projects }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </div>
  );
}
