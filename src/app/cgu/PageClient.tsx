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
                CGU
              </span>
              <h1
                className="mt-5 text-[40px] lg:text-[60px] leading-[1.05] text-foreground"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Conditions générales d&apos;utilisation
              </h1>
              <p
                className="mt-5 text-base text-muted-foreground"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Dernière mise à jour : avril 2026.
              </p>

              <div
                className="mt-8 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-amber-700 font-semibold">
                  À valider juridiquement
                </p>
                <p className="mt-2 text-sm text-amber-900">
                  Ce texte est à valider par votre conseil juridique avant
                  publication finale, en particulier les sections relatives
                  à la limitation de responsabilité et au cadre fiscal.
                </p>
              </div>

              <div className="prose-fe mt-12 text-foreground text-[17px]">
                <h2>1. Objet</h2>
                <p>
                  Les présentes conditions générales d&apos;utilisation
                  (CGU) ont pour objet de définir les modalités de mise à
                  disposition et d&apos;utilisation du service{" "}
                  <strong>FacturationÉlectroniqueGratuite.fr</strong>{" "}
                  (ci-après le « Service »), édité par Superindep SAS
                  (ci-après l&apos;« Éditeur »).
                </p>

                <h2>2. Acceptation</h2>
                <p>
                  L&apos;utilisation du Service implique l&apos;acceptation
                  pleine et entière des présentes CGU par l&apos;Utilisateur.
                  L&apos;Éditeur se réserve le droit de modifier les CGU à
                  tout moment ; les modifications prennent effet à compter
                  de leur mise en ligne.
                </p>

                <h2>3. Description du service</h2>
                <p>
                  Le Service est un logiciel SaaS de facturation
                  électronique conforme à la réforme française 2026-2027.
                  Il permet notamment :
                </p>
                <ul>
                  <li>L&apos;émission de factures électroniques au format
                  Factur-X, UBL ou CII ;</li>
                  <li>La réception et l&apos;archivage des factures
                  fournisseurs ;</li>
                  <li>Le routage des factures via une Plateforme Agréée
                  (PA) immatriculée par la DGFiP ;</li>
                  <li>L&apos;archivage à valeur probante pendant 10 ans
                  conformément au Code de commerce.</li>
                </ul>
                <p>
                  Le Service est fourni gratuitement dans sa version
                  standard. Des fonctionnalités avancées peuvent être
                  proposées via l&apos;offre Superindep, soumise à des
                  conditions tarifaires distinctes.
                </p>

                <h2>4. Création de compte</h2>
                <p>
                  L&apos;accès au Service nécessite la création d&apos;un
                  compte par l&apos;Utilisateur, qui s&apos;engage à fournir
                  des informations exactes, complètes et à jour, notamment
                  son numéro SIREN, sa raison sociale et une adresse email
                  valide. L&apos;Utilisateur est seul responsable de la
                  confidentialité de ses identifiants.
                </p>

                <h2>5. Obligations de l&apos;utilisateur</h2>
                <p>L&apos;Utilisateur s&apos;engage à :</p>
                <ul>
                  <li>Respecter les règles fiscales et comptables qui
                  lui sont applicables ;</li>
                  <li>S&apos;assurer de l&apos;exactitude des données
                  saisies dans les factures ;</li>
                  <li>Ne pas utiliser le Service à des fins frauduleuses,
                  illicites ou portant atteinte aux droits de tiers ;</li>
                  <li>Ne pas tenter de contourner les mesures techniques
                  de sécurité ;</li>
                  <li>Ne pas perturber le fonctionnement du Service ou
                  surcharger l&apos;infrastructure.</li>
                </ul>

                <h2>6. Notre engagement</h2>
                <p>L&apos;Éditeur s&apos;engage à :</p>
                <ul>
                  <li>Mettre le Service à disposition selon une
                  obligation de moyens (meilleur effort) ;</li>
                  <li>Maintenir la conformité du Service avec la
                  réglementation française de la facturation électronique,
                  via une Plateforme Agréée partenaire ;</li>
                  <li>Assurer l&apos;archivage à valeur probante des
                  factures pendant 10 ans ;</li>
                  <li>Notifier les Utilisateurs de toute interruption
                  programmée du Service avec un préavis raisonnable.</li>
                </ul>
                <p>
                  Le Service peut être interrompu pour des opérations de
                  maintenance ou en cas de force majeure sans que la
                  responsabilité de l&apos;Éditeur ne puisse être engagée.
                </p>

                <h2>7. Limitation de responsabilité</h2>
                <p>
                  L&apos;Éditeur ne saurait être tenu pour responsable des
                  conséquences fiscales, comptables ou commerciales liées
                  à l&apos;utilisation du Service par l&apos;Utilisateur.
                  L&apos;Utilisateur reste seul responsable du contenu, de
                  la justesse et de l&apos;exhaustivité des factures
                  qu&apos;il émet via le Service.
                </p>
                <p>
                  La responsabilité de l&apos;Éditeur ne peut être engagée
                  qu&apos;en cas de faute prouvée et est limitée aux
                  dommages directs. Sont exclus les dommages indirects
                  (perte de chiffre d&apos;affaires, perte de clientèle,
                  préjudice d&apos;image).
                </p>

                <h2>8. Données personnelles</h2>
                <p>
                  Le traitement des données personnelles est encadré par
                  notre{" "}
                  <a href="/politique-confidentialite">
                    politique de confidentialité
                  </a>
                  , qui fait partie intégrante des présentes CGU.
                </p>

                <h2>9. Propriété intellectuelle</h2>
                <p>
                  Le Service, son code source, ses interfaces et son
                  contenu éditorial sont protégés par le droit de la
                  propriété intellectuelle. Toute reproduction non
                  autorisée est strictement interdite. Les marques{" "}
                  <strong>FacturationÉlectroniqueGratuite.fr</strong> et{" "}
                  <strong>Superindep</strong> sont la propriété exclusive
                  de Superindep SAS.
                </p>
                <p>
                  L&apos;Utilisateur conserve la pleine propriété des
                  données qu&apos;il saisit dans le Service. Il accorde à
                  l&apos;Éditeur une licence non exclusive et limitée
                  d&apos;hébergement et de traitement, strictement aux
                  fins de la fourniture du Service.
                </p>

                <h2>10. Durée et résiliation</h2>
                <p>
                  Les CGU prennent effet à la création du compte et restent
                  en vigueur tant que l&apos;Utilisateur utilise le
                  Service. L&apos;Utilisateur peut résilier à tout moment
                  en supprimant son compte depuis l&apos;interface, sous
                  réserve des obligations légales d&apos;archivage de 10
                  ans qui restent applicables.
                </p>
                <p>
                  L&apos;Éditeur peut suspendre ou résilier le compte d&apos;un
                  Utilisateur en cas de manquement grave aux présentes CGU,
                  d&apos;usage frauduleux ou de mise en péril de la sécurité
                  du Service, après notification préalable lorsque cela
                  est possible.
                </p>

                <h2>11. Modification des CGU</h2>
                <p>
                  L&apos;Éditeur se réserve le droit de modifier les
                  présentes CGU à tout moment. Les Utilisateurs seront
                  informés par email des modifications substantielles. La
                  poursuite de l&apos;utilisation du Service après
                  notification vaut acceptation des nouvelles CGU.
                </p>

                <h2>12. Loi applicable et juridiction</h2>
                <p>
                  Les présentes CGU sont soumises au <strong>droit
                  français</strong>. En cas de litige et après tentative
                  de résolution amiable, les tribunaux compétents seront
                  ceux du <strong>ressort de la Cour d&apos;appel de
                  Paris</strong>, sous réserve des dispositions impératives
                  applicables aux consommateurs.
                </p>

                <h2>13. Contact</h2>
                <p>
                  Pour toute question relative aux présentes CGU,
                  contactez-nous à{" "}
                  <a href="mailto:contact@facturationelectroniquegratuite.fr">
                    contact@facturationelectroniquegratuite.fr
                  </a>{" "}
                  ou via la <a href="/contact">page contact</a>.
                </p>
              </div>

              <div
                className="mt-12 flex flex-wrap gap-3 pt-8 border-t border-border"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                <a
                  href="/mentions-legales"
                  className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-beige-dark transition-colors"
                >
                  Mentions légales
                </a>
                <a
                  href="/politique-confidentialite"
                  className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-beige-dark transition-colors"
                >
                  Politique de confidentialité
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
