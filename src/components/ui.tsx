import Link from "next/link";
import type { Article, Investigation, GlossaryTerm } from "@/lib/content";
import { evidenceShort } from "@/lib/site";

export const labelColor: Record<string, string> = {
  "Verified evidence": "#42B883", "Strong supporting evidence": "#38C9D9",
  "Plausible hypothesis": "#8B7CFF", "Disputed interpretation": "#E6AA55",
  "Speculation": "#E46C78", "Unresolved": "#A5B0C0",
};
function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
}

export function EvidenceChip({ label }: { label: string }) {
  const c = labelColor[label] || "#A5B0C0";
  return <span className="chip" style={{ borderColor: c, color: c }}>{label} · {evidenceShort[label] || label}</span>;
}
export function Breadcrumbs({ trail }: { trail: [string, string][] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs mono mb-6" style={{ color: "var(--muted)" }}>
      <Link href="/" className="hover:text-[#38C9D9]">Home</Link>
      {trail.map(([label, href]) => (
        <span key={href}> <span aria-hidden>/</span> <Link href={href} className="hover:text-[#38C9D9]">{label}</Link></span>
      ))}
    </nav>
  );
}
export function ArticleCard({ a }: { a: Article }) {
  return (
    <article className="card p-5 reveal">
      {a.thumbnail && (
        <Link href={`/articles/${a.slug}/`} aria-label={a.title}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.thumbnail} alt={a.thumbnailAlt || a.title} width={1200} height={630} loading="lazy" className="w-full h-auto rounded-xl mb-4" />
        </Link>
      )}
      <span className="eyebrow">{a.category.replace(/-/g, " ")}</span>
      <h2 className="font-display font-semibold text-lg mt-2 leading-snug"><Link href={`/articles/${a.slug}/`} className="hover:text-[#38C9D9]">{a.title}</Link></h2>
      <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--muted)" }}>{a.dek}</p>
      <p className="text-xs mono mt-3" style={{ color: "var(--muted)" }}>{a.readMins} min read · Editorial Team</p>
    </article>
  );
}
export function InvestigationCard({ i }: { i: Investigation }) {
  return (
    <article className="card p-5 reveal">
      <div className="flex flex-wrap gap-2"><span className="chip">{i.subject}</span><span className="chip">{i.status}</span></div>
      <h2 className="font-display font-semibold text-lg mt-3 leading-snug"><Link href={`/investigations/${i.slug}/`} className="hover:text-[#38C9D9]">{i.title}</Link></h2>
      <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--muted)" }}>{i.dek}</p>
      <div className="mt-3"><EvidenceChip label={i.evidenceLabel} /></div>
    </article>
  );
}
export function GlossaryCard({ g }: { g: GlossaryTerm }) {
  return (
    <article className="card p-5 reveal">
      <span className="chip">{g.level}</span>
      <h2 className="font-display font-semibold text-lg mt-2"><Link href={`/research-library/glossary/${g.slug}/`} className="hover:text-[#38C9D9]">{g.term}</Link></h2>
      <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--muted)" }}>{g.definition}</p>
    </article>
  );
}
export function EvidencePanel({ i }: { i: Investigation }) {
  const cols: [string, string[]][] = [
    ["What we know", i.confirmedFacts],
    ["What researchers propose", i.theories.map((t) => `${t.name}: ${t.explanation}`)],
    ["What remains uncertain", i.unanswered],
    ["What the evidence does not establish", [
      "It does not establish claims beyond the confirmed facts listed here.",
      i.subject === "AI" ? "Human-like language alone does not establish consciousness, feelings or understanding." : "An unexplained gap does not by itself establish a paranormal or extraordinary cause.",
      "Speculation stays labelled as speculation until testable evidence arrives.",
    ]],
  ];
  return (
    <section aria-label="Evidence panel" className="card p-6 my-8">
      <p className="eyebrow">Evidence panel</p>
      <h2 className="font-display text-2xl font-bold mt-1">Known, proposed, uncertain</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-5">
        {cols.map(([title, items]) => (
          <div key={title}>
            <h3 className="font-display font-semibold mb-2">{title}</h3>
            <ul className="grid gap-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {items.map((x, k) => <li key={k} className="border-l-2 pl-3" style={{ borderColor: "var(--border)" }}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Faqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  if (!faqs.length) return null;
  return (
    <section id="frequently-asked-questions" aria-label="Frequently asked questions" className="my-10">
      <h2 className="font-display text-2xl font-bold mb-4">Frequently asked questions</h2>
      <div className="grid gap-3">
        {faqs.map((f) => (
          <details key={f.q} id={headingId(f.q)} className="faq card p-5">
            <summary className="font-display font-semibold flex justify-between gap-4 cursor-pointer" aria-label={`Toggle answer: ${f.q}`}>{f.q}<span className="faq-plus" aria-hidden>+</span></summary>
            <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function NewsletterBlock() {
  return (
    <section className="card p-8 text-center reveal" aria-label="Newsletter">
      <p className="eyebrow">Newsletter</p>
      <h2 className="font-display text-3xl font-bold mt-2">Curiosity Never Ends.</h2>
      <p className="mt-3 max-w-xl mx-auto text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        One evidence aware briefing on AI discoveries and open investigations. The newsletter activates when a provider is connected, so no email is collected or stored yet.
      </p>
      <Link href="/newsletter/" className="btn btn-primary mt-5">See newsletter details</Link>
    </section>
  );
}
export function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="mb-7 reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">{title}</h2>
      {desc && <p className="mt-2 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>}
    </div>
  );
}
