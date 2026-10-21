import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Palette } from "lucide-react";
import { getService, graphicDesigns } from "@/lib/site";
import { PageHero, ButtonLink, SectionHead, FaqList, CtaBand } from "@/components/site/Layout";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ params }) => {
    const s = getService(params.slug);
    const title = s ? `${s.name} Services — Softaculor` : "Service — Softaculor";
    return {
      meta: [
        { title },
        { name: "description", content: s?.intro ?? "" },
        { property: "og:title", content: title },
        { property: "og:description", content: s?.intro ?? "" },
        { property: "og:url", content: `/services/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/services/${params.slug}` }],
      scripts: s
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Service",
                name: s.name,
                description: s.intro,
                provider: { "@type": "Organization", name: "Softaculor" },
              }),
            },
          ]
        : [],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const s = getService(slug)!;
  return (
    <>
      <PageHero eyebrow={s.name} title={s.title} intro={s.intro}>
        <div className="mt-9"><ButtonLink to="/contact">Get a Quote <ArrowRight className="size-4" /></ButtonLink></div>
      </PageHero>
      <section className="container-x grid gap-12 py-24 lg:grid-cols-2">
        <SectionHead eyebrow="Deliverables" title="What's included" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.deliverables.map((d) => (
            <li key={d} className="reveal-edge flex items-center gap-3 rounded-2xl border bg-card p-4 font-semibold transition-all hover:shadow-sm"><Check className="size-5 text-primary" />{d}</li>
          ))}
        </ul>
      </section>
      <section className="bg-surface py-24">
        <div className="container-x">
          <SectionHead eyebrow="Benefits" title="Why it matters" />
          <div className="grid gap-6 md:grid-cols-3">
            {s.benefits.map((b) => (
              <div key={b.title} className="reveal-edge rounded-3xl border bg-card p-8 transition-all hover:shadow-card hover:-translate-y-1">
                <s.icon className="size-8 text-primary" />
                <h3 className="mt-5 text-xl font-bold">{b.title}</h3>
                <p className="mt-2 text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {slug === "graphic-design" && (
        <section className="container-x py-24 border-t border-border/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHead
              eyebrow="Creative Portfolio"
              title="Selected Brand Identities & Campaigns"
              text="From custom brand logos to high-converting social media creatives, restaurant menus, and product packaging."
            />
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all self-start md:self-auto"
            >
              Explore all 93 designs in Portfolio <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {graphicDesigns.slice(0, 12).map((d) => (
              <div
                key={d.id}
                className="reveal-edge group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={d.image}
                    alt={d.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[10px] font-bold text-primary truncate block">
                    {d.category}
                  </span>
                  <h4 className="mt-0.5 text-xs font-bold text-foreground truncate">
                    {d.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink to="/portfolio" variant="outline" className="gap-2">
              <Palette className="size-4" /> View full gallery of 93 brand designs <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </section>
      )}

      <section className="container-x py-24">
        <SectionHead eyebrow="Process" title="How we work" />
        <ol className="grid gap-6 md:grid-cols-4">
          {s.process.map((p, i) => (
            <li key={p} className="border-t-2 border-primary pt-5"><span className="text-sm font-bold text-primary">0{i + 1}</span><p className="mt-2 text-lg font-bold">{p}</p></li>
          ))}
        </ol>
      </section>
      <section className="container-x max-w-3xl pb-8">
        <SectionHead eyebrow="FAQ" title={`${s.name} questions`} center />
        <FaqList items={s.faqs} />
      </section>
      <CtaBand />
    </>
  );
}
