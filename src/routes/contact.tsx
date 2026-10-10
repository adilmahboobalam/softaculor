import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Phone, Mail, MapPin, MessageSquare, ArrowRight } from "lucide-react";
import { services, contactInfo } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Softaculor" },
      { name: "description", content: "Get in touch with Softaculor in Lahore, Pakistan. Call 03019736269 or email softaculor@gmail.com for a custom project quote." },
      { property: "og:title", content: "Contact Softaculor — Lahore, Pakistan" },
      { property: "og:description", content: "Call 03019736269 or email softaculor@gmail.com to start your project." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const field = "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30";

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk about your project" intro="Have a question or ready to scale your digital presence? Reach out directly or send us an enquiry below." />
      
      <section className="container-x py-16">
        {/* Direct Contact Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          <a
            href={`tel:${contactInfo.phoneInternational}`}
            className="group flex flex-col p-6 rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-card"
          >
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Phone className="size-5" />
            </div>
            <span className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Phone / Call</span>
            <span className="mt-1 text-base font-extrabold text-foreground group-hover:text-primary transition-colors">
              {contactInfo.phoneDisplay}
            </span>
            <span className="mt-2 text-xs text-muted-foreground">Mon – Sat, 9am – 8pm PKT</span>
          </a>

          <a
            href={`mailto:${contactInfo.email}`}
            className="group flex flex-col p-6 rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-card"
          >
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Mail className="size-5" />
            </div>
            <span className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Direct Email</span>
            <span className="mt-1 text-base font-extrabold text-foreground group-hover:text-primary transition-colors break-all">
              {contactInfo.email}
            </span>
            <span className="mt-2 text-xs text-muted-foreground">Typically responds in &lt; 2 hrs</span>
          </a>

          <a
            href={contactInfo.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col p-6 rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-card"
          >
            <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <MessageSquare className="size-5" />
            </div>
            <span className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">WhatsApp Chat</span>
            <span className="mt-1 text-base font-extrabold text-foreground group-hover:text-emerald-500 transition-colors">
              Quick WhatsApp
            </span>
            <span className="mt-2 text-xs text-muted-foreground">Instant chat &amp; file sharing</span>
          </a>

          <div className="flex flex-col p-6 rounded-3xl border border-border bg-card">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <MapPin className="size-5" />
            </div>
            <span className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Location</span>
            <span className="mt-1 text-base font-extrabold text-foreground">
              {contactInfo.location}
            </span>
            <span className="mt-2 text-xs text-muted-foreground">Serving clients worldwide</span>
          </div>
        </div>

        {/* Form and Timeline Section */}
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] items-start">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-foreground">What happens next?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We take every project inquiry seriously and respect your time with a structured onboarding process.
              </p>
            </div>
            <ol className="space-y-4">
              <li className="flex gap-4 p-4 rounded-2xl border border-border bg-card">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">1</span>
                <div>
                  <h4 className="font-bold text-foreground text-sm">Requirements Review</h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">We analyze your goals, technical scope, and design references.</p>
                </div>
              </li>
              <li className="flex gap-4 p-4 rounded-2xl border border-border bg-card">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">2</span>
                <div>
                  <h4 className="font-bold text-foreground text-sm">Discovery Consultation</h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">A 15-minute phone or WhatsApp call to align on priorities and timelines.</p>
                </div>
              </li>
              <li className="flex gap-4 p-4 rounded-2xl border border-border bg-card">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">3</span>
                <div>
                  <h4 className="font-bold text-foreground text-sm">Custom Proposal &amp; Roadmap</h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">Transparent pricing, milestones, and deliverable schedule.</p>
                </div>
              </li>
            </ol>
          </div>

          {sent ? (
            <div className="grid place-items-center rounded-3xl border border-border bg-card p-12 text-center shadow-card">
              <CheckCircle2 className="size-14 text-primary" />
              <h3 className="mt-4 text-2xl font-bold text-foreground">Thanks — Message Received!</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                Our team in Lahore will review your details and reach out within 2 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card sm:grid-cols-2">
              <input required name="name" placeholder="Full name" className={field} maxLength={100} />
              <input required type="email" name="email" placeholder="Email address" className={field} maxLength={255} />
              <input name="phone" placeholder="Phone / WhatsApp number" className={field} maxLength={30} />
              <select required name="service" className={field} defaultValue="">
                <option value="" disabled>Service needed</option>
                {services.map((s) => <option key={s.slug}>{s.name}</option>)}
              </select>
              <textarea required name="message" rows={5} placeholder="Tell us about your project requirements..." className={`${field} sm:col-span-2`} maxLength={2000} />
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 sm:col-span-2 cursor-pointer">
                Send Project Enquiry <ArrowRight className="size-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
