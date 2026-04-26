import type { Metadata } from "next";
import { PageClient } from "./PageClient";

const URL =
  "https://facturationelectroniquegratuite.fr/politique-confidentialite";

export const metadata: Metadata = {
  title: "Politique de confidentialité — RGPD",
  description:
    "Politique de confidentialité conforme RGPD. Quelles données nous collectons, comment, pourquoi, et comment exercer vos droits.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "website",
    url: URL,
    title: "Politique de confidentialité — RGPD",
    description:
      "Politique de confidentialité conforme RGPD. Quelles données nous collectons, comment, pourquoi, et comment exercer vos droits.",
    siteName: "FacturationÉlectroniqueGratuite.fr",
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Politique de confidentialité — RGPD",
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
