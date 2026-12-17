import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  FileText,
  ShieldCheck,
  Scale,
  Code2,
  CreditCard,
  Lock,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Clock,
  Printer,
  Search,
  ArrowRight,
  ChevronRight,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Sparkles,
  FileCode,
  Layers,
  Server,
  Zap,
} from "lucide-react";
import { PageHero, ButtonLink } from "@/components/site/Layout";
import { contactInfo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Softaculor Software & Digital Agency" },
      {
        name: "description",
        content:
          "Official Terms and Conditions governing software engineering, web development, SEO, UI/UX design, and Meta Ads services by Softaculor in Lahore, Pakistan.",
      },
      { property: "og:title", content: "Terms & Conditions — Softaculor" },
      {
        property: "og:description",
        content:
          "Clear, transparent, and fair legal terms covering code ownership, milestone billing, 30-day bug warranties, and project deliverables.",
      },
      { property: "og:url", content: "/terms-and-conditions" },
    ],
    links: [{ rel: "canonical", href: "/terms-and-conditions" }],
  }),
  component: TermsAndConditionsPage,
});

interface SectionItem {
  id: string;
  number: string;
  title: string;
  badge?: string;
  icon: typeof FileText;
  summary: string;
  content: React.ReactNode;
}

function TermsAndConditionsPage() {
  const [activeId, setActiveId] = useState<string>("section-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const sections: SectionItem[] = useMemo(
    () => [
      {
        id: "section-1",
        number: "01",
        title: "Preamble & Acceptance of Terms",
        badge: "Binding Agreement",
        icon: FileText,
        summary:
          "By engaging Softaculor, approving a proposal, paying an invoice, or accessing our software systems, you agree to these terms.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              These Terms and Conditions (“Terms”, “Agreement”) constitute a legally binding agreement
              between <strong className="text-foreground">Softaculor</strong> (“Agency”, “Company”, “we”,
              “our”, or “us”), a premier software house and digital agency headquartered in Lahore,
              Pakistan, and the client or entity (“Client”, “you”, or “your”) commissioning or utilizing
              our software engineering, web development, SEO, graphic design, branding, and digital
              advertising services.
            </p>
            <p>
              By executing a Statement of Work (SOW), approving an official digital proposal or project
              quote, submitting a project retainer, or accessing deliverables provided by Softaculor, you
              expressly acknowledge that you have read, understood, and agree to be bound by these Terms in
              their entirety.
            </p>
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4.5 text-sm text-foreground">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-primary mt-0.5" />
                <div>
                  <strong className="font-semibold text-primary">Precedence of Specific SOWs:</strong> In the
                  event of any direct discrepancy or inconsistency between these general Terms and an
                  executed, signed Statement of Work (SOW) or custom Master Services Agreement (MSA), the
                  explicit stipulations of that specific SOW shall prevail for that respective engagement.
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-2",
        number: "02",
        title: "Definitions & Interpretations",
        badge: "Legal Terminology",
        icon: Scale,
        summary:
          "Precise definitions of deliverables, bespoke software, pre-existing IP, change orders, and acceptance criteria.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              To ensure complete operational transparency throughout our software delivery lifecycle, the
              following expressions are defined as follows:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Code2 className="size-4 text-primary" /> Deliverables
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  The specific software items, web applications, wireframes, graphic assets, technical
                  documentation, or reports agreed to be produced and delivered by Softaculor under an
                  approved SOW.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <FileCode className="size-4 text-primary" /> Bespoke Code
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Unique, custom software routines, application logic, and design layouts developed
                  exclusively for the Client to fulfill the requirements of their project.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Layers className="size-4 text-primary" /> Softaculor Pre-existing IP
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Proprietary starter boilerplates, toolkits, developer automation scripts, modular
                  libraries, and architectural design patterns owned by Softaculor prior to or independently
                  of the engagement.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Zap className="size-4 text-primary" /> Scope of Work (SOW)
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  The formal document, quote, or project roadmap detailing milestones, technological
                  architecture, timeline estimations, client responsibilities, and associated financial
                  schedules.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-3",
        number: "03",
        title: "Project Engagement & Scope Management",
        badge: "Process & Milestones",
        icon: Layers,
        summary:
          "All work is structured by explicit SOWs. Scope changes are managed via formal change requests with transparent pricing.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Every engineering and digital project undertaken by Softaculor commences with a defined scope.
              We reject ambiguity to safeguard both project quality and delivery timelines:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Proposal & Estimation:</strong> Preliminary technical
                discussions and architectural estimations are valid for 30 calendar days from the date of
                issue, after which Softaculor reserves the right to revise timeline and cost assessments based
                on resource capacity.
              </li>
              <li>
                <strong className="text-foreground">Binding Milestones:</strong> Work begins strictly upon
                receipt of the agreed upfront deposit or mobilization retainer specified in the SOW.
              </li>
              <li>
                <strong className="text-foreground">Scope Creep & Change Order Policy:</strong> Any feature,
                third-party API integration, database redesign, or revision that extends beyond the agreed
                functional requirements documented in the initial SOW constitutes a “Change Request”.
              </li>
            </ul>
            <div className="rounded-2xl border bg-surface p-5">
              <h4 className="font-bold text-foreground text-sm mb-2 flex items-center gap-2">
                <AlertCircle className="size-4 text-primary" /> Formal Change Request Procedure
              </h4>
              <p className="text-xs text-muted-foreground">
                Upon receiving a request for additional features or revisions outside the SOW, Softaculor
                will provide a written Change Order specifying the technical impact, additional billable
                hours or fixed fee, and any required extension to the delivery date. Work on the additional
                features begins only upon mutual written or digital approval.
              </p>
            </div>
          </div>
        ),
      },
      {
        id: "section-4",
        number: "04",
        title: "Client Obligations & Asset Provisioning",
        badge: "Cooperation",
        icon: Clock,
        summary:
          "Timely delivery of copy, credentials, and approvals. Dormancy and 'stop-the-clock' rules for unresponsive delays.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Successful software development is a collaborative endeavor requiring timely participation from
              the Client:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Content & Credentials:</strong> The Client is responsible
                for supplying brand assets (logos, high-res graphics), text copy, API credentials, domain
                names, and DNS/server access within five (5) business days of written request.
              </li>
              <li>
                <strong className="text-foreground">Legality of Materials:</strong> The Client warrants that
                all text, images, trademarks, datasets, and intellectual property provided to Softaculor are
                lawfully owned or licensed by the Client, and do not infringe on any third-party rights.
              </li>
              <li>
                <strong className="text-foreground">Feedback & Approval Cadence:</strong> To prevent project
                stagnation, the Client agrees to provide consolidated feedback or approvals within three (3) to
                five (5) business days following milestone demonstrations or staging releases.
              </li>
            </ul>
            <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-4.5 text-sm text-foreground">
              <div className="flex items-start gap-3">
                <AlertCircle className="size-5 shrink-0 text-destructive mt-0.5" />
                <div>
                  <strong className="font-semibold text-destructive">The 14-Day Dormancy Rule:</strong> If a
                  project is blocked due to missing client content, credentials, or lack of feedback for more
                  than fourteen (14) consecutive business days without prior written agreement, Softaculor
                  reserves the right to place the project in dormant status, reassign allocated engineering
                  resources, and invoice for all work completed to date. Reactivating a dormant project may
                  require a reactivation adjustment fee and schedule rescheduling.
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-5",
        number: "05",
        title: "Development Lifecycle & Acceptance Testing (UAT)",
        badge: "Quality Assurance",
        icon: CheckCircle2,
        summary:
          "Phased sprints with a dedicated 10-business-day User Acceptance Testing (UAT) review period before live rollout.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Softaculor utilizes structured development sprints adhering to modern software engineering
              best practices:
            </p>
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-xl border bg-card p-3.5">
                <div className="font-bold text-primary mb-1">Phase 1: Architecture</div>
                <div className="text-muted-foreground">
                  Sitemap, technical specifications, database schema design, and interactive wireframes.
                </div>
              </div>
              <div className="rounded-xl border bg-card p-3.5">
                <div className="font-bold text-primary mb-1">Phase 2: Staging Build</div>
                <div className="text-muted-foreground">
                  Sprint development, responsive styling, API integrations, and internal QA testing.
                </div>
              </div>
              <div className="rounded-xl border bg-card p-3.5">
                <div className="font-bold text-primary mb-1">Phase 3: UAT & Launch</div>
                <div className="text-muted-foreground">
                  User Acceptance Testing, client sign-off, live DNS cutover, and repository/server handover.
                </div>
              </div>
            </div>
            <h4 className="font-bold text-foreground text-sm pt-2">User Acceptance Testing (UAT) Protocol:</h4>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>
                Upon deployment of a project or milestone to our staging environment, the Client has ten (10)
                business days (“Acceptance Period”) to test functionality against the SOW specification.
              </li>
              <li>
                The Client must provide a single, organized, written punch-list detailing reproducible bugs or
                omissions. Softaculor will promptly correct these defects at no additional charge.
              </li>
              <li>
                <strong className="text-foreground">Deemed Acceptance:</strong> If the Client does not
                submit written objections within the ten (10) business day window, or if the Client deploys,
                publishes, or publicly utilizes the software in a commercial, live production environment, the
                deliverables shall be deemed irrevocably and fully accepted.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-6",
        number: "06",
        title: "Fees, Invoicing & Payment Terms",
        badge: "Financial Terms",
        icon: CreditCard,
        summary:
          "Clear milestone payments, net-7 invoicing, transparent direct ad spend disclaimers, and right to pause services on overdue balances.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Pricing and payment schedules are structured to reflect fairness, predictability, and shared
              commitment:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Milestone Billing:</strong> Standard web development and
                software projects operate on milestone schedules (typically 40% upfront deposit upon SOW
                signing, 30% upon staging milestone completion, and 30% final balance prior to production
                deployment, live DNS transfer, or release of raw source code).
              </li>
              <li>
                <strong className="text-foreground">Monthly Retainers (SEO & Meta Ads):</strong> Retainer
                services are billed in advance at the start of each monthly billing cycle and are non-refundable
                once the monthly cycle has commenced.
              </li>
              <li>
                <strong className="text-foreground">Direct Ad Spend Policy:</strong> For Meta (Facebook &
                Instagram) Ads and paid advertising services, all advertising budgets are paid directly by the
                Client to the advertising platform (Meta Platforms, Inc.). Softaculor’s professional fee
                strictly covers campaign strategy, audience research, creative design, copywriting, and
                management. Softaculor never finances client ad spend.
              </li>
              <li>
                <strong className="text-foreground">Payment Window & Late Penalties:</strong> Invoices are
                payable within seven (7) business days of issuance. Invoices overdue beyond 14 days may accrue
                a late surcharge of 2% per month or the maximum permissible by law.
              </li>
              <li>
                <strong className="text-foreground">Right to Suspend Work:</strong> Softaculor reserves the
                absolute right to suspend active development, temporarily pause staging servers, halt ad
                campaigns, or withhold deployment and source code handovers while any invoice remains overdue.
              </li>
              <li>
                <strong className="text-foreground">Taxes & Bank Charges:</strong> All quoted rates are net
                amounts. The Client is responsible for any applicable local withholding taxes, wire transfer
                fees, or currency exchange surcharges.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-7",
        number: "07",
        title: "Intellectual Property Rights & Source Code Ownership",
        badge: "IP & Source Code",
        icon: Lock,
        summary:
          "Upon 100% full cleared payment, client owns custom bespoke code and brand assets. Softaculor retains pre-existing tools & boilerplates with perpetual license.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We adhere to ethical, clear intellectual property practices that protect your business while
              honoring established engineering standards:
            </p>
            <div className="space-y-3">
              <div className="rounded-2xl border bg-card p-4.5">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-500" /> Client Ownership of Bespoke Deliverables
                </h4>
                <p className="mt-2 text-xs text-muted-foreground">
                  Conditioned strictly upon receipt of <strong className="text-foreground">100% full and final cleared payment</strong> of
                  all project invoices, Softaculor hereby assigns to the Client all right, title, and interest
                  (including copyright) in the bespoke final deliverables, custom code, database structures,
                  and final graphic designs developed specifically for the Client under the agreed SOW.
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-4.5">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Code2 className="size-4 text-primary" /> Softaculor Pre-existing IP & Tools
                </h4>
                <p className="mt-2 text-xs text-muted-foreground">
                  Softaculor retains full ownership of any pre-existing code, architectural boilerplates,
                  developer scripts, generic UI components, and proprietary workflows utilized during the build.
                  Upon final payment, Softaculor grants the Client a perpetual, worldwide, non-exclusive,
                  royalty-free license to use, execute, modify, and display such pre-existing items solely as an
                  integrated part of the Deliverables.
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-4.5">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Sparkles className="size-4 text-amber-500" /> Open Source Software (OSS)
                </h4>
                <p className="mt-2 text-xs text-muted-foreground">
                  Deliverables may incorporate modern open-source software libraries (such as React,
                  TypeScript, Tailwind CSS, or Node.js packages) subject to standard open-source licenses (MIT,
                  Apache 2.0, BSD). Softaculor covenants that it will not introduce restrictive copyleft
                  licenses (e.g. GPLv3) into proprietary client codebases without prior written consent.
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-4.5">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <AlertCircle className="size-4 text-muted-foreground" /> Unselected Design Concepts
                </h4>
                <p className="mt-2 text-xs text-muted-foreground">
                  All preliminary design sketches, unselected logo options, rejected prototypes, and unused
                  creative drafts remain the exclusive intellectual property of Softaculor and cannot be used,
                  reproduced, or transferred by the Client.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-8",
        number: "08",
        title: "Hosting, Cloud Infrastructure & Third-Party Dependencies",
        badge: "Infrastructure",
        icon: Server,
        summary:
          "Software is deployed to client cloud accounts or managed servers. Softaculor is not liable for third-party cloud outages, breaking API updates, or external policy changes.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Modern digital systems operate within an interconnected web of cloud hosting, domain registrars,
              and external APIs:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Hosting Environment:</strong> Deliverables may be deployed
                to cloud environments owned by the Client (e.g. AWS, Vercel, Google Cloud, DigitalOcean,
                Cloudflare, or cPanel) or managed under a dedicated hosting agreement with Softaculor.
              </li>
              <li>
                <strong className="text-foreground">Third-Party Service Outages:</strong> Softaculor is not
                responsible or liable for operational disruptions, downtime, latency, or data losses caused by
                external infrastructure providers, cloud hosts, domain registrars, or DNS servers.
              </li>
              <li>
                <strong className="text-foreground">External APIs & Breaking Changes:</strong> When a project
                integrates third-party APIs (such as Meta Graph API, Google Maps, OpenAI, WhatsApp Cloud API,
                Stripe, or SMS gateways), Softaculor implements the integration in accordance with the
                provider’s current specifications. Softaculor is not liable if third-party vendors modify their
                pricing, deprecate API endpoints, throttle quotas, or revise platform policies after launch.
                Engineering time required to adapt to external changes is billable.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-9",
        number: "09",
        title: "Post-Launch Warranty & Maintenance",
        badge: "30-Day Warranty",
        icon: ShieldCheck,
        summary:
          "Complimentary 30-day post-launch bug warranty for defects violating the SOW. Optional monthly SLA maintenance plans available.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We stand firmly behind the quality and craftsmanship of our software solutions with a standard
              post-launch warranty:
            </p>
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4.5 text-sm text-foreground">
              <div className="flex items-start gap-3">
                <ShieldCheck className="size-5 shrink-0 text-emerald-500 mt-0.5" />
                <div>
                  <strong className="font-semibold text-emerald-600 dark:text-emerald-400">
                    Complimentary 30-Day Defect Warranty:
                  </strong>{" "}
                  Softaculor provides a complimentary 30-day warranty commencing on the official launch or UAT
                  sign-off date. During this window, Softaculor will investigate and rectify, at zero cost, any
                  reproducible software bug, broken link, or functional failure that directly deviates from the
                  agreed SOW specification.
                </div>
              </div>
            </div>
            <h4 className="font-bold text-foreground text-sm pt-1">Warranty Exclusions:</h4>
            <p className="text-xs">The warranty does not apply to and explicitly excludes defects resulting from:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Modifications, edits, or code deletions performed by the Client, internal staff, or third parties.</li>
              <li>Subsequent updates or incompatibilities introduced by third-party plugins, CMS updates, or themes.</li>
              <li>Hosting server configuration changes, hardware failures, or server-side software updates.</li>
              <li>Malicious cyberattacks, malware, unauthorized account compromises, or brute-force breaches.</li>
              <li>New feature requests, UI adjustments, or scope items not agreed in the original SOW.</li>
            </ul>
            <p className="text-xs text-muted-foreground">
              Following the 30-day warranty, ongoing security updates, version upgrades, database backups, and
              continuous feature enhancements are provided through our custom Monthly Maintenance & SLA
              Retainer packages.
            </p>
          </div>
        ),
      },
      {
        id: "section-10",
        number: "10",
        title: "Digital Marketing & SEO Performance Terms",
        badge: "SEO & Ads Reality",
        icon: Zap,
        summary:
          "Ethical white-hat practices. No false guarantees of #1 rankings or specific ad ROAS due to external market and algorithmic variables.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Softaculor is committed to radical honesty. We do not make deceptive promises or peddle vanity
              metrics:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm mb-1.5 flex items-center gap-2">
                  <Search className="size-4 text-primary" /> Search Engine Optimization (SEO)
                </h4>
                <p className="text-xs text-muted-foreground leading-normal">
                  We employ proven, industry-standard white-hat SEO techniques (semantic code, schema
                  architecture, Core Web Vitals speed optimization, keyword research, and crawl optimization).
                  Because search engines (including Google and Bing) constantly alter proprietary ranking
                  algorithms, no honest agency can guarantee a #1 rank or fixed organic traffic volume.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm mb-1.5 flex items-center gap-2">
                  <Zap className="size-4 text-primary" /> Meta (Facebook & Instagram) Ads
                </h4>
                <p className="text-xs text-muted-foreground leading-normal">
                  We construct targeted ad sets, test compelling creatives, configure Meta Pixel and CAPI
                  conversion tracking, and continuously optimize campaigns for cost-per-lead or ROAS. However,
                  final sales conversions depend heavily upon the Client’s product-market fit, pricing, sales
                  team responsiveness, and competitor dynamics.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-11",
        number: "11",
        title: "Confidentiality & Non-Disclosure",
        badge: "Data Privacy",
        icon: Lock,
        summary:
          "Mutual 3-year confidentiality protection covering business models, trade secrets, software architecture, and customer data.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We treat client intellectual property, internal business data, and proprietary concepts with the
              strictest discretion:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Mutual Non-Disclosure:</strong> Both Softaculor and the
                Client agree to hold all proprietary trade secrets, business strategies, technical codebases,
                customer data, and pricing arrangements in strict confidence.
              </li>
              <li>
                <strong className="text-foreground">Permitted Use:</strong> Confidential information shall be
                disclosed solely to personnel, contractors, and legal/financial advisors who have a direct need
                to know for project execution and who are bound by corresponding confidentiality duties.
              </li>
              <li>
                <strong className="text-foreground">Exclusions:</strong> Obligations do not apply to
                information that is or becomes publicly known without breach, was already known prior to
                disclosure, or is required to be disclosed under valid judicial or regulatory order.
              </li>
              <li>
                <strong className="text-foreground">Survival Period:</strong> Confidentiality obligations
                survive for a period of three (3) years following project termination or completion.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-12",
        number: "12",
        title: "Portfolio, Case Studies & Attribution",
        badge: "Publicity",
        icon: Sparkles,
        summary:
          "Right to showcase completed projects, case studies, and logos in portfolio, unless restricted by an explicit NDA.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Softaculor takes great pride in engineering outstanding digital solutions and sharing our craft
              with prospective partners:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Portfolio Showcase:</strong> Unless explicitly restricted
                by a signed Non-Disclosure Agreement (NDA) executed prior to project kickoff, Softaculor
                reserves the right to feature the completed project, screenshots, case study metrics, UI
                designs, and the Client’s trade name and logo in our portfolio, marketing presentations, and
                social media.
              </li>
              <li>
                <strong className="text-foreground">Subtle Footer Credit:</strong> Softaculor may include a
                discrete, tasteful attribution link in the website footer or code metadata (e.g. “Crafted by
                Softaculor”). The Client may request removal of this link at any time during or after
                development without penalty.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-13",
        number: "13",
        title: "Warranties, Disclaimers & Limitation of Liability",
        badge: "Liability Cap",
        icon: Scale,
        summary:
          "Liability capped at the total fees paid under the specific SOW in the preceding 6 months. Waiver of indirect and consequential damages.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Except as expressly warranted in these Terms, all software, code, designs, and digital services
              are delivered on an “AS IS” and “AS AVAILABLE” basis:
            </p>
            <div className="rounded-2xl border bg-card p-5 space-y-3 text-xs">
              <div>
                <strong className="text-foreground uppercase tracking-wide">
                  Consequential Damages Waiver:
                </strong>
                <p className="mt-1 text-muted-foreground">
                  To the maximum extent permitted by applicable law, in no event shall Softaculor, its
                  founders, engineers, or sub-contractors be liable for any indirect, incidental, special,
                  punitive, or consequential damages whatsoever, including without limitation damages for lost
                  revenue, lost profits, business interruption, loss of business data, or downtime, even if
                  advised of the possibility of such damages.
                </p>
              </div>
              <div className="border-t pt-3">
                <strong className="text-foreground uppercase tracking-wide">
                  Strict Aggregate Liability Cap:
                </strong>
                <p className="mt-1 text-muted-foreground">
                  The maximum cumulative aggregate liability of Softaculor arising out of or related to any
                  engagement, regardless of the cause of action (whether in contract, tort, negligence, strict
                  liability, or otherwise), shall not exceed the total fees actually paid by the Client to
                  Softaculor under the specific Statement of Work giving rise to liability during the six (6)
                  months immediately preceding the claim.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-14",
        number: "14",
        title: "Indemnification",
        badge: "Legal Protection",
        icon: ShieldCheck,
        summary:
          "Client indemnifies Softaculor against third-party claims arising from client-provided materials or unlawful usage.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              To maintain fair risk allocation between software developer and client:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Client Indemnity:</strong> The Client agrees to defend,
                indemnify, and hold harmless Softaculor, its directors, employees, and agents from and against
                any third-party claims, liabilities, losses, damages, fines, and legal expenses arising out of:
                (a) any content, images, data, or intellectual property provided by the Client that infringes
                upon third-party copyrights or privacy rights; (b) any illegal, fraudulent, or defamatory use of
                the software deliverables by the Client or its end users; or (c) any material breach of this
                Agreement by the Client.
              </li>
              <li>
                <strong className="text-foreground">Softaculor IP Indemnity:</strong> Softaculor agrees to defend
                and hold harmless the Client against any final judgment holding that the bespoke code written
                exclusively by Softaculor directly infringes a valid copyright or trade secret of a third party,
                excluding any infringement caused by client-supplied code, open-source packages, or
                unauthorized client alterations.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-15",
        number: "15",
        title: "Term, Suspension & Termination",
        badge: "Cancellation Protocol",
        icon: Clock,
        summary:
          "Termination for cause on 14-day cure notice, or convenience on 30-day notice. Full payment required for all work completed to date.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Either party may end or pause the working relationship under clear, equitable terms:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Termination for Cause:</strong> Either party may terminate
                an SOW immediately upon written notice if the other party commits a material breach of these
                Terms and fails to cure such breach within fourteen (14) calendar days of receiving written
                notice detailing the default.
              </li>
              <li>
                <strong className="text-foreground">Termination for Convenience:</strong> The Client may
                terminate an ongoing project for convenience by providing thirty (30) days’ prior written
                notice to Softaculor.
              </li>
              <li>
                <strong className="text-foreground">Settlement of Accounts:</strong> In the event of
                termination by either party for any reason, the Client remains legally obligated to pay
                Softaculor for all work performed, billable hours accrued, milestones achieved, and
                non-cancellable third-party commitments incurred up to the effective termination date.
              </li>
              <li>
                <strong className="text-foreground">Handover of Assets:</strong> Upon full and final settlement
                of all outstanding invoices, Softaculor will promptly transfer to the Client all completed code,
                design files, and documentation in their then-current state.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-16",
        number: "16",
        title: "Governing Law & Dispute Resolution",
        badge: "Lahore, Pakistan",
        icon: Scale,
        summary:
          "Governed by the laws of Pakistan. Mandatory good-faith negotiations followed by arbitration in Lahore.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              These Terms, all Statements of Work, and any dispute or controversy arising out of or related to
              our services shall be governed by, construed, and enforced in accordance with the substantive laws
              of the <strong className="text-foreground">Islamic Republic of Pakistan</strong>, without regard
              to its conflict-of-law principles.
            </p>
            <div className="rounded-2xl border bg-card p-4.5 space-y-2 text-xs">
              <div className="font-bold text-foreground text-sm flex items-center gap-2">
                <Scale className="size-4 text-primary" /> Dispute Resolution Protocol:
              </div>
              <ol className="list-decimal pl-5 space-y-1.5 text-muted-foreground">
                <li>
                  <strong className="text-foreground">Executive Good-Faith Negotiation:</strong> Before
                  initiating formal proceedings, senior representatives of both parties agree to engage in
                  good-faith negotiations for a minimum of fifteen (15) business days to resolve the matter
                  amicably.
                </li>
                <li>
                  <strong className="text-foreground">Binding Arbitration or Civil Courts:</strong> If the
                  dispute cannot be resolved through negotiation, it shall be submitted to arbitration in
                  accordance with the Arbitration Act, 1940 (or statutory modification thereof), or submitted
                  to the exclusive jurisdiction of the competent civil courts located in{" "}
                  <strong className="text-foreground">Lahore, Punjab, Pakistan</strong>.
                </li>
              </ol>
            </div>
          </div>
        ),
      },
      {
        id: "section-17",
        number: "17",
        title: "General Provisions & Contact Information",
        badge: "Official Notices",
        icon: Mail,
        summary:
          "Severability, force majeure exceptions, periodic updates, and official legal contact information.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Standard legal protections governing contract continuity and contact channels:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Force Majeure:</strong> Softaculor shall not be deemed in
                default or held liable for any delay or failure in performance resulting from causes beyond our
                reasonable control, including natural disasters, acts of government, national power grid
                failures, widespread telecommunication or internet disruptions, labor strikes, war, or
                pandemics.
              </li>
              <li>
                <strong className="text-foreground">Severability:</strong> If any provision of these Terms is
                held invalid, illegal, or unenforceable by a court of competent jurisdiction, such provision
                shall be modified to the minimum extent necessary, and the remaining provisions shall continue in
                full force and effect.
              </li>
              <li>
                <strong className="text-foreground">Periodic Updates:</strong> Softaculor reserves the right to
                update these Terms periodically. Material changes will be reflected on this page with an updated
                “Last Revised” timestamp. Continued engagement following updates constitutes acceptance of the
                revised Terms.
              </li>
            </ul>

            <div className="mt-6 rounded-2xl border border-primary/20 bg-card p-6 shadow-card">
              <h4 className="font-bold text-foreground text-base mb-3 flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" /> Official Legal Notice Channel
              </h4>
              <p className="text-xs text-muted-foreground mb-4">
                Formal legal notices, SOW queries, or questions regarding these Terms should be directed to our
                legal and operations team:
              </p>
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                <div className="flex items-center gap-3 rounded-xl border bg-surface p-3">
                  <Mail className="size-4 text-primary shrink-0" />
                  <div>
                    <div className="text-muted-foreground">Email</div>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border bg-surface p-3">
                  <Phone className="size-4 text-primary shrink-0" />
                  <div>
                    <div className="text-muted-foreground">Phone / WhatsApp</div>
                    <a
                      href={`tel:${contactInfo.phoneInternational}`}
                      className="font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {contactInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border bg-surface p-3">
                  <MapPin className="size-4 text-primary shrink-0" />
                  <div>
                    <div className="text-muted-foreground">Headquarters</div>
                    <span className="font-semibold text-foreground">{contactInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-18",
        number: "18",
        title: "Partner Program, Commission & Payout Terms",
        badge: "Partner Agreement",
        icon: Sparkles,
        summary:
          "Binding terms governing partner project submissions, commission calculation, approval lifecycle, withdrawal thresholds, and account conduct.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Participation in the <strong className="text-foreground">Softaculor Partner Program</strong> is
              subject to the following commission, verification, and payout terms:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Client Consent &amp; Authentic Leads:</strong> Partners must
                have explicit client consent before submitting client contact details and project briefs. Duplicate,
                spam, or fraudulent submissions will be declined and may result in account restriction or suspension.
              </li>
              <li>
                <strong className="text-foreground">Commission Lifecycle:</strong> Commissions are calculated based
                on the applicable global, service-specific, or partner-custom rate configured by Softaculor.
                Submitting or approving a project does not automatically make commission withdrawable. Commissions
                follow the lifecycle: <em>Project Submitted → Project Approved → Project Completed → Commission
                Approved → Available for Withdrawal → Withdrawal Requested → Paid</em>.
              </li>
              <li>
                <strong className="text-foreground">Withdrawals &amp; Minimum Threshold:</strong> Partners may
                request withdrawals from their Available Balance once they meet the configured minimum withdrawal
                amount using enabled payout methods. Requested funds are reserved during review and released back
                if a request is rejected. Payouts are only finalized when marked Paid by an authorized Softaculor
                Finance Administrator with a verified payment reference.
              </li>
              <li>
                <strong className="text-foreground">Account Status &amp; Enforcement:</strong> Softaculor reserves
                the right to restrict or suspend partner accounts for policy violations, unauthorized claims, or
                breaches of confidentiality.
              </li>
            </ul>
          </div>
        ),
      },
    ],
    []
  );

  // Filter sections by search query if any
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;
    const q = searchQuery.toLowerCase();
    return sections.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.number.toLowerCase().includes(q)
    );
  }, [searchQuery, sections]);

  // Scroll spy to update active TOC section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const handleCopySectionLink = (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Hero Section */}
      <PageHero
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        intro="The transparent legal framework governing custom software development, web engineering, SEO, graphic design, and Meta Ads managed by Softaculor."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-navy-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white backdrop-blur-sm">
            <Clock className="size-3.5 text-primary" /> Last Updated: October 2026
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white backdrop-blur-sm">
            <ShieldCheck className="size-3.5 text-emerald-400" /> Version 2.4 (Enterprise Software Standard)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white backdrop-blur-sm">
            <MapPin className="size-3.5 text-primary" /> Jurisdiction: Lahore, Pakistan
          </span>
        </div>
      </PageHero>

      {/* Main Content Area */}
      <div className="container-x py-16 md:py-24">
        {/* Key Highlights / At-a-glance Summary Cards */}
        <div className="mb-14">
          <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="eyebrow">Executive Summary</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl text-foreground">
                Key Highlights at a Glance
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Essential contractual principles distilled for founders, CTOs, and project directors.
              </p>
            </div>
            <button
              onClick={handlePrint}
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground shadow-sm hover:border-primary hover:text-primary transition-all self-start md:self-auto cursor-pointer"
            >
              <Printer className="size-4" /> Print / Save PDF
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                <Code2 className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Full Bespoke Ownership</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Upon 100% final cleared payment, full ownership and rights to custom bespoke software code and
                tailored graphics transfer to you.
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-3">
                <ShieldCheck className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">30-Day Defect Warranty</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Complimentary 30-day post-launch bug warranty covering any defect or functional discrepancy
                against the approved SOW.
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 mb-3">
                <CreditCard className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Transparent Milestone Billing</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Predictable, milestone-gated payment releases. Direct ad spend paid directly to platforms without
                agency markups.
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-3">
                <Lock className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Mutual Confidentiality</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Enterprise-grade non-disclosure protection safeguarding your ideas, data, proprietary schemas,
                and business strategy for 3 years.
              </p>
            </div>
          </div>
        </div>

        {/* Search & Navigation Bar */}
        <div className="mb-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 rounded-2xl border bg-surface p-3.5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search terms, e.g. 'code ownership', 'warranty', 'ad spend', 'UAT'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-border bg-card pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-xs font-semibold text-primary hover:underline px-2 self-center cursor-pointer"
            >
              Clear Filter ({filteredSections.length} found)
            </button>
          )}
        </div>

        {/* Two Column Layout: Sticky TOC + Clauses Content */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-6">
            <div className="rounded-3xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between pb-4 border-b">
                <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <FileText className="size-4 text-primary" /> Table of Contents
                </h3>
                <span className="text-xs font-semibold text-muted-foreground">
                  {sections.length} Clauses
                </span>
              </div>

              <nav className="mt-4 max-h-[calc(100vh-260px)] overflow-y-auto pr-1 space-y-1 text-xs scrollbar-thin">
                {sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={cn(
                        "group flex items-center justify-between rounded-xl px-3 py-2 font-medium transition-all",
                        isActive
                          ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span
                          className={cn(
                            "font-mono text-[10px] opacity-75",
                            isActive ? "text-primary-foreground" : "text-muted-foreground"
                          )}
                        >
                          {section.number}
                        </span>
                        <span className="truncate">{section.title}</span>
                      </div>
                      <ChevronRight
                        className={cn(
                          "size-3.5 shrink-0 transition-transform",
                          isActive ? "text-primary-foreground translate-x-0.5" : "opacity-0 group-hover:opacity-100"
                        )}
                      />
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Quick Contact Card */}
            <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6">
              <h4 className="font-bold text-foreground text-sm flex items-center gap-2 mb-2">
                <ShieldCheck className="size-4 text-primary" /> Need a Custom SOW?
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Have specific enterprise compliance requirements, custom MSA terms, or proprietary IP
                covenants? Our legal team can review tailored agreements.
              </p>
              <div className="space-y-2 text-xs">
                <a
                  href={`mailto:${contactInfo.email}?subject=Contract%20Terms%20Inquiry`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 font-bold text-primary-foreground shadow-sm transition-all hover:opacity-95"
                >
                  <Mail className="size-3.5" /> Email Legal Desk
                </a>
                <a
                  href={contactInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 font-semibold text-foreground hover:border-primary hover:text-primary transition-all"
                >
                  Quick WhatsApp Chat <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>
          </aside>

          {/* Right Column: Detailed Clauses */}
          <div className="lg:col-span-8 space-y-8">
            {filteredSections.length === 0 ? (
              <div className="rounded-3xl border border-dashed p-12 text-center text-muted-foreground">
                <AlertCircle className="mx-auto size-10 text-muted-foreground mb-3 opacity-60" />
                <h3 className="font-bold text-foreground text-base">No matching terms found</h3>
                <p className="text-sm mt-1">Try searching for keywords like "payment", "code", "warranty", or "scope".</p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              filteredSections.map((section) => {
                const IconComponent = section.icon;
                const isCopied = copiedId === section.id;

                return (
                  <article
                    key={section.id}
                    id={section.id}
                    className="reveal-edge scroll-mt-28 rounded-3xl border bg-card p-6 md:p-8 shadow-card transition-all hover:shadow-glow/10"
                  >
                    <header className="mb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b pb-5">
                      <div className="flex items-start gap-3.5">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <IconComponent className="size-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-bold text-primary">
                              Section {section.number}
                            </span>
                            {section.badge && (
                              <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground border">
                                {section.badge}
                              </span>
                            )}
                          </div>
                          <h2 className="mt-1 text-xl font-extrabold text-foreground md:text-2xl">
                            {section.title}
                          </h2>
                          <p className="mt-1 text-xs text-muted-foreground">{section.summary}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleCopySectionLink(section.id)}
                        type="button"
                        title="Copy direct link to this section"
                        className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground hover:border-primary hover:text-primary transition-all cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="size-3 text-emerald-500" /> Link Copied
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" /> Copy Link
                          </>
                        )}
                      </button>
                    </header>

                    <div className="prose prose-slate max-w-none text-sm">{section.content}</div>
                  </article>
                );
              })
            )}

            {/* Bottom Support Banner */}
            <div className="rounded-3xl border border-primary/20 bg-navy-gradient p-8 text-center text-navy-foreground md:p-10 relative overflow-hidden">
              <div className="grid-lines absolute inset-0" />
              <div className="relative">
                <span className="eyebrow text-primary">Ready to get started?</span>
                <h3 className="mt-2 text-2xl font-extrabold md:text-3xl text-white">
                  Have questions regarding your project scope?
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm text-navy-muted">
                  We prepare tailored, itemized Statements of Work before starting any code or design work.
                  Reach out to discuss your requirements with our engineering team.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                  <ButtonLink to="/contact">
                    Request a Proposal <ArrowRight className="size-4" />
                  </ButtonLink>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="reveal-edge-sm inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
                  >
                    <Mail className="size-4" /> {contactInfo.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
