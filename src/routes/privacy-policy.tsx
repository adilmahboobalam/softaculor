import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Softaculor" },
      { name: "description", content: "How Softaculor collects and uses information." },
      { property: "og:title", content: "Privacy Policy — Softaculor" },
      { property: "og:description", content: "Softaculor privacy policy." },
      { property: "og:url", content: "/privacy-policy" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" intro="Draft template — please have this reviewed before publishing." />
      <section className="container-x max-w-3xl space-y-6 py-20 text-muted-foreground">
        <p>We collect information you submit through our contact form (such as name, email and project details) solely to respond to your enquiry.</p>
        <p>We do not sell your personal information. You may request access to or deletion of your data by contacting us.</p>
      </section>
    </>
  ),
});
