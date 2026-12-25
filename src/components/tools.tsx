"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { investigations, glossary, timeline, articles } from "@/lib/content";
import { evidenceLabels, statuses } from "@/lib/site";
import { InvestigationCard, EvidenceChip } from "./ui";

const subjects = ["All", "AI", "Science", "Technology", "History"];

export function MysteryExplorer() {
  const [subject, setSubject] = useState("All");
  const [status, setStatus] = useState("All");
  const [label, setLabel] = useState("All");
  const list = investigations.filter((i) =>
    (subject === "All" || i.subject === subject) &&
    (status === "All" || i.status === status) &&
    (label === "All" || i.evidenceLabel === label));
  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-6" role="group" aria-label="Filters">
        <label className="text-sm">Subject <select value={subject} onChange={(e) => setSubject(e.target.value)}>{subjects.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm">Status <select value={status} onChange={(e) => setStatus(e.target.value)}><option>All</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm">Evidence <select value={label} onChange={(e) => setLabel(e.target.value)}><option>All</option>{evidenceLabels.map((s) => <option key={s}>{s}</option>)}</select></label>
        <span className="chip self-center">{list.length} of {investigations.length} investigations</span>
      </div>
      {list.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.map((i) => <InvestigationCard key={i.slug} i={i} />)}</div>
        : <p className="card p-6">No investigations match those filters. Try widening the subject or status.</p>}
    </div>
  );
}

export function EvidenceExplorer() {
  const [label, setLabel] = useState<string>("Verified evidence");
  const list = investigations.filter((i) => i.evidenceLabel === label || i.evidence.some((e) => e.label === label));
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Evidence label">
        {evidenceLabels.map((l) => (
          <button key={l} onClick={() => setLabel(l)} className="btn !py-2 !px-4 text-sm" style={label === l ? { background: "linear-gradient(90deg,#8B7CFF,#38C9D9)", color: "#080B12", fontWeight: 700 } : { border: "1px solid var(--border)" }}>{l}</button>
        ))}
      </div>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>Evidence labels describe the state of evidence, never a probability score. {list.length} investigations carry or cite this label.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.map((i) => <InvestigationCard key={i.slug} i={i} />)}</div>
      {!list.length && <p className="card p-6">No investigations currently carry this label.</p>}
    </div>
  );
}

