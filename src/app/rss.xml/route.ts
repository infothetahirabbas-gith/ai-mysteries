import { articles, investigations } from "@/lib/content";
import { site } from "@/lib/site";
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function GET() {
  const items = [
    ...articles.map((a) => ({ title: a.title, link: `${site.url}/articles/${a.slug}/`, desc: a.dek })),
    ...investigations.map((i) => ({ title: `Investigation: ${i.title}`, link: `${site.url}/investigations/${i.slug}/`, desc: i.dek })),
  ].map((x) => `    <item><title>${esc(x.title)}</title><link>${x.link}</link><description>${esc(x.desc)}</description><guid>${x.link}</guid></item>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(site.name)}</title><link>${site.url}</link><description>${esc(site.description)}</description>\n${items}\n</channel></rss>`, { headers: { "Content-Type": "application/rss+xml" } });
}
