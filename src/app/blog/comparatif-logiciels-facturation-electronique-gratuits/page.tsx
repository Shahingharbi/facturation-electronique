import type { Metadata } from "next";
import { ArticleClient } from "./ArticleClient";

const SLUG = "comparatif-logiciels-facturation-electronique-gratuits";
const URL = `https://facturationelectroniquegratuite.fr/blog/${SLUG}`;
const PUBLISHED_AT = "2026-04-26T10:00:00Z";
const MODIFIED_AT = "2026-04-26T10:00:00Z";

const TITLE =
  "Top 7 logiciels de facturation électronique gratuits en 2026 (comparatif)";
const DESCRIPTION =
  "Comparatif détaillé des meilleurs logiciels de facturation électronique gratuits 2026, conformes à la réforme française. Notre n°1, fonctionnalités, limites, tarifs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "article",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED_AT,
    modifiedTime: MODIFIED_AT,
    authors: ["L'équipe FacturationÉlectroniqueGratuite.fr"],
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

type ComparedSoftware = {
  position: number;
  name: string;
  description: string;
  url: string;
};

const COMPARED_SOFTWARES: ComparedSoftware[] = [
  {
    position: 1,
    name: "FacturationÉlectroniqueGratuite.fr",
    description:
      "Logiciel 100% gratuit conçu pour auto-entrepreneurs et freelances. Émission et réception conformes 2026, Factur-X par défaut, mentions obligatoires automatiques.",
    url: "https://facturationelectroniquegratuite.fr/logiciel-facturation-electronique-gratuit",
  },
  {
    position: 2,
    name: "Henrri",
    description:
      "Outil de facturation 100% gratuit illimité depuis 2016, racheté par Cegid. Très grand-public, devis et factures simples.",
    url: "https://www.henrri.com",
  },
  {
    position: 3,
    name: "Facture.net",
    description:
      "Logiciel de facturation gratuit illimité, ergonomie datée mais fonctionnelle, adapté aux usages très ponctuels.",
    url: "https://www.facture.net",
  },
  {
    position: 4,
    name: "Abby",
    description:
      "Solution freemium pour auto-entrepreneurs : 3 factures gratuites par mois, déclarations URSSAF intégrées sur les plans payants.",
    url: "https://www.abby.fr",
  },
  {
    position: 5,
    name: "Tiime",
    description:
      "Module de facturation lié au compte pro Tiime, immatriculation PA annoncée par l'éditeur. Cible freelances et TPE.",
    url: "https://www.tiime.fr",
  },
  {
    position: 6,
    name: "Qonto / Shine",
    description:
      "Compte pro avec module de facturation intégré. Gratuit pour les clients du compte pro, conformité 2026 dépendante des partenariats annoncés.",
    url: "https://qonto.com",
  },
  {
    position: 7,
    name: "Portail Public de Facturation (PPF)",
    description:
      "Infrastructure publique d'annuaire et de concentrateur DGFiP. Depuis octobre 2024, le PPF n'émet plus de factures gratuitement et joue uniquement un rôle de routage.",
    url: "https://www.impots.gouv.fr",
  },
];

export default function Page() {
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED_AT,
    dateModified: MODIFIED_AT,
    inLanguage: "fr-FR",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": URL,
    },
    url: URL,
    author: {
      "@type": "Organization",
      name: "L'équipe FacturationÉlectroniqueGratuite.fr",
      url: "https://facturationelectroniquegratuite.fr",
    },
    publisher: {
      "@type": "Organization",
      name: "FacturationÉlectroniqueGratuite.fr",
      url: "https://facturationelectroniquegratuite.fr",
      logo: {
        "@type": "ImageObject",
        url: "https://superindep.fr/logo.png",
      },
    },
    articleSection: "Comparatif",
    keywords: [
      "comparatif logiciel facturation électronique gratuit",
      "meilleur logiciel facturation électronique gratuit 2026",
      "top logiciel facture électronique gratuit",
      "logiciel facturation électronique auto-entrepreneur",
      "Factur-X gratuit",
      "PDP gratuite",
      "PPF gratuit",
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Top 7 logiciels de facturation électronique gratuits en 2026",
    description:
      "Classement comparatif des principaux logiciels de facturation électronique gratuits ou freemium pour la réforme française 2026.",
    numberOfItems: COMPARED_SOFTWARES.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: COMPARED_SOFTWARES.map((soft) => ({
      "@type": "ListItem",
      position: soft.position,
      item: {
        "@type": "Product",
        name: soft.name,
        description: soft.description,
        url: soft.url,
        category: "Logiciel de facturation électronique",
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <ArticleClient />
    </>
  );
}
