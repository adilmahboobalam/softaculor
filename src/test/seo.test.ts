import { existsSync, readFileSync } from "node:fs";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { blogPosts } from "@/lib/blogs";
import { projects } from "@/lib/projects";
import { isPortalPath, seo } from "@/lib/seo";
import { services } from "@/lib/site";

const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("SEO", () => {
  it("lists every service and blog post in the sitemap, and no portal page", () => {
    const paths = [...sitemap.matchAll(/<loc>https:\/\/softaculor\.com([^<]*)<\/loc>/g)].map(
      (m) => m[1] ?? "",
    );
    for (const s of services) expect(paths).toContain(`/services/${s.slug}`);
    for (const p of blogPosts) expect(paths).toContain(`/blog/${p.slug}`);
    expect(paths.filter(isPortalPath)).toEqual([]);
  });

  it("uses full addresses for canonical links and social images", () => {
    const page = seo({ title: "T", description: "D", path: "/about" });
    expect(page.links[0]?.href).toBe("https://softaculor.com/about");
    expect(page.meta).toContainEqual({
      property: "og:image",
      content: "https://softaculor.com/images/og-softaculor.jpg",
    });
  });

  it("gives every blog post a date search engines can read", () => {
    for (const p of blogPosts) expect(Number.isNaN(Date.parse(`${p.date} UTC`))).toBe(false);
  });

  it("has a phone-sized copy of every project image", () => {
    for (const p of projects.filter((x) => x.image.endsWith(".webp")))
      expect(existsSync(`public${p.image.replace(".webp", "-480.webp")}`), p.image).toBe(true);
  });

  // A list page that is the parent of its detail pages hides them unless it renders <Outlet />.
  it.each(["/blog/a", "/partner/projects/a", "/admin/projects/a"])(
    "shows the detail page at %s, not the list page",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      const ids = router.matchRoutes(path).map((m) => m.routeId);
      expect(ids).toEqual([rootRouteId, path.replace(/a$/, "$slug").replace("projects/$slug", "projects/$id")]);
    },
  );
});
