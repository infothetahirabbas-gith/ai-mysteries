import type { Metadata } from "next";
import { articles, investigations, glossary, timeline } from "@/lib/content";
import { hubs, evidenceLabels, statuses } from "@/lib/site";
import { allRoutes } from "@/lib/routes";

export const metadata: Metadata = { title: "Admin Dashboard", description: "CMS dashboard with real content counts. Database persistence pending configuration.", robots: { index: false, follow: false } };

export default function Admin() {
  const routes = allRoutes();
  const evidenceCount = investigations.reduce((n, i) => n + i.evidence.length, 0);
  const theoryCount = investigations.reduce((n, i) => n + i.theories.length, 0);
  const modules: [string, string, string][] = [
    ["Dashboard", `${routes.length} routes`, "Live counts from structured content"],
    ["Articles", `${articles.length} published`, "Structured content layer"],
    ["Investigations", `${investigations.length} case files`, "Evidence labelled"],
    ["Evidence", `${evidenceCount} labelled items`, "Six label taxonomy"],
    ["Hypotheses", `${theoryCount} competing explanations`, "Theory comparison ready"],
    ["Research Papers", "Briefs from archive", "Paper library pending CMS"],
    ["Discoveries", "Editorial selections", "No invented findings"],
    ["Categories", `${hubs.length} hubs, ${hubs.reduce((n, h) => n + h.subs.length, 0)} subcategories`, "Topic ownership registry in docs"],
    ["Tags", "Schema ready", "Pending database"],
    ["Authors", "1 editorial identity", "No invented experts"],
    ["Media Library", "Logo and favicon set", "Uploads pending storage"],
    ["SEO Manager", `${routes.filter((r) => r.index).length} indexable routes`, "Sitemap, robots, RSS generated"],
    ["Users & Roles", "Schema ready", "Auth backend pending"],
    ["Newsletter", "Provider pending", "No addresses collected"],
    ["Analytics", "GA4 env gated, off", "No fake metrics"],
    ["Settings", "Brand in one config file", "src/lib/site.ts"],
    ["Audit Logs", "Schema ready", "Pending database"],
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <p className="eyebrow">Admin</p>
      <h1 className="font-display text-4xl font-bold mt-2">Admin Dashboard</h1>
      <p className="mt-3 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>
        Real counts from the structured content layer. Persistent CMS writes, authentication and server enforced permissions activate when
        <span className="mono"> DATABASE_URL</span> and an auth secret are configured and <span className="mono">db/schema.sql</span> is applied.
        Until then this dashboard is read only and says so: no fake saves, no fake users.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {[
          ["Routes", routes.length], ["Articles", articles.length], ["Investigations", investigations.length],
          ["Glossary terms", glossary.length], ["Timeline events", timeline.length],
          ["Open investigations", investigations.filter((i) => i.status === "Open investigation").length],
          ["Evidence labels in use", new Set(investigations.map((i) => i.evidenceLabel)).size],
          ["Statuses in use", new Set(investigations.map((i) => i.status)).size],
        ].map(([label, n]) => (
          <div key={label} className="card p-5"><p className="font-display text-3xl font-bold">{n}</p><p className="text-sm mt-1" style={{ color: "var(--muted)" }}>{label}</p></div>
        ))}
      </div>
      <h2 className="font-display text-2xl font-bold mt-12 mb-4">CMS modules (17)</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map(([name, count, note]) => (
          <div key={name} className="card p-5">
            <h3 className="font-display font-semibold">{name}</h3>
            <p className="mt-1" style={{ color: "var(--secondary)" }}>{count}</p>
            <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>{note}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-10">
        <div className="card p-5">
          <h2 className="font-display font-bold mb-3">Evidence taxonomy</h2>
          <ul className="grid gap-2 text-sm" style={{ color: "var(--muted)" }}>
            {evidenceLabels.map((l) => <li key={l}>{l}: {investigations.filter((i) => i.evidenceLabel === l).length} investigations</li>)}
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="font-display font-bold mb-3">Investigation statuses</h2>
          <ul className="grid gap-2 text-sm" style={{ color: "var(--muted)" }}>
            {statuses.map((s) => <li key={s}>{s}: {investigations.filter((i) => i.status === s).length}</li>)}
          </ul>
        </div>
      </div>
      <p className="text-sm mt-8" style={{ color: "var(--muted)" }}>
        Pending external configuration: DATABASE_URL (PostgreSQL), AI provider key, newsletter provider, GA4 and Search Console IDs, final brand and domain.
        See docs/CMS.md and DEVELOPMENT_STATUS.md.
      </p>
    </div>
  );
}
