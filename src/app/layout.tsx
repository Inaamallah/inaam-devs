import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Motion } from "@/components/motion/Motion";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = `${site.brand}: AI Agent & Chatbot Developer | AI software and websites for business`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.brand}` },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.fullName, url: site.contact.linkedin }],
  keywords: ["AI agent developer", "AI chatbot developer", "RAG chatbot", "LangGraph", "WhatsApp chatbot", "AI automation", "custom AI assistant", "AI software development", "custom website design", "Next.js developer"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.brand,
    title,
    description: site.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ed",
  width: "device-width",
  initialScale: 1,
};

/** Adds html.js before paint so hidden-until-animated states never apply without JS; 3s safety net. */
const jsFlag = `document.documentElement.classList.add('js');setTimeout(function(){if(!document.documentElement.classList.contains('motion-ready'))document.documentElement.classList.add('motion-off')},3000);`;

/** Google tag (GTM container). The ID is public by design; override with NEXT_PUBLIC_GTM_ID if the container changes. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-KHKJF2C4";
const gtagInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.brand,
  url: site.url,
  description: site.description,
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  email: site.contact.email,
  founder: {
    "@type": "Person",
    name: site.fullName,
    jobTitle: site.role,
    sameAs: [site.contact.linkedin, site.contact.github],
  },
  knowsAbout: ["AI agents", "Chatbots", "Retrieval-augmented generation", "LangGraph", "LangChain", "FastAPI", "Workflow automation", "Web development", "Next.js", "Website design"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: ["AI chatbots", "AI agents and workflow automation", "Custom AI software development", "Custom website design"].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh">
        <Script id="gtag-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: gtagInit }} />
        <Script id="gtm" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
