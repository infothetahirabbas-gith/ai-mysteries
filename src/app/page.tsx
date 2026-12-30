import Link from "next/link";
import { articles, investigations, glossary, timeline } from "@/lib/content";
import { hubs } from "@/lib/site";
import { ArticleCard, InvestigationCard, GlossaryCard, SectionHead, NewsletterBlock, EvidenceChip } from "@/components/ui";
import { MysteryExplorer } from "@/components/tools";

function OrbitArt() {
  return (
    <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] mx-auto" aria-hidden>
      <div className="absolute inset-0 rounded-full starfield" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full animate-orbit" style={{ transformOrigin: "50% 50%" }}>
        <ellipse cx="200" cy="200" rx="185" ry="72" fill="none" stroke="#8B7CFF" strokeWidth="1.6" strokeDasharray="5 7" transform="rotate(-24 200 200)" />
        <circle cx="368" cy="128" r="6" fill="#F4F6FC" />
      </svg>
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full animate-orbit-rev" style={{ transformOrigin: "50% 50%" }}>
        <ellipse cx="200" cy="200" rx="150" ry="56" fill="none" stroke="#38C9D9" strokeWidth="1.4" strokeDasharray="3 6" transform="rotate(28 200 200)" />
        <circle cx="66" cy="268" r="4.5" fill="#38C9D9" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-mark.png" alt="AI + Mysteries logo: neural core inside orbiting rings" fetchPriority="high" width={190} height={190} className="rounded-[42px] animate-floaty animate-pulse-glow" />
      </div>
    </div>
  );
}

