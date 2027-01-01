import articlesDay3aJson from "./data/articles-day3a.json";
import articlesDay3bJson from "./data/articles-day3b.json";
import articlesJson from "./data/articles.json";
import articlesNew2Json from "./data/articles-new2.json";
import articlesArchiveJson from "./data/articles-archive.json";
import articlesArchive2Json from "./data/articles-archive2.json";
import articlesArchive3Json from "./data/articles-archive3.json";
import investigationsJson from "./data/investigations.json";
import glossaryJson from "./data/glossary.json";
import timelineJson from "./data/timeline.json";

export type Article = {
  slug: string; title: string; category: string; dek: string; readMins: number;
  sections: { heading: string; paragraphs: string[]; table?: { caption: string; headers: string[]; rows: string[][]; note?: string } }[];
  faqs: { q: string; a: string }[]; keyTakeaways: string[];
  thumbnail?: string; thumbnailAlt?: string; publishedAt?: string;
  evidenceLabel?: string; sources?: { label: string; url: string }[];
};
export type Theory = { name: string; explanation: string; support: string; against: string; status: string };
export type Investigation = {
  slug: string; title: string; subject: string; question: string; dek: string;
  status: string; evidenceLabel: string; background: string; confirmedFacts: string[];
  evidence: { label: string; text: string }[]; theories: Theory[]; unanswered: string[];
  currentUnderstanding: string; timeline: { year: string; event: string }[]; lastVerified: string;
};
export type GlossaryTerm = { slug: string; term: string; definition: string; detail: string; level: string; related: string[] };
export type TimelineEvent = { slug: string; year: string; title: string; subject: string; summary: string };

export const articles = [...(articlesDay3aJson as Article[]), ...(articlesDay3bJson as Article[]), ...(articlesJson as Article[]), ...(articlesNew2Json as Article[]), ...(articlesArchiveJson as Article[]), ...(articlesArchive2Json as Article[]), ...(articlesArchive3Json as Article[])];
export const investigations = investigationsJson as Investigation[];
export const glossary = glossaryJson as GlossaryTerm[];
export const timeline = timelineJson as TimelineEvent[];

// Discoveries and research detail pages are editorial selections drawn from
// published articles and investigations, never invented findings.
export const discoveries = articles.slice(0, 8).map((a) => ({
  slug: a.slug, title: a.title, dek: a.dek, sourcePath: `/articles/${a.slug}/`,
}));
export const researchItems = investigations.slice(0, 8).map((i) => ({
  slug: i.slug, title: i.title, dek: i.dek, sourcePath: `/investigations/${i.slug}/`,
}));

export const articleBySlug = (s: string) => articles.find((a) => a.slug === s);
export const investigationBySlug = (s: string) => investigations.find((i) => i.slug === s);
export const glossaryBySlug = (s: string) => glossary.find((g) => g.slug === s);
export const timelineBySlug = (s: string) => timeline.find((t) => t.slug === s);
