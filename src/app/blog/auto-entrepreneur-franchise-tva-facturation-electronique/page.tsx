import type { Metadata } from "next";
import { ArticleClient } from "./ArticleClient";

const SLUG = "auto-entrepreneur-franchise-tva-facturation-electronique";
const URL = `https://facturationelectroniquegratuite.fr/blog/${SLUG}`;
const PUBLISHED_AT = "2026-04-26T11:00:00Z";
const MODIFIED_AT = "2026-04-26T11:00:00Z";

const TITLE =
  "Auto-entrepreneur en franchise de TVA : êtes-vous concerné par la facturation électronique ?";
const DESCRIPTION =
  "Oui, les auto-entrepreneurs en franchise de TVA sont concernés par la réforme. Voici ce que vous devez faire (et quand) pour être conforme dès septembre 2026.";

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
    authors: ["L'équipe Superindep"],
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

type FaqEntry = { question: string; answer: string };

const FAQS: FaqEntry[] = [
  {
    question: "Je facture uniquement à des particuliers, suis-je concerné ?",
    answer:
      "Vous n'êtes pas concerné par la facturation électronique structurée (e-invoicing) entre entreprises. En revanche, vous devrez transmettre les données de vos transactions B2C à l'administration via l'e-reporting, à partir du 1er septembre 2026 pour la réception et du 1er septembre 2027 pour l'émission. C'est une obligation distincte mais bien réelle.",
  },
  {
    question: "Dois-je payer pour être conforme ?",
    answer:
      "Non. Plusieurs Plateformes Agréées (PA) proposent une offre gratuite pour les auto-entrepreneurs, notamment FacturationÉlectroniqueGratuite.fr. L'État (PPF) ne propose plus de service d'émission gratuit depuis octobre 2024 : il faut donc passer par une PA, mais une offre gratuite suffit largement pour un usage micro.",
  },
  {
    question:
      "Que se passe-t-il si j'envoie un PDF classique après le 1er septembre 2026 ?",
    answer:
      "Pour vos clients professionnels, le PDF simple ne sera plus accepté légalement. Vous devrez émettre une facture au format Factur-X (ou autre format structuré) via une PA. Une clause de bienveillance s'applique pour la première infraction sur 4 ans, mais la sanction prévue est de 50 € par facture, dans la limite de 15 000 € par an.",
  },
  {
    question:
      "Suis-je obligé de mettre la TVA sur mes factures alors que je suis en franchise ?",
    answer:
      "Non, vous restez en franchise de TVA et vous continuez d'inscrire la mention « TVA non applicable, art. 293 B du CGI ». Mais votre facture, elle, doit désormais être émise sous un format électronique structuré (Factur-X) avec les nouvelles mentions obligatoires : SIREN du client professionnel, adresse de livraison si différente, nature de l'opération.",
  },
  {
    question: "Comment savoir si mon logiciel actuel sera conforme ?",
    answer:
      "Demandez à votre éditeur s'il est immatriculé en tant que Plateforme Agréée (PA) auprès de la DGFiP, et s'il génère bien le format Factur-X (PDF/A-3 + XML). S'il ne l'est pas, prévoyez une migration. La liste officielle des PA est publiée par l'administration fiscale.",
  },
  {
    question: "Le PPF gratuit, c'est toujours valable ?",
    answer:
      "Non. Depuis octobre 2024, le Portail Public de Facturation (PPF) ne propose plus de service d'émission gratuit. Il joue uniquement le rôle de concentrateur et d'annuaire. Pour émettre vos factures électroniques, vous devez passer par une Plateforme Agréée (PA), qu'elle soit gratuite ou payante.",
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
      name: "L'équipe Superindep",
      url: "https://superindep.fr",
    },
    publisher: {
      "@type": "Organization",
      name: "Superindep",
      url: "https://superindep.fr",
      logo: {
        "@type": "ImageObject",
        url: "https://superindep.fr/logo.png",
      },
    },
    articleSection: "Auto-entrepreneur",
    keywords: [
      "auto entrepreneur facturation électronique",
      "franchise TVA facturation électronique",
      "auto entrepreneur facturation électronique obligation",
      "micro entrepreneur facture électronique 2026",
      "Factur-X auto-entrepreneur",
      "PA Plateforme Agréée gratuite",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ArticleClient />
    </>
  );
}
