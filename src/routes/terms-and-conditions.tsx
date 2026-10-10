import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Softaculor" },
      { name: "description", content: "Terms governing the use of Softaculor's website and services." },
      { property: "og:title", content: "Terms & Conditions — Softaculor" },
      { property: "og:description", content: "Softaculor terms and conditions." },
      { property: "og:url", content: "/terms-and-conditions" },
    ],
    links: [{ rel: "canonical", href: "/terms-and-conditions" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" intro="Draft template — please have this reviewed before publishing." />
      <section className="container-x max-w-3xl space-y-6 py-20 text-muted-foreground">
        <p>Project scope, timelines and fees are defined in individual proposals agreed with each client.</p>
        <p>Content on this website is provided for general information and may change without notice.</p>
      </section>
    </>
  ),
});
