import type { Metadata } from "next";
import { PageClient } from "./PageClient";
import { autoEntrepreneurFaq } from "./faq";

const URL = "https://facturationelectroniquegratuite.fr/auto-entrepreneur";

export const metadata: Metadata = {
  title:
    "Facturation électronique pour auto-entrepreneur — Logiciel gratuit conforme 2026",
  description:
    "Auto-entrepreneur : préparez-vous à la facturation électronique sans stress. Logiciel 100% gratuit, conforme PA, Factur-X. Émission de votre 1ère facture en 5 minutes.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "FacturationÉlectroniqueGratuite.fr",
    title:
      "Facturation électronique pour auto-entrepreneur — Logiciel gratuit 2026",
    description:
      "Auto-entrepreneur : préparez-vous à la facturation électronique sans stress. Logiciel 100% gratuit, conforme PA, Factur-X.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Facturation électronique auto-entrepreneur — Logiciel gratuit 2026",
    description:
      "Logiciel 100% gratuit pour auto-entrepreneurs. Conforme PA, Factur-X. Première facture en 5 minutes.",
  },
};

export default function Page() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Facturation électronique pour auto-entrepreneur",
    description:
      "Auto-entrepreneur : préparez-vous à la facturation électronique sans stress. Logiciel 100% gratuit, conforme PA, Factur-X.",
    url: URL,
    inLanguage: "fr-FR",
    audience: {
      "@type": "Audience",
      audienceType: "Auto-entrepreneurs",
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
    mainEntity: autoEntrepreneurFaq.map((q) => ({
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
