import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "lenis/dist/lenis.css";
import "./globals.css";

import { SITE_URL, person } from "@/lib/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { Preloader } from "@/components/ui/Preloader";
import { Header } from "@/components/ui/Header";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = `${person.name} — ${person.role} in ${person.city}`;
const description =
  "Okasha Hashim is a full-stack web developer in Karachi building web applications, REST APIs and database-driven systems with Laravel, Next.js, React, Node.js, Express and PostgreSQL/MySQL.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${person.name}` },
  description,
  applicationName: `${person.name} — Portfolio`,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  keywords: [
    "Okasha Hashim",
    "full-stack web developer Karachi",
    "Laravel developer",
    "Next.js developer",
    "React developer",
    "Node.js developer",
    "Express developer",
    "web developer portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${person.name} — Portfolio`,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ece8df",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: person.name,
      jobTitle: person.role,
      url: SITE_URL,
      image: `${SITE_URL}/img/portrait.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: person.city,
        addressRegion: "Sindh",
        addressCountry: "PK",
      },
      sameAs: [person.github, person.linkedin],
      alumniOf: { "@type": "EducationalOrganization", name: "Aptech" },
      knowsAbout: ["Laravel", "Next.js", "React", "TypeScript", "PHP", "Node.js", "Express", "PostgreSQL", "MySQL", "REST APIs"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${person.name} — Portfolio`,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* returning visitors skip the intro curtain before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("oh:intro-seen")==="1")document.documentElement.classList.add("skip-intro")}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`.preloader{display:none!important}[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Preloader />
          <Header />
          <main id="main">{children}</main>
        </SmoothScroll>
        <Cursor />
        <div className="grain" aria-hidden />
        <script
          type="application/ld+json"
          // `<` is escaped so the JSON can never close the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Analytics />
      </body>
    </html>
  );
}
