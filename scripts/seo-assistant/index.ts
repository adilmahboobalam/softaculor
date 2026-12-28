/**
 * SEO assistant. Checks every page in the sitemap and writes seo-report.md.
 *   npm run seo                                  the live site
 *   npm run seo -- --url http://localhost:8080   a local server
 *   npm run seo -- --ai                          also ask the local small model for better wording
 * It never changes the site: a person decides what to use.
 */
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { JSDOM } from "jsdom";
import { checkPage, checkSite, SITE_URL, type Issue, type PageFacts } from "./checks.ts";
import { MODEL, suggest, type Suggestion } from "./model.ts";

const { values } = parseArgs({
  options: { url: { type: "string", default: SITE_URL }, ai: { type: "boolean", default: false } },
});
const base = values.url.replace(/\/$/, "");
const get = (path: string) => fetch(base + path, { signal: AbortSignal.timeout(30_000) });

/** Four at a time: quick, without flooding the site or distorting its response times. */
async function inParallel<T>(items: T[], work: (item: T) => Promise<void>) {
  const queue = [...items];
  const worker = async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) await work(item);
  };
  await Promise.all(Array.from({ length: 4 }, worker));
}

type Result = { path: string; issues: Issue[]; facts?: PageFacts; suggestion?: Suggestion | null };
const results: Result[] = [];

const sitemap = await get("/sitemap.xml");
if (!sitemap.ok) throw new Error(`${base}/sitemap.xml answered ${sitemap.status}`);
const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]!).pathname,
);
if (!paths.length) throw new Error("The sitemap lists no pages.");

await inParallel(paths, async (path) => {
  const started = performance.now();
  const response = await get(path);
  const html = await response.text();
  const ms = Math.round(performance.now() - started);
  if (!response.ok) {
    const message = `The page answered ${response.status}.`;
    results.push({ path, issues: [{ severity: "error", rule: "status", message }] });
    return;
  }
  const { facts, issues } = checkPage(new JSDOM(html).window.document, path);
  if (ms > 2000)
    issues.push({
      severity: "warning",
      rule: "speed",
      message: `The page took ${ms} ms to arrive.`,
    });
  results.push({ path, facts, issues });
});
results.sort((a, b) => paths.indexOf(a.path) - paths.indexOf(b.path));

const pages = results.flatMap((r) => (r.facts ? [r.facts] : []));
for (const { path, ...issue } of checkSite(pages))
  results.find((r) => r.path === path)!.issues.push(issue);

// Links to pages outside the sitemap (sign-in, for example) must still open.
const otherLinks = [...new Set(pages.flatMap((p) => p.links))].filter((l) => !paths.includes(l));
await inParallel(otherLinks, async (link) => {
  const { status } = await get(link);
  if (status < 400) return;
  for (const r of results.filter((r) => r.facts?.links.includes(link)))
    r.issues.push({
      severity: "error",
      rule: "links",
      message: `Broken link to ${link} (${status}).`,
    });
});

if (values.ai) {
  const wording = ["title", "description", "local", "duplicate"];
  for (const r of results) {
    const relevant = r.issues.filter(
      (i) => wording.includes(i.rule) && !/business data/.test(i.message),
    );
    if (!r.facts || !relevant.length) continue;
    console.log(`Asking ${MODEL} about ${r.path} ...`);
    try {
      r.suggestion = await suggest(r.facts, relevant);
    } catch (error) {
      console.error(`The small model did not answer: ${(error as Error).message}`);
      console.error(`Is Ollama running, and has "ollama pull ${MODEL}" finished?`);
      process.exitCode = 1;
      break;
    }
  }
}

const count = (severity: string) =>
  results.reduce((n, r) => n + r.issues.filter((i) => i.severity === severity).length, 0);
const summary = `${paths.length} pages checked: ${count("error")} errors, ${count("warning")} warnings`;
const lines = [
  `# SEO report`,
  "",
  `${base}, ${new Date().toISOString().slice(0, 10)}`,
  "",
  summary,
];
for (const r of results) {
  if (!r.issues.length) continue;
  lines.push("", `## ${r.path}`, "");
  for (const i of r.issues) lines.push(`- **${i.severity}** (${i.rule}): ${i.message}`);
  if (r.suggestion)
    lines.push(
      "",
      "Suggested by the small model. Read it before you use it:",
      "",
      `- Title: ${r.suggestion.title}`,
      `- Description: ${r.suggestion.description}`,
    );
  else if (r.suggestion === null)
    lines.push("", "The small model found no wording that passed the rules.");
}
writeFileSync("seo-report.md", lines.join("\n") + "\n");
console.log(lines.slice(4).join("\n"));
console.log("\nSaved to seo-report.md");
