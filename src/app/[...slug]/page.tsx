import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hubs, corePages, site, evidenceShort } from "@/lib/site";
import { articles, investigations, glossary, timeline, articleBySlug, investigationBySlug, glossaryBySlug, timelineBySlug, discoveries, researchItems } from "@/lib/content";
import { allRoutes } from "@/lib/routes";
import { staticContent } from "@/lib/static-pages";
import { Breadcrumbs, ArticleCard, InvestigationCard, GlossaryCard, EvidencePanel, EvidenceChip, Faqs, NewsletterBlock, SectionHead } from "@/components/ui";
import { MysteryExplorer, EvidenceExplorer, TheoryComparison, TimelineTool, ConceptExplainer, CipherDecoder, QuizTool, ResearchAssistant, PaperExplainer } from "@/components/tools";
import { ReadingProgress, CopyLink } from "@/components/article-tools";

export function generateStaticParams() {
  return allRoutes()
    .filter((r) => !["/", "/search/", "/admin/"].includes(r.path))
    .map((r) => ({ slug: r.path.replace(/^\/|\/$/g, "").split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;
  const route = allRoutes().find((r) => r.path === path);
  if (!route) return {};
  const art = slug[0] === "articles" && slug.length === 2 ? articleBySlug(slug[1]) : undefined;
  const ogImg = art?.thumbnail || "/og-image.png";
  return {
    title: route.title, description: route.desc,
    alternates: { canonical: route.canonical || path },
    openGraph: { title: route.title, description: route.desc, url: `${site.url}${path}`, siteName: site.name, type: route.type === "article" || route.type === "investigation" ? "article" : "website", images: [{ url: ogImg, width: 1200, height: 630, alt: art?.thumbnailAlt || "AI + Mysteries" }] },
    twitter: { card: "summary_large_image", title: route.title, description: route.desc, images: [ogImg] },
    robots: route.index ? { index: true, follow: true } : { index: false, follow: true },
  };
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
}
function breadcrumbLd(trail: [string, string][]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ...trail].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${href}` })) };
}

const hubAccent: Record<string, string> = {
  "artificial-intelligence": "#38C9D9", "ai-research": "#8B7CFF", "ai-mysteries": "#E46C78",
  "science-mysteries": "#42B883", "technology-mysteries": "#E6AA55", "future-technology": "#8B7CFF",
  "investigations": "#E46C78", "discoveries": "#42B883", "explain": "#38C9D9",
  "tools": "#E6AA55", "research-library": "#8B7CFF",
};
const toolComponents: Record<string, React.ReactNode> = {
  "mystery-explorer": <MysteryExplorer />, "evidence-explorer": <EvidenceExplorer />,
  "theory-comparison": <TheoryComparison />, "scientific-timeline": <TimelineTool />,
  "ai-concept-explainer": <ConceptExplainer />, "cipher-decoder": <CipherDecoder />,
  "quiz": <QuizTool />, "ai-research-assistant": <ResearchAssistant />,
  "research-paper-explainer": <PaperExplainer />,
};

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;

  // Article detail
  if (slug[0] === "articles" && slug.length === 2) {
    const a = articleBySlug(slug[1]); if (!a) notFound();
    const hub = hubs.find((h) => h.slug === a.category);
    const related = articles.filter((x) => x.slug !== a.slug && x.category === a.category).concat(articles.filter((x) => x.slug !== a.slug && x.category !== a.category)).slice(0, 3);
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <ReadingProgress />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.dek, author: { "@type": "Organization", name: "AI + Mysteries Editorial Team" }, publisher: { "@type": "Organization", name: site.name, logo: `${site.url}/logo-mark.png` }, mainEntityOfPage: `${site.url}${path}`, ...(a.publishedAt ? { datePublished: a.publishedAt } : {}), ...(a.thumbnail ? { image: `${site.url}${a.thumbnail}` } : {}) }} />
        <JsonLd data={breadcrumbLd([[hub?.name || "Articles", hub ? `/${hub.slug}/` : "/"], [a.title, path]])} />
        {a.faqs.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
        <Breadcrumbs trail={[[hub?.name || "Articles", hub ? `/${hub.slug}/` : "/"], [a.title, path]]} />
        <div className="max-w-4xl">
          <article>
            <p className="eyebrow">{a.category.replace(/-/g, " ")}</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mt-2">{a.title}</h1>
            <p className="text-lg mt-4 leading-relaxed" style={{ color: "var(--muted)" }}>{a.dek}</p>
            <p className="text-xs mono mt-4 flex flex-wrap gap-3 items-center" style={{ color: "var(--muted)" }}>
              <span>By <Link href="/authors/editorial-team/" className="underline">Editorial Team</Link></span><span>{a.readMins} min read</span>{a.publishedAt && <span>Published {a.publishedAt}</span>}<CopyLink />
            </p>
            {a.evidenceLabel && <p className="mt-3"><EvidenceChip label={a.evidenceLabel} /></p>}
            {a.thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.thumbnail} alt={a.thumbnailAlt || a.title} width={1200} height={630} fetchPriority="high" className="w-full h-auto rounded-2xl mt-6" />
            )}
            <div className="card p-5 my-7">
              <h2 className="font-display font-bold">Key takeaways</h2>
              <ul className="grid gap-2 mt-2 text-sm" style={{ color: "var(--muted)" }}>{a.keyTakeaways.map((t) => <li key={t}>• {t}</li>)}</ul>
            </div>
            <nav aria-label="Table of Contents" className="my-7">
              <details className="toc-dropdown card p-5">
                <summary>
                  <span className="font-display font-bold">Table of Contents</span>
                  <span className="toc-arrow" aria-hidden="true">&#9662;</span>
                </summary>
                <ol className="grid gap-2 mt-3 text-sm" style={{ color: "var(--muted)" }}>
                  {a.sections.map((sec) => <li key={sec.heading}><a href={`#${headingId(sec.heading)}`} className="hover:text-[#38C9D9]">{sec.heading}</a></li>)}
                  {a.faqs.length > 0 && (
                    <li>
                      <a href="#frequently-asked-questions" className="hover:text-[#38C9D9]">Frequently asked questions</a>
                      <ul className="grid gap-1 mt-2 pl-5 list-disc">
                        {a.faqs.map((f) => <li key={f.q}><a href={`#${headingId(f.q)}`} className="hover:text-[#38C9D9]">{f.q}</a></li>)}
                      </ul>
                    </li>
                  )}
                </ol>
              </details>
            </nav>
            <div className="prose-am">
              {a.sections.map((s) => (
                <section key={s.heading} id={headingId(s.heading)}>
                  <h2>{s.heading}</h2>
                  {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                  {s.table && (
                    <figure className="my-6">
                      <div style={{ overflowX: "auto" }}>
                        <table className="w-full text-sm" style={{ borderCollapse: "collapse", minWidth: 520 }}>
                          <caption className="text-left font-display font-bold pb-3">{s.table.caption}</caption>
                          <thead><tr>{s.table.headers.map((h) => <th key={h} scope="col" className="text-left p-3" style={{ borderBottom: "2px solid var(--border, #334155)" }}>{h}</th>)}</tr></thead>
                          <tbody>{s.table.rows.map((row, ri) => <tr key={ri}>{row.map((cell, ci) => ci === 0 ? <th key={ci} scope="row" className="text-left p-3 align-top" style={{ borderBottom: "1px solid var(--border, #334155)" }}>{cell}</th> : <td key={ci} className="p-3 align-top" style={{ borderBottom: "1px solid var(--border, #334155)" }}>{cell}</td>)}</tr>)}</tbody>
                        </table>
                      </div>
                      {s.table.note && <figcaption className="text-sm mt-3" style={{ color: "var(--muted)" }}>{s.table.note}</figcaption>}
                    </figure>
                  )}
                </section>
              ))}
            </div>
            {a.sources && a.sources.length > 0 && (
              <section aria-label="Sources" className="card p-5 my-7">
                <h2 className="font-display font-bold">Sources</h2>
                <ul className="grid gap-2 mt-2 text-sm" style={{ color: "var(--muted)" }}>
                  {a.sources.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#38C9D9]">{x.label}</a></li>)}
                </ul>
              </section>
            )}
            <Faqs faqs={a.faqs} />
            <div className="card p-5 flex gap-4 items-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.png" alt="AI + Mysteries Editorial Team mark" width={52} height={52} className="rounded-xl" />
              <div>
                <h2 className="font-display font-bold"><Link href="/authors/editorial-team/" className="hover:text-[#38C9D9]">AI + Mysteries Editorial Team</Link></h2>
                <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>Independent editors publishing evidence labelled explainers and investigations. No invented experts or credentials. See our <Link href="/editorial-policy/" className="underline">editorial policy</Link>.</p>
              </div>
            </div>
          </article>
        </div>
        <section className="mt-14"><SectionHead eyebrow="Related" title="Keep investigating" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{related.map((x) => <ArticleCard key={x.slug} a={x} />)}</div>
        </section>
      </div>
    );
  }

  // Investigation detail
  if (slug[0] === "investigations" && slug.length === 2 && investigationBySlug(slug[1])) {
    const inv = investigationBySlug(slug[1])!;
    const related = investigations.filter((x) => x.slug !== inv.slug && x.subject === inv.subject).concat(investigations.filter((x) => x.slug !== inv.slug && x.subject !== inv.subject)).slice(0, 3);
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <ReadingProgress />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: inv.title, description: inv.dek, author: { "@type": "Organization", name: "AI + Mysteries Editorial Team" }, publisher: { "@type": "Organization", name: site.name, logo: `${site.url}/logo-mark.png` }, dateModified: inv.lastVerified, mainEntityOfPage: `${site.url}${path}` }} />
        <JsonLd data={breadcrumbLd([["Investigations", "/investigations/"], [inv.title, path]])} />
        <Breadcrumbs trail={[["Investigations", "/investigations/"], [inv.title, path]]} />
        <p className="eyebrow">Investigation · {inv.subject}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mt-2 max-w-4xl">{inv.title}</h1>
        <p className="text-xl mt-4 max-w-3xl" style={{ color: "var(--secondary)" }}>{inv.question}</p>
        <p className="text-lg mt-3 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>{inv.dek}</p>
        <div className="flex flex-wrap gap-2 mt-5 items-center">
          <span className="chip">Status: {inv.status}</span><EvidenceChip label={inv.evidenceLabel} />
          <span className="chip">Last verified {inv.lastVerified}</span><CopyLink />
        </div>
        <div className="grid lg:grid-cols-[1fr_320px] gap-10 mt-8">
          <article className="prose-am">
            <h2>Background</h2><p>{inv.background}</p>
            <h2>Confirmed facts</h2>
            <ul>{inv.confirmedFacts.map((f) => <li key={f}>{f}</li>)}</ul>
            <h2>Evidence, labelled</h2>
            <div className="grid gap-3 not-prose">
              {inv.evidence.map((e) => (
                <div key={e.text} className="card p-4"><EvidenceChip label={e.label} /><p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{e.text}</p></div>
              ))}
            </div>
            <h2>Competing explanations</h2>
            {inv.theories.map((t) => (
              <section key={t.name}>
                <h3>{t.name} <span className="chip ml-2">{evidenceShort[t.status] || t.status}</span></h3>
                <p>{t.explanation}</p>
                <p><strong>Supporting:</strong> {t.support}</p>
                <p><strong>Against:</strong> {t.against}</p>
              </section>
            ))}
            <h2>Contradictions and limitations</h2>
            <p>Evidence here is incomplete by definition: this investigation is labelled {inv.evidenceLabel} ({evidenceShort[inv.evidenceLabel]}) and its status is {inv.status}. Competing explanations above are not equally supported, and the labels, not the narrative, carry the weight.</p>
            <h2>Unanswered questions</h2>
            <ul>{inv.unanswered.map((u) => <li key={u}>{u}</li>)}</ul>
            <h2>Current understanding</h2><p>{inv.currentUnderstanding}</p>
          </article>
          <aside className="grid gap-5 content-start">
            <div className="card p-5">
              <h2 className="font-display font-bold mb-3">Case timeline</h2>
              <ol className="grid gap-3 text-sm">
                {inv.timeline.map((t) => <li key={t.year + t.event}><span className="mono" style={{ color: "var(--secondary)" }}>{t.year}</span><p style={{ color: "var(--muted)" }}>{t.event}</p></li>)}
              </ol>
            </div>
            <div className="card p-5">
              <h2 className="font-display font-bold mb-2">Compare the theories</h2>
              <p className="text-sm" style={{ color: "var(--muted)" }}>See supporting and contradictory evidence side by side.</p>
              <Link href="/tools/theory-comparison/" className="btn btn-ghost mt-3 !py-2 !px-4 text-sm">Theory Comparison tool</Link>
            </div>
          </aside>
        </div>
        <EvidencePanel i={inv} />
        <section className="mt-10"><SectionHead eyebrow="Related investigations" title="Follow the evidence further" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{related.map((x) => <InvestigationCard key={x.slug} i={x} />)}</div>
        </section>
      </div>
    );
  }

  // Discovery / research briefs
  if ((slug[0] === "discoveries" || slug[0] === "research") && slug.length === 2) {
    const item = slug[0] === "discoveries" ? discoveries.find((d) => d.slug === slug[1]) : researchItems.find((d) => d.slug === slug[1]);
    if (item) {
      const kind = slug[0] === "discoveries" ? "Discovery Brief" : "Research Brief";
      return (
        <div className="max-w-4xl mx-auto px-4 py-10">
          <JsonLd data={breadcrumbLd([[slug[0] === "discoveries" ? "Discoveries" : "Research Library", slug[0] === "discoveries" ? "/discoveries/" : "/research-library/"], [item.title, path]])} />
          <Breadcrumbs trail={[[slug[0] === "discoveries" ? "Discoveries" : "Research Library", slug[0] === "discoveries" ? "/discoveries/" : "/research-library/"], [item.title, path]]} />
          <p className="eyebrow">{kind}</p>
          <h1 className="font-display text-4xl font-bold mt-2">{item.title}</h1>
          <p className="text-lg mt-4 leading-relaxed" style={{ color: "var(--muted)" }}>{item.dek}</p>
          <div className="prose-am mt-6">
            <h2>What this brief is</h2>
            <p>This {kind.toLowerCase()} is an editorial selection from the published archive, not a new finding. It exists so discoveries and research can be browsed by significance while the full evidence, labels and limitations live in the source piece.</p>
            <h2>Read the full piece</h2>
            <p>The complete analysis, with evidence status and unanswered questions, is in the linked article or investigation.</p>
          </div>
          <Link href={item.sourcePath} className="btn btn-primary mt-4">Open the full piece: {item.title}</Link>
        </div>
      );
    }
  }

  // Glossary term
  if (slug[0] === "research-library" && slug[1] === "glossary" && slug.length === 3) {
    const g = glossaryBySlug(slug[2]); if (!g) notFound();
    const related = g.related.map((r) => glossaryBySlug(r)).filter(Boolean);
    const faqs = [
      { q: `What does ${g.term} mean?`, a: g.definition },
      { q: `Why does ${g.term} matter?`, a: g.detail },
    ];
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <JsonLd data={breadcrumbLd([["Research Library", "/research-library/"], ["Glossary", "/research-library/glossary/"], [g.term, path]])} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
        <Breadcrumbs trail={[["Research Library", "/research-library/"], ["Glossary", "/research-library/glossary/"], [g.term, path]]} />
        <span className="chip">{g.level}</span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3">{g.term}</h1>
        <p className="text-xl mt-4 leading-relaxed">{g.definition}</p>
        <div className="prose-am mt-6"><h2>Explanation</h2><p>{g.detail}</p>
          <h2>How to use this term carefully</h2>
          <p>Definitions are working models. Where a term touches an open question, the linked investigations carry the evidence labels; this page defines, it does not settle disputes.</p>
        </div>
        <Faqs faqs={faqs} />
        {related.length > 0 && <section><SectionHead eyebrow="Related terms" title="Connected concepts" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{related.map((r) => <GlossaryCard key={r!.slug} g={r!} />)}</div></section>}
      </div>
    );
  }

  // Timeline event
  if (slug[0] === "tools" && slug[1] === "scientific-timeline" && slug.length === 3) {
    const t = timelineBySlug(slug[2]); if (!t) notFound();
    const others = timeline.filter((x) => x.slug !== t.slug && x.subject === t.subject).slice(0, 3);
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <JsonLd data={breadcrumbLd([["AI Tools", "/tools/"], ["Scientific Timeline", "/tools/scientific-timeline/"], [t.title, path]])} />
        <Breadcrumbs trail={[["AI Tools", "/tools/"], ["Scientific Timeline", "/tools/scientific-timeline/"], [t.title, path]]} />
        <p className="mono text-lg" style={{ color: "var(--secondary)" }}>{t.year} · {t.subject}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">{t.title}</h1>
        <p className="text-lg mt-5 leading-relaxed" style={{ color: "var(--muted)" }}>{t.summary}</p>
        <div className="prose-am mt-6"><h2>Why it still matters</h2>
          <p>Milestones are included because they changed what researchers could claim with evidence, or opened a question that remains open. The full filterable timeline puts this event in sequence with the rest of the archive.</p></div>
        <Link href="/tools/scientific-timeline/" className="btn btn-primary mt-4">Open the full timeline</Link>
        {others.length > 0 && <section className="mt-12"><SectionHead eyebrow="Same subject" title="More milestones" />
          <div className="grid gap-3">{others.map((o) => (
            <Link key={o.slug} href={`/tools/scientific-timeline/${o.slug}/`} className="card p-4 block"><span className="mono" style={{ color: "var(--secondary)" }}>{o.year}</span> <strong className="font-display">{o.title}</strong></Link>
          ))}</div></section>}
      </div>
    );
  }

  // Author archive
  if (slug.join("/") === "authors/editorial-team") {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumbs trail={[["Authors", "/authors/"], ["Editorial Team", path]]} />
        <div className="flex gap-5 items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt="AI + Mysteries Editorial Team mark" width={84} height={84} className="rounded-2xl" />
          <div>
            <h1 className="font-display text-4xl font-bold">AI + Mysteries Editorial Team</h1>
            <p className="mt-3 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>The editorial identity behind every article and investigation on this platform. We publish under a team byline rather than inventing named experts or credentials. Standards live in the editorial policy and research methodology.</p>
          </div>
        </div>
        <section className="mt-12"><SectionHead eyebrow="Archive" title="Latest from the team" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{articles.slice(0, 6).map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
      </div>
    );
  }

  // Core static pages
  if (slug.length === 1 && corePages.some((p) => p.slug === slug[0])) {
    const page = corePages.find((p) => p.slug === slug[0])!;
    const content = staticContent[slug[0]];
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <JsonLd data={breadcrumbLd([[page.title, path]])} />
        <Breadcrumbs trail={[[page.title, path]]} />
        <h1 className="font-display text-4xl sm:text-5xl font-bold">{page.title}</h1>
        <p className="text-lg mt-4 leading-relaxed" style={{ color: "var(--muted)" }}>{content?.intro || page.desc}</p>
        <div className="prose-am mt-4">
          {content?.sections.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</section>)}
        </div>
        {slug[0] === "newsletter" && <div className="mt-10"><NewsletterBlock /></div>}
        {slug[0] === "authors" && <Link href="/authors/editorial-team/" className="btn btn-primary mt-6">Editorial Team archive</Link>}
      </div>
    );
  }

  // Hubs and subcategories
  const hub = hubs.find((h) => h.slug === slug[0]);
  if (hub && slug.length === 1) {
    const accent = hubAccent[hub.slug] || "#8B7CFF";
    const hubArticles = articles.filter((a) => a.category === hub.slug);
    const showInv = ["investigations", "ai-mysteries", "science-mysteries"].includes(hub.slug);
    const invList = hub.slug === "investigations" ? investigations : investigations.filter((i) => hub.slug === "ai-mysteries" ? i.subject === "AI" : i.subject !== "AI");
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: hub.name, description: hub.desc, url: `${site.url}${path}` }} />
        <JsonLd data={breadcrumbLd([[hub.name, path]])} />
        <Breadcrumbs trail={[[hub.name, path]]} />
        <section className="relative overflow-hidden card p-8 sm:p-12">
          <div className="absolute inset-0 starfield opacity-50" aria-hidden />
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full blur-3xl opacity-30" style={{ background: accent }} aria-hidden />
          <div className="relative">
            <p className="eyebrow" style={{ color: accent }}>{hub.tagline}</p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">{hub.name}</h1>
            <p className="text-lg mt-4 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>{hub.desc}</p>
            <div className="flex flex-wrap gap-2 mt-6"><span className="chip">{hub.subs.length} topic areas</span>{showInv && <span className="chip">{invList.length} investigations</span>}{hubArticles.length > 0 && <span className="chip">{hubArticles.length} articles</span>}</div>
          </div>
        </section>
        <section className="mt-12">
          <SectionHead eyebrow="Topic areas" title={`Inside ${hub.name}`} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hub.subs.map((s) => (
              <article key={s.slug} className="card p-5 reveal">
                <h2 className="font-display font-semibold text-lg"><Link href={`/${hub.slug}/${s.slug}/`} className="hover:text-[#38C9D9]">{s.name}</Link></h2>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--muted)" }}>{s.desc}</p>
              </article>
            ))}
          </div>
        </section>
        {hub.slug === "tools" && (
          <section className="mt-12"><SectionHead eyebrow="Start here" title="Mystery Explorer" /><MysteryExplorer /></section>
        )}
        {hub.slug === "research-library" && (
          <section className="mt-12"><SectionHead eyebrow="Glossary" title="Key terms" desc={`${glossary.length} terms, each with its own page.`} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{glossary.slice(0, 8).map((g) => <GlossaryCard key={g.slug} g={g} />)}</div></section>
        )}
        {showInv && (
          <section className="mt-12"><SectionHead eyebrow="Case files" title="Investigations" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{invList.slice(0, 9).map((i) => <InvestigationCard key={i.slug} i={i} />)}</div></section>
        )}
        {hubArticles.length > 0 && (
          <section className="mt-12"><SectionHead eyebrow="Articles" title={`Latest in ${hub.name}`} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{hubArticles.slice(0, 6).map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
        )}
        <div className="mt-14"><NewsletterBlock /></div>
      </div>
    );
  }

  if (hub && slug.length === 2) {
    const sub = hub.subs.find((s) => s.slug === slug[1]);
    if (!sub) notFound();
    const accent = hubAccent[hub.slug] || "#8B7CFF";
    const isTool = hub.slug === "tools" && toolComponents[sub.slug];
    const isGlossaryIndex = hub.slug === "research-library" && sub.slug === "glossary";
    const relArticles = articles.filter((a) => a.category === hub.slug).slice(0, 3);
    const relInv = (hub.slug === "investigations"
      ? investigations.filter((i) =>
          sub.slug === "open-investigations" ? ["Open investigation", "Under research", "Contested"].includes(i.status)
          : sub.slug === "completed-investigations" ? ["Scientifically explained", "Partially explained", "Archived"].includes(i.status)
          : sub.slug === "ai-investigations" ? i.subject === "AI"
          : sub.slug === "scientific-investigations" ? i.subject === "Science"
          : sub.slug === "technology-investigations" ? i.subject === "Technology"
          : i.subject === "History")
      : investigations.filter((i) => hub.slug === "ai-mysteries" ? i.subject === "AI" : i.subject !== "AI")).slice(0, 6);
    const faqs = [
      { q: `What is ${sub.name}?`, a: sub.desc },
      { q: `How does ${site.name} cover ${sub.name}?`, a: `With evidence labels on every claim: confirmed facts, competing explanations and speculation are kept separate, and open questions are stated plainly. Start with the linked articles and investigations on this page.` },
      { q: `Where should a beginner start with ${sub.name}?`, a: `Read this overview, then the beginner glossary terms, then one full investigation to see how evidence is weighed in practice.` },
    ];
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: `${sub.name} | ${hub.name}`, description: sub.desc, url: `${site.url}${path}` }} />
        <JsonLd data={breadcrumbLd([[hub.name, `/${hub.slug}/`], [sub.name, path]])} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
        <Breadcrumbs trail={[[hub.name, `/${hub.slug}/`], [sub.name, path]]} />
        <p className="eyebrow" style={{ color: accent }}>{hub.name}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">{sub.name}</h1>
        <p className="text-lg mt-4 max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>{sub.desc}</p>

        {isTool ? <div className="mt-8">{toolComponents[sub.slug]}</div> : isGlossaryIndex ? (
          <section className="mt-10">
            <p className="chip mb-5">{glossary.length} terms</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{glossary.map((g) => <GlossaryCard key={g.slug} g={g} />)}</div>
          </section>
        ) : (
          <div className="grid lg:grid-cols-[1fr_300px] gap-10 mt-8">
            <div className="prose-am">
              <h2>What it means</h2>
              <p>{sub.desc} On this platform, {sub.name.toLowerCase()} is covered as part of {hub.name}, with one primary home for each topic so explanations do not contradict each other across pages.</p>
              <h2>Why it matters</h2>
              <p>Understanding {sub.name.toLowerCase()} separates documented capability and evidence from marketing, folklore and speculation. That separation is the core editorial promise of {site.name}: known, proposed and uncertain are never blurred together.</p>
              <h2>How we investigate it</h2>
              <p>Claims are checked against established references, labelled from Verified evidence to Speculation, and revisited when evidence changes. Future facing claims are presented as scenarios or forecasts with stated uncertainty, never as fact.</p>
              <h2>Learning pathway</h2>
              <ul>
                <li>Start with the glossary terms linked on this page.</li>
                <li>Read one full article for the explanatory foundation.</li>
                <li>Open one investigation to see competing explanations weighed.</li>
                <li>Use the <Link href="/tools/theory-comparison/">Theory Comparison</Link> and <Link href="/tools/evidence-explorer/">Evidence Explorer</Link> tools to test the claims yourself.</li>
              </ul>
            </div>
            <aside className="grid gap-5 content-start">
              <div className="card p-5">
                <h2 className="font-display font-bold mb-3">More in {hub.name}</h2>
                <ul className="grid gap-2 text-sm" style={{ color: "var(--muted)" }}>
                  {hub.subs.filter((s) => s.slug !== sub.slug).slice(0, 8).map((s) => (
                    <li key={s.slug}><Link href={`/${hub.slug}/${s.slug}/`} className="hover:text-[#38C9D9]">{s.name}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="card p-5">
                <h2 className="font-display font-bold mb-3">Key terms</h2>
                <div className="flex flex-wrap gap-2">
                  {glossary.slice(0, 6).map((g) => <Link key={g.slug} href={`/research-library/glossary/${g.slug}/`} className="chip hover:border-[#38C9D9]">{g.term}</Link>)}
                </div>
              </div>
            </aside>
          </div>
        )}

        {!isTool && relInv.length > 0 && (
          <section className="mt-12"><SectionHead eyebrow="Investigations" title="Related case files" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{relInv.map((i) => <InvestigationCard key={i.slug} i={i} />)}</div></section>
        )}
        {relArticles.length > 0 && (
          <section className="mt-12"><SectionHead eyebrow="Articles" title="Related reading" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{relArticles.map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
        )}
        <Faqs faqs={faqs} />
      </div>
    );
  }

  notFound();
}
