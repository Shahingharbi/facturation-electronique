import type { Metadata } from "next";
import { PageClient } from "./PageClient";

export const metadata: Metadata = {
  title: "Factur-X gratuit : générez vos factures au format officiel 2026",
  description:
    "Générez gratuitement des factures au format Factur-X, le standard hybride PDF/A-3 + XML imposé par la réforme française 2026-2027.",
  alternates: {
    canonical: "https://facturationelectroniquegratuite.fr/factur-x-gratuit",
  },
};

const faqQuestions = [
  {
    q: "Qu'est-ce que Factur-X exactement ?",
    a: "Factur-X est un format hybride franco-allemand de facture électronique. Un même fichier contient à la fois un PDF/A-3 lisible par un humain et un fichier XML structuré lisible par un logiciel comptable. Cela permet à n'importe quel destinataire de visualiser la facture, et aux logiciels d'extraire automatiquement toutes les données (montants, mentions, taux de TVA…).",
  },
  {
    q: "Factur-X, UBL et CII : quelle différence ?",
    a: "Les trois formats sont autorisés par la réforme et conformes à la norme européenne EN 16931. Factur-X est hybride (PDF + XML), pratique pour les TPE et indépendants. UBL et CII sont des formats purement XML utilisés en B2B avancé et dans les plateformes ERP. Notre logiciel supporte les trois et utilise Factur-X par défaut.",
  },
  {
    q: "Quels profils Factur-X mon logiciel doit-il supporter ?",
    a: "La norme Factur-X définit 5 profils : MINIMUM, BASIC WL, BASIC, EN 16931 et EXTENDED. La réforme française impose au minimum BASIC pour les factures B2B classiques et le profil EN 16931 pour les transactions intracommunautaires. Notre logiciel génère par défaut au profil EN 16931 pour couvrir tous les cas.",
  },
  {
    q: "Puis-je convertir mes anciens PDF en Factur-X ?",
    a: "Vous pouvez régénérer une nouvelle facture Factur-X à partir des données d'une ancienne facture, mais un PDF existant ne devient pas magiquement une Factur-X : le XML structuré doit être créé. Notre logiciel propose un assistant de reprise qui réimporte vos anciennes factures et les rééditer au format Factur-X conforme.",
  },
  {
    q: "Le format Factur-X est-il accepté hors de France ?",
    a: "Oui. Factur-X est conforme à la norme européenne EN 16931, ce qui en fait un format reconnu dans toute l'UE pour la facturation B2B et les marchés publics. C'est aussi le format de référence en Allemagne sous le nom ZUGFeRD 2.x.",
  },
];

export default function FacturXGratuitPage() {
  const baseUrl = "https://facturationelectroniquegratuite.fr";
  const pageUrl = `${baseUrl}/factur-x-gratuit`;

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Factur-X gratuit : format officiel 2026",
    url: pageUrl,
    description:
      "Générez gratuitement des factures au format Factur-X, standard hybride PDF/A-3 + XML.",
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
      { "@type": "ListItem", position: 2, name: "Factur-X gratuit", item: pageUrl },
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
