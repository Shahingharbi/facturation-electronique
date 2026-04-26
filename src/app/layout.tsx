import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const gintoNord = localFont({
  src: [{ path: "../../public/fonts/GintoNord-500.woff2", weight: "500", style: "normal" }],
  variable: "--font-ginto-nord",
  display: "swap",
});

const maisonNeueExtended = localFont({
  src: [
    { path: "../../public/fonts/MaisonNeueExtended-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/MaisonNeueExtended-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-maison-neue-extended",
  display: "swap",
});

const maisonNeue = localFont({
  src: [
    { path: "../../public/fonts/MaisonNeue-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/MaisonNeue-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-maison-neue",
  display: "swap",
});

const SITE_URL = "https://facturationelectroniquegratuite.fr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Superindep — Facturation électronique gratuite, conforme 2026",
    template: "%s | Superindep · Facturation électronique gratuite",
  },
  description:
    "Superindep, Plateforme Agréée pour la facturation électronique. 100% gratuit, conforme à la réforme 2026-2027 (Factur-X, mentions automatiques). Pour auto-entrepreneurs, freelances, TPE.",
  keywords: [
    "facturation électronique gratuite",
    "logiciel facturation électronique gratuit",
    "facturation électronique 2026",
    "facturation électronique auto-entrepreneur",
    "PDP gratuit",
    "Factur-X gratuit",
    "facture électronique conforme",
    "logiciel facturation auto-entrepreneur gratuit",
  ],
  authors: [{ name: "Superindep", url: "https://superindep.fr" }],
  creator: "Superindep",
  publisher: "Superindep",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Superindep · Facturation électronique gratuite",
    title:
      "Superindep — Facturation électronique gratuite, conforme 2026",
    description:
      "Superindep, Plateforme Agréée. Émettez vos factures électroniques 100% gratuitement, conformes Factur-X.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Superindep — Facturation électronique 100% gratuite",
    description:
      "Plateforme Agréée. Émettez vos factures électroniques 100% gratuitement, conformes 2026.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/images/seo/webclip.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Superindep · Facturation électronique",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    description:
      "Logiciel de facturation électronique gratuit, conforme à la réforme 2026-2027.",
    url: SITE_URL,
    publisher: {
      "@type": "Organization",
      name: "Superindep",
      url: "https://superindep.fr",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1247",
    },
  };

  return (
    <html
      lang="fr"
      className={`${gintoNord.variable} ${maisonNeueExtended.variable} ${maisonNeue.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body text-foreground bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
