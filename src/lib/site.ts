import { Code2, Search, Palette, Megaphone, type LucideIcon } from "lucide-react";

export const announcement = ""; // Set text to show the announcement bar; leave empty to hide.

export const contactInfo = {
  phone: "03019736269",
  phoneInternational: "+923019736269",
  phoneDisplay: "0301 9736269",
  email: "softaculor@gmail.com",
  location: "Lahore, Pakistan",
  whatsappLink: "https://wa.me/923019736269",
};

export const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/softaculor",
    label: "Follow Softaculor on LinkedIn",
    platform: "linkedin",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/softaculor",
    label: "Follow Softaculor on Facebook",
    platform: "facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/softaculor",
    label: "Follow Softaculor on Instagram",
    platform: "instagram",
  },
  {
    name: "GitHub",
    href: "https://github.com/softaculor",
    label: "Explore Softaculor on GitHub",
    platform: "github",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/softaculor",
    label: "Follow Softaculor on X",
    platform: "twitter",
  },
];

export type Service = {
  slug: "web-development" | "seo" | "graphic-design" | "meta-ads";
  name: string;
  short: string;
  icon: LucideIcon;
  title: string;
  /** Title and description for search results. */
  seoTitle: string;
  seoDescription: string;
  intro: string;
  summary: string;
  deliverables: string[];
  benefits: { title: string; text: string }[];
  process: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    short: "Websites designed for usability, performance, and conversions.",
    icon: Code2,
    title: "Websites built to perform and convert",
    seoTitle: "Web Development Company in Lahore | Softaculor",
    seoDescription:
      "Web development in Lahore, Pakistan: business websites, landing pages, online stores and redesigns that load fast and work on every device.",
    intro:
      "From business websites to online stores, we design and develop fast, responsive sites that make your brand easy to trust and easy to contact.",
    summary: "Custom websites, landing pages, e-commerce and redesigns.",
    deliverables: ["Business & corporate websites", "Landing pages", "E-commerce stores", "Website redesigns", "Speed & Core Web Vitals work", "Ongoing maintenance"],
    benefits: [
      { title: "Responsive by default", text: "Every layout is designed for phones, tablets and desktops from day one." },
      { title: "Performance-aware", text: "Lean code, optimized images and clean structure for fast loading." },
      { title: "SEO-ready foundations", text: "Semantic markup, metadata and crawlable structure built in." },
    ],
    process: ["Discovery & sitemap", "Wireframes & design", "Development", "Testing & launch"],
    faqs: [
      { q: "Can you redesign my existing website?", a: "Yes. We review your current site, keep what works, and rebuild what holds it back." },
      { q: "Will my website work on mobile?", a: "Yes. Every site we build is fully responsive and tested across devices." },
    ],
  },
  {
    slug: "seo",
    name: "SEO",
    short: "Technical optimization, search-intent research and content strategy.",
    icon: Search,
    title: "Search visibility built on solid foundations",
    seoTitle: "SEO Services in Lahore, Pakistan | Softaculor",
    seoDescription:
      "SEO services in Lahore: technical audits, keyword research, on-page optimization, local SEO setup and clear monthly reports for growing businesses.",
    intro:
      "We improve how search engines crawl, understand and rank your website through technical fixes, keyword research and useful content.",
    summary: "Technical SEO, on-page optimization, keyword and content strategy.",
    deliverables: ["Technical SEO audit", "Keyword & search-intent research", "On-page optimization", "Local SEO setup", "Content strategy", "Monthly reporting"],
    benefits: [
      { title: "Technical clarity", text: "Fix crawl, indexing, speed and structure issues that limit visibility." },
      { title: "Intent-led content", text: "Target the searches your customers actually make." },
      { title: "Transparent reporting", text: "Clear reports on rankings, traffic and next priorities." },
    ],
    process: ["Audit", "Keyword research", "Optimization", "Content & reporting"],
    faqs: [
      { q: "Do you guarantee first-page rankings?", a: "No honest agency can. We focus on proven practices that improve visibility over time." },
      { q: "How long does SEO take?", a: "Most sites see meaningful movement within a few months, depending on competition and starting point." },
    ],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    short: "Visual identity, marketing creatives and brand-consistent design.",
    icon: Palette,
    title: "Design that makes your brand memorable",
    seoTitle: "Graphic & Logo Design Services in Lahore | Softaculor",
    seoDescription:
      "Graphic design in Lahore, Pakistan: logos, brand identity, social media creatives, brochures and print, delivered as ready-to-use files.",
    intro:
      "Logos, brand identities, social media creatives and marketing materials designed with purpose and consistency.",
    summary: "Logos, brand identity, social creatives and print.",
    deliverables: ["Logo design", "Brand identity & guidelines", "Social media creatives", "Ad creatives", "Brochures & print", "Presentation design"],
    benefits: [
      { title: "Consistency", text: "A cohesive look across every touchpoint builds recognition." },
      { title: "Purposeful creative", text: "Design that communicates clearly, not just decorates." },
      { title: "Ready-to-use files", text: "Organized, production-ready assets for web and print." },
    ],
    process: ["Brief & research", "Concepts", "Refinement", "Final delivery"],
    faqs: [
      { q: "How many logo concepts do I get?", a: "Concept count is agreed in the proposal so expectations are clear from the start." },
      { q: "Do I own the final files?", a: "Yes. On final payment, you receive the agreed final files for your brand." },
    ],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    short: "Facebook and Instagram campaigns aimed at the right audiences.",
    icon: Megaphone,
    title: "Facebook & Instagram ads with a clear objective",
    seoTitle: "Facebook & Instagram Ads Agency in Lahore | Softaculor",
    seoDescription:
      "Meta ads management in Lahore: campaign strategy, audience research, tracking setup, ad creative and reporting for Facebook and Instagram.",
    intro:
      "We plan, launch and optimize Meta campaigns around your business goals, from awareness to leads and sales.",
    summary: "Campaign strategy, setup, creatives and optimization.",
    deliverables: ["Campaign strategy", "Audience research", "Pixel & event setup", "Ad creative & copy", "A/B testing", "Performance reporting"],
    benefits: [
      { title: "Objective-first", text: "Campaigns structured around leads, sales or awareness — not vanity metrics." },
      { title: "Continuous testing", text: "Creatives and audiences are tested and refined over time." },
      { title: "Measurable", text: "Proper tracking so you can see what your budget is doing." },
    ],
    process: ["Goals & audience", "Setup & tracking", "Launch", "Optimize & report"],
    faqs: [
      { q: "Is ad spend included in your fee?", a: "No. Ad spend is paid directly to Meta; our fee covers management." },
      { q: "What budget do I need?", a: "It depends on goals and market. We'll recommend a realistic starting budget." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const faqs = [
  { q: "Where is Softaculor based?", a: "We are based in Lahore, Pakistan, and work with clients in Lahore, across Pakistan and worldwide. You can call or WhatsApp us Monday to Saturday, 9am to 8pm." },
  { q: "What services does Softaculor provide?", a: "We focus on four areas: web development, SEO, graphic design & branding, and Meta (Facebook & Instagram) ads management." },
  { q: "How does the website development process work?", a: "We follow four steps — discover, strategize, create and improve — with clear check-ins at every stage." },
  { q: "Can you redesign an existing website?", a: "Yes. We audit your current site and rebuild it with better design, speed and structure." },
  { q: "What is included in SEO services?", a: "Technical audits, keyword research, on-page optimization, content strategy and regular reporting." },
  { q: "How does Facebook and Instagram advertising work?", a: "We define your goal and audience, set up tracking, launch campaigns and optimize them based on results." },
  { q: "Can I request a custom quote?", a: "Absolutely. Tell us about your project through the contact page and we'll prepare a tailored proposal." },
];
