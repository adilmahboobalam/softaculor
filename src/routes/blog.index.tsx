import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { breadcrumbs, seo } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/site/Layout";

export const Route = createFileRoute("/blog/")({
  // Only the card fields: the article text loads with the article itself.
  loader: async () => {
    const { blogPosts } = await import("@/lib/blogs");
    return blogPosts.map(({ content, keyTakeaways, tags, ...card }) => card);
  },
  head: () =>
    seo({
      title: "Blog: Web, SEO, Branding & Ads Guides — Softaculor",
      description:
        "In-depth articles and practical guides on web development, technical SEO, brand identity systems and Meta advertising from the Softaculor team.",
      path: "/blog",
      jsonLd: [breadcrumbs([["Home", "/"], ["Blog", "/blog"]])],
    }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const blogPosts = Route.useLoaderData();
  return (
    <>
      <PageHero
        eyebrow="Knowledge & Insights"
        title="Guides, Strategies & Frameworks"
        intro="Practical insights and technical breakdowns from our engineering, design, and growth marketing teams."
      />
      <section className="container-x py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {blogPosts.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="reveal-edge group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-card"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  width={912}
                  height={736}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-black/70 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-white/10">
                  {p.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="size-3.5" /> {p.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5" /> {p.readTime}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-foreground group-hover:text-primary transition-colors leading-snug">
                  {p.title}
                </h2>

                <p className="mt-3 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {p.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
                  <div className="text-xs">
                    <span className="font-bold text-foreground block">{p.author.name}</span>
                    <span className="text-muted-foreground">{p.author.role}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:gap-2.5 transition-all">
                    Read Article <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
