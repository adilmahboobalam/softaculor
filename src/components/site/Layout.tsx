import { Link } from "@tanstack/react-router";
import { useEffect, useState, useRef, type ReactNode } from "react";
import { ChevronDown, Menu, X, ArrowRight, Plus, Phone, Mail, MapPin, Linkedin, Facebook, Instagram, Github, Twitter, MessageCircle } from "lucide-react";
import { announcement, services, contactInfo, socialLinks } from "@/lib/site";
import { cn } from "@/lib/utils";
import imgWeb from "@/assets/service-web-development.webp";
import imgSeo from "@/assets/service-seo.webp";
import imgDesign from "@/assets/service-graphic-design.webp";
import imgAds from "@/assets/service-meta-ads.webp";
import logoImg from "@/assets/logo.png";
import logoLightImg from "@/assets/logo-light.png";

const serviceImages: Record<string, string> = {
  "web-development": imgWeb,
  seo: imgSeo,
  "graphic-design": imgDesign,
  "meta-ads": imgAds,
};

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("inline-flex items-center", className)} aria-label="Softaculor home">
      <img
        src={light ? logoLightImg : logoImg}
        alt="Softaculor — Ideas • Code • Solutions"
        width={300}
        height={48}
        className="h-8 md:h-9 w-auto object-contain transition-opacity hover:opacity-90"
      />
    </Link>
  );
}

export function ButtonLink({ to, children, variant = "primary", className }: { to: string; children: ReactNode; variant?: "primary" | "ghost" | "outline"; className?: string }) {
  const v = {
    primary: "bg-primary text-primary-foreground shadow-glow hover:-translate-y-0.5",
    ghost: "border border-navy-foreground/25 text-navy-foreground hover:bg-navy-foreground/10",
    outline: "border border-border text-foreground hover:border-primary hover:text-primary",
  }[variant];
  return (
    <Link to={to} className={cn("reveal-edge-sm inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all", v, className)}>
      {children}
    </Link>
  );
}

