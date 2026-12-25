import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
const root = process.cwd();
function walk(dir, exts, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!["node_modules", ".next", ".git"].includes(e.name)) walk(p, exts, out); }
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}
// 1. Em dash in source and docs
let emDash = 0;
for (const f of [...walk(join(root, "src"), [".ts", ".tsx", ".css"]), ...walk(join(root, "docs"), [".md"]), join(root, "README.md")]) {
  const t = readFileSync(f, "utf8"); emDash += (t.match(/—/g) || []).length;
}
// 2. Built HTML: broken internal links, missing alt, duplicate titles, em dash
const appDir = join(root, ".next/server/app");
let pages = 0, broken = new Set(), altMissing = 0, titles = new Map(), htmlEmDash = 0;
if (existsSync(appDir)) {
  const htmlFiles = walk(appDir, [".html"]);
  const routeExists = (href) => {
    const clean = href.split("#")[0].split("?")[0];
    if (!clean || clean === "/") return true;
    if (existsSync(join(root, "public", clean))) return true;
    const rel = clean.replace(/^\/|\/$/g, "");
    return existsSync(join(appDir, rel + ".html")) || existsSync(join(appDir, rel, "index.html")) ||
      existsSync(join(appDir, rel)) || ["/sitemap.xml", "/rss.xml", "/robots.txt"].includes(clean);
  };
  for (const f of htmlFiles) {
    pages++;
    const html = readFileSync(f, "utf8");
    htmlEmDash += (html.match(/—/g) || []).length;
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    titles.set(title, (titles.get(title) || 0) + 1);
    for (const m of html.matchAll(/<img(?![^>]*\balt=)[^>]*>/g)) altMissing++;
    for (const m of html.matchAll(/href="(\/[^"]*)"/g)) { if (!m[1].startsWith("/_next/") && !routeExists(m[1])) broken.add(m[1]); }
  }
}
const dupTitles = [...titles.entries()].filter(([, n]) => n > 1);
console.log(JSON.stringify({
  emDashInSource: emDash, builtHtmlPages: pages, emDashInHtml: htmlEmDash,
  brokenInternalLinks: [...broken], imagesMissingAlt: altMissing,
  uniqueTitles: titles.size, duplicateTitles: dupTitles.slice(0, 10),
}, null, 2));
if (emDash || htmlEmDash || broken.size || altMissing) process.exit(1);
