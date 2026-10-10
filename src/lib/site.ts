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

export type Service = {
  slug: "web-development" | "seo" | "graphic-design" | "meta-ads";
  name: string;
  short: string;
  icon: LucideIcon;
  title: string;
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
  { q: "What services does Softaculor provide?", a: "We focus on four areas: web development, SEO, graphic design & branding, and Meta (Facebook & Instagram) ads management." },
  { q: "How does the website development process work?", a: "We follow four steps — discover, strategize, create and improve — with clear check-ins at every stage." },
  { q: "Can you redesign an existing website?", a: "Yes. We audit your current site and rebuild it with better design, speed and structure." },
  { q: "What is included in SEO services?", a: "Technical audits, keyword research, on-page optimization, content strategy and regular reporting." },
  { q: "How does Facebook and Instagram advertising work?", a: "We define your goal and audience, set up tracking, launch campaigns and optimize them based on results." },
  { q: "Can I request a custom quote?", a: "Absolutely. Tell us about your project through the contact page and we'll prepare a tailored proposal." },
];

export type ProjectCategory = "React & Next.js" | "WordPress & WooCommerce" | "Drupal" | "Core PHP";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  tags: string[];
  image: string;
  link?: string;
  featured?: boolean;
};

export const projectCategories = [
  "All",
  "React & Next.js",
  "WordPress & WooCommerce",
  "Drupal",
  "Core PHP",
] as const;

