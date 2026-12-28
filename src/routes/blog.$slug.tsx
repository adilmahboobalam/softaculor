import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock, CheckCircle2, Share2, Sparkles } from "lucide-react";
import { absoluteUrl, breadcrumbs, organizationRef, seo } from "@/lib/seo";
import { ButtonLink, CtaBand } from "@/components/site/Layout";
import { useState } from "react";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const { getBlogPost, blogPosts } = await import("@/lib/blogs");
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    const relatedPosts = blogPosts
      .filter((p) => p.slug !== post.slug)
      .slice(0, 2)
      .map(({ slug, category, title, excerpt }) => ({ slug, category, title, excerpt }));
    return { post, relatedPosts };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const path = `/blog/${post.slug}`;
    const published = new Date(`${post.date} UTC`).toISOString().slice(0, 10);
    return seo({
      // Google cuts long titles, so the name is only added where it fits.
      title: post.title.length > 50 ? post.title : `${post.title} — Softaculor`,
      description: post.excerpt,
      path,
      image: post.image,
      type: "article",
      meta: [
        { property: "article:published_time", content: published },
        { property: "article:section", content: post.category },
      ],
      jsonLd: [
        {
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: absoluteUrl(post.image),
          datePublished: published,
          dateModified: published,
          articleSection: post.category,
          keywords: post.tags.join(", "),
          mainEntityOfPage: absoluteUrl(path),
          author: { "@type": "Person", name: post.author.name, jobTitle: post.author.role },
          publisher: organizationRef,
        },
        breadcrumbs([["Home", "/"], ["Blog", "/blog"], [post.title, path]]),
      ],
    });
  },
  component: BlogPostDetail,
});

function BlogPostDetail() {
  const { post, relatedPosts } = Route.useLoaderData();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      {/* Blog Article Header */}
      <section className="relative overflow-hidden bg-navy-gradient text-navy-foreground pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="grid-lines absolute inset-0" />
        <div data-no-reveal className="container-x relative max-w-4xl">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-navy-muted">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-white truncate max-w-[200px] sm:max-w-none">
              {post.category}
            </span>
          </div>

          {/* Category & Metadata */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex rounded-full bg-primary/20 border border-primary/30 px-3 py-1 text-xs font-bold text-cyan-300">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-navy-muted">
              <Calendar className="size-3.5" />
              <span>{post.date}</span>
            </div>
            <span className="text-navy-muted">•</span>
            <div className="flex items-center gap-1.5 text-xs text-navy-muted">
              <Clock className="size-3.5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          {/* Author bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-cyan-300 font-bold text-navy text-sm shadow-md">
                {post.author.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="text-sm font-bold text-white">{post.author.name}</p>
                <p className="text-xs text-navy-muted">{post.author.role}</p>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-white/10 cursor-pointer"
            >
              <Share2 className="size-3.5" />
              {copied ? "Link Copied!" : "Share Article"}
            </button>
          </div>
        </div>
      </section>

      {/* Main Article Content */}
      <article className="container-x max-w-4xl py-12 md:py-20">
        {/* Featured Image */}
        <div className="overflow-hidden rounded-3xl border border-border bg-muted shadow-card mb-12">
          <img
            src={post.image}
            alt={post.title}
            width={912}
            height={736}
            fetchPriority="high"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Key Takeaways Callout */}
        <div className="mb-14 overflow-hidden rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider mb-4">
            <Sparkles className="size-4" />
            <span>Key Takeaways</span>
          </div>
          <ul className="space-y-3">
            {post.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-foreground leading-relaxed">
                <CheckCircle2 className="size-5 shrink-0 text-primary mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Body Sections */}
        <div className="space-y-12">
          {post.content.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {sec.heading}
              </h2>
              {sec.body.map((p, pIdx) => (
                <p key={pIdx} className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.proTip && (
                <div className="mt-4 rounded-2xl border-l-4 border-primary bg-accent/40 p-5 text-sm sm:text-base text-foreground">
                  <span className="font-bold text-primary block mb-1">💡 Softaculor Pro Tip:</span>
                  {sec.proTip}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Article Tags */}
        <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-border/80 pt-8">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mr-2">
            Tags:
          </span>
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-secondary px-3.5 py-1 text-xs font-semibold text-secondary-foreground"
            >
              #{t}
            </span>
          ))}
        </div>

        {/* Author Bio Box */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-cyan-300 font-bold text-navy text-xl shadow-md">
            {post.author.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{post.author.name}</h3>
            <p className="text-xs font-semibold text-primary">{post.author.role}</p>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Leading digital architecture and growth strategy at Softaculor. Helping ambitious brands build high-performing digital products, search visibility, and conversion-focused systems.
            </p>
          </div>
        </div>

        {/* Navigation between posts */}
        <div className="mt-16 border-t border-border pt-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-extrabold text-foreground">Related Articles</h3>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:gap-2.5 transition-all"
            >
              <ArrowLeft className="size-4" /> Back to all articles
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {relatedPosts.map((r) => (
              <Link
                key={r.slug}
                to="/blog/$slug"
                params={{ slug: r.slug }}
                className="reveal-edge group flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {r.category}
                </span>
                <h4 className="mt-2 text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {r.title}
                </h4>
                <p className="mt-2 flex-1 text-xs text-muted-foreground line-clamp-2">
                  {r.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  Read Article <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
