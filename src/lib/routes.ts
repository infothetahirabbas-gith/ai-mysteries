import { hubs, corePages } from "./site";
import { articles, investigations, glossary, timeline, discoveries, researchItems } from "./content";

export type RouteInfo = { path: string; title: string; desc: string; type: string; index: boolean; subject?: string; status?: string; updated?: string; canonical?: string };

export function allRoutes(): RouteInfo[] {
  const r: RouteInfo[] = [
    { path: "/", title: "AI + Mysteries | Explore What We Know. Investigate What We Don't.", desc: "How artificial intelligence works and the greatest unsolved mysteries in science, technology and history, with evidence status labelled on every claim.", type: "home", index: true },
  ];
  for (const h of hubs) {
    r.push({ path: `/${h.slug}/`, title: h.name, desc: h.desc, type: "hub", index: true });
    for (const s of h.subs) r.push({ path: `/${h.slug}/${s.slug}/`, title: `${s.name} | ${h.name}`, desc: s.desc, type: "subcategory", index: true });
  }
  for (const a of articles) r.push({ path: `/articles/${a.slug}/`, title: a.title, desc: a.dek, type: "article", index: true, updated: a.publishedAt });
  for (const i of investigations) r.push({ path: `/investigations/${i.slug}/`, title: `Investigation: ${i.title}`, desc: i.dek, type: "investigation", index: true, subject: i.subject, status: i.status, updated: i.lastVerified });
  for (const d of discoveries) r.push({ path: `/discoveries/${d.slug}/`, title: `Discovery Brief: ${d.title}`, desc: d.dek, type: "discovery", index: false, canonical: d.sourcePath });
  for (const x of researchItems) r.push({ path: `/research/${x.slug}/`, title: `Research Brief: ${x.title}`, desc: x.dek, type: "research", index: false, canonical: x.sourcePath });
  for (const g of glossary) r.push({ path: `/research-library/glossary/${g.slug}/`, title: `${g.term}: Definition and Explanation`, desc: g.definition, type: "glossary", index: true });
  for (const t of timeline) r.push({ path: `/tools/scientific-timeline/${t.slug}/`, title: `${t.year}: ${t.title}`, desc: t.summary, type: "timeline", index: true, subject: t.subject });
  for (const p of corePages) r.push({ path: `/${p.slug}/`, title: p.title, desc: p.desc, type: "static", index: true });
  r.push({ path: "/authors/editorial-team/", title: "AI + Mysteries Editorial Team", desc: "Author archive for the editorial team. No invented experts or credentials.", type: "author", index: true });
  r.push({ path: "/search/", title: "Search", desc: "Search articles, investigations, glossary terms and categories.", type: "search", index: false });
  r.push({ path: "/admin/", title: "Admin Dashboard", desc: "CMS dashboard with real content counts. Database persistence is pending configuration.", type: "admin", index: false });
  const seen = new Map<string, RouteInfo>();
  for (const x of r) if (!seen.has(x.path)) seen.set(x.path, x);
  const routes = [...seen.values()];
  // Meta description hygiene: unique, 70-170 chars, meaning preserved.
  const counts = new Map<string, number>();
  for (const x of routes) counts.set(x.desc, (counts.get(x.desc) || 0) + 1);
  for (const x of routes) {
    let d = x.desc.trim();
    const dup = (counts.get(x.desc) || 0) > 1;
    const limit = dup ? 118 : 170;
    if (d.length > limit) { const cut = d.slice(0, limit - 3); d = `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}.`; }
    if (dup) d = `${d.replace(/\.$/, "")} (${x.path.replace(/\//g, " ").trim()}).`;
    if (d.length < 70) d = `${d.replace(/\.$/, "")}. Evidence, chronology, key questions and related reading on this site.`;
    if (d.length > 170) { const cut = d.slice(0, 167); d = `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}.`; }
    x.desc = d;
  }
  return routes;
}
export const indexableRoutes = () => allRoutes().filter((x) => x.index);