export default function Home() {
  const featured = investigations[0];
  const aiArticles = articles.filter((a) => a.category.includes("artificial") || a.category === "explain").slice(0, 3);
  const mysteryInv = investigations.filter((i) => i.subject !== "AI").slice(0, 3);
  const aiInv = investigations.filter((i) => i.subject === "AI").slice(0, 3);
  const universe = hubs.filter((h) => ["artificial-intelligence", "ai-mysteries", "science-mysteries", "technology-mysteries", "future-technology", "research-library"].includes(h.slug));
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 starfield opacity-70" aria-hidden />
        <div className="absolute -top-40 left-1/3 w-[560px] h-[560px] rounded-full blur-3xl opacity-25" style={{ background: "#8B7CFF" }} aria-hidden />
        <div className="relative max-w-7xl mx-auto px-4 pt-16 pb-14 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow">Discover · Understand · Investigate</p>
            <h1 className="font-display text-5xl sm:text-6xl font-bold leading-[1.04] mt-3">
              Explore What We Know. <span className="grad-text">Investigate What We Don&apos;t.</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed max-w-xl" style={{ color: "var(--muted)" }}>
              How artificial intelligence really works, and the greatest unsolved mysteries in science, technology and history. Every claim carries an evidence label.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/investigations/" className="btn btn-primary">Explore Mysteries</Link>
              <Link href="/artificial-intelligence/" className="btn btn-ghost">Discover AI</Link>
            </div>
            <form action="/search/" method="get" className="flex gap-2 mt-7 max-w-lg" role="search">
              <input name="q" placeholder="Search investigations, articles, glossary..." className="flex-1" aria-label="Search the platform" />
              <button className="btn btn-ghost" type="submit">Search</button>
            </form>
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="chip">{investigations.length} investigations</span>
              <span className="chip">{articles.length} articles</span>
              <span className="chip">{glossary.length} glossary terms</span>
              <span className="chip">{timeline.length} timeline milestones</span>
            </div>
          </div>
          <div>
            <OrbitArt />
            {featured && (
              <article className="card p-5 -mt-6 relative z-10 max-w-md mx-auto">
                <p className="eyebrow">Featured investigation</p>
                <h2 className="font-display font-bold text-xl mt-1"><Link href={`/investigations/${featured.slug}/`} className="hover:text-[#38C9D9]">{featured.title}</Link></h2>
                <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{featured.dek}</p>
                <div className="flex flex-wrap gap-2 mt-3"><span className="chip">{featured.status}</span><EvidenceChip label={featured.evidenceLabel} /></div>
              </article>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 grid gap-20 mt-6">
        <section>
          <SectionHead eyebrow="Explore" title="Explore the Universe of AI" desc="Six gateways into the platform, from AI fundamentals to the research library." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {universe.map((h) => (
              <article key={h.slug} className="card p-6 reveal">
                <p className="eyebrow">{h.tagline}</p>
                <h3 className="font-display font-bold text-xl mt-2"><Link href={`/${h.slug}/`} className="hover:text-[#38C9D9]">{h.name}</Link></h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--muted)" }}>{h.desc}</p>
                <p className="text-xs mono mt-3" style={{ color: "var(--muted)" }}>{h.subs.length} topic areas</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHead eyebrow="Unanswered questions" title="Inside the AI Mystery" desc="Consciousness, emergence, deception: the questions researchers argue about, with evidence status on every claim." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{aiInv.map((i) => <InvestigationCard key={i.slug} i={i} />)}</div>
        </section>

        <section>
          <SectionHead eyebrow="Discoveries" title="Latest AI Discoveries and Explainers" desc="Editorial selection from the published archive. No invented popularity counts, ever." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{(aiArticles.length ? aiArticles : articles.slice(0, 3)).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </section>

        <section>
          <SectionHead eyebrow="Deep science" title="Science Mysteries Under Investigation" desc="Dark matter, signals from deep space, vanished ships and undeciphered books." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{mysteryInv.map((i) => <InvestigationCard key={i.slug} i={i} />)}</div>
        </section>

        {featured && (
          <section className="card p-7 reveal" aria-label="Inside the investigation">
            <p className="eyebrow">Inside the investigation</p>
            <h2 className="font-display text-3xl font-bold mt-1">{featured.question}</h2>
            <div className="grid md:grid-cols-4 gap-5 mt-6 text-sm">
              <div><h3 className="font-display font-semibold mb-2" style={{ color: "#42B883" }}>Known</h3><ul className="grid gap-2" style={{ color: "var(--muted)" }}>{featured.confirmedFacts.slice(0, 3).map((f) => <li key={f}>{f}</li>)}</ul></div>
              <div><h3 className="font-display font-semibold mb-2" style={{ color: "#E6AA55" }}>Unexplained</h3><ul className="grid gap-2" style={{ color: "var(--muted)" }}>{featured.unanswered.slice(0, 3).map((f) => <li key={f}>{f}</li>)}</ul></div>
              <div><h3 className="font-display font-semibold mb-2" style={{ color: "#38C9D9" }}>Evidence</h3><div className="grid gap-2">{featured.evidence.slice(0, 3).map((e) => <EvidenceChip key={e.text} label={e.label} />)}</div></div>
              <div><h3 className="font-display font-semibold mb-2" style={{ color: "#8B7CFF" }}>Status</h3><p style={{ color: "var(--muted)" }}>{featured.status}. Last verified {featured.lastVerified}.</p>
                <Link href={`/investigations/${featured.slug}/`} className="btn btn-primary mt-4 !py-2 !px-4 text-sm">Open case file</Link></div>
            </div>
          </section>
        )}

        <section>
          <SectionHead eyebrow="Understand AI" title="Learning Pathways" desc="Start with fundamentals, then go deeper. Each pathway is a real route through published pages." />
          <div className="grid md:grid-cols-3 gap-5">
            {[
              ["Beginner pathway", "AI fundamentals, machine learning, how AI works.", "/explain/how-ai-works/"],
              ["Intermediate pathway", "Neural networks, transformers, large language models.", "/artificial-intelligence/large-language-models/"],
              ["Advanced pathway", "Interpretability, emergence, alignment and open questions.", "/ai-mysteries/ai-interpretability/"],
            ].map(([t, d, href]) => (
              <article key={t} className="card p-6 reveal">
                <h3 className="font-display font-bold text-lg">{t}</h3>
                <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{d}</p>
                <Link href={href} className="btn btn-ghost mt-4 !py-2 !px-4 text-sm">Start pathway</Link>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHead eyebrow="Research spotlight" title="From the Research Library" desc="Glossary terms and research briefs that anchor every investigation." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{glossary.slice(0, 4).map((g) => <GlossaryCard key={g.slug} g={g} />)}</div>
        </section>

        <section className="card p-7 reveal">
          <p className="eyebrow">Technology of tomorrow</p>
          <h2 className="font-display text-3xl font-bold mt-1">Scenarios, labelled as scenarios</h2>
          <p className="mt-3 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>
            AGI, superintelligence and brain computer interfaces are explored as forecasts and scenarios with stated uncertainty, never presented as settled fact.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link href="/future-technology/artificial-general-intelligence/" className="btn btn-ghost !py-2 !px-4 text-sm">Artificial General Intelligence</Link>
            <Link href="/future-technology/superintelligence/" className="btn btn-ghost !py-2 !px-4 text-sm">Superintelligence</Link>
            <Link href="/future-technology/brain-computer-interfaces/" className="btn btn-ghost !py-2 !px-4 text-sm">Brain Computer Interfaces</Link>
          </div>
        </section>

        <section>
          <SectionHead eyebrow="Interactive" title="Mystery Explorer" desc="Filter every investigation by subject, status and evidence label, right here." />
          <MysteryExplorer />
        </section>

        <section>
          <SectionHead eyebrow="Editorial selection" title="Most Explored Topics" desc="Chosen by the editors, not by invented traffic numbers. Popularity analytics activate only with a real analytics account." />
          <div className="flex flex-wrap gap-2">
            {hubs.flatMap((h) => h.subs.slice(0, 2).map((s) => (
              <Link key={`${h.slug}-${s.slug}`} href={`/${h.slug}/${s.slug}/`} className="chip !py-2 !px-4 text-sm hover:border-[#38C9D9]">{s.name}</Link>
            )))}
          </div>
        </section>

        <section className="card p-7 reveal">
          <p className="eyebrow">Expert and research perspectives</p>
          <h2 className="font-display text-3xl font-bold mt-1">How we judge a claim</h2>
          <p className="mt-3 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>
            No invented experts, no borrowed endorsements. Every investigation separates confirmed facts, competing explanations and speculation, labels the evidence, and states what the evidence does not establish.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link href="/research-methodology/" className="btn btn-ghost !py-2 !px-4 text-sm">Research methodology</Link>
            <Link href="/fact-checking-policy/" className="btn btn-ghost !py-2 !px-4 text-sm">Fact checking policy</Link>
            <Link href="/editorial-policy/" className="btn btn-ghost !py-2 !px-4 text-sm">Editorial policy</Link>
          </div>
        </section>

        <section>
          <SectionHead eyebrow="Latest articles" title="From the Archive" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{articles.slice(3, 9).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </section>

        <NewsletterBlock />

        <section className="text-center py-8 reveal">
          <h2 className="font-display text-4xl font-bold">The next mystery is already open.</h2>
          <p className="mt-3" style={{ color: "var(--muted)" }}>Pick a case file and follow the evidence.</p>
          <div className="flex justify-center gap-3 mt-6">
            <Link href="/investigations/open-investigations/" className="btn btn-primary">Open investigations</Link>
            <Link href="/tools/" className="btn btn-ghost">Try the tools</Link>
          </div>
        </section>
      </div>
    </>
  );
}
