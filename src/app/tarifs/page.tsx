import type { Metadata } from "next";
import { PageClient } from "./PageClient";

const URL = "https://facturationelectroniquegratuite.fr/tarifs";

export const metadata: Metadata = {
  title:
    "Tarifs : 0 € pour la facturation électronique, 19 €/mois pour la suite Superindep",
  description:
    "Notre logiciel de facturation électronique est 100% gratuit. Pour aller plus loin (URSSAF, TVA, conseils), Superindep dès 19 € HT/mois.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    title:
      "Tarifs : 0 € pour la facturation électronique, 19 €/mois pour la suite Superindep",
    description:
      "Notre logiciel de facturation électronique est 100% gratuit. Pour aller plus loin, Superindep dès 19 € HT/mois.",
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tarifs : 0 € ou 19 € HT/mois",
    description:
      "Logiciel de facturation électronique 100% gratuit. Suite complète Superindep dès 19 € HT/mois.",
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Tarifs FacturationÉlectroniqueGratuite.fr",
    url: URL,
    inLanguage: "fr-FR",
    description:
      "Logiciel de facturation électronique 100% gratuit. Pour aller plus loin, Superindep dès 19 € HT/mois.",
  };

  const offerCatalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Plans FacturationÉlectroniqueGratuite.fr & Superindep",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Logiciel de facturation électronique gratuit",
        url: "https://facturationelectroniquegratuite.fr/logiciel-facturation-electronique-gratuit",
        priceCurrency: "EUR",
        price: "0",
        availability: "https://schema.org/InStock",
        description:
          "Émission et réception illimitées de factures électroniques conformes à la réforme française 2026-2027. Factur-X par défaut, archivage 10 ans inclus.",
      },
      {
        "@type": "Offer",
        name: "Superindep — Suite tout-en-un",
        url: "https://superindep.fr",
        priceCurrency: "EUR",
        price: "19",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "19",
          priceCurrency: "EUR",
          unitCode: "MON",
          valueAddedTaxIncluded: false,
        },
        availability: "https://schema.org/InStock",
        description:
          "Tout le gratuit + URSSAF + TVA + CFE + revenus + sync bancaire + veille proactive 24/7 + conseiller dédié + audit URSSAF + accès expert-comptable.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalog) }}
      />
      <PageClient />
    </>
  );
}
