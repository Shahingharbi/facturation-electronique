import type { Metadata } from "next";
import { PageClient } from "./PageClient";

export const metadata: Metadata = {
  title: "PDP gratuit : tout sur les Plateformes Agréées (PA) en 2026",
  description:
    "Tout ce qu'il faut savoir pour choisir gratuitement votre Plateforme Agréée (anciennement PDP) en 2026. Liste officielle, critères, alternatives.",
  alternates: {
    canonical: "https://facturationelectroniquegratuite.fr/pdp-gratuit",
  },
};

const faqQuestions = [
  {
    q: "Pourquoi parle-t-on désormais de PA et plus de PDP ?",
    a: "Le terme officiel a changé en 2024 : les anciennes Plateformes de Dématérialisation Partenaires (PDP) sont désormais appelées Plateformes Agréées (PA). C'est purement une évolution de nomenclature à la suite des reports de la réforme et de la refonte du dispositif PPF — le rôle (transmission des e-factures et e-reporting via la DGFiP) reste identique.",
  },
  {
    q: "Quelle différence entre une PA et un Opérateur de Dématérialisation (OD) ?",
    a: "Une PA est immatriculée directement par la DGFiP et a le droit de transmettre les factures à l'administration. Un OD ne dispose pas de cette immatriculation : il doit transiter par une PA pour faire le travail de transmission. Pour l'utilisateur final, choisir directement une PA garantit la conformité sans intermédiaire.",
  },
  {
    q: "Existe-t-il une liste officielle des PA ?",
    a: "Oui. La DGFiP tient à jour la liste des PA immatriculées. Au 16 septembre 2024, 61 plateformes étaient immatriculées. Cette liste est consultable sur le site impots.gouv.fr et est régulièrement mise à jour.",
  },
  {
    q: "Le PPF gratuit n'émet vraiment plus de factures ?",
    a: "Exact. Depuis octobre 2024, le Portail Public de Facturation a été recentré sur ses missions d'annuaire et de concentrateur. Il ne fournit plus de service gratuit d'émission/réception de factures à destination des entreprises : il faut désormais passer par une PA, gratuite ou payante.",
  },
  {
    q: "Comment notre logiciel peut-il être gratuit s'il faut une PA ?",
    a: "Notre logiciel est édité par Superindep, qui finance la PA via sa suite premium à 19€ HT/mois. La couche de facturation conforme PA reste 100% gratuite pour tous les utilisateurs, sans freemium piégé. C'est notre porte d'entrée vers la suite Superindep — mais rien ne vous oblige à y souscrire.",
  },
];

export default function PdpGratuitPage() {
  const baseUrl = "https://facturationelectroniquegratuite.fr";
  const pageUrl = `${baseUrl}/pdp-gratuit`;

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "PDP gratuit : tout sur les Plateformes Agréées (PA)",
    url: pageUrl,
    description:
      "Comment choisir une Plateforme Agréée gratuite en 2026, liste officielle, critères.",
    inLanguage: "fr-FR",
    isPartOf: {
      "@type": "WebSite",
      name: "FacturationÉlectroniqueGratuite.fr",
      url: baseUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "PDP gratuit", item: pageUrl },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqQuestions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageClient />
    </>
  );
}
