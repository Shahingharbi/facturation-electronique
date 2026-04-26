import type { Metadata } from "next";
import { PageClient } from "./PageClient";
import { freelanceFaq } from "./faq";

const URL = "https://facturationelectroniquegratuite.fr/freelance";

export const metadata: Metadata = {
  title:
    "Facturation électronique freelance — Logiciel gratuit pour indépendants 2026",
  description:
    "Freelance : envoyez des factures électroniques conformes 2026 à vos clients pro. Gratuit, Factur-X, mentions automatiques, suivi des paiements.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "FacturationÉlectroniqueGratuite.fr",
    title:
      "Facturation électronique freelance — Logiciel gratuit pour indépendants 2026",
    description:
      "Freelance : envoyez des factures électroniques conformes 2026 à vos clients pro. Gratuit, Factur-X, suivi des paiements.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Facturation électronique freelance — Logiciel gratuit 2026",
    description:
      "Designer, dev, consultant, rédacteur : envoyez des e-factures conformes à vos clients pro. Gratuit.",
  },
};

export default function Page() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Facturation électronique freelance",
    description:
      "Freelance : envoyez des factures électroniques conformes 2026 à vos clients pro. Gratuit, Factur-X, mentions automatiques, suivi des paiements.",
    url: URL,
    inLanguage: "fr-FR",
    audience: {
      "@type": "Audience",
      audienceType: "Freelances",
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
    mainEntity: freelanceFaq.map((q) => ({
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
