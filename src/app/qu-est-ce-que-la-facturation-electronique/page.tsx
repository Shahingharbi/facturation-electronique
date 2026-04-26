import type { Metadata } from "next";
import { PageClient } from "./PageClient";

export const metadata: Metadata = {
  title: "Qu'est-ce que la facturation électronique ? Guide complet 2026",
  description:
    "Définition, calendrier, formats, obligations : tout comprendre sur la facturation électronique en France et la réforme 2026-2027 en 5 minutes.",
  alternates: {
    canonical:
      "https://facturationelectroniquegratuite.fr/qu-est-ce-que-la-facturation-electronique",
  },
};

const faqQuestions = [
  {
    q: "Quelle différence entre une facture électronique et un PDF envoyé par email ?",
    a: "Un PDF envoyé par email n'est pas une facture électronique au sens légal. La facture électronique est un fichier structuré (XML ou Factur-X hybride) transmis via une Plateforme Agréée à la DGFiP, qui en garantit l'intégrité, l'authenticité et la lisibilité. À partir de 2026-2027, les PDF par email ne suffiront plus pour les transactions B2B en France.",
  },
  {
    q: "Qui est concerné par la réforme ?",
    a: "Toutes les entreprises assujetties à la TVA en France, sans exception. Cela inclut les auto-entrepreneurs en franchise de TVA, les artistes-auteurs, les professions libérales, les TPE/PME, les ETI et les grandes entreprises. Seules les transactions B2C et internationales basculent en e-reporting au lieu d'e-invoicing.",
  },
  {
    q: "Quelles sont les dates clés ?",
    a: "Deux dates : le 1er septembre 2026, toutes les entreprises devront pouvoir recevoir des factures électroniques, et les grandes entreprises et ETI devront émettre. Le 1er septembre 2027, l'émission devient obligatoire pour toutes les TPE, PME et auto-entrepreneurs.",
  },
  {
    q: "E-invoicing et e-reporting, c'est pareil ?",
    a: "Non. L'e-invoicing concerne les factures B2B entre entreprises françaises : la facture transite par une PA. L'e-reporting concerne les transactions B2C et internationales : seules les données de la transaction sont déclarées à la DGFiP, sans transmettre la facture elle-même.",
  },
  {
    q: "Quel est le coût pour une entreprise ?",
    a: "Cela dépend du logiciel choisi. Le PPF (gratuit) ne propose plus l'émission depuis octobre 2024 : il faut une PA. Les solutions payantes coûtent 15 à 50€/mois. Notre logiciel utilise une PA agréée et reste 100% gratuit, financé par la suite Superindep en upsell.",
  },
  {
    q: "Quelles sanctions en cas de non-conformité ?",
    a: "L'émission de factures hors PA pour des clients B2B français entraîne une amende de 50€ par facture non conforme, plafonnée à 15 000€ par an et par entreprise. À cela s'ajoute le fait que la facture peut être considérée comme inopposable : risque de retard de paiement et de litige avec le client.",
  },
];

export default function QuEstCeQueFEPage() {
  const baseUrl = "https://facturationelectroniquegratuite.fr";
  const pageUrl = `${baseUrl}/qu-est-ce-que-la-facturation-electronique`;

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Qu'est-ce que la facturation électronique ? Guide complet 2026",
    url: pageUrl,
    description:
      "Définition, calendrier, formats, obligations : tout comprendre sur la facturation électronique en France.",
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Qu'est-ce que la facturation électronique ?",
        item: pageUrl,
      },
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
