import type { Metadata } from "next";
import { PageClient } from "./PageClient";
import { allFaqs } from "./faq-data";

const URL = "https://facturationelectroniquegratuite.fr/faq";

export const metadata: Metadata = {
  title: "FAQ facturation électronique 2026 — 30 questions/réponses",
  description:
    "Toutes les réponses sur la facturation électronique en France : obligations, dates, sanctions, formats. Guide complet à jour 2026.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    title: "FAQ facturation électronique 2026 — 30 questions/réponses",
    description:
      "Toutes les réponses sur la facturation électronique en France : obligations, dates, sanctions, formats.",
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ facturation électronique 2026",
    description:
      "30 questions/réponses sur la réforme française. Guide complet à jour 2026.",
  },
};

export default function Page() {
  const flat = allFaqs.flatMap((s) => s.items);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: flat.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: it.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageClient />
    </>
  );
}
