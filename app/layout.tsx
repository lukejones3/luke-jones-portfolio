import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Footer, Header } from "@/components/site";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://luke-jones-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Luke Jones — Data engineer & AI systems builder", template: "%s — Luke Jones" },
  description: "Production data engineering, applied AI, retrieval systems and products built end to end by Luke Jones.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Luke Jones — I find the system underneath the problem.",
    description: "Production data engineering, applied AI and products built end to end.",
    url: siteUrl,
    siteName: "Luke Jones",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }]
  },
  twitter: { card: "summary_large_image", title: "Luke Jones — Data engineer & AI systems builder", images: ["/opengraph-image"] },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: "Luke Jones", jobTitle: "Data Engineer and AI Systems Builder", url: siteUrl, sameAs: ["https://github.com/lukejones3", "https://linkedin.com/in/luke-j-78a02121b"], knowsAbout: ["Data engineering", "Applied AI", "PostgreSQL", "Apache Airflow", "Retrieval systems", "AI security"] };
  return <html lang="en"><body><a className="skip-link" href="#content">Skip to content</a><Header/><main id="content">{children}</main><Footer/><Analytics/><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(person)}}/></body></html>;
}
