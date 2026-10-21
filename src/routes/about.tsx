import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHead, CtaBand } from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Softaculor" },
      { name: "description", content: "Softaculor is a digital agency focused on ideas, code and solutions for growing businesses." },
      { property: "og:title", content: "About Softaculor" },
      { property: "og:description", content: "Ideas • Code • Solutions — meet the agency." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Ideas. Code. Solutions." intro="Softaculor is a digital agency helping businesses establish their online presence, strengthen their brand and reach the right customers." />
      <section className="container-x grid gap-12 py-24 lg:grid-cols-2">
        <SectionHead eyebrow="Our mission" title="Make digital growth clear and achievable." />
        <div className="space-y-5 text-lg text-muted-foreground">
          <p>We combine design, development, search and advertising so businesses don't have to juggle multiple vendors to grow online.</p>
          <p>Our approach is simple: understand the goal, plan carefully, execute well, and keep improving.</p>
        </div>
      </section>
      <section className="bg-surface py-24">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[["Honesty", "No inflated promises — just realistic plans and clear reporting."], ["Craft", "Attention to detail in every pixel and line of code."], ["Partnership", "We work alongside you, not just for you."]].map(([t, d]) => (
            <div key={t} className="reveal-edge rounded-3xl border bg-card p-8 transition-all hover:shadow-card hover:-translate-y-1"><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
