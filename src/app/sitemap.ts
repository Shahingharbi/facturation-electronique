import type { MetadataRoute } from "next";

const SITE_URL = "https://facturationelectroniquegratuite.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const transactional = [
    "/",
    "/logiciel-facturation-electronique-gratuit",
    "/factur-x-gratuit",
    "/pdp-gratuit",
    "/qu-est-ce-que-la-facturation-electronique",
    "/calendrier-facturation-electronique",
    "/tarifs",
    "/faq",
  ];

  const audience = ["/auto-entrepreneur", "/freelance", "/tpe-pme"];

  const blog = [
    "/blog",
    "/blog/calendrier-facturation-electronique-2026-2027",
    "/blog/comparatif-logiciels-facturation-electronique-gratuits",
    "/blog/auto-entrepreneur-franchise-tva-facturation-electronique",
  ];

  const utility = [
    "/contact",
    "/mentions-legales",
    "/politique-confidentialite",
    "/cgu",
  ];

  const all: MetadataRoute.Sitemap = [
    ...transactional.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1.0 : 0.9,
    })),
    ...audience.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blog.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: path === "/blog" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/blog" ? 0.8 : 0.7,
    })),
    ...utility.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  return all;
}
