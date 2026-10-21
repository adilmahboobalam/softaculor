import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Phone, Mail, MapPin, MessageSquare, ArrowRight, Loader2, AlertCircle, Send } from "lucide-react";
import { services, contactInfo } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { toast } from "sonner";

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Bot honeypot check
    if (formData.get("_honey")) {
      setSent(true);
      setIsSubmitting(false);
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const payload = {
      name,
      email,
      phone: phone || "Not provided",
      service,
      message,
      _subject: `New Project Enquiry: ${service} from ${name}`,
      _template: "table",
      _captcha: "false",
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactInfo.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && (!result || result.success === "true" || result.success === true || result.message)) {
        setSent(true);
        form.reset();
        toast.success(`Enquiry sent directly to ${contactInfo.email}!`);
      } else {
        throw new Error(result?.message || "Failed to deliver message. Please try again.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Network error. Please try again or reach out directly.";
      setErrorMessage(msg);
      toast.error("Could not send enquiry. You can reach out directly via WhatsApp or email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk about your project" intro="Have a question or ready to scale your digital presence? Reach out directly or send us an enquiry below." />
      
      <section className="container-x py-16">
        {/* Direct Contact Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          <a
            href={`tel:${contactInfo.phoneInternational}`}
            className="reveal-edge group flex flex-col p-6 rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-card"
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
            className="reveal-edge group flex flex-col p-6 rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-card"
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
            className="reveal-edge group flex flex-col p-6 rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-card"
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

          <div className="reveal-edge flex flex-col p-6 rounded-3xl border border-border bg-card transition-all hover:shadow-card hover:-translate-y-1">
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
              <li className="reveal-edge flex gap-4 p-4 rounded-2xl border border-border bg-card transition-all hover:shadow-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">1</span>
                <div>
                  <h4 className="font-bold text-foreground text-sm">Requirements Review</h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">We analyze your goals, technical scope, and design references.</p>
                </div>
              </li>
              <li className="reveal-edge flex gap-4 p-4 rounded-2xl border border-border bg-card transition-all hover:shadow-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">2</span>
                <div>
                  <h4 className="font-bold text-foreground text-sm">Discovery Consultation</h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">A 15-minute phone or WhatsApp call to align on priorities and timelines.</p>
                </div>
              </li>
              <li className="reveal-edge flex gap-4 p-4 rounded-2xl border border-border bg-card transition-all hover:shadow-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">3</span>
                <div>
                  <h4 className="font-bold text-foreground text-sm">Custom Proposal &amp; Roadmap</h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">Transparent pricing, milestones, and deliverable schedule.</p>
                </div>
              </li>
            </ol>
          </div>

          {sent ? (
            <div className="grid place-items-center rounded-3xl border border-border bg-card p-12 text-center shadow-card animate-in fade-in zoom-in-95 duration-200">
              <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="size-10" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold text-foreground">Thanks — Message Sent!</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                Your enquiry was sent directly to <span className="font-semibold text-foreground">{contactInfo.email}</span>. Our team in Lahore will review your details and reach out within 2 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setErrorMessage(null);
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition cursor-pointer"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="reveal-edge grid gap-4 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card sm:grid-cols-2">
              {/* Bot protection honeypot */}
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="sm:col-span-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Send className="size-3.5" /> Direct Enquiry Form
                </span>
                <p className="mt-1 text-xs text-muted-foreground">
                  Submissions are delivered instantly to <span className="font-semibold text-foreground">{contactInfo.email}</span>.
                </p>
              </div>

              {errorMessage && (
                <div className="sm:col-span-2 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    You can also email us directly at{" "}
                    <a href={`mailto:${contactInfo.email}`} className="font-semibold text-primary underline underline-offset-2">
                      {contactInfo.email}
                    </a>{" "}
                    or message on{" "}
                    <a href={contactInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-500 underline underline-offset-2">
                      WhatsApp
                    </a>.
                  </div>
                </div>
              )}

              <input
                required
                name="name"
                placeholder="Full name"
                className={field}
                maxLength={100}
                disabled={isSubmitting}
              />
              <input
                required
                type="email"
                name="email"
                placeholder="Email address"
                className={field}
                maxLength={255}
                disabled={isSubmitting}
              />
              <input
                name="phone"
                placeholder="Phone / WhatsApp number"
                className={field}
                maxLength={30}
                disabled={isSubmitting}
              />
              <select
                required
                name="service"
                className={field}
                defaultValue=""
                disabled={isSubmitting}
              >
                <option value="" disabled>Service needed</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Tell us about your project requirements..."
                className={`${field} sm:col-span-2`}
                maxLength={2000}
                disabled={isSubmitting}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="reveal-edge-sm inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 sm:col-span-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Sending to {contactInfo.email}...</span>
                  </>
                ) : (
                  <>
                    <span>Send Project Enquiry</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
