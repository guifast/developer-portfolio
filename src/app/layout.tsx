import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { LocaleDetector } from "@/components/LocaleDetector";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { defaultDescription, defaultTitle } from "@/lib/metadata";
import { profile, siteUrl } from "@/content/profile";
import "./globals.css";

const localeBootScript = `(()=>{try{const p=location.pathname;const first=p.split("/").filter(Boolean)[0];if(first==="pt"||first==="es"){document.documentElement.lang=first;return}const saved=localStorage.getItem("guilherme-fath-locale");const supported=["en","pt","es"];const preferred=supported.includes(saved)?saved:(navigator.languages||[navigator.language]).map((value)=>value.toLowerCase().split("-")[0]).find((value)=>supported.includes(value))||"en";if(preferred!=="en"){const target=p==="/"?"/"+preferred:"/"+preferred+p;location.replace(target+location.search+location.hash)}}catch{}})();`;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Guilherme Fath",
  },
  description: defaultDescription,
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName: profile.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: siteUrl,
    sameAs: [profile.github, profile.linkedin].filter(
      (item) => !item.startsWith("CONFIGURE_"),
    ),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lajeado",
      addressCountry: "BR",
    },
    knowsAbout: [
      "SaaS platforms",
      "business systems",
      "AI integrations",
      "TypeScript",
      "Next.js",
      "PostgreSQL",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
      </head>
      <body>
        <LocaleDetector />
        <SiteHeader />
        <main id="main-content" className="min-h-screen pt-16">
          {children}
        </main>
        <SiteFooter />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
