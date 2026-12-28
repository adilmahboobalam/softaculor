import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Compass,
  Target,
  Gauge,
  MessagesSquare,
  Check,
} from "lucide-react";
import { services, faqs } from "@/lib/site";
import { projects, projectCategories } from "@/lib/projects";
import { faqPage, seo } from "@/lib/seo";
import { ButtonLink, SectionHead, FaqList, CtaBand } from "@/components/site/Layout";
import { ProjectSlider } from "@/components/site/Projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Software House & Digital Agency in Lahore | Softaculor",
      description:
        "Softaculor is a software house and digital agency in Lahore, Pakistan. We build websites and online stores, and run SEO, brand design and Meta ads.",
      path: "/",
      jsonLd: [faqPage(faqs)],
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
  const [text, setText] = useState(words[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [started, setStarted] = useState(false);

  // Hold the first phrase until the page has settled, so typing never competes with loading.
  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0] ?? "");
      return;
    }
    const currentWord = words[wordIndex % words.length] ?? "";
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
  }, [started, text, isDeleting, wordIndex, words]);

  return { text, isPaused };
}

function TypewriterHeadline() {
  const { text: typedService, isPaused } = useTypewriter(typewriterServices);
  return <>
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
  </>;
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
              <TypewriterHeadline />
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-rise text-base sm:text-lg md:text-xl text-navy-muted leading-relaxed">
            Softaculor is a software house and digital agency in Lahore, Pakistan. We help ambitious businesses build powerful websites, strengthen their online visibility, create memorable brand experiences, and reach the right customers through strategic digital advertising.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact">Start Your Project <ArrowRight className="size-4" /></ButtonLink>
            <ButtonLink to="/portfolio" variant="ghost">Explore Our Work</ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div key={v.title} className="reveal-edge rounded-2xl border border-border/70 bg-card p-6 transition-all hover:shadow-card hover:-translate-y-1">
            <v.icon className="size-7 text-primary" />
            <h3 className="mt-4 font-bold">{v.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
          </div>
        ))}
      </section>

      <section className="render-when-near bg-surface py-24">
        <div className="container-x">
          <SectionHead eyebrow="What we do" title="Four services. One focused team." text="Everything you need to launch, be found and grow online." />
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}
                className={cn("reveal-edge group relative overflow-hidden rounded-3xl border p-8 transition-all hover:-translate-y-1 hover:shadow-card",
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

      <section className="render-when-near container-x py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHead
            eyebrow="Featured builds"
            title="Websites for businesses around the world"
            text={`Explore ${projects.length} websites across business, retail and digital platforms.`}
          />
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all self-start md:self-auto"
          >
            Explore all {projects.length} projects <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "reveal-edge-sm rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer",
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

      <section className="render-when-near bg-navy-gradient py-24 text-navy-foreground">
        <div className="container-x">
          <p className="eyebrow">Our process</p>
          <h2 className="mt-3 max-w-xl text-3xl font-extrabold md:text-5xl">A clear path from idea to results</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <div key={t} className="reveal-edge rounded-2xl border border-navy-foreground/15 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.04]">
                <span className="text-4xl font-extrabold text-primary">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm text-navy-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="render-when-near container-x grid gap-12 py-24 lg:grid-cols-2">
        <SectionHead eyebrow="Why Softaculor" title="Thoughtful work, clearly communicated." text="We don't promise miracles. We promise careful execution and honest advice." />
        <ul className="space-y-4">
          {["Thoughtful execution on every detail", "Clear, regular communication", "Consistent brand presentation", "Responsive design across every device", "Performance awareness from the first line of code"].map((t) => (
            <li key={t} className="reveal-edge flex items-center gap-4 rounded-2xl border bg-card p-5 font-semibold transition-all hover:shadow-sm">
              <span className="grid size-8 place-items-center rounded-full bg-accent text-primary"><Check className="size-4" /></span>{t}
            </li>
          ))}
        </ul>
      </section>

      <section className="render-when-near bg-surface py-24">
        <div className="container-x max-w-3xl">
          <SectionHead eyebrow="FAQ" title="Common questions" center />
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
