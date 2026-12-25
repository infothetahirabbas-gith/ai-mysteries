"use client";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { allRoutes } from "@/lib/routes";

function fuzzyScore(text: string, q: string): number {
  const t = text.toLowerCase();
  if (t.includes(q)) return 3;
  // subsequence match for typo tolerance
  let i = 0;
  for (const c of t) if (c === q[i]) i++;
  return i === q.length && q.length > 3 ? 1 : 0;
}
function highlight(text: string, q: string) {
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return text;
  return <>{text.slice(0, idx)}<mark>{text.slice(idx, idx + q.length)}</mark>{text.slice(idx + q.length)}</>;
}

function SearchInner() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [type, setType] = useState("All");
  const [subject, setSubject] = useState("All");
  const [recent, setRecent] = useState<string[]>([]);
  const routes = useMemo(() => allRoutes().filter((r) => r.type !== "admin"), []);
  const types = ["All", ...new Set(routes.map((r) => r.type))];

  useEffect(() => {
    try { setRecent(JSON.parse(localStorage.getItem("am-recent-searches") || "[]")); } catch { setRecent([]); }
  }, []);
  const remember = (term: string) => {
    if (!term.trim()) return;
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 6);
    setRecent(next);
    try { localStorage.setItem("am-recent-searches", JSON.stringify(next)); } catch { /* local only */ }
  };

  const query = q.trim().toLowerCase();
  const results = routes
    .filter((r) => type === "All" || r.type === type)
    .filter((r) => subject === "All" || r.subject === subject)
    .map((r) => ({ r, s: query ? fuzzyScore(`${r.title} ${r.desc}`, query) : 1 }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 40);
  const suggestions = query.length > 1
    ? routes.filter((r) => r.title.toLowerCase().includes(query)).slice(0, 5)
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <p className="eyebrow">Search</p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">Search the archive</h1>
      <p className="mt-3" style={{ color: "var(--muted)" }}>{routes.length} pages indexed across articles, investigations, glossary, categories and tools. Typo tolerant, with filters.</p>
      <form className="flex flex-wrap gap-3 mt-7" onSubmit={(e) => { e.preventDefault(); remember(q); }} role="search">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: consciousness, dark matter, cipher, hallucination..." className="flex-1 min-w-[240px]" aria-label="Search query" list="search-suggestions" />
        <datalist id="search-suggestions">{suggestions.map((s) => <option key={s.path} value={s.title} />)}</datalist>
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Type filter">{types.map((t) => <option key={t}>{t}</option>)}</select>
        <select value={subject} onChange={(e) => setSubject(e.target.value)} aria-label="Subject filter">
          {["All", "AI", "Science", "Technology", "History"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-primary" type="submit">Search</button>
      </form>
      {recent.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 items-center">
          <span className="text-xs mono" style={{ color: "var(--muted)" }}>Recent (stored only in your browser):</span>
          {recent.map((r) => <button key={r} className="chip hover:border-[#38C9D9]" onClick={() => setQ(r)}>{r}</button>)}
          <button className="chip" onClick={() => { setRecent([]); try { localStorage.removeItem("am-recent-searches"); } catch { /* noop */ } }}>Clear</button>
        </div>
      )}
      <p className="chip mt-6">{results.length} results{query ? ` for "${q}"` : ""}</p>
      <div className="grid gap-3 mt-4">
        {results.map(({ r }) => (
          <article key={r.path} className="card p-4">
            <span className="chip">{r.type}</span>{r.subject && <span className="chip ml-2">{r.subject}</span>}{r.status && <span className="chip ml-2">{r.status}</span>}
            <h2 className="font-display font-semibold text-lg mt-2"><Link href={r.path} className="hover:text-[#38C9D9]">{highlight(r.title, query)}</Link></h2>
            <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>{highlight(r.desc, query)}</p>
          </article>
        ))}
        {!results.length && (
          <div className="card p-6">
            <h2 className="font-display font-bold text-xl">No matches in the archive</h2>
            <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>Try a shorter term, or start from an editorial selection:</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {["consciousness", "dark matter", "hallucination", "cipher", "neural network"].map((t) => (
                <button key={t} className="chip hover:border-[#38C9D9]" onClick={() => setQ(t)}>{t}</button>
              ))}
              <Link href="/suggest-a-mystery/" className="chip hover:border-[#38C9D9]">Suggest this mystery</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-16">Loading search...</div>}><SearchInner /></Suspense>;
}
