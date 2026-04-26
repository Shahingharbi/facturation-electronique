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
                RGPD
              </span>
              <h1
                className="mt-5 text-[40px] lg:text-[60px] leading-[1.05] text-foreground"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Politique de confidentialité
              </h1>
              <p
                className="mt-5 text-base text-muted-foreground"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Conforme au Règlement Général sur la Protection des Données
                (RGPD) et à la loi Informatique et Libertés modifiée. Dernière
                mise à jour : avril 2026.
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
                  aux durées de conservation et aux sous-traitants.
                </p>
              </div>

              <div className="prose-fe mt-12 text-foreground text-[17px]">
                <h2>1. Responsable du traitement</h2>
                <p>
                  Le responsable du traitement est{" "}
                  <strong>Superindep SAS</strong>, éditeur du site
                  FacturationÉlectroniqueGratuite.fr, joignable à
                  l&apos;adresse{" "}
                  <a href="mailto:contact@facturationelectroniquegratuite.fr">
                    contact@facturationelectroniquegratuite.fr
                  </a>
                  .
                </p>

                <h2>2. Données collectées</h2>
                <p>Selon les usages du site, nous collectons :</p>
                <ul>
                  <li>
                    <strong>Données de compte</strong> : email, mot de passe
                    chiffré, nom et prénom de l&apos;utilisateur ;
                  </li>
                  <li>
                    <strong>Données d&apos;identification entreprise</strong>{" "}
                    : SIREN, raison sociale, adresse de facturation, régime
                    fiscal ;
                  </li>
                  <li>
                    <strong>Données de facturation</strong> : factures émises
                    et reçues (montants, libellés, clients, fournisseurs) ;
                  </li>
                  <li>
                    <strong>Données techniques</strong> : adresse IP,
                    user-agent, journaux applicatifs (logs) à des fins de
                    sécurité.
                  </li>
                </ul>

                <h2>3. Finalités du traitement</h2>
                <ul>
                  <li>Fournir le service de facturation électronique ;</li>
                  <li>
                    Assurer la conformité réglementaire (réforme 2026-2027,
                    archivage à valeur probante) ;
                  </li>
                  <li>
                    Garantir la sécurité du service (détection de fraude,
                    journaux d&apos;accès) ;
                  </li>
                  <li>
                    Répondre aux demandes de support et améliorer le produit ;
                  </li>
                  <li>
                    Respecter nos obligations comptables et fiscales en tant
                    qu&apos;éditeur.
                  </li>
                </ul>

                <h2>4. Bases légales</h2>
                <ul>
                  <li>
                    <strong>Exécution du contrat</strong> (article 6.1.b
                    RGPD) : pour la fourniture du service ;
                  </li>
                  <li>
                    <strong>Obligation légale</strong> (article 6.1.c RGPD) :
                    pour l&apos;archivage 10 ans des factures et la
                    transmission à la DGFiP via Plateforme Agréée ;
                  </li>
                  <li>
                    <strong>Intérêt légitime</strong> (article 6.1.f RGPD) :
                    pour la sécurité applicative et la prévention de la
                    fraude ;
                  </li>
                  <li>
                    <strong>Consentement</strong> (article 6.1.a RGPD) :
                    lorsqu&apos;il est requis (newsletter, communication
                    marketing).
                  </li>
                </ul>

                <h2>5. Durée de conservation</h2>
                <ul>
                  <li>
                    <strong>Factures</strong> : 10 ans à compter de la
                    clôture de l&apos;exercice comptable, conformément à
                    l&apos;article L. 123-22 du Code de commerce ;
                  </li>
                  <li>
                    <strong>Données de compte</strong> : pendant la durée du
                    contrat, puis 3 ans après la dernière interaction à des
                    fins de relation commerciale ;
                  </li>
                  <li>
                    <strong>Logs techniques</strong> : 12 mois maximum ;
                  </li>
                  <li>
                    <strong>Données de prospection</strong> : 3 ans après le
                    dernier contact.
                  </li>
                </ul>

                <h2>6. Destinataires</h2>
                <p>Les données sont accessibles à :</p>
                <ul>
                  <li>L&apos;équipe interne de Superindep, sur besoin ;</li>
                  <li>
                    Notre Plateforme Agréée partenaire pour le routage des
                    factures électroniques (transmission strictement
                    nécessaire) ;
                  </li>
                  <li>
                    Notre hébergeur Vercel pour la fourniture de
                    l&apos;infrastructure ;
                  </li>
                  <li>
                    Des sous-traitants techniques strictement nécessaires
                    (envoi d&apos;emails transactionnels, support, antifraude)
                    sous contrat de sous-traitance RGPD ;
                  </li>
                  <li>
                    Les autorités administratives et judiciaires compétentes
                    en cas de réquisition légale.
                  </li>
                </ul>

                <h2>7. Transferts hors UE</h2>
                <p>
                  Les données comptables et de facturation sont stockées sur
                  des serveurs situés en Europe (Vercel offre un déploiement
                  sur des régions européennes que nous utilisons). Aucun
                  transfert hors UE n&apos;a lieu pour les données comptables
                  sensibles. Si un sous-traitant est amené à traiter des
                  données techniques hors UE, des garanties appropriées
                  (clauses contractuelles types de la Commission européenne)
                  sont mises en place.
                </p>

                <h2>8. Vos droits</h2>
                <p>
                  Conformément aux articles 15 à 22 du RGPD, vous disposez
                  des droits suivants :
                </p>
                <ul>
                  <li>Droit d&apos;accès à vos données ;</li>
                  <li>Droit de rectification ;</li>
                  <li>
                    Droit à l&apos;effacement (sous réserve de nos
                    obligations de conservation comptable de 10 ans) ;
                  </li>
                  <li>Droit à la limitation du traitement ;</li>
                  <li>Droit à la portabilité ;</li>
                  <li>Droit d&apos;opposition au traitement ;</li>
                  <li>
                    Droit de définir des directives post-mortem relatives
                    à la conservation, l&apos;effacement et la communication
                    de vos données.
                  </li>
                </ul>

                <h2>9. Comment exercer vos droits</h2>
                <p>
                  Pour exercer vos droits, écrivez-nous à{" "}
                  <a href="mailto:contact@facturationelectroniquegratuite.fr">
                    contact@facturationelectroniquegratuite.fr
                  </a>
                  . Nous répondons dans un délai maximum d&apos;un mois.
                </p>
                <p>
                  Vous avez également le droit d&apos;introduire une
                  réclamation auprès de la <strong>CNIL</strong> (
                  <a
                    href="https://www.cnil.fr"
                    target="_blank"
                    rel="noopener"
                  >
                    cnil.fr
                  </a>
                  ).
                </p>

                <h2>10. Cookies et traceurs</h2>
                <p>
                  Nous n&apos;utilisons que des <strong>cookies
                  strictement nécessaires</strong> au fonctionnement du
                  service (authentification, panier de configuration,
                  préférences linguistiques). Aucun cookie de publicité ou
                  de profilage marketing n&apos;est déposé sur votre
                  navigateur sans votre consentement.
                </p>
                <p>
                  Pour la mesure d&apos;audience, nous utilisons des outils
                  respectueux de la vie privée, configurés en mode anonymisé
                  conformément aux recommandations CNIL — leur dépôt ne
                  nécessite pas de consentement préalable.
                </p>

                <h2>11. Sécurité</h2>
                <p>
                  Toutes les communications sont chiffrées via TLS. Les mots
                  de passe sont stockés sous forme de hash bcrypt. Les
                  données sensibles (factures) bénéficient d&apos;un chiffrement
                  au repos. Nous appliquons les standards de l&apos;ANSSI et
                  réalisons des audits de sécurité réguliers.
                </p>

                <h2>12. Délégué à la protection des données</h2>
                <p>
                  Notre Délégué à la Protection des Données (DPO) est
                  joignable à l&apos;adresse{" "}
                  <a href="mailto:dpo@superindep.fr">dpo@superindep.fr</a>{" "}
                  pour toute question relative au traitement de vos données.
                </p>

                <h2>13. Modification de la politique</h2>
                <p>
                  Cette politique peut être mise à jour pour refléter
                  l&apos;évolution du service ou de la réglementation. La
                  date de dernière mise à jour est affichée en tête du
                  document. En cas de modification substantielle, vous serez
                  notifié par email.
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
