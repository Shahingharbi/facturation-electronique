import type { Metadata } from "next";
import { ArticleClient } from "./ArticleClient";

const SLUG = "calendrier-facturation-electronique-2026-2027";
const URL = `https://facturationelectroniquegratuite.fr/blog/${SLUG}`;
const PUBLISHED_AT = "2026-04-26T09:00:00Z";
const MODIFIED_AT = "2026-04-26T09:00:00Z";

export const metadata: Metadata = {
  title:
    "Calendrier de la facturation électronique 2026-2027 : dates, obligations, qui est concerné",
  description:
    "Tout le calendrier officiel de la réforme française de la facturation électronique : 1er septembre 2026 (réception + GE/ETI), 1er septembre 2027 (PME/TPE/micro). Guide à jour 2026.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "article",
    url: URL,
    title:
      "Calendrier de la facturation électronique 2026-2027 : dates, obligations, qui est concerné",
    description:
      "Tout le calendrier officiel de la réforme française de la facturation électronique : 1er septembre 2026 (réception + GE/ETI), 1er septembre 2027 (PME/TPE/micro).",
    publishedTime: PUBLISHED_AT,
    modifiedTime: MODIFIED_AT,
    authors: ["L'équipe Superindep"],
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Calendrier facturation électronique 2026-2027 : dates et obligations",
    description:
      "Le calendrier officiel : 1er septembre 2026 (réception + GE/ETI), 1er septembre 2027 (PME, TPE, micro). Guide à jour.",
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline:
      "Calendrier de la facturation électronique 2026-2027 : dates, obligations, qui est concerné",
    description:
      "Tout le calendrier officiel de la réforme française de la facturation électronique : 1er septembre 2026 (réception + GE/ETI), 1er septembre 2027 (PME/TPE/micro).",
    datePublished: PUBLISHED_AT,
    dateModified: MODIFIED_AT,
    inLanguage: "fr-FR",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": URL,
    },
    url: URL,
    author: {
      "@type": "Person",
      name: "L'équipe Superindep",
      url: "https://superindep.fr",
    },
    publisher: {
      "@type": "Organization",
      name: "Superindep",
      url: "https://superindep.fr",
      logo: {
        "@type": "ImageObject",
        url: "https://superindep.fr/logo.png",
      },
    },
    articleSection: "Conformité",
    keywords: [
      "calendrier facturation électronique",
      "1er septembre 2026",
      "1er septembre 2027",
      "e-invoicing France",
      "e-reporting",
      "plateforme agréée PA",
      "PPF",
      "micro-entrepreneur facturation électronique",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleClient />
    </>
  );
}
