import type { Metadata } from "next";
import { PageClient } from "./PageClient";

export const metadata: Metadata = {
  title: "Calendrier facturation électronique 2026-2027 : dates officielles",
  description:
    "Le calendrier officiel à jour : 1er septembre 2026, 1er septembre 2027. Qui est concerné, quelle obligation à quelle date.",
  alternates: {
    canonical:
      "https://facturationelectroniquegratuite.fr/calendrier-facturation-electronique",
  },
};

const faqQuestions = [
  {
    q: "Quelles sont les dates officielles à retenir ?",
    a: "Deux dates : le 1er septembre 2026, toutes les entreprises devront pouvoir recevoir des factures électroniques et les Grandes Entreprises (GE) et ETI devront émettre. Le 1er septembre 2027, l'émission devient obligatoire pour les TPE, PME et auto-entrepreneurs.",
  },
  {
    q: "La réforme a-t-elle déjà été reportée ?",
    a: "Oui, plusieurs fois. Initialement prévue à compter du 1er juillet 2024, elle a été reportée en 2024 puis fixée définitivement aux dates de septembre 2026 et 2027. Le PPF a également été recentré en octobre 2024 sur ses missions d'annuaire/concentrateur, abandonnant l'émission gratuite.",
  },
  {
    q: "Suis-je concerné si je suis auto-entrepreneur en franchise de TVA ?",
    a: "Oui. La franchise de TVA n'exonère pas de la facturation électronique. Vous devrez recevoir des factures électroniques dès le 1er septembre 2026 et émettre les vôtres via une PA dès le 1er septembre 2027.",
  },
  {
    q: "Que faire dès maintenant pour anticiper ?",
    a: "Trois actions concrètes : 1) choisir une Plateforme Agréée (gratuite ou payante) ; 2) collecter le SIREN de tous vos clients B2B et leurs adresses de livraison ; 3) tester l'émission d'une Factur-X dès maintenant pour ne pas découvrir les bugs en septembre 2026.",
  },
  {
    q: "Que se passe-t-il en cas de retard de mise en conformité ?",
    a: "Une amende de 50€ par facture non conforme s'applique, plafonnée à 15 000€ par an et par entreprise. Au-delà de la sanction financière, votre client peut refuser la facture si elle ne lui parvient pas via PA — avec un risque de retard de paiement.",
  },
];

export default function CalendrierFEPage() {
  const baseUrl = "https://facturationelectroniquegratuite.fr";
  const pageUrl = `${baseUrl}/calendrier-facturation-electronique`;

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Calendrier facturation électronique 2026-2027",
    url: pageUrl,
    description:
      "Le calendrier officiel : 1er septembre 2026, 1er septembre 2027. Obligations détaillées.",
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
        name: "Calendrier",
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
