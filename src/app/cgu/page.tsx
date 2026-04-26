import type { Metadata } from "next";
import { PageClient } from "./PageClient";

const URL = "https://facturationelectroniquegratuite.fr/cgu";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",
  description:
    "Conditions générales d'utilisation du logiciel de facturation électronique gratuit FacturationÉlectroniqueGratuite.fr.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    title: "Conditions générales d'utilisation",
    description:
      "Conditions générales d'utilisation du logiciel de facturation électronique gratuit FacturationÉlectroniqueGratuite.fr.",
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Conditions générales d'utilisation — FacturationÉlectroniqueGratuite.fr",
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
