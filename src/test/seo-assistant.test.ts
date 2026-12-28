import { afterEach, describe, expect, it, vi } from "vitest";
import { checkPage, checkSite, type PageFacts } from "../../scripts/seo-assistant/checks";
import { rejectReasons, suggest } from "../../scripts/seo-assistant/model";

const good = {
  title: "Web Development Company in Lahore | Softaculor",
  description:
    "Web development in Lahore, Pakistan: business websites, landing pages and online stores that load fast.",
};
const html = ({ title = good.title, canonical = "/services/seo", body = "" } = {}) =>
  new DOMParser().parseFromString(
    `<html lang="en"><head><title>${title}</title>
    <meta name="description" content="${good.description}"><meta property="og:image" content="x">
    <link rel="canonical" href="https://softaculor.com${canonical}">
    <script type="application/ld+json">{"@graph":[{"@type":["Organization","ProfessionalService"]}]}</script>
    </head><body><main><h1>SEO</h1><p>${"Lahore words ".repeat(130)}</p>${body}</main></body></html>`,
    "text/html",
  );
const rules = (doc: Document, path = "/services/seo") =>
  checkPage(doc, path).issues.map((i) => i.rule);
const page: PageFacts = {
  path: "/services/seo",
  h1: "",
  words: 9,
  text: "SEO",
  links: [],
  ...good,
};

afterEach(() => vi.unstubAllGlobals());

describe("SEO assistant", () => {
  it("accepts a healthy page", () => expect(rules(html())).toEqual([]));

  it("reports a local page that never names Lahore in its title, but not a blog post", () => {
    const title = "Web Development Company | Softaculor";
    expect(rules(html({ title }))).toEqual(["local"]);
    expect(rules(html({ title, canonical: "/blog/a" }), "/blog/a")).toEqual([]);
  });

  it("reports a wrong canonical, a second H1 and a file name used as image text", () => {
    const body = '<h1>Two</h1><img src="a.jpg" alt="Whatsapp Image 2025 07 26">';
    expect(rules(html({ canonical: "/other", body }))).toEqual(["h1", "canonical", "images"]);
  });

  it("follows real links but not Cloudflare's email placeholder", () => {
    const body = '<a href="/about?x=1">A</a><a href="/cdn-cgi/l/email-protection">E</a>';
    expect(checkPage(html({ body }), "/services/seo").facts.links).toEqual(["/about"]);
  });

  it("reports duplicate titles across pages", () => {
    const issues = checkSite([
      { ...page, links: ["/b"] },
      { ...page, path: "/b", links: [page.path] },
    ]);
    expect(issues.map((i) => i.message)).toEqual([
      "Same title as /services/seo.",
      "Same description as /services/seo.",
    ]);
  });

  it("rejects model wording that boasts, invents numbers or forgets Lahore", () => {
    expect(rejectReasons(good, page)).toEqual([]);
    const boast = { ...good, title: "Best SEO Agency With 500 Clients | Softaculor" };
    expect(rejectReasons(boast, page)).toHaveLength(3);
  });

  it("asks the model again after a bad answer, and gives up after three", async () => {
    const reply = (s: object) => Response.json({ message: { content: JSON.stringify(s) } });
    const fetch = vi.fn().mockResolvedValueOnce(reply({ title: "Best", description: "" }));
    fetch.mockResolvedValueOnce(reply(good));
    vi.stubGlobal("fetch", fetch);
    expect(await suggest(page, [])).toEqual(good);
    expect(fetch).toHaveBeenCalledTimes(2);

    fetch.mockImplementation(async () => reply({ title: "Best", description: "" }));
    expect(await suggest(page, [])).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(5);
  });
});