export const projects: Project[] = [
  {
    slug: "rezso-dashboard",
    title: "Rezso Dashboard",
    category: "React & Next.js",
    summary: "Responsive analytics dashboard delivering real time insight, data visualisation and user management.",
    tags: ["Next.js", "TypeScript", "Chart.js"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-rezso-dashboard.webp",
    featured: true,
  },
  {
    slug: "elite-wheel-of-fortune",
    title: "Elite Wheel of Fortune",
    category: "React & Next.js",
    summary: "Interactive game dashboard surfacing live statistics, player management and in game controls.",
    tags: ["Next.js", "TypeScript", "Chart.js"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-elite-wheel-of-fortune.webp",
  },
  {
    slug: "fotivo-studio",
    title: "Fotivo Studio",
    category: "React & Next.js",
    summary: "Image creation web app for composing, editing and managing artwork from one dashboard.",
    tags: ["Next.js", "TypeScript", "Canvas API"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-fotivo-studio.webp",
    link: "https://studio.fotivo.app/",
    featured: true,
  },
  {
    slug: "openline",
    title: "Openline",
    category: "React & Next.js",
    summary: "Private admin dashboard managing users, sessions, content and activity for an AI communication product.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-openline-admin.webp",
  },
  {
    slug: "maslow",
    title: "Maslow",
    category: "React & Next.js",
    summary: "Admin dashboard streamlining the interview process, with recruiter and candidate tracking plus analytics.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-maslowhq.webp",
  },
  {
    slug: "toptec",
    title: "TOPTEC",
    category: "React & Next.js",
    summary: "Home services platform connecting customers with local technicians for booking, scheduling and service management.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-toptec.webp",
  },
  {
    slug: "digital-vibez",
    title: "Digital Vibez",
    category: "WordPress & WooCommerce",
    summary: "Marketing agency website presenting services, case studies and insights with a clear conversion path.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-digitalvibez.webp",
  },
  {
    slug: "candyspoon",
    title: "CandySpoon",
    category: "WordPress & WooCommerce",
    summary: "WooCommerce store for desserts, ice creams and specialty treats, with full catalogue and checkout.",
    tags: ["WordPress", "WooCommerce", "PHP"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-candyspoon.webp",
  },
  {
    slug: "resolteam",
    title: "Resolteam",
    category: "WordPress & WooCommerce",
    summary: "Corporate site for a security and vigilance firm, presenting services, mission and operational strengths.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-resolteam.webp",
  },
  {
    slug: "footytalent",
    title: "FootyTalent",
    category: "WordPress & WooCommerce",
    summary: "Football talent platform connecting players with scouts, clubs and opportunities worldwide.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-footytalent.webp",
  },
  {
    slug: "lap-beaconhouse",
    title: "LAP Beaconhouse",
    category: "WordPress & WooCommerce",
    summary: "Learning assessment portal giving students, parents and educators access to results and resources.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-lap-beaconhouse.webp",
  },
  {
    slug: "beaconhouse-icon",
    title: "Beaconhouse ICON",
    category: "WordPress & WooCommerce",
    summary: "Education and innovation hub built around learning excellence and community engagement.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-beaconhouse-icon.webp",
  },
  {
    slug: "hrk",
    title: "HRK",
    category: "WordPress & WooCommerce",
    summary: "Corporate services website optimised for information delivery and lead engagement.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-hrk.webp",
  },
  {
    slug: "bookarezso",
    title: "Bookarezso",
    category: "WordPress & WooCommerce",
    summary: "Services listing and engagement platform with a clean, responsive booking oriented layout.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-bookarezso.webp",
  },
  {
    slug: "teeth-and-smile",
    title: "Teeth and Smile",
    category: "WordPress & WooCommerce",
    summary: "Dental clinic website covering treatments, appointment pathways and patient support.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-teethandsmile.webp",
  },
  {
    slug: "haf-event-planner",
    title: "HAF Event Planner",
    category: "WordPress & WooCommerce",
    summary: "Event planning company site covering weddings, corporate events and celebrations.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-haf-event-planner.webp",
  },
  {
    slug: "lizard-lounge",
    title: "Lizard Lounge",
    category: "WordPress & WooCommerce",
    summary: "Austrian speciality pet store selling reptiles, invertebrates, aquarium fish, plants and accessories.",
    tags: ["WordPress", "WooCommerce", "PHP"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-lizard-lounge.webp",
  },
  {
    slug: "schweissmaschinen",
    title: "Schweißmaschinen",
    category: "WordPress & WooCommerce",
    summary: "Austrian supplier of welding machines, tools, accessories and technical equipment.",
    tags: ["WordPress", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-schweissmaschinen.webp",
  },
  {
    slug: "partnerlinq",
    title: "PartnerLinQ",
    category: "Drupal",
    summary: "Corporate platform for an enterprise supply chain connectivity product, driving EDI and API integration leads.",
    tags: ["Drupal", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-partnerlinq.webp",
  },
  {
    slug: "visionet",
    title: "Visionet",
    category: "Drupal",
    summary: "Global IT services website presenting services, industries, alliances, products and business insights.",
    tags: ["Drupal", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-visionet.webp",
    featured: true,
  },
  {
    slug: "reteta",
    title: "Reteta",
    category: "Drupal",
    summary: "Healthcare AI platform site covering automated clinical documentation and coding for clinicians.",
    tags: ["Drupal", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-reteta.webp",
  },
  {
    slug: "visionet-ventures",
    title: "Visionet Ventures",
    category: "Drupal",
    summary: "Venture development platform showcasing investment portfolio and services for early stage founders.",
    tags: ["Drupal", "PHP", "HTML5"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-visionetventures.webp",
  },
  {
    slug: "bit-appliance-repair",
    title: "Bit Appliance Repair",
    category: "Core PHP",
    summary: "Custom PHP site for a family owned appliance repair business in Long Island, New York, built around same day service booking.",
    tags: ["Core PHP", "HTML5", "CSS3"],
    image: "https://softaculor.com/wp-content/uploads/2026/09/project-bit-appliance-repair.webp",
  },
];

export const posts = [
  { title: "What makes a business website convert?", category: "Web Development", excerpt: "The structural and design choices that turn visitors into enquiries." },
  { title: "Technical SEO basics every site owner should know", category: "SEO", excerpt: "Crawling, indexing, speed and structure explained without the jargon." },
  { title: "Building a consistent brand identity", category: "Graphic Design", excerpt: "Why consistency matters more than any single logo." },
  { title: "Choosing the right Meta Ads objective", category: "Meta Ads", excerpt: "Awareness, traffic, leads or sales — how to pick the right goal." },
];

export * from "./graphicDesigns";
export * from "./blogs";
