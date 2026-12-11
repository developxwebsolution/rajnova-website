import type { Metadata, Viewport } from "next";
import { DM_Sans, Lora, Noto_Sans_Devanagari } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site, socials } from "@/lib/site";
import { locations } from "@/lib/locations";
import { baseKeywords } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Effects } from "@/components/Effects";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/Blocks";
import { TopBar } from "@/components/TopBar";
import { MobileBar } from "@/components/MobileBar";
import { ScrollUI } from "@/components/ScrollUI";
import { WelcomePopup } from "@/components/WelcomePopup";
import { LangProvider } from "@/components/Lang";
import { themeInit } from "@/components/Theme";

const sans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const serif = Lora({ subsets: ["latin"], display: "swap", variable: "--font-serif" });
const hindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-hi" });
const ga = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "RAJNOVA Labels & Tags Co. | Woven Labels & Hang Tags, Delivered Across India", template: `%s | RAJNOVA` },
  description: "RAJNOVA Labels & Tags Co.: custom woven labels, printed labels, wash care labels and hang tags for clothing brands, with delivery across India in 5 to 7 days, depending on location. Janakpuri, New Delhi.",
  keywords: baseKeywords,
  applicationName: site.short,
  authors: [{ name: site.name }],
  creator: "DevelopX Web",
  category: "Garment labels and tags",
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "/", images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};
export const viewport: Viewport = { themeColor: "#462338", colorScheme: "light dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable} ${hindi.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body suppressHydrationWarning>
        <LangProvider>
        <a href="#main" className="skip">Skip to content</a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBar />
        <ScrollUI />
        <WelcomePopup />
        </LangProvider>
        <Effects />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, alternateName: ["RAJNOVA", "Rajnova Labels", "RAJNOVA Labels and Tags", "Rajnova Labels & Tags Co."], brand: { "@type": "Brand", name: "RAJNOVA", logo: `${site.url}/brand/logo-full.png` }, areaServed: { "@type": "Country", name: "India" }, knowsAbout: ["Woven labels", "Printed labels", "Wash care labels", "Hang tags", "Jeans tags", "Garment tags"], url: site.url, slogan: site.tagline, logo: `${site.url}/brand/logo-full.png`, telephone: site.phone,
            address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: site.address.country },
            sameAs: [site.justdial, site.google, ...socials.map((s) => s.href)],
            contactPoint: [{ "@type": "ContactPoint", telephone: site.phone, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi"] }] },
          { "@type": "LocalBusiness", "@id": `${site.url}/#local`, name: site.name, url: site.url, image: `${site.url}/og.png`, logo: `${site.url}/brand/logo-full.png`, telephone: site.phone,
            description: "Custom woven labels, printed labels, wash care labels, hang tags and jeans tags for clothing brands and garment businesses.",
            address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: site.address.country },
            hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${site.address.street} ${site.address.city}`)}`,
            areaServed: [{ "@type": "Country", name: "India" }, ...locations.map((l) => ({ "@type": "City", name: l.city }))],
            parentOrganization: { "@id": `${site.url}/#org` } },
          { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#org` } },
        ] }} />
        {ga && <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(ga)});`}</Script>
        </>}
      </body>
    </html>
  );
}
