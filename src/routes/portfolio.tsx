import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Code2, Palette, X, ZoomIn, ExternalLink } from "lucide-react";
import { projects, projectCategories } from "@/lib/projects";
import {
  designThumb,
  graphicDesigns,
  graphicDesignCategories,
  type GraphicDesign,
} from "@/lib/graphicDesigns";
import { breadcrumbs, seo } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/site/Layout";
import { ProjectGrid } from "@/components/site/Projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portfolio")({
  // Counts come from the loader so the full project data stays out of the main bundle.
  loader: async () => {
    const [web, design] = await Promise.all([
      import("@/lib/projects"),
      import("@/lib/graphicDesigns"),
    ]);
    return { websites: web.projects.length, designs: design.graphicDesigns.length };
  },
  head: ({ loaderData }) =>
    seo({
      title: "Website & Graphic Design Portfolio, Lahore | Softaculor",
      description: loaderData
        ? `Explore ${loaderData.websites} websites and ${loaderData.designs} graphic designs by Softaculor in Lahore, Pakistan: logos, social media ads, packaging and more.`
        : "Explore websites, logos, social media ads and packaging by Softaculor in Lahore, Pakistan.",
      path: "/portfolio",
      jsonLd: [breadcrumbs([["Home", "/"], ["Portfolio", "/portfolio"]])],
    }),
  component: PortfolioPage,
});

const stats = [
  { value: String(projects.length), label: "Websites" },
  { value: String(graphicDesigns.length), label: "Brand Designs" },
  { value: "30+", label: "Clients Worldwide" },
];

function PortfolioPage() {
  const [department, setDepartment] = useState<"web" | "design">("web");
  const [activeWebCategory, setActiveWebCategory] = useState<string>("All");
  const [activeDesignCategory, setActiveDesignCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDesign, setSelectedDesign] = useState<GraphicDesign | null>(null);

  // Filtered Web Projects
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = activeWebCategory === "All" || p.category === activeWebCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.summary.toLowerCase().includes(query) ||
      p.tags.some((t) => t.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  // Filtered Graphic Designs
  const filteredDesigns = graphicDesigns.filter((d) => {
    const matchesCategory = activeDesignCategory === "All" || d.category === activeDesignCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      d.title.toLowerCase().includes(query) ||
      d.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHero
        eyebrow="Our Complete Showcase"
        title={`${projects.length} Websites. ${graphicDesigns.length} Brand Creatives.`}
        intro={`Explore our work from Lahore: ${projects.length} websites across business, retail and digital platforms, alongside ${graphicDesigns.length} brand designs, logos, social media campaigns and packaging creatives.`}
      >
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="text-left">
              <span className="block text-3xl font-extrabold text-primary sm:text-4xl">{s.value}</span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-navy-muted">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="container-x py-16 sm:py-20">
        {/* Department Switcher */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-full border border-border bg-card p-1.5 shadow-sm">
            <button
              onClick={() => {
                setDepartment("web");
                setSearchQuery("");
              }}
              className={cn(
                "reveal-edge-sm inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                department === "web"
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Code2 className="size-4" /> Web Development ({projects.length})
            </button>
            <button
              onClick={() => {
                setDepartment("design");
                setSearchQuery("");
              }}
              className={cn(
                "reveal-edge-sm inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                department === "design"
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Palette className="size-4" /> Graphic Design &amp; Creatives ({graphicDesigns.length})
            </button>
          </div>
        </div>

        {/* Filter bar & Search */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {department === "web" ? (
              projectCategories.map((c) => {
                const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setActiveWebCategory(c)}
                    className={cn(
                      "reveal-edge-sm rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                      activeWebCategory === c
                        ? "border-primary bg-primary text-primary-foreground shadow-glow"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    )}
                  >
                    {c} <span className="opacity-70">({count})</span>
                  </button>
                );
              })
            ) : (
              graphicDesignCategories.map((c) => {
                const count =
                  c === "All" ? graphicDesigns.length : graphicDesigns.filter((d) => d.category === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setActiveDesignCategory(c)}
                    className={cn(
                      "reveal-edge-sm rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                      activeDesignCategory === c
                        ? "border-primary bg-primary text-primary-foreground shadow-glow"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    )}
                  >
                    {c} <span className="opacity-70">({count})</span>
                  </button>
                );
              })
            )}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search the portfolio"
              placeholder={department === "web" ? "Search projects..." : "Search 93 designs..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Content View */}
        {department === "web" ? (
          filteredProjects.length > 0 ? (
            <ProjectGrid items={filteredProjects} />
          ) : (
            <EmptyState
              onReset={() => {
                setActiveWebCategory("All");
                setSearchQuery("");
              }}
            />
          )
        ) : filteredDesigns.length > 0 ? (
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredDesigns.map((d) => (
              <GraphicDesignCard
                key={d.id}
                design={d}
                onSelect={(selected) => setSelectedDesign(selected)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            onReset={() => {
              setActiveDesignCategory("All");
              setSearchQuery("");
            }}
          />
        )}
      </section>

      {/* Lightbox Modal */}
      <DesignLightbox
        design={selectedDesign}
        onClose={() => setSelectedDesign(null)}
      />

      <CtaBand />
    </>
  );
}

function GraphicDesignCard({
  design,
  onSelect,
}: {
  design: GraphicDesign;
  onSelect: (d: GraphicDesign) => void;
}) {
  return (
    <article
      onClick={() => onSelect(design)}
      className="reveal-edge group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-card cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden bg-muted flex items-center justify-center">
        <img
          src={designThumb(design.image)}
          alt={`${design.title} — ${design.category} by Softaculor`}
          width={400}
          height={400}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-lg backdrop-blur-sm">
            <ZoomIn className="size-3" /> Preview
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <span className="text-[11px] font-bold text-primary truncate">
          {design.category}
        </span>
        <h3 className="mt-0.5 font-bold text-foreground text-xs sm:text-sm line-clamp-1 group-hover:text-primary transition-colors">
          {design.title}
        </h3>
      </div>
    </article>
  );
}

function DesignLightbox({
  design,
  onClose,
}: {
  design: GraphicDesign | null;
  onClose: () => void;
}) {
  if (!design) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-x-0 inset-y-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] max-w-4xl w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0c1527] p-3 sm:p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-black/70 text-white transition-all hover:bg-primary cursor-pointer"
        >
          <X className="size-5" />
        </button>
        <div className="max-h-[72vh] overflow-auto rounded-2xl bg-black/40 p-2 flex items-center justify-center">
          <img
            src={design.image}
            alt={design.title}
            className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
        <div className="flex items-center justify-between px-3 py-3 sm:px-4 sm:py-3.5">
          <div>
            <span className="inline-block rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-bold text-primary">
              {design.category}
            </span>
            <h3 className="mt-1 text-base sm:text-lg font-bold text-white">
              {design.title}
            </h3>
          </div>
          <a
            href={design.image}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-white/15"
          >
            Open Full Image <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-3xl border border-dashed border-border py-20 text-center">
      <p className="text-lg font-bold text-foreground">No items match your search</p>
      <p className="mt-1 text-sm text-muted-foreground">Try clearing your filters or search terms.</p>
      <button
        onClick={onReset}
        className="mt-4 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground transition-all hover:brightness-110 cursor-pointer"
      >
        Reset filters
      </button>
    </div>
  );
}