const nav = [
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About Us" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServices = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setServicesOpen(true);
  };

  const closeServices = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  const closeServicesImmediately = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setServicesOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      closeServicesImmediately();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeServicesImmediately();
        setOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-[#080e1e]/85 py-3.5 shadow-[0_8px_30px_rgb(0,0,0,0.25)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5 md:py-6"
        )}
      >
        {announcement && (
          <div className="border-b border-white/10 bg-navy/90 py-2 text-center text-xs font-medium tracking-wide text-navy-foreground/90 backdrop-blur-md">
            {announcement}
          </div>
        )}
        <div className="container-x flex items-center justify-between">
          <Logo light />
          <nav className="hidden items-center gap-1 text-sm font-semibold lg:flex">
            <Link
              to="/"
              onMouseEnter={closeServicesImmediately}
              className="reveal-edge-sm rounded-full px-3.5 py-1.5 text-white/80 transition-all hover:bg-white/10 hover:text-white"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-white bg-white/15" }}
            >
              Home
            </Link>
            <div
              className="static"
              onMouseEnter={openServices}
              onMouseLeave={closeServices}
            >
              <Link
                to="/services"
                onClick={closeServicesImmediately}
                className={cn(
                  "reveal-edge-sm flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-white/80 transition-all hover:bg-white/10 hover:text-white",
                  servicesOpen && "bg-white/10 text-white"
                )}
                activeProps={{ className: "text-white bg-white/15" }}
              >
                Services{" "}
                <ChevronDown
                  className={cn(
                    "size-4 text-white/60 transition-transform duration-300",
                    servicesOpen ? "rotate-180 text-white" : ""
                  )}
                />
              </Link>
              {/* Outer full-width container is pointer-events-none so surrounding viewport margins never block exit */}
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-full pt-3 transition-all duration-200",
                  servicesOpen
                    ? "visible opacity-100 translate-y-0"
                    : "invisible opacity-0 translate-y-2"
                )}
              >
                <div className="container-x">
                  <div
                    onMouseEnter={openServices}
                    onMouseLeave={closeServices}
                    className="pointer-events-auto overflow-hidden rounded-3xl border border-white/10 bg-[#0c1527]/95 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-2xl ring-1 ring-white/10"
                  >
                    <div className="grid gap-2.5 p-4 sm:grid-cols-2 lg:grid-cols-4">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          onClick={closeServicesImmediately}
                          className="reveal-edge group/card overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-2 transition-all duration-300 hover:border-primary/40 hover:bg-white/[0.06] hover:shadow-lg"
                        >
                          <div className="overflow-hidden rounded-xl">
                            {servicesOpen && <img
                              src={serviceImages[s.slug]}
                              alt={s.name}
                              loading="lazy"
                              width={912}
                              height={736}
                              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                              decoding="async"
                            />}
                          </div>
                          <div className="flex items-start gap-3 p-3">
                            <s.icon className="mt-0.5 size-5 shrink-0 text-primary transition-transform duration-300 group-hover/card:scale-110" />
                            <span>
                              <span className="block font-bold text-white transition-colors group-hover/card:text-primary">
                                {s.name}
                              </span>
                              <span className="mt-1 block text-xs font-medium leading-relaxed text-slate-300">
                                {s.summary}
                              </span>
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-6 py-4">
                      <p className="text-sm font-medium text-slate-300">
                        Not sure which service fits your goals?
                      </p>
                      <Link
                        to="/services"
                        onClick={closeServicesImmediately}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-all hover:gap-2.5 hover:text-primary/90"
                      >
                        View all services <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onMouseEnter={closeServicesImmediately}
                className="reveal-edge-sm rounded-full px-3.5 py-1.5 text-white/80 transition-all hover:bg-white/10 hover:text-white"
                activeProps={{ className: "text-white bg-white/15" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="reveal-edge-sm hidden items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-primary/60 hover:bg-white/10 sm:inline-flex"
            >
              Login / Partner Portal
            </Link>
            <ButtonLink to="/contact" className="hidden py-2.5 px-5 text-sm sm:inline-flex">
              Let's Talk
            </ButtonLink>
            <button
              className="inline-flex items-center justify-center rounded-xl p-2 text-white/90 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
        {open && (
          <div
            className="container-x mt-3 flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#0c1527]/95 p-4 font-semibold text-white shadow-2xl backdrop-blur-2xl lg:hidden animate-in fade-in slide-in-from-top-2 duration-200"
            onClick={() => setOpen(false)}
          >
            <Link
              to="/"
              className="rounded-xl px-4 py-2.5 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-white/15 text-white" }}
            >
              Home
            </Link>
            <Link
              to="/services"
              className="rounded-xl px-4 py-2.5 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              activeProps={{ className: "bg-white/15 text-white" }}
            >
              Services
            </Link>
            <div className="space-y-1 pl-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="flex items-center gap-2.5 rounded-lg px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <s.icon className="size-3.5 text-primary" />
                  {s.name}
                </Link>
              ))}
            </div>
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-xl px-4 py-2.5 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                activeProps={{ className: "bg-white/15 text-white" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/login"
              className="mt-2 flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Login / Partner Portal
            </Link>
            <ButtonLink to="/contact" className="mt-2 justify-center py-2.5">
              Let's Talk
            </ButtonLink>
          </div>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-gradient text-navy-foreground border-t border-white/10">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm text-navy-muted leading-relaxed">
            High-performing websites, technical search visibility, custom brand design, and high-ROI Meta ads for ambitious businesses.
          </p>
          <div className="mt-6 space-y-2.5 text-sm text-navy-muted">
            <div className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-primary" />
              <span>{contactInfo.location}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-primary" />
              <a
                href={`tel:${contactInfo.phoneInternational}`}
                className="hover:text-white transition-colors"
              >
                {contactInfo.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-primary" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="hover:text-white transition-colors"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">Connect With Us</p>
            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((s) => {
                const iconMap: Record<string, typeof Linkedin> = {
                  linkedin: Linkedin,
                  facebook: Facebook,
                  instagram: Instagram,
                  github: Github,
                  twitter: Twitter,
                };
                const Icon = iconMap[s.platform] || Linkedin;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="reveal-edge-sm flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-navy-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-white/15 hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
              <a
                href={contactInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct WhatsApp Message"
                title="Chat with Softaculor on WhatsApp"
                className="reveal-edge-sm flex size-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300"
              >
                <MessageCircle className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold text-white uppercase tracking-wider text-xs">Services</h4>
          <ul className="space-y-2 text-sm text-navy-muted">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-white transition-colors">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold text-white uppercase tracking-wider text-xs">Company</h4>
          <ul className="space-y-2 text-sm text-navy-muted">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-white transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={contactInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                WhatsApp Chat ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold text-white uppercase tracking-wider text-xs">Legal</h4>
          <ul className="space-y-2 text-sm text-navy-muted">
            <li>
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col md:flex-row items-center justify-between border-t border-white/10 py-6 text-xs text-navy-muted gap-4">
        <div>© {new Date().getFullYear()} Softaculor. All rights reserved. Lahore, Pakistan.</div>
        <div className="flex flex-wrap items-center justify-center gap-4 text-navy-muted">
          {socialLinks.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {s.name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
            {contactInfo.email}
          </a>
          <span>•</span>
          <a href={`tel:${contactInfo.phoneInternational}`} className="hover:text-white transition-colors">
            {contactInfo.phoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-gradient text-navy-foreground">
      <div className="grid-lines absolute inset-0" />
      <div data-no-reveal className="container-x relative pt-28 pb-20 md:pt-36 md:pb-28">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl animate-rise text-4xl font-extrabold md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl animate-rise text-lg text-navy-muted">{intro}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, center }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={cn("mb-12 max-w-2xl", center && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y rounded-2xl border bg-card">
      {items.map((f) => (
        <details key={f.q} className="reveal-edge group p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
            {f.q}
            <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-3 text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-3xl bg-navy-gradient px-8 py-16 text-center text-navy-foreground md:py-20">
        <div className="grid-lines absolute inset-0" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold md:text-5xl">Ready to build something that works?</h2>
          <p className="mx-auto mt-4 max-w-xl text-navy-muted">Tell us about your goals and we'll recommend the right next step.</p>
          <ButtonLink to="/contact" className="mt-8">Start Your Project <ArrowRight className="size-4" /></ButtonLink>
        </div>
      </div>
    </section>
  );
}
