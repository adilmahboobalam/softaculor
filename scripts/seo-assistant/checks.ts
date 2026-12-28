/** SEO rules. They only read a page, so the same rules run on the live site, a local server and in tests. */

export type Severity = "error" | "warning";
export type Issue = { severity: Severity; rule: string; message: string };
export type PageFacts = {
  path: string;
  title: string;
  description: string;
  h1: string;
  words: number;
  text: string;
  links: string[];
};

export const SITE_URL = "https://softaculor.com";
const CITY = /\blahore\b/i;

/** Pages that should win local searches. Blog posts and legal pages are left out on purpose. */
export const isLocalPage = (path: string) =>
  /^\/(services(\/[^/]+)?|about|contact|portfolio)?$/.test(path);

const squash = (s: string | null | undefined) => (s ?? "").replace(/\s+/g, " ").trim();

function readJsonLd(doc: Document) {
  const items: Record<string, unknown>[] = [];
  let broken = 0;
  for (const el of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(el.textContent ?? "");
      items.push(...(Array.isArray(data["@graph"]) ? data["@graph"] : [data]));
    } catch {
      broken++;
    }
  }
  return { items, broken };
}

const hasType = (item: Record<string, unknown>, type: string) =>
  [item["@type"]].flat().includes(type);

export function checkPage(doc: Document, path: string): { facts: PageFacts; issues: Issue[] } {
  const issues: Issue[] = [];
  const add = (severity: Severity, rule: string, message: string) =>
    issues.push({ severity, rule, message });
  const meta = (selector: string) => squash(doc.querySelector(selector)?.getAttribute("content"));

  const title = squash(doc.querySelector("head > title")?.textContent);
  const description = meta('meta[name="description"]');
  const h1s = [...doc.querySelectorAll("h1")].map((h) => squash(h.textContent));
  const { items, broken } = readJsonLd(doc);

  const links = [...doc.querySelectorAll("a[href]")]
    .map((a) => (a.getAttribute("href") ?? "").replace(SITE_URL, "") || "/")
    // Cloudflare swaps email links for /cdn-cgi/ ones and restores them in the browser.
    .filter((href) => /^\/(?!\/|cdn-cgi\/)/.test(href))
    .map((href) => href.replace(/[?#].*$/, "") || "/");

  // <main> leaves out the header and footer, which repeat on every page.
  const main = (doc.querySelector("main") ?? doc.body).cloneNode(true) as Element;
  for (const el of main.querySelectorAll("script, style, noscript")) el.remove();
  // Spaces between elements, so "<h2>A</h2><p>B</p>" is not read as one word.
  for (const el of main.querySelectorAll("*")) el.append(" ");
  const text = squash(main.textContent);
  const words = text ? text.split(" ").length : 0;

  if (!title) add("error", "title", "The page has no title.");
  else if (title.length > 65)
    add(
      "warning",
      "title",
      `The title is ${title.length} characters; Google may cut it after ~60.`,
    );
  else if (title.length < 20) add("warning", "title", "The title is very short.");

  if (!description) add("error", "description", "The page has no meta description.");
  else if (description.length > 165)
    add(
      "warning",
      "description",
      `The description is ${description.length} characters; aim for 160.`,
    );
  else if (description.length < 70)
    add("warning", "description", `The description is only ${description.length} characters.`);

  if (h1s.length !== 1)
    add(h1s.length ? "warning" : "error", "h1", `The page has ${h1s.length} H1 headings, not 1.`);

  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
  if (canonical !== SITE_URL + path)
    add("error", "canonical", `The canonical link is "${canonical}", expected ${SITE_URL + path}.`);

  if (/noindex/i.test(meta('meta[name="robots"]')))
    add("error", "robots", "The page is in the sitemap but tells Google not to index it.");
  if (!doc.documentElement.lang) add("warning", "lang", "The page does not state its language.");
  if (!meta('meta[property="og:image"]'))
    add("warning", "social", "There is no picture for social previews.");

  const noAlt = [...doc.querySelectorAll("img:not([alt])")].length;
  if (noAlt) add("warning", "images", `${noAlt} image(s) have no alt attribute.`);
  const fileNameAlt = [...doc.querySelectorAll("img[alt]")].filter((i) =>
    /whatsapp image|^img[-_ ]?\d|\.(jpe?g|png|webp)$/i.test(i.getAttribute("alt") ?? ""),
  ).length;
  if (fileNameAlt)
    add("warning", "images", `${fileNameAlt} image(s) use a file name as their description.`);

  if (broken)
    add("error", "structured-data", `${broken} structured data block(s) are not valid JSON.`);
  const business = items.find(
    (i) => hasType(i, "ProfessionalService") || hasType(i, "LocalBusiness"),
  );
  if (!business) add("error", "structured-data", "There is no local business structured data.");
  else if (path === "/") {
    const address = (business["address"] ?? {}) as Record<string, unknown>;
    if (!address["streetAddress"])
      add(
        "warning",
        "local",
        "The business data has no street address, which local search relies on.",
      );
    if (!CITY.test(JSON.stringify(business["areaServed"] ?? "")))
      add("warning", "local", "The business data does not say it serves Lahore.");
  }

  if (isLocalPage(path)) {
    if (!CITY.test(title)) add("warning", "local", "The title does not mention Lahore.");
    if (!CITY.test(description))
      add("warning", "local", "The description does not mention Lahore.");
    if (!CITY.test(text)) add("warning", "local", "The page's own text does not mention Lahore.");
  }
  if (words < 250) add("warning", "content", `The page has only ${words} words of its own.`);

  return { facts: { path, title, description, h1: h1s[0] ?? "", words, text, links }, issues };
}

/** Problems that only show when pages are compared with each other. */
export function checkSite(pages: PageFacts[]): (Issue & { path: string })[] {
  const issues: (Issue & { path: string })[] = [];
  for (const key of ["title", "description"] as const) {
    const seen = new Map<string, string>();
    for (const page of pages) {
      if (!page[key]) continue;
      const first = seen.get(page[key]);
      if (first)
        issues.push({
          path: page.path,
          severity: "warning",
          rule: "duplicate",
          message: `Same ${key} as ${first}.`,
        });
      else seen.set(page[key], page.path);
    }
  }
  const linked = new Set(pages.flatMap((p) => p.links.filter((l) => l !== p.path)));
  for (const { path } of pages)
    if (!linked.has(path))
      issues.push({
        path,
        severity: "warning",
        rule: "links",
        message: "No other page links here, so visitors and Google can hardly find it.",
      });
  return issues;
}
