import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  ShieldCheck,
  Lock,
  Eye,
  FileText,
  Server,
  Database,
  Globe,
  Share2,
  Trash2,
  UserCheck,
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
  Key,
  Layers,
  Sparkles,
} from "lucide-react";
import { PageHero, ButtonLink } from "@/components/site/Layout";
import { contactInfo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Softaculor Software & Digital Agency" },
      {
        name: "description",
        content:
          "Official Privacy Policy of Softaculor. Learn how we handle project data, client credentials, telemetry, cookies, and privacy rights across our software engineering and digital services.",
      },
      { property: "og:title", content: "Privacy Policy — Softaculor" },
      {
        property: "og:description",
        content:
          "Enterprise data privacy, client code confidentiality, GDPR/international standards compliance, and transparent data practices by Softaculor.",
      },
      { property: "og:url", content: "/privacy-policy" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: PrivacyPolicyPage,
});

interface SectionItem {
  id: string;
  number: string;
  title: string;
  badge?: string;
  icon: typeof ShieldCheck;
  summary: string;
  content: React.ReactNode;
}

function PrivacyPolicyPage() {
  const [activeId, setActiveId] = useState<string>("section-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const sections: SectionItem[] = useMemo(
    () => [
      {
        id: "section-1",
        number: "01",
        title: "Introduction & Scope of Policy",
        badge: "Data Governance",
        icon: ShieldCheck,
        summary:
          "Who we are, our commitment to digital privacy, and how this policy applies across all Softaculor websites, services, and software projects.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              At <strong className="text-foreground">Softaculor</strong> (“Company”, “we”, “our”, or “us”),
              operating as a dedicated software house and digital agency located in Lahore, Pakistan, we
              recognize the vital importance of data privacy, confidentiality, and technical information
              security.
            </p>
            <p>
              This Privacy Policy details how we collect, process, store, and safeguard your personal
              information and business data when you visit our website (
              <span className="font-mono text-xs text-foreground">softaculor.com</span>), engage our software
              development, web engineering, SEO, graphic design, and Meta Ads services, or submit inquiries
              and project briefs.
            </p>
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4.5 text-sm text-foreground">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-primary mt-0.5" />
                <div>
                  <strong className="font-semibold text-primary">Data Roles (Controller & Processor):</strong> For
                  visitors to our website and direct project inquiries, Softaculor acts as the{" "}
                  <strong>Data Controller</strong>. When developing custom web applications, configuring
                  staging databases, or hosting systems for our clients, Softaculor acts as a{" "}
                  <strong>Data Processor / Service Provider</strong> operating strictly under the instructions of
                  our client.
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-2",
        number: "02",
        title: "Information We Collect",
        badge: "Data Categorization",
        icon: Eye,
        summary:
          "Clear breakdown of information provided voluntarily, automatically captured telemetry, and project assets.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We collect only the minimum necessary data required to deliver high-performance software and
              professional agency services:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <UserCheck className="size-4 text-primary" /> Voluntarily Submitted Data
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Names, corporate email addresses, phone numbers, company names, budget indications, project
                  roadmaps, and technical specifications submitted via our contact forms, email inquiries, or
                  WhatsApp conversations.
                </p>
              </div>

              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Key className="size-4 text-primary" /> Client Project Credentials
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Domain registrar logins, DNS panel access, cloud hosting tokens (AWS, Vercel, VPS), staging
                  credentials, and third-party API keys provided solely for development and deployment.
                </p>
              </div>

              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Server className="size-4 text-primary" /> Technical & Telemetry Data
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  IP addresses, browser signatures, operating system details, device type, referring URL, time
                  stamps, and navigation patterns on our site used to detect DDoS attacks and optimize site
                  speed.
                </p>
              </div>

              <div className="rounded-xl border bg-card p-4">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Layers className="size-4 text-primary" /> Commercial & Billing Records
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Itemized invoices, signed Statements of Work (SOWs), payment confirmations, and transaction
                  reference IDs (we never store raw credit card or banking details directly on our servers).
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-3",
        number: "03",
        title: "Legal Bases for Data Processing",
        badge: "GDPR Alignment",
        icon: FileText,
        summary:
          "Lawful grounds including contractual necessity, legitimate business interests, legal compliance, and explicit consent.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Under global data protection standards (including the General Data Protection Regulation - GDPR),
              we only process personal and corporate information where a legitimate legal basis exists:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Contractual Performance:</strong> Processing required to
                draft estimates, execute Statements of Work, build code, deploy websites, and fulfill our
                service agreements.
              </li>
              <li>
                <strong className="text-foreground">Legitimate Interests:</strong> Operating and securing our
                digital infrastructure, maintaining code repositories, preventing fraudulent activities, and
                providing reliable technical customer support.
              </li>
              <li>
                <strong className="text-foreground">Legal Obligations:</strong> Compliance with statutory
                accounting regulations, corporate tax filings, and lawful governmental directives in Pakistan.
              </li>
              <li>
                <strong className="text-foreground">Explicit Consent:</strong> Where you have opted in to
                marketing communications, newsletter updates, or specific non-essential tracking cookies.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-4",
        number: "04",
        title: "How We Utilize Your Information",
        badge: "Purpose Limitation",
        icon: Sparkles,
        summary:
          "Software engineering execution, custom architectural roadmaps, communications, and system performance monitoring.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>We use the collected information strictly for defined business and technical purposes:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Delivering Tailored Software:</strong> Designing UI/UX
                prototypes, developing bespoke web applications, integrating APIs, optimizing databases, and
                deploying production software.
              </li>
              <li>
                <strong className="text-foreground">Proposals & Client Onboarding:</strong> Reviewing project
                briefs, estimating engineering timelines, preparing itemized proposals, and drafting SOWs.
              </li>
              <li>
                <strong className="text-foreground">Search Engine Optimization & Paid Ads:</strong> Auditing
                website architecture, configuring Meta Pixel and Google Analytics tracking, and managing ad
                campaign strategies.
              </li>
              <li>
                <strong className="text-foreground">Service Communications:</strong> Providing milestone
                sprint updates, User Acceptance Testing (UAT) notifications, invoice reminders, and critical
                security alerts.
              </li>
              <li>
                <strong className="text-foreground">Infrastructure Security:</strong> Monitoring server health,
                preventing malicious brute-force attempts, and auditing developer access logs.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-5",
        number: "05",
        title: "Client Code, Staging Databases & Development Data",
        badge: "Software House Standard",
        icon: Database,
        summary:
          "Rigorous sanitization protocols: mock data for testing, secured staging environments, and zero cross-client data contamination.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              As a dedicated software house, we enforce specialized data hygiene measures during project
              development sprints:
            </p>
            <div className="space-y-3">
              <div className="rounded-2xl border bg-card p-4.5">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-500" /> Synthetic & Mock Data Protocol
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Our engineering team adheres to a strict policy of utilizing synthetic, anonymized, or mock
                  datasets in staging and local testing environments. We never copy raw, sensitive client
                  customer databases (e.g. user passwords, personal records, credit histories) to developer
                  local workstations.
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-4.5">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Key className="size-4 text-primary" /> Secrets & Environment Variable Security
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  All production secrets, payment gateway private keys, and cloud API tokens are managed via
                  isolated environment variables and encrypted secret managers. API keys and passwords are
                  never hardcoded or committed into public version control repositories.
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-4.5">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Lock className="size-4 text-indigo-500" /> Strict Client Data Isolation
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Every client project is housed in dedicated, isolated git repositories and virtual container
                  environments. Softaculor never mixes or cross-contaminates code, databases, or assets between
                  different clients.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-6",
        number: "06",
        title: "Digital Marketing, Pixels & Tracking Technologies",
        badge: "Meta & Analytics",
        icon: Share2,
        summary:
          "Clear boundary between Softaculor’s own website tracking and the tracking tools configured on client sites on behalf of clients.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Because Softaculor provides specialized Meta (Facebook & Instagram) Advertising and SEO
              services, we clarify tracking boundaries:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Softaculor's Website Tracking:</strong> On our own website,
                we utilize privacy-focused, aggregated analytics to gauge page performance, visitor
                geographies, and inquiry funnels. We do not sell your personal data or profiling information to
                data brokers.
              </li>
              <li>
                <strong className="text-foreground">Tracking on Client Sites (As a Service):</strong> When
                commissioned to configure Meta Pixels, Conversions API (CAPI), or Google Tag Manager on a
                Client’s digital properties, Softaculor acts purely as a technical implementer. The Client
                remains the legal Data Controller responsible for posting their own privacy policies and
                obtaining cookie consent from their end users.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-7",
        number: "07",
        title: "Cookies & Browser Storage",
        badge: "Transparency",
        icon: Eye,
        summary:
          "Essential session cookies, performance optimization, and how to manage or disable cookies in your web browser.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Cookies are compact text files stored on your device that allow websites to function properly and
              remember user preferences:
            </p>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-xl border bg-card p-4">
                <div className="font-bold text-foreground mb-1">Strictly Necessary Cookies</div>
                <div className="text-muted-foreground">
                  Essential for website security, routing navigation, CDN caching, and form submission anti-spam
                  verification. Cannot be switched off.
                </div>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <div className="font-bold text-foreground mb-1">Performance & Telemetry</div>
                <div className="text-muted-foreground">
                  Aggregated, non-personally identifiable metrics on page speed, Core Web Vitals, and browser
                  compatibility to ensure smooth performance.
                </div>
              </div>
            </div>
            <p className="text-xs">
              You can instruct your browser to refuse all cookies or notify you when a cookie is being sent.
              Please note that disabling certain essential cookies may affect the visual display or
              functionality of parts of the site.
            </p>
          </div>
        ),
      },
      {
        id: "section-8",
        number: "08",
        title: "Sub-processors & Third-Party Service Providers",
        badge: "Infrastructure Partners",
        icon: Server,
        summary:
          "Trusted cloud infrastructure, version control, and messaging services utilized to execute our operations.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Softaculor does not sell, rent, or monetize your information. We disclose data solely to
              vetted, high-security third-party service providers (sub-processors) under binding data
              protection terms:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Cloud Infrastructure & CDN:</strong> AWS, DigitalOcean,
                Vercel, and Cloudflare for secure web hosting, DDOS mitigation, and global asset delivery.
              </li>
              <li>
                <strong className="text-foreground">Code Versioning & CI/CD:</strong> GitHub and GitLab for
                private, encrypted source code repositories and automated deployment pipelines.
              </li>
              <li>
                <strong className="text-foreground">Business Communications:</strong> Google Workspace
                (Gmail, Drive) and WhatsApp Business for direct client correspondence.
              </li>
              <li>
                <strong className="text-foreground">Advertising Platforms:</strong> Meta Platforms, Inc.
                (Facebook & Instagram) when executing client-directed paid marketing campaigns.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-9",
        number: "09",
        title: "International Data Transfers",
        badge: "Cross-Border Safety",
        icon: Globe,
        summary:
          "Global cloud routing secured by standard contractual clauses, encrypted transit, and rigorous data residency safeguards.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Because Softaculor operates with international clients across the Middle East, Europe, North
              America, and Asia, information may be transferred to and processed in cloud data centers located
              outside your home country.
            </p>
            <p>
              Whenever cross-border transfers occur, we ensure that adequate safeguards are enforced, such as
              utilizing cloud service providers adhering to Standard Contractual Clauses (SCCs), SOC 2 Type II
              certifications, and mandatory Transport Layer Security (TLS 1.3) data encryption in transit.
            </p>
          </div>
        ),
      },
      {
        id: "section-10",
        number: "10",
        title: "Data Security & Technical Safeguards",
        badge: "Enterprise Security",
        icon: Lock,
        summary:
          "End-to-end TLS encryption, Multi-Factor Authentication (MFA), role-based access controls, and periodic code audits.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We implement industry-grade technical and organizational safeguards designed to protect personal
              information and intellectual property against unauthorized access, loss, or alteration:
            </p>
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-xl border bg-card p-3.5">
                <div className="font-bold text-primary mb-1">Encrypted In Transit</div>
                <div className="text-muted-foreground">
                  Strict HTTPS enforced across all web properties with modern TLS certificates and HSTS
                  headers.
                </div>
              </div>
              <div className="rounded-xl border bg-card p-3.5">
                <div className="font-bold text-primary mb-1">MFA & Access Control</div>
                <div className="text-muted-foreground">
                  Mandatory multi-factor authentication (MFA) and least-privilege role-based access for all
                  engineer accounts.
                </div>
              </div>
              <div className="rounded-xl border bg-card p-3.5">
                <div className="font-bold text-primary mb-1">Audit & Hygiene</div>
                <div className="text-muted-foreground">
                  Automated dependency vulnerability audits (npm audit, Snyk) and secure off-boarding protocols.
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-11",
        number: "11",
        title: "Data Retention & Disposal Policies",
        badge: "Data Minimization",
        icon: Trash2,
        summary:
          "Clear retention windows: inquiry records retained for business continuity, and temporary staging credentials purged within 30-90 days.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>We preserve data only for as long as necessary to fulfill the purposes outlined in this policy:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Project Inquiries:</strong> Contact messages and
                consultation inquiries are retained for up to 24 months to assist with future project
                engagements, after which they are securely purged.
              </li>
              <li>
                <strong className="text-foreground">Staging Credentials & Test Data:</strong> Server passwords,
                temporary SSH keys, and staging database dumps are deleted within thirty (30) to ninety (90)
                days of official production launch.
              </li>
              <li>
                <strong className="text-foreground">Financial & Invoicing Records:</strong> Contracts, SOWs,
                and invoices are retained for up to 6 years to satisfy statutory tax, audit, and accounting
                regulations.
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "section-12",
        number: "12",
        title: "Your Data Subject Rights",
        badge: "Global Rights",
        icon: UserCheck,
        summary:
          "Your rights to access, rectify, delete, restrict processing, or port your personal data without fee or penalty.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Regardless of your geographic location, Softaculor respects your rights over your personal
              information:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>
                <strong className="text-foreground">Right of Access:</strong> Request a copy of the personal
                records we hold regarding you or your organization.
              </li>
              <li>
                <strong className="text-foreground">Right to Rectification:</strong> Request correction of
                inaccurate, incomplete, or outdated information.
              </li>
              <li>
                <strong className="text-foreground">Right to Erasure ("Right to Be Forgotten"):</strong> Request
                deletion of your personal data where retention is no longer legally necessary.
              </li>
              <li>
                <strong className="text-foreground">Right to Restrict or Object:</strong> Object to processing
                for direct marketing or request restrictions on data handling.
              </li>
              <li>
                <strong className="text-foreground">Right to Data Portability:</strong> Request transmission of
                your data in a structured, commonly used machine-readable format.
              </li>
            </ul>
            <p className="text-xs text-muted-foreground pt-1">
              To exercise any of these rights, please submit a written request to{" "}
              <a href={`mailto:${contactInfo.email}`} className="text-primary font-semibold hover:underline">
                {contactInfo.email}
              </a>
              . We respond to all verified requests within thirty (30) business days without fee.
            </p>
          </div>
        ),
      },
      {
        id: "section-13",
        number: "13",
        title: "Children's Privacy Protection",
        badge: "COPPA & Minor Safety",
        icon: AlertCircle,
        summary:
          "Softaculor delivers B2B commercial software and digital agency services; we never knowingly collect data from individuals under 18.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Softaculor operates as a professional business-to-business (B2B) digital agency. Our website,
              software tools, and services are exclusively intended for commercial enterprises, founders, and
              individuals aged 18 and older.
            </p>
            <p>
              We do not knowingly collect, solicit, or maintain personal information from children or minors
              under the age of 18. If you believe that a minor has provided us with personal information, please
              contact us immediately at{" "}
              <a href={`mailto:${contactInfo.email}`} className="text-primary font-semibold hover:underline">
                {contactInfo.email}
              </a>
              , and we will expeditiously remove such data from our records.
            </p>
          </div>
        ),
      },
      {
        id: "section-14",
        number: "14",
        title: "Revisions to This Privacy Policy",
        badge: "Policy Evolution",
        icon: Clock,
        summary:
          "How updates and procedural revisions are communicated to visitors and clients with clear timestamping.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We may periodically update this Privacy Policy to reflect advancements in our technology stack,
              new regulatory statutes, or evolving software development methodologies.
            </p>
            <p>
              When amendments are published, we will revise the “Last Updated” date at the top of this document.
              For substantial material modifications affecting active clients, we will provide direct notice via
              email or our client portal. We encourage you to review this page periodically to remain informed
              about our protective measures.
            </p>
          </div>
        ),
      },
      {
        id: "section-15",
        number: "15",
        title: "Privacy Inquiries & Data Protection Contact",
        badge: "Direct Contact",
        icon: Mail,
        summary:
          "Official contact channels for privacy notices, data subject requests, and security disclosures.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or our software
              data handling practices, our data protection and operations desk is readily available to assist
              you:
            </p>

            <div className="mt-4 rounded-2xl border border-primary/20 bg-card p-6 shadow-card">
              <h4 className="font-bold text-foreground text-base mb-3 flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" /> Data Protection Officer & Privacy Desk
              </h4>
              <p className="text-xs text-muted-foreground mb-4">
                Softaculor Software House & Digital Agency — Lahore, Pakistan
              </p>
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                <div className="flex items-center gap-3 rounded-xl border bg-surface p-3">
                  <Mail className="size-4 text-primary shrink-0" />
                  <div>
                    <div className="text-muted-foreground">Privacy Email</div>
                    <a
                      href={`mailto:${contactInfo.email}?subject=Privacy%20Inquiry`}
                      className="font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border bg-surface p-3">
                  <Phone className="size-4 text-primary shrink-0" />
                  <div>
                    <div className="text-muted-foreground">Direct Desk / WhatsApp</div>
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
                    <div className="text-muted-foreground">Physical Office</div>
                    <span className="font-semibold text-foreground">{contactInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "section-16",
        number: "16",
        title: "Partner Program, Commission & Withdrawal Data Privacy",
        badge: "Partner Portal",
        icon: Key,
        summary:
          "How we collect, process, store, and protect partner account details, referred client project briefs, commission ledgers, and payout records.",
        content: (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              When you register for and use the <strong className="text-foreground">Softaculor Partner Portal</strong>,
              we process additional categories of information strictly necessary to operate our partner referral,
              project tracking, and commission payout program:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Information We Collect:</strong> Full name, email address,
                phone / WhatsApp number, country, city, optional physical address, referral code, profile picture,
                and acceptance timestamps for our Privacy Policy and Terms &amp; Conditions.
              </li>
              <li>
                <strong className="text-foreground">How Project Information Is Processed:</strong> When you submit
                a client project, we collect client contact details (name, email, phone/WhatsApp, country), project
                requirements, estimated value, and uploaded attachments. You confirm that you have obtained client
                consent before sharing their details with Softaculor.
              </li>
              <li>
                <strong className="text-foreground">Commission &amp; Payment Storage:</strong> Commission
                calculations, wallet ledger entries, withdrawal requests, bank/IBAN or PayPal payout details, and
                admin-verified payment references are stored in encrypted PostgreSQL databases protected by
                Row-Level Security (RLS) so each partner can only access their own records.
              </li>
              <li>
                <strong className="text-foreground">Data Protection &amp; Access Controls:</strong> Authentication is
                handled via hashed credentials and secure JWT sessions. Role-based access control ensures internal
                admin notes and other partners&apos; records are never accessible to unauthorized users.
              </li>
              <li>
                <strong className="text-foreground">Data Retention &amp; Deletion:</strong> Active partner accounts
                and financial audit records are retained as required for accounting and tax compliance. You may
                request profile updates, data export, or account deletion (subject to statutory financial retention)
                by emailing <a href={`mailto:${contactInfo.email}`} className="text-primary underline">{contactInfo.email}</a>.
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
        eyebrow="Trust & Security"
        title="Privacy Policy"
        intro="How Softaculor protects client project confidentiality, technical credentials, database staging environments, and digital privacy."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-navy-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white backdrop-blur-sm">
            <Clock className="size-3.5 text-primary" /> Last Updated: October 2026
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white backdrop-blur-sm">
            <ShieldCheck className="size-3.5 text-emerald-400" /> GDPR & Global Privacy Compliant
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white backdrop-blur-sm">
            <MapPin className="size-3.5 text-primary" /> Softaculor — Lahore, Pakistan
          </span>
        </div>
      </PageHero>

      {/* Main Content Area */}
      <div className="container-x py-16 md:py-24">
        {/* Key Highlights / Summary Cards */}
        <div className="mb-14">
          <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="eyebrow">Privacy Highlights</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl text-foreground">
                Our Core Privacy Commitments
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Designed to safeguard high-growth companies, sensitive codebases, and user data.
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
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-3">
                <ShieldCheck className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Zero Data Selling</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                We never monetize, rent, or sell your personal details, client rosters, or inquiry information
                to third-party advertisers.
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                <Database className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Staging Data Sanitization</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                We use synthetic mock data during development and rigorously purge test credentials and staging
                dumps within 30-90 days of launch.
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 mb-3">
                <Lock className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">TLS 1.3 & MFA Protected</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                All communications and source code repositories are defended with mandatory multi-factor
                authentication and end-to-end encryption.
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-3">
                <UserCheck className="size-5" />
              </div>
              <h3 className="font-bold text-foreground text-sm">Full Subject Rights</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Full access, rectification, deletion, and data portability rights honorably fulfilled within 30
                business days free of charge.
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 rounded-2xl border bg-surface p-3.5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search policy terms, e.g. 'cookies', 'credentials', 'deletion', 'GDPR'..."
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

        {/* Two Column Layout: Sticky TOC + Policy Clauses */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-6">
            <div className="rounded-3xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between pb-4 border-b">
                <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" /> Policy Navigation
                </h3>
                <span className="text-xs font-semibold text-muted-foreground">
                  {sections.length} Sections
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
                <Lock className="size-4 text-primary" /> Questions About Your Data?
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Need a signed Data Processing Agreement (DPA) or security compliance verification for your
                enterprise project?
              </p>
              <div className="space-y-2 text-xs">
                <a
                  href={`mailto:${contactInfo.email}?subject=Privacy%20%26%20DPA%20Request`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 font-bold text-primary-foreground shadow-sm transition-all hover:opacity-95"
                >
                  <Mail className="size-3.5" /> Contact Privacy Desk
                </a>
                <a
                  href={contactInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 font-semibold text-foreground hover:border-primary hover:text-primary transition-all"
                >
                  Quick WhatsApp Support <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>
          </aside>

          {/* Right Column: Policy Clauses */}
          <div className="lg:col-span-8 space-y-8">
            {filteredSections.length === 0 ? (
              <div className="rounded-3xl border border-dashed p-12 text-center text-muted-foreground">
                <AlertCircle className="mx-auto size-10 text-muted-foreground mb-3 opacity-60" />
                <h3 className="font-bold text-foreground text-base">No matching privacy sections found</h3>
                <p className="text-sm mt-1">Try searching for keywords like "cookies", "credentials", "database", or "rights".</p>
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

            {/* Bottom Contact & Reassurance Banner */}
            <div className="rounded-3xl border border-primary/20 bg-navy-gradient p-8 text-center text-navy-foreground md:p-10 relative overflow-hidden">
              <div className="grid-lines absolute inset-0" />
              <div className="relative">
                <span className="eyebrow text-primary">Data Protection First</span>
                <h3 className="mt-2 text-2xl font-extrabold md:text-3xl text-white">
                  Ready to build secure, privacy-compliant software?
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm text-navy-muted">
                  We sign Non-Disclosure Agreements (NDAs) and Data Processing Agreements (DPAs) before
                  onboarding sensitive enterprise engineering projects.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                  <ButtonLink to="/contact">
                    Discuss Your Project <ArrowRight className="size-4" />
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
