import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/site";
import { PageHero, CtaBand } from "@/components/site/Layout";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Softaculor" },
      { name: "description", content: "Web development, SEO, graphic design and Meta ads management by Softaculor." },
      { property: "og:title", content: "Services — Softaculor" },
      { property: "og:description", content: "Four focused digital services to help your business grow." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything you need to grow online" intro="Four focused services, delivered by one team with a shared strategy." />
      <section className="container-x py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="reveal-edge group rounded-3xl border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-card">
              <span className="text-sm font-bold text-primary">0{i + 1}</span>
              <s.icon className="mt-5 size-10 text-primary transition-transform group-hover:scale-110" />
              <h2 className="mt-5 text-2xl font-extrabold">{s.name}</h2>
              <p className="mt-2 text-muted-foreground">{s.intro}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore Service <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
