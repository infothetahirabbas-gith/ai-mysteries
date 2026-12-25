import type { Metadata } from "next";
export const metadata: Metadata = { title: "Search", description: "Search articles, investigations, glossary terms and categories on AI + Mysteries.", robots: { index: false, follow: true }, alternates: { canonical: "/search/" } };
export default function SearchLayout({ children }: { children: React.ReactNode }) { return children; }
