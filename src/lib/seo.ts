import { contactInfo, socialLinks } from "./site";

export const SITE_URL = "https://softaculor.com";
const DEFAULT_IMAGE = "/images/og-softaculor.jpg";
const ORG_ID = `${SITE_URL}/#organization`;

/** Turns a site path into the full address search engines and social apps need. */
export const absoluteUrl = (path: string) => (path.startsWith("http") ? path : SITE_URL + path);

const jsonLdScript = (data: object) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
});

/** Title, description, canonical link, social preview and structured data for a public page. */
export function seo({
  title,
  description,
  path,
  image,
  type = "website",
  jsonLd = [],
  meta = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object[];
  meta?: { property: string; content: string }[];
}) {
  const url = absoluteUrl(path);
  const picture = absoluteUrl(image ?? DEFAULT_IMAGE);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: picture },
      { property: "og:image:alt", content: title },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: picture },
      ...meta,
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map(jsonLdScript),
  };
}

export const breadcrumbs = (items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const organizationRef = { "@id": ORG_ID };

/** Lahore first: it is the city the agency wants to be found in. */
export const areaServed = [
  { "@type": "City", name: "Lahore" },
  { "@type": "Country", name: "Pakistan" },
  "Worldwide",
];

/** Site-wide structured data, printed once by the root route. */
export const siteJsonLd = jsonLdScript({
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: "Softaculor",
      url: `${SITE_URL}/`,
      logo: absoluteUrl("/logo.png"),
      image: absoluteUrl(DEFAULT_IMAGE),
      description:
        "Software house and digital agency in Lahore, Pakistan offering web development, SEO, graphic design and Meta ads management.",
      slogan: "Ideas • Code • Solutions",
      telephone: contactInfo.phoneInternational,
      email: contactInfo.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      openingHours: "Mo-Sa 09:00-20:00",
      areaServed,
      sameAs: socialLinks.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Softaculor",
      inLanguage: "en",
      publisher: organizationRef,
    },
  ],
});

const PORTAL_PATH = /^\/(partner|admin|login|register|forgot-password|reset-password)(\/|$)/;

/** Sign-in, partner and admin pages: they need an account and stay out of search results. */
export const isPortalPath = (pathname: string) => PORTAL_PATH.test(pathname);
