import imgWeb from "@/assets/service-web-development.webp";
import imgSeo from "@/assets/service-seo.webp";
import imgDesign from "@/assets/service-graphic-design.webp";
import imgAds from "@/assets/service-meta-ads.webp";

export type BlogPost = {
  slug: string;
  title: string;
  category: "Web Development" | "SEO" | "Graphic Design" | "Meta Ads";
  excerpt: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  image: string;
  keyTakeaways: string[];
  content: {
    heading: string;
    body: string[];
    proTip?: string;
  }[];
  tags: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-makes-a-business-website-convert",
    title: "What Makes a Business Website Convert? The Complete Framework",
    category: "Web Development",
    excerpt:
      "The structural, design, and technical decisions that turn passive website visitors into qualified enquiries and paying clients.",
    date: "October 4, 2026",
    readTime: "7 min read",
    author: {
      name: "Adil Mehboob",
      role: "Lead Full-Stack Developer",
    },
    image: imgWeb,
    tags: ["Conversion Rate", "UX Design", "Next.js", "WordPress"],
    keyTakeaways: [
      "Visitors form their impression within the first 5 seconds: clarity beats cleverness every time.",
      "A single, focused Call-to-Action (CTA) outperforms competing options by up to 40%.",
      "Page speed is directly tied to revenue: bounce rates jump 32% if load times exceed 3 seconds.",
      "Relevant social proof placed adjacent to CTAs drastically lowers user hesitation.",
    ],
    content: [
      {
        heading: "1. Above-The-Fold Clarity: Passing the 5-Second Test",
        body: [
          "Most visitors leave a website not because the service is bad, but because they can't immediately understand what the business does. The 'above-the-fold' area must answer three fundamental questions within five seconds:",
          "What do you offer? Who is it for? And what is the immediate next step?",
          "Avoid vague agency jargon like 'Synergizing creative potential.' Instead, lead with direct outcomes: 'Custom Web Development & SEO for Growing Businesses.' Pair this with a clear primary CTA button that stands out visually against the background.",
        ],
        proTip: "Keep your primary action button sticky or readily available on mobile screens without obstructing content.",
      },
      {
        heading: "2. Friction-Free Hierarchy & Visual Scannability",
        body: [
          "Website visitors don't read every sentence; they scan headers, bold callouts, bullet points, and images. A high-converting layout uses visual hierarchy to guide the user's eye naturally down the page.",
          "Use one H1 per page, clear descriptive H2 section headers, and generous whitespace. Break long paragraphs into 2-3 sentence chunks. When presenting services or features, use iconography and bullet points rather than dense walls of text.",
        ],
      },
      {
        heading: "3. Speed & Performance as Conversion Drivers",
        body: [
          "Google's research shows that as page load time goes from 1 second to 3 seconds, the probability of a bounce increases by 32%. Fast websites feel reliable and respect the visitor's time.",
          "Building on modern frameworks like Next.js or highly optimized WordPress instances ensures near-instant server responses, modern WebP image delivery, and minimal JavaScript overhead.",
        ],
        proTip: "Audit your Largest Contentful Paint (LCP). Keeping LCP under 2.5 seconds directly increases form submissions and checkouts.",
      },
      {
        heading: "4. Social Proof That Overcomes Objections",
        body: [
          "Claims made by your business carry weight only when substantiated by client evidence. Integrate specific metrics, client names, verified testimonials, and live portfolio builds.",
          "Instead of a generic 'They were great,' highlight tangible results: 'Delivered an e-commerce platform processing 10,000+ monthly orders with zero downtime.'",
        ],
      },
      {
        heading: "5. A Simple 3-Step Conversion Audit Checklist",
        body: [
          "1. Review your mobile experience: Can a visitor submit a contact form or tap to call in under 15 seconds?",
          "2. Remove unnecessary form fields: Asking for phone, address, budget, and company size on an initial inquiry form cuts submissions in half. Stick to Name, Email, and Project Details.",
          "3. Verify all external links and CTAs lead to active, fast-loading destination pages.",
        ],
      },
    ],
  },
  {
    slug: "technical-seo-basics-every-site-owner-should-know",
    title: "Technical SEO Basics Every Site Owner Should Know",
    category: "SEO",
    excerpt:
      "Crawling, indexing, semantic structure, and Core Web Vitals explained without jargon to boost search rankings and organic visibility.",
    date: "September 28, 2026",
    readTime: "8 min read",
    author: {
      name: "Softaculor Growth Team",
      role: "SEO & Performance Analysts",
    },
    image: imgSeo,
    tags: ["Technical SEO", "Google Rankings", "Core Web Vitals", "Crawlability"],
    keyTakeaways: [
      "Technical SEO is the foundation: if search bots cannot crawl and render your pages, content will never rank.",
      "Core Web Vitals (LCP, INP, and CLS) are direct ranking factors and user experience metrics.",
      "Canonical tags prevent duplicate content dilution across URL parameters and staging sites.",
      "Semantic HTML and structured Schema.org JSON-LD help search engines understand entities and rich snippets.",
    ],
    content: [
      {
        heading: "1. The Crawl, Index, and Rank Pipeline",
        body: [
          "Search engines do not see your website the way human visitors do. Before any page can rank, it must go through three distinct phases: Discovery (finding the URL), Crawling (downloading the HTML and assets), and Indexing (parsing and storing the content in Google's database).",
          "If your robots.txt accidentally blocks crucial resources, or if client-side rendering fails to deliver content in the initial HTML response, search bots may index blank pages or skip them entirely.",
        ],
        proTip: "Always verify your pages using Google Search Console's URL Inspection tool to see the exact rendered HTML.",
      },
      {
        heading: "2. Core Web Vitals: The 3 Metrics That Matter",
        body: [
          "Google's page experience signals focus on three Core Web Vitals:",
          "Largest Contentful Paint (LCP): Measures perceived loading speed. Target: under 2.5 seconds.",
          "Interaction to Next Paint (INP): Measures responsiveness when a user clicks or taps. Target: under 200ms.",
          "Cumulative Layout Shift (CLS): Measures visual stability (elements jumping around while loading). Target: under 0.1.",
        ],
      },
      {
        heading: "3. Semantic Structure & Heading Architecture",
        body: [
          "Search engines rely on HTML tags to understand content hierarchy. Every page should contain exactly one H1 tag describing the primary topic.",
          "Subheadings should logically nest using H2, H3, and H4 tags. Avoid using heading tags purely for styling—use CSS classes for typography and HTML semantic elements for hierarchy.",
        ],
      },
      {
        heading: "4. Structured Data (Schema.org) for Rich Results",
        body: [
          "Structured data in JSON-LD format provides explicit clues about the meaning of a page. Softaculor implements Organization, LocalBusiness, FAQPage, and BreadcrumbList schemas.",
          "When search engines understand structured data, your listings can qualify for rich snippets, star ratings, FAQ accordions, and expanded search real estate that drives higher click-through rates.",
        ],
      },
    ],
  },
  {
    slug: "building-a-consistent-brand-identity",
    title: "Building a Consistent Brand Identity Across Every Touchpoint",
    category: "Graphic Design",
    excerpt:
      "Why visual consistency matters more than any single logo, and how to create a cohesive design system that builds lasting trust.",
    date: "September 15, 2026",
    readTime: "6 min read",
    author: {
      name: "Adil Mehboob",
      role: "Creative Director",
    },
    image: imgDesign,
    tags: ["Brand Identity", "Graphic Design", "Logo Design", "Design Systems"],
    keyTakeaways: [
      "A logo is only the signature; a brand identity is the complete visual and verbal language.",
      "Consistency across social media, website, packaging, and print increases brand recall by up to 3.5x.",
      "A restrained color palette with strict contrast guidelines creates a premium aesthetic.",
      "Scalable vector assets and unified typography prevent disjointed brand experiences.",
    ],
    content: [
      {
        heading: "1. The Myth of the Standalone Logo",
        body: [
          "Many businesses invest heavily in a logo and then wonder why their marketing materials feel disjointed. A logo without supporting brand guidelines is like a storefront sign without a cohesive interior.",
          "A complete brand identity system includes primary and secondary color palettes, typographic pairings, iconography sets, photography styles, and layout spacing rules.",
        ],
        proTip: "Define secondary logo marks: horizontal lockups for website headers, square marks for social avatars, and monochrome marks for print.",
      },
      {
        heading: "2. The Four Pillars of Visual Consistency",
        body: [
          "1. Curated Color Palette: One dominant brand color, one or two functional accents, and dark/light neutrals.",
          "2. Typography Rules: A distinctive display font for headlines paired with a clean, readable sans-serif for body copy.",
          "3. Grid & Spacing Systems: Standard margins, card padding, and button corner radiuses across digital and print.",
          "4. Graphic Assets: Consistent visual treatments for illustrations, social media banners, and product photography.",
        ],
      },
      {
        heading: "3. Translating Identity Across Digital and Print",
        body: [
          "Your brand lives across multiple mediums: mobile screens, social media carousels, restaurant menus, packaging boxes, and business cards.",
          "In digital, colors must be RGB/Hex with accessibility contrast ratios. In print, colors must be calibrated for CMYK to avoid muddy or faded outputs on physical materials.",
        ],
      },
      {
        heading: "4. Protecting Brand Equity as You Scale",
        body: [
          "As your business expands and hires freelance designers or marketing agencies, brand drift is the greatest threat. A comprehensive 1-page brand cheat-sheet ensures everyone adheres to approved fonts, colors, and margins.",
        ],
      },
    ],
  },
  {
    slug: "choosing-the-right-meta-ads-objective",
    title: "Choosing the Right Meta Ads Objective for Maximum ROI",
    category: "Meta Ads",
    excerpt:
      "Awareness, traffic, leads, or sales? How to configure Meta campaigns that reliably drive revenue rather than wasted clicks.",
    date: "August 20, 2026",
    readTime: "7 min read",
    author: {
      name: "Softaculor Performance Team",
      role: "Meta Ads & Paid Growth Specialists",
    },
    image: imgAds,
    tags: ["Meta Ads", "Facebook Ads", "Paid Growth", "ROAS"],
    keyTakeaways: [
      "Meta's machine learning algorithm gives you exactly what you ask for: optimize for purchases, not clicks.",
      "Selecting 'Traffic' generates high volume of low-intent clicks from click-happy users who rarely buy.",
      "The Meta Conversions API (CAPI) is essential in 2026 to recover lost signal from browser ad blockers.",
      "Creative quality is the new targeting: high-converting video and carousel hooks drive 80% of ad performance.",
    ],
    content: [
      {
        heading: "1. The Most Expensive Mistake in Meta Ads",
        body: [
          "The most common mistake businesses make when running Facebook and Instagram ads is choosing the 'Traffic' or 'Engagement' objective when their real goal is sales or leads.",
          "Meta's bidding algorithm optimizes specifically for the chosen outcome. If you select 'Traffic', Meta shows your ad to users who habitually click links but almost never purchase. If you want customers, you must choose 'Leads' or 'Sales'.",
        ],
        proTip: "Even if your budget is modest, always set your conversion event to the highest-intent action possible (e.g. Lead Form Complete or Purchase).",
      },
      {
        heading: "2. Setting Up Server-Side Tracking (CAPI)",
        body: [
          "With privacy restrictions and browser cookie limitations, client-side pixel tracking alone loses 25-40% of conversion data. Server-side tracking via the Meta Conversions API (CAPI) transmits events directly from your server to Meta.",
          "Accurate tracking provides the algorithm with clean purchase data, accelerating the learning phase and lowering Cost Per Acquisition (CPA).",
        ],
      },
      {
        heading: "3. Creative Is the Primary Targeting Lever",
        body: [
          "In modern paid social advertising, broad targeting often beats narrow audience layering. The ad creative itself—the first 3-second hook, the visual layout, and the benefit proposition—is what filters and attracts your ideal customer.",
          "Test at least 3 distinct creative angles: Problem-Agitation-Solution, Customer Testimonial Proof, and Direct Product Showcase.",
        ],
      },
      {
        heading: "4. Escaping the Learning Phase",
        body: [
          "An ad set requires approximately 50 conversion events per week to exit the learning phase and stabilize costs. Consolidate your budget into fewer ad sets rather than splitting small spend across dozens of fractured audiences.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
