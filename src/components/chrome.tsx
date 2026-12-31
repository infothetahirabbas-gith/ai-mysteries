"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site, nav, hubs } from "@/lib/site";
import { investigations } from "@/lib/content";

export function Logo({ size = 38 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="AI + Mysteries logo: neural core inside orbiting rings" width={size} height={size} className="rounded-xl" />
      <span className="font-display font-bold text-lg leading-none">AI <span style={{ color: "var(--primary)" }}>+</span> Mysteries</span>
    </span>
  );
}

export function RevealInit() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

const hubForNav: Record<string, string> = {
  "Artificial Intelligence": "artificial-intelligence", "AI Mysteries": "ai-mysteries",
  "Science Mysteries": "science-mysteries", "Technology": "technology-mysteries",
  "Investigations": "investigations", "Discoveries": "discoveries",
  "Research": "research-library", "AI Tools": "tools",
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState(true);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const featured = investigations[0];
  return (
    <>
      {bar && (
        <div className="text-center text-xs sm:text-sm py-2 px-10 relative" style={{ background: "linear-gradient(90deg,#8B7CFF,#38C9D9)", color: "#080B12" }}>
          <span className="font-semibold">Curiosity Never Ends.</span> New investigations published with evidence labels on every claim.{" "}
          <Link href="/investigations/" className="underline font-semibold">Explore investigations</Link>
          <button aria-label="Dismiss announcement" onClick={() => setBar(false)} className="absolute right-3 top-1/2 -translate-y-1/2 font-bold">×</button>
        </div>
      )}
      <header className="glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-3 h-16">
          <Link href="/" aria-label="AI + Mysteries home"><Logo /></Link>
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-1 text-sm">
            {nav.map((n) => {
              const hub = hubs.find((h) => h.slug === hubForNav[n.label]);
              return (
                <span key={n.href} className="relative group/nav">
                  <Link href={n.href} className="px-2.5 py-2 rounded-lg hover:bg-white/5 whitespace-nowrap">{n.label}</Link>
                  {hub && (
                    <span className="mega absolute left-0 top-full pt-2 z-50">
                      <span className="block w-[560px] max-w-[90vw] rounded-2xl border p-5 grid grid-cols-3 gap-4" style={{ background: "var(--elevated)", borderColor: "var(--border)" }}>
                        <span className="col-span-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
                          {hub.subs.slice(0, 10).map((s) => (
                            <Link key={s.slug} href={`/${hub.slug}/${s.slug}/`} className="text-[13px] py-1 hover:text-[#38C9D9]">{s.name}</Link>
                          ))}
                          <Link href={`/${hub.slug}/`} className="text-[13px] py-1 font-semibold" style={{ color: "var(--secondary)" }}>View all {hub.name} →</Link>
                        </span>
                        {featured && (
                          <span className="rounded-xl border p-3 block" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                            <span className="eyebrow block mb-1">Featured investigation</span>
                            <Link href={`/investigations/${featured.slug}/`} className="font-display font-semibold text-sm leading-snug block hover:text-[#38C9D9]">{featured.title}</Link>
                            <span className="chip mt-2">{featured.status}</span>
                          </span>
                        )}
                      </span>
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/search/" aria-label="Search" className="p-2 rounded-lg hover:bg-white/5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            </Link>
            <Link href="/newsletter/" className="btn btn-ghost hidden md:inline-flex !py-2 !px-4 text-sm">Newsletter</Link>
            <Link href="/investigations/" className="btn btn-primary hidden sm:inline-flex !py-2 !px-4 text-sm" aria-label="Explore investigations">Explore</Link>
            <button className="xl:hidden p-2" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="xl:hidden border-t max-h-[75vh] overflow-y-auto" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
            <div className="p-4 grid gap-1">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-white/5 font-medium">{n.label}</Link>
              ))}
              <Link href="/search/" onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-white/5">Search</Link>
              <Link href="/newsletter/" onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-white/5">Newsletter</Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

const footCols: [string, [string, string][]][] = [
  ["Explore", [["Artificial Intelligence", "/artificial-intelligence/"], ["AI Mysteries", "/ai-mysteries/"], ["Science Mysteries", "/science-mysteries/"], ["Investigations", "/investigations/"], ["Discoveries", "/discoveries/"], ["Future Technology", "/future-technology/"]]],
  ["Research", [["Research Library", "/research-library/"], ["AI Research", "/ai-research/"], ["Glossary", "/research-library/glossary/"], ["Scientific Timeline", "/tools/scientific-timeline/"], ["Research Methodology", "/research-methodology/"], ["Fact Checking", "/fact-checking-policy/"]]],
  ["Resources", [["AI Tools", "/tools/"], ["Mystery Explorer", "/tools/mystery-explorer/"], ["Theory Comparison", "/tools/theory-comparison/"], ["Evidence Explorer", "/tools/evidence-explorer/"], ["Quiz", "/tools/quiz/"], ["Search", "/search/"]]],
  ["Company", [["About", "/about/"], ["Authors", "/authors/"], ["Editorial Policy", "/editorial-policy/"], ["Contribute", "/contribute/"], ["Suggest a Mystery", "/suggest-a-mystery/"], ["Contact", "/contact/"]]],
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t mt-20" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{site.description}</p>
          <p className="mt-3 text-sm font-display font-semibold">Curiosity Never Ends.</p>
          <Link href="/newsletter/" className="btn btn-primary mt-4 !py-2 !px-4 text-sm">Join the newsletter</Link>
          <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>Newsletter delivery activates when a provider is connected. No fake signups are collected.</p>
        </div>
        {footCols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="font-display font-semibold mb-3">{title}</p>
            <ul className="grid gap-2 text-sm" style={{ color: "var(--muted)" }}>
              {links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-[#38C9D9]">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap gap-x-6 gap-y-2 text-xs" style={{ color: "var(--muted)" }}>
          <span>© {year} {site.name}. Independent publication.</span>
          <Link href="/privacy-policy/">Privacy</Link><Link href="/terms-and-conditions/">Terms</Link>
          <Link href="/cookie-policy/">Cookies</Link><Link href="/accessibility/">Accessibility</Link>
          <Link href="/corrections-policy/">Corrections</Link>
        </div>
      </div>
    </footer>
  );
}
