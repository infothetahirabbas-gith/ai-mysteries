import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header, Footer, RevealInit } from "@/components/chrome";
import { site } from "@/lib/site";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "AI + Mysteries | Explore What We Know. Investigate What We Don't.", template: "%s | AI + Mysteries" },
  description: site.description,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "AI + Mysteries | Explore What We Know. Investigate What We Don't.",
    description: site.description, url: site.url, siteName: site.name, type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "AI + Mysteries neural core logo with orbiting rings" }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/og-image.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/logo-mark.png`, description: site.description },
      { "@type": "WebSite", name: site.name, url: site.url, potentialAction: { "@type": "SearchAction", target: `${site.url}/search/?q={query}`, "query-input": "required name=query" } },
    ],
  };
  const ga = process.env.NEXT_PUBLIC_GA4_ID;
  return (
    <html lang="en" className={`${grotesk.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {ga ? <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /> : null}
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealInit />
      </body>
    </html>
  );
}
