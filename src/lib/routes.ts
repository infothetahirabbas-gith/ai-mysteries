import { hubs, corePages } from "./site";
import { articles, investigations, glossary, timeline, discoveries, researchItems } from "./content";

export type RouteInfo = { path: string; title: string; desc: string; type: string; index: boolean; subject?: string; status?: string };

export function allRoutes(): RouteInfo[] {
  const r: RouteInfo[] = [
    { path: "/", title: "AI + Mysteries | Explore What We Know. Investigate What We Don't.", desc: "How artificial intelligence works and the greatest unsolved mysteries in science, technology and history, with evidence status labelled on every claim.", type: "home", index: true },
  ];
  for (const h of hubs) {
    r.push({ path: `/${h.slug}/`, title: h.name, desc: h.desc, type: "hub", index: true });
    for (const s of h.subs) r.push({ path: `/${h.slug}/${s.slug}/`, title: `${s.name} | ${h.name}`, desc: s.desc, type: "subcategory", index: true });
  }
  for (const a of articles) r.push({ path: `/articles/${a.slug}/`, title: a.title, desc: a.dek, type: "article", index: true });
  for (const i of investigations) r.push({ path: `/investigations/${i.slug}/`, title: `Investigation: ${i.title}`, desc: i.dek, type: "investigation", index: true, subject: i.subject, status: i.status });
  for (const d of discoveries) r.push({ path: `/discoveries/${d.slug}/`, title: `Discovery Brief: ${d.title}`, desc: d.dek, type: "discovery", index: true });
  for (const x of researchItems) r.push({ path: `/research/${x.slug}/`, title: `Research Brief: ${x.title}`, desc: x.dek, type: "research", index: true });
  for (const g of glossary) r.push({ path: `/research-library/glossary/${g.slug}/`, title: `${g.term}: Definition and Explanation`, desc: g.definition, type: "glossary", index: true });
  for (const t of timeline) r.push({ path: `/tools/scientific-timeline/${t.slug}/`, title: `${t.year}: ${t.title}`, desc: t.summary, type: "timeline", index: true, subject: t.subject });
  for (const p of corePages) r.push({ path: `/${p.slug}/`, title: p.title, desc: p.desc, type: "static", index: true });
  r.push({ path: "/authors/editorial-team/", title: "AI + Mysteries Editorial Team", desc: "Author archive for the editorial team. No invented experts or credentials.", type: "author", index: true });
  r.push({ path: "/search/", title: "Search", desc: "Search articles, investigations, glossary terms and categories.", type: "search", index: false });
  r.push({ path: "/admin/", title: "Admin Dashboard", desc: "CMS dashboard with real content counts. Database persistence is pending configuration.", type: "admin", index: false });
  const seen = new Map<string, RouteInfo>();
  for (const x of r) if (!seen.has(x.path)) seen.set(x.path, x);
  return [...seen.values()];
}
export const indexableRoutes = () => allRoutes().filter((x) => x.index);
