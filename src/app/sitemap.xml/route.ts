import { indexableRoutes } from "@/lib/routes";
import { site } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  const urls = indexableRoutes().map((r) => `  <url><loc>${site.url}${r.path}</loc>${r.updated ? `<lastmod>${r.updated}</lastmod>` : ""}<changefreq>weekly</changefreq></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, { headers: { "Content-Type": "application/xml" } });
}