export function TheoryComparison() {
  const [slug, setSlug] = useState(investigations[0]?.slug || "");
  const inv = investigations.find((i) => i.slug === slug);
  return (
    <div>
      <label className="text-sm block mb-6">Investigation{" "}
        <select value={slug} onChange={(e) => setSlug(e.target.value)} className="max-w-full">
          {investigations.map((i) => <option key={i.slug} value={i.slug}>{i.title}</option>)}
        </select>
      </label>
      {inv && (
        <>
          <p className="mb-4"><Link href={`/investigations/${inv.slug}/`} className="underline" style={{ color: "var(--secondary)" }}>Open the full investigation: {inv.title}</Link></p>
          <div className="overflow-x-auto card">
            <table className="w-full text-sm min-w-[720px]">
              <thead><tr className="text-left border-b" style={{ borderColor: "var(--border)" }}>
                {["Explanation", "Supporting evidence", "Contradictory evidence", "Scientific status"].map((h) => <th key={h} className="p-4 font-display">{h}</th>)}
              </tr></thead>
              <tbody>
                {inv.theories.map((t) => (
                  <tr key={t.name} className="border-b align-top" style={{ borderColor: "var(--border)" }}>
                    <td className="p-4"><strong className="font-display">{t.name}</strong><p className="mt-1" style={{ color: "var(--muted)" }}>{t.explanation}</p></td>
                    <td className="p-4" style={{ color: "var(--muted)" }}>{t.support}</td>
                    <td className="p-4" style={{ color: "var(--muted)" }}>{t.against}</td>
                    <td className="p-4"><EvidenceChip label={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export function TimelineTool() {
  const [subject, setSubject] = useState("All");
  const list = timeline.filter((t) => subject === "All" || t.subject === subject);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Subject filter">
        {subjects.map((s) => (
          <button key={s} onClick={() => setSubject(s)} className="btn !py-2 !px-4 text-sm" style={subject === s ? { background: "linear-gradient(90deg,#8B7CFF,#38C9D9)", color: "#080B12", fontWeight: 700 } : { border: "1px solid var(--border)" }}>{s}</button>
        ))}
        <span className="chip self-center">{list.length} milestones</span>
      </div>
      <ol className="relative border-l ml-2 grid gap-6" style={{ borderColor: "var(--border)" }}>
        {list.map((t) => (
          <li key={t.slug} className="pl-6 relative">
            <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full" style={{ background: "var(--secondary)" }} aria-hidden />
            <span className="mono text-sm" style={{ color: "var(--secondary)" }}>{t.year}</span>{" "}
            <span className="chip">{t.subject}</span>
            <h3 className="font-display font-semibold text-lg mt-1"><Link href={`/tools/scientific-timeline/${t.slug}/`} className="hover:text-[#38C9D9]">{t.title}</Link></h3>
            <p className="text-sm mt-1 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>{t.summary}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ConceptExplainer() {
  const [slug, setSlug] = useState(glossary[0]?.slug || "");
  const [level, setLevel] = useState("Beginner");
  const term = glossary.find((g) => g.slug === slug);
  return (
    <div className="card p-6">
      <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>Explains concepts from this platform&apos;s structured glossary. It is a local content tool, not a live AI model.</p>
      <div className="flex flex-wrap gap-3 mb-5">
        <label className="text-sm">Concept <select value={slug} onChange={(e) => setSlug(e.target.value)}>{glossary.map((g) => <option key={g.slug} value={g.slug}>{g.term}</option>)}</select></label>
        <div role="group" aria-label="Level" className="flex gap-2">
          {["Beginner", "Intermediate", "Advanced"].map((l) => (
            <button key={l} onClick={() => setLevel(l)} className="btn !py-2 !px-3 text-sm" style={level === l ? { background: "linear-gradient(90deg,#8B7CFF,#38C9D9)", color: "#080B12", fontWeight: 700 } : { border: "1px solid var(--border)" }}>{l}</button>
          ))}
        </div>
      </div>
      {term && (
        <div>
          <h3 className="font-display text-2xl font-bold">{term.term}</h3>
          <p className="mt-2 leading-relaxed">{level === "Beginner" ? term.definition : term.detail}</p>
          {level === "Advanced" && <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>Advanced note: treat any single definition as a working model. Check the linked glossary page and related investigations for evidence status and open questions before citing a claim.</p>}
          <p className="mt-4 text-sm">Related: {term.related.map((r) => {
            const g = glossary.find((x) => x.slug === r);
            return g ? <Link key={r} href={`/research-library/glossary/${g.slug}/`} className="underline mr-3" style={{ color: "var(--secondary)" }}>{g.term}</Link> : null;
          })}</p>
          <Link href={`/research-library/glossary/${term.slug}/`} className="btn btn-ghost mt-4 !py-2 !px-4 text-sm">Full glossary page</Link>
        </div>
      )}
    </div>
  );
}

export function CipherDecoder() {
  const [text, setText] = useState("Wklv lv d vhfuhw phvvdjh");
  const [shift, setShift] = useState(3);
  const decode = (s: string, n: number) => s.replace(/[a-z]/gi, (c) => {
    const base = c <= "Z" ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base - n) % 26 + 26) % 26 + base);
  });
  const out = useMemo(() => decode(text, shift), [text, shift]);
  return (
    <div className="card p-6 grid gap-4">
      <label className="text-sm">Cipher text<textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="w-full mt-1" /></label>
      <label className="text-sm">Caesar shift: <strong>{shift}</strong>
        <input type="range" min={0} max={25} value={shift} onChange={(e) => setShift(+e.target.value)} className="w-full" aria-label="Caesar shift" />
      </label>
      <div className="flex gap-2">
        <button className="btn btn-ghost !py-2 !px-4 text-sm" onClick={() => setShift(13)}>ROT13</button>
        <button className="btn btn-ghost !py-2 !px-4 text-sm" onClick={() => setShift(3)}>Classic Caesar (3)</button>
      </div>
      <div><p className="eyebrow mb-1">Decoded</p><p className="mono text-lg break-words">{out || "Type cipher text above."}</p></div>
      <p className="text-sm" style={{ color: "var(--muted)" }}>Runs entirely in your browser. Try every shift: real language appears at exactly one of them, which is why Caesar ciphers fell to frequency analysis.</p>
    </div>
  );
}

const quiz = [
  { q: "A language model writes a moving poem about being conscious. What does that establish?", options: ["It is conscious", "It can produce human-like language; consciousness is not established", "It is lying"], answer: 1, why: "Models are trained on human text about consciousness. Fluent language is evidence of pattern learning, not of inner experience." },
  { q: "What does an evidence label of Speculation mean on this platform?", options: ["Probably true", "Unverified: an idea without testable supporting evidence yet", "Disproven"], answer: 1, why: "Speculation is labelled Unverified. It is neither established nor disproven; it awaits evidence." },
  { q: "Dark matter is inferred mainly from what?", options: ["Direct photographs", "Gravitational effects that visible matter cannot explain", "Ancient records"], answer: 1, why: "Galaxy rotation, lensing and cosmic structure point to unseen mass. Its particle nature remains unresolved." },
  { q: "In machine learning, overfitting means the model:", options: ["Memorises training examples and generalises poorly", "Trains too fast", "Uses too little data storage"], answer: 0, why: "Overfit models perform well on training data but poorly on new examples." },
  { q: "The Wow! signal of 1977 was:", options: ["A confirmed alien message", "A strong narrowband radio signal, never repeated, source unresolved", "A hoax admitted later"], answer: 1, why: "It was detected once at Ohio State's Big Ear telescope and never seen again despite follow-up searches." },
  { q: "Hallucination in AI means the model:", options: ["Sees images that are not there", "States falsehoods confidently as if true", "Refuses to answer"], answer: 1, why: "Language models predict plausible text; plausibility and truth are different objectives." },
];
export function QuizTool() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const done = Object.keys(answers).length;
  const score = quiz.filter((q, i) => answers[i] === q.answer).length;
  return (
    <div className="grid gap-5">
      <p className="chip justify-self-start">{done} of {quiz.length} answered{done === quiz.length ? ` · Score ${score}/${quiz.length}` : ""}</p>
      {quiz.map((q, i) => (
        <fieldset key={q.q} className="card p-5">
          <legend className="font-display font-semibold px-1">{i + 1}. {q.q}</legend>
          <div className="grid gap-2 mt-3">
            {q.options.map((o, k) => {
              const picked = answers[i] === k;
              const state = answers[i] === undefined ? "" : k === q.answer ? "border-[#42B883]" : picked ? "border-[#E46C78]" : "";
              return (
                <button key={o} onClick={() => setAnswers({ ...answers, [i]: k })} className={`text-left rounded-xl border px-4 py-3 text-sm ${state}`} style={{ borderColor: state ? undefined : "var(--border)", background: picked ? "rgba(139,124,255,.14)" : "transparent" }}>{o}</button>
              );
            })}
          </div>
          {answers[i] !== undefined && <p className="text-sm mt-3" style={{ color: "var(--muted)" }}>{answers[i] === q.answer ? "Correct. " : "Not quite. "}{q.why}</p>}
        </fieldset>
      ))}
      {done === quiz.length && <button className="btn btn-primary justify-self-start" onClick={() => setAnswers({})}>Retake quiz</button>}
    </div>
  );
}

export function ResearchAssistant() {
  const [q, setQ] = useState("");
  const [ran, setRan] = useState(false);
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
  const hits = useMemo(() => {
    if (!terms.length) return [];
    const score = (text: string) => terms.reduce((n, t) => n + (text.toLowerCase().includes(t) ? 1 : 0), 0);
    return [
      ...investigations.map((i) => ({ title: i.title, href: `/investigations/${i.slug}/`, kind: "Investigation", text: `${i.title} ${i.question} ${i.dek} ${i.currentUnderstanding}`, note: `${i.status} · ${i.evidenceLabel}` })),
      ...articles.map((a) => ({ title: a.title, href: `/articles/${a.slug}/`, kind: "Article", text: `${a.title} ${a.dek}`, note: `${a.readMins} min read` })),
      ...glossary.map((g) => ({ title: g.term, href: `/research-library/glossary/${g.slug}/`, kind: "Glossary", text: `${g.term} ${g.definition}`, note: g.level })),
    ].map((h) => ({ ...h, s: score(h.text) })).filter((h) => h.s > 0).sort((a, b) => b.s - a.s).slice(0, 8);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  return (
    <div className="card p-6">
      <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
        Honest label: this assistant searches <strong>this platform&apos;s published content</strong> locally and returns structured results with evidence status. A live AI provider connection is pending credentials, so it never invents references or answers beyond the archive.
      </p>
      <form onSubmit={(e) => { e.preventDefault(); setRan(true); }} className="flex flex-wrap gap-3">
        <input value={q} onChange={(e) => { setQ(e.target.value); setRan(false); }} placeholder="Ask about AI consciousness, dark matter, ciphers..." className="flex-1 min-w-[240px]" aria-label="Research question" />
        <button className="btn btn-primary" type="submit">Search the archive</button>
      </form>
      {ran && (
        <div className="mt-6 grid gap-3">
          {hits.length ? hits.map((h) => (
            <div key={h.href} className="border rounded-xl p-4" style={{ borderColor: "var(--border)" }}>
              <span className="chip">{h.kind}</span> <span className="chip">{h.note}</span>
              <h3 className="font-display font-semibold mt-2"><Link href={h.href} className="hover:text-[#38C9D9]">{h.title}</Link></h3>
            </div>
          )) : <p>No archive content matches that question yet. Try terms like consciousness, hallucination, dark matter or cipher, or <Link href="/suggest-a-mystery/" className="underline" style={{ color: "var(--secondary)" }}>suggest this mystery</Link>.</p>}
          <p className="text-xs" style={{ color: "var(--muted)" }}>Limitations: results cover only published platform content. Absence of a result is not evidence about the question itself.</p>
        </div>
      )}
    </div>
  );
}

export function PaperExplainer() {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [out, setOut] = useState<string[]>([]);
  const analyse = () => {
    const sentences = abstract.split(/(?<=[.!?])\s+/).filter(Boolean);
    const words = abstract.trim().split(/\s+/).filter(Boolean).length;
    setOut([
      `Title recorded: ${title || "(untitled)"}`,
      `Abstract length: ${words} words in ${sentences.length} sentences. This is a local structural reading aid, not AI extraction.`,
      `Opening claim to test: ${sentences[0] || "Paste an abstract to begin."}`,
      `Closing claim to test: ${sentences[sentences.length - 1] || ""}`,
      "Checklist: What was measured? Against what baseline? On what data? Were limitations stated? Has it been replicated?",
      "Automated paper parsing is planned and pending an AI provider connection. Nothing you paste leaves your browser.",
    ]);
  };
  return (
    <div className="card p-6 grid gap-4">
      <p className="text-sm" style={{ color: "var(--muted)" }}>Structured reading framework that runs locally in your browser. It does not fake AI extraction: full automated explanation activates when an AI provider is connected.</p>
      <label className="text-sm">Paper title<input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full mt-1" placeholder="Paste the paper title" /></label>
      <label className="text-sm">Abstract<textarea value={abstract} onChange={(e) => setAbstract(e.target.value)} rows={6} className="w-full mt-1" placeholder="Paste the abstract here. It stays in your browser." /></label>
      <button className="btn btn-primary justify-self-start" onClick={analyse}>Build reading framework</button>
      {out.length > 0 && <ul className="grid gap-2 text-sm" style={{ color: "var(--muted)" }}>{out.map((o) => <li key={o} className="border-l-2 pl-3" style={{ borderColor: "var(--secondary)" }}>{o}</li>)}</ul>}
    </div>
  );
}
