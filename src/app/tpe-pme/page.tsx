import type { Metadata } from "next";
import { PageClient } from "./PageClient";
import { tpePmeFaq } from "./faq";

const URL = "https://facturationelectroniquegratuite.fr/tpe-pme";

export const metadata: Metadata = {
  title:
    "Facturation électronique TPE et PME — Logiciel gratuit conforme 2026-2027",
  description:
    "TPE/PME : tout pour anticiper la réforme 2026-2027. Logiciel gratuit, multi-utilisateurs, formats Factur-X/UBL/CII, e-reporting et e-invoicing.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "FacturationÉlectroniqueGratuite.fr",
    title:
      "Facturation électronique TPE et PME — Logiciel gratuit conforme 2026-2027",
    description:
      "TPE/PME : logiciel gratuit, multi-utilisateurs, formats Factur-X/UBL/CII, e-reporting et e-invoicing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Facturation électronique TPE et PME — Logiciel gratuit 2026-2027",
    description:
      "Multi-utilisateurs, intégration comptable, 3 formats officiels. Conforme à la réforme.",
  },
};

export default function Page() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Facturation électronique pour TPE et PME",
    description:
      "TPE/PME : tout pour anticiper la réforme 2026-2027. Logiciel gratuit, multi-utilisateurs, formats Factur-X/UBL/CII, e-reporting et e-invoicing.",
    url: URL,
    inLanguage: "fr-FR",
    audience: {
      "@type": "Audience",
      audienceType: "TPE PME",
    },
    publisher: {
      "@type": "Organization",
      name: "Superindep",
      url: "https://superindep.fr",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tpePmeFaq.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
         
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
         
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageClient />
    </>
  );
}
