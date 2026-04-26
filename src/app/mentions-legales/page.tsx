import type { Metadata } from "next";
import { PageClient } from "./PageClient";

const URL = "https://facturationelectroniquegratuite.fr/mentions-legales";

export const metadata: Metadata = {
  title: "Mentions légales — FacturationÉlectroniqueGratuite.fr",
  description:
    "Mentions légales du site FacturationÉlectroniqueGratuite.fr, édité par Superindep.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    title: "Mentions légales — FacturationÉlectroniqueGratuite.fr",
    description:
      "Mentions légales du site FacturationÉlectroniqueGratuite.fr, édité par Superindep.",
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Mentions légales — FacturationÉlectroniqueGratuite.fr",
    url: URL,
    inLanguage: "fr-FR",
    publisher: {
      "@type": "Organization",
      name: "Superindep",
      url: "https://superindep.fr",
    },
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
