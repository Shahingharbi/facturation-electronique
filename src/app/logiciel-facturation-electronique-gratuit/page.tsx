import type { Metadata } from "next";
import { PageClient } from "./PageClient";

export const metadata: Metadata = {
  title: "Logiciel de facturation électronique gratuit 2026 — 100% conforme PA",
  description:
    "Le logiciel de facturation électronique gratuit pour auto-entrepreneurs et freelances. Conforme PA, Factur-X par défaut, mentions automatiques, sans abonnement.",
  alternates: {
    canonical: "https://facturationelectroniquegratuite.fr/logiciel-facturation-electronique-gratuit",
  },
};

const faqQuestions = [
  {
    q: "Pourquoi votre logiciel de facturation électronique est-il vraiment gratuit ?",
    a: "Notre logiciel est édité par Superindep en porte d'entrée vers sa suite complète à 19€ HT/mois. La couche de facturation conforme PA est offerte sans limite, sans freemium piégé : émission, réception, Factur-X, mentions obligatoires automatiques. Les utilisateurs qui veulent aller plus loin (URSSAF, TVA, suivi de trésorerie) souscrivent à Superindep, mais rien ne les y oblige.",
  },
  {
    q: "Le logiciel est-il bien conforme à la réforme 2026-2027 ?",
    a: "Oui. Nous transitons via une Plateforme Agréée (PA) immatriculée par la DGFiP, supportons Factur-X (PDF/A-3 + XML), UBL et CII conformes à la norme EN 16931, intégrons les 4 nouvelles mentions obligatoires (SIREN client, adresse de livraison, nature opération, option TVA débits) et archivons vos factures pendant 10 ans.",
  },
  {
    q: "Suis-je concerné si je suis auto-entrepreneur en franchise de TVA ?",
    a: "Oui, totalement. La franchise de TVA n'exonère pas de la facturation électronique. Tout auto-entrepreneur assujetti à la TVA française (même en franchise) devra recevoir des factures électroniques dès le 1er septembre 2026 et émettre les siennes via une PA dès le 1er septembre 2027.",
  },
  {
    q: "Que se passe-t-il si je continue d'envoyer mes PDF par email ?",
    a: "À partir du 1er septembre 2027, l'émission de factures hors PA pour des clients B2B français sera sanctionnée : 50€ par facture non conforme, dans la limite de 15 000€ par an et par entreprise. Le PDF par email ne suffit plus, il faut transiter par une PA.",
  },
  {
    q: "Comment migrer depuis mon ancien outil de facturation ?",
    a: "Vous pouvez créer votre compte gratuitement et exporter votre historique depuis votre outil actuel (CSV ou PDF). Notre logiciel reprend votre numérotation existante pour assurer la continuité. La bascule en PA se fait en moins de 10 minutes, et vous gardez l'accès à tout votre historique.",
  },
];

export default function LogicielFacturationGratuitPage() {
  const baseUrl = "https://facturationelectroniquegratuite.fr";
  const pageUrl = `${baseUrl}/logiciel-facturation-electronique-gratuit`;

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Logiciel de facturation électronique gratuit 2026",
    url: pageUrl,
    description:
      "Logiciel de facturation électronique gratuit conforme PA, Factur-X par défaut, sans abonnement.",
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
        name: "Logiciel gratuit",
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
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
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
