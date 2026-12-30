import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Page Not Found", description: "This page does not exist in the AI + Mysteries archive. Try search, investigations or the homepage instead.", robots: { index: false, follow: true } };
export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <p className="eyebrow">404 · Unresolved</p>
      <h1 className="font-display text-5xl font-bold mt-3">This page is a genuine mystery.</h1>
      <p className="mt-4" style={{ color: "var(--muted)" }}>The page you asked for does not exist in the archive. Evidence status: verified absence.</p>
      <div className="flex justify-center gap-3 mt-7">
        <Link href="/" className="btn btn-primary">Go home</Link>
        <Link href="/search/" className="btn btn-ghost">Search the archive</Link>
      </div>
    </div>
  );
}
