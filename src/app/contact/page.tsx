import type { Metadata } from "next";
import { PageClient } from "./PageClient";

const URL = "https://facturationelectroniquegratuite.fr/contact";

export const metadata: Metadata = {
  title: "Contact — FacturationÉlectroniqueGratuite.fr",
  description:
    "Une question sur la facturation électronique ? Notre équipe vous répond rapidement. Contact, support, partenariats.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    title: "Contact — FacturationÉlectroniqueGratuite.fr",
    description:
      "Une question sur la facturation électronique ? Notre équipe vous répond rapidement.",
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — FacturationÉlectroniqueGratuite.fr",
    description:
      "Support, partenariats, presse — toutes les manières de nous joindre.",
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact — FacturationÉlectroniqueGratuite.fr",
    url: URL,
    inLanguage: "fr-FR",
    publisher: {
      "@type": "Organization",
      name: "Superindep",
      url: "https://superindep.fr",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "contact@facturationelectroniquegratuite.fr",
          availableLanguage: ["fr"],
        },
        {
          "@type": "ContactPoint",
          contactType: "partnerships",
          email: "partnerships@facturationelectroniquegratuite.fr",
          availableLanguage: ["fr", "en"],
        },
        {
          "@type": "ContactPoint",
          contactType: "press",
          email: "press@facturationelectroniquegratuite.fr",
          availableLanguage: ["fr", "en"],
        },
      ],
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
