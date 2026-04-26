"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function PageClient() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <>
      <TopBanner onDismiss={() => setBannerVisible(false)} />
      <div style={{ paddingTop: bannerVisible ? 52 : 0 }}>
        <Navbar bannerVisible={bannerVisible} />
        <main>
          <section className="bg-white py-16">
            <div className="mx-auto max-w-[860px] px-6">
              <span
                className="inline-block rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Mentions légales
              </span>
              <h1
                className="mt-5 text-[40px] lg:text-[60px] leading-[1.05] text-foreground"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Mentions légales
              </h1>
              <p
                className="mt-5 text-base text-muted-foreground"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Conformément à la loi pour la confiance dans l&apos;économie
                numérique (LCEN) du 21 juin 2004.
              </p>

              <div
                className="mt-8 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-amber-700 font-semibold">
                  À compléter avant mise en production
                </p>
                <p className="mt-2 text-sm text-amber-900">
                  Les sections SIREN, capital social et adresse du siège
                  social ci-dessous comportent des champs à renseigner par
                  l&apos;éditeur avant publication finale du site.
                </p>
              </div>

              <div className="prose-fe mt-12 text-foreground text-[17px]">
                <h2>Éditeur du site</h2>
                <p>
                  Le site <strong>FacturationÉlectroniqueGratuite.fr</strong>{" "}
                  est édité par <strong>Superindep SAS</strong>, société par
                  actions simplifiée au capital de{" "}
                  <strong>[À COMPLÉTER] euros</strong>.
                </p>
                <ul>
                  <li>Dénomination sociale : Superindep SAS</li>
                  <li>
                    Siège social :{" "}
                    <strong>[À COMPLÉTER — adresse complète]</strong>, France
                  </li>
                  <li>
                    RCS : <strong>Paris XXX XXX XXX</strong> (à compléter)
                  </li>
                  <li>
                    SIREN : <strong>XXX XXX XXX</strong> (à compléter)
                  </li>
                  <li>
                    N° TVA intracommunautaire :{" "}
                    <strong>FR XX XXX XXX XXX</strong> (à compléter)
                  </li>
                  <li>
                    Email :{" "}
                    <a href="mailto:contact@facturationelectroniquegratuite.fr">
                      contact@facturationelectroniquegratuite.fr
                    </a>
                  </li>
                </ul>

                <h2>Directeur de la publication</h2>
                <p>
                  Le directeur de la publication est le représentant légal de
                  Superindep SAS — <strong>[À COMPLÉTER — Prénom Nom]</strong>,
                  Président.
                </p>

                <h2>Hébergeur</h2>
                <p>
                  Le site est hébergé par{" "}
                  <strong>Vercel Inc.</strong>, 340 S Lemon Ave #4133, Walnut,
                  CA 91789, États-Unis. Téléphone :{" "}
                  <a href="tel:+13029949600">+1 302 994 9600</a>. Site web :{" "}
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noopener"
                  >
                    vercel.com
                  </a>
                  .
                </p>
                <p>
                  Pour les besoins de la production (compilation, déploiement),
                  les sources sont versionnées sur GitHub Inc., 88 Colin P
                  Kelly Jr St, San Francisco, CA 94107, États-Unis.
                </p>

                <h2>Propriété intellectuelle</h2>
                <p>
                  L&apos;ensemble des contenus présents sur le site
                  (textes, images, vidéos, logos, marques, codes sources)
                  est protégé par le droit d&apos;auteur, le droit des
                  marques et plus généralement le droit de la propriété
                  intellectuelle. Toute reproduction, représentation,
                  diffusion ou rediffusion, totale ou partielle, sans
                  autorisation écrite préalable est interdite et
                  constituerait une contrefaçon sanctionnée par les articles
                  L. 335-2 et suivants du Code de la propriété
                  intellectuelle.
                </p>
                <p>
                  La marque <strong>FacturationÉlectroniqueGratuite.fr</strong>{" "}
                  ainsi que la marque <strong>Superindep</strong> et leurs
                  logos sont la propriété exclusive de Superindep SAS.
                </p>

                <h2>Liens hypertextes</h2>
                <p>
                  Le site peut contenir des liens vers d&apos;autres sites
                  internet édités par des tiers. Superindep SAS n&apos;exerce
                  aucun contrôle sur ces sites tiers et décline toute
                  responsabilité quant à leur contenu, leur disponibilité ou
                  les pratiques de leurs éditeurs.
                </p>

                <h2>Crédits</h2>
                <ul>
                  <li>Conception et rédaction : équipe Superindep</li>
                  <li>Développement : équipe Superindep</li>
                  <li>
                    Polices : Ginto Nord, Maison Neue (sous licence pour
                    usage web par Superindep SAS)
                  </li>
                  <li>
                    Iconographie :{" "}
                    <a
                      href="https://lucide.dev"
                      target="_blank"
                      rel="noopener"
                    >
                      Lucide
                    </a>{" "}
                    (licence ISC)
                  </li>
                </ul>

                <h2>Données personnelles</h2>
                <p>
                  Pour toute information sur le traitement de vos données
                  personnelles, l&apos;exercice de vos droits ou l&apos;usage
                  des cookies, consultez notre{" "}
                  <a href="/politique-confidentialite">
                    politique de confidentialité
                  </a>
                  .
                </p>

                <h2>Contact</h2>
                <p>
                  Pour toute question relative à ces mentions légales, vous
                  pouvez nous écrire à l&apos;adresse{" "}
                  <a href="mailto:contact@facturationelectroniquegratuite.fr">
                    contact@facturationelectroniquegratuite.fr
                  </a>{" "}
                  ou via la{" "}
                  <a href="/contact">page contact</a>.
                </p>
              </div>

              <div
                className="mt-12 flex flex-wrap gap-3 pt-8 border-t border-border"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                <a
                  href="/politique-confidentialite"
                  className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-beige-dark transition-colors"
                >
                  Politique de confidentialité
                </a>
                <a
                  href="/cgu"
                  className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-beige-dark transition-colors"
                >
                  CGU
                </a>
                <a
                  href="/contact"
                  className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-beige-dark transition-colors"
                >
                  Contact
                </a>
                <Link
                  href="/"
                  className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-beige-dark transition-colors"
                >
                  Accueil
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
