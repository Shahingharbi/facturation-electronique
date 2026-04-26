import type { Metadata } from "next";
import { PageClient } from "./PageClient";
import { articles } from "./articles";

const URL = "https://facturationelectroniquegratuite.fr/blog";

export const metadata: Metadata = {
  title:
    "Blog facturation électronique 2026 — Guides, calendrier, comparatifs",
  description:
    "Tout pour comprendre et appliquer la réforme française de la facturation électronique. Guides à jour 2026, calendrier officiel, comparatifs honnêtes.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    title:
      "Blog facturation électronique 2026 — Guides, calendrier, comparatifs",
    description:
      "Tout pour comprendre et appliquer la réforme française de la facturation électronique. Guides à jour 2026.",
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog facturation électronique 2026",
    description:
      "Guides, calendrier et comparatifs à jour 2026 sur la facturation électronique en France.",
  },
};

export default function Page() {
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog FacturationÉlectroniqueGratuite.fr",
    url: URL,
    description:
      "Guides, calendrier et comparatifs sur la facturation électronique française.",
    inLanguage: "fr-FR",
    publisher: {
      "@type": "Organization",
      name: "Superindep",
      url: "https://superindep.fr",
    },
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: articles.map((a, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `https://facturationelectroniquegratuite.fr/blog/${a.slug}`,
      name: a.title,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <PageClient />
    </>
  );
}
