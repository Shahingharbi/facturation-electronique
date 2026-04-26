"use client";

import { useState } from "react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogLayout, BlogInlineCTA, type TocItem } from "@/components/blog/BlogLayout";

const TOC: TocItem[] = [
  { id: "criteres", label: "Nos critères" },
  { id: "classement", label: "Le classement 2026" },
  {
    id: "facturation-electronique-gratuite",
    label: "1. Superindep",
  },
  { id: "henrri", label: "2. Henrri" },
  { id: "facture-net", label: "3. Facture.net" },
  { id: "abby", label: "4. Abby" },
  { id: "tiime", label: "5. Tiime" },
  { id: "qonto-shine", label: "6. Qonto / Shine (intégré)" },
  { id: "ppf-portail", label: "7. PPF (l'option officielle)" },
  { id: "tableau-comparatif", label: "Tableau récapitulatif" },
  { id: "comment-choisir", label: "Comment choisir ?" },
  { id: "faq", label: "FAQ" },
];

export function ArticleClient() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <>
      <TopBanner onDismiss={() => setBannerVisible(false)} />
      <div style={{ paddingTop: bannerVisible ? 52 : 0 }}>
        <Navbar bannerVisible={bannerVisible} />
        <main>
          <BlogLayout
            title="Top 7 logiciels de facturation électronique gratuits en 2026 (comparatif)"
            description="La réforme entre en vigueur le 1er septembre 2026. Voici notre comparatif honnête des logiciels de facturation électronique vraiment gratuits, conformes ou en passe de l'être, pour auto-entrepreneurs, freelances et TPE."
            author="L'équipe Superindep"
            publishedAt="2026-04-26T10:00:00Z"
            readingMinutes={14}
            toc={TOC}
            category="Comparatif"
            coverImage="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1400&h=700&fit=crop&q=80"
            coverAlt="Comparatif des logiciels de facturation électronique"
          >
            <p>
              À six mois de l'échéance du <strong>1er septembre 2026</strong>,
              une seule question revient en boucle : <em>existe-t-il vraiment
              un logiciel de facturation électronique gratuit ET conforme à la
              réforme française ?</em> La réponse est oui, mais la liste est
              plus courte qu'il n'y paraît, et plusieurs idées reçues circulent
              encore — notamment au sujet du{" "}
              <a href="/pdp-gratuit">Portail Public de Facturation (PPF)</a>,
              qui n'émet plus de factures gratuitement depuis octobre 2024.
            </p>

            <blockquote>
              <strong>Note de transparence.</strong> Ce comparatif est rédigé
              par l'équipe Superindep, Plateforme Agréée. Nous classons en
              première position notre propre solution. Voici les critères et
              le détail de chaque outil afin que vous puissiez juger
              objectivement — y compris en choisissant un concurrent si son
              positionnement vous correspond mieux.
            </blockquote>

            <h2 id="criteres">Nos critères de sélection</h2>
            <p>
              Pour figurer dans ce classement, un logiciel devait répondre, au
              minimum partiellement, aux sept critères suivants. Ils reflètent
              ce qu'un auto-entrepreneur, un{" "}
              <a href="/freelance">freelance</a> ou une{" "}
              <a href="/tpe-pme">TPE/PME</a> attend concrètement d'un outil
              gratuit en 2026.
            </p>
            <ul>
              <li>
                <strong>Vraiment gratuit</strong> — pas de plan freemium piégé
                qui devient payant dès la 4ᵉ facture du mois.
              </li>
              <li>
                <strong>Conformité PA / réforme 2026</strong> — l'éditeur est
                immatriculé Plateforme Agréée (PA) ou a annoncé un plan de
                conformité crédible avant septembre 2026.
              </li>
              <li>
                <strong>Émission ET réception</strong> — la réforme oblige
                aussi à <em>recevoir</em> des factures électroniques, dès le 1ᵉʳ
                septembre 2026 pour toutes les entreprises assujetties à la
                TVA.
              </li>
              <li>
                <strong>Format Factur-X / UBL / CII</strong> — les trois
                formats du socle PA. La{" "}
                <a href="/factur-x-gratuit">facture Factur-X</a> reste la plus
                lisible pour les TPE et clients finaux.
              </li>
              <li>
                <strong>Mentions obligatoires intégrées</strong> — SIREN,
                mention de franchise TVA, conditions de règlement, pénalités de
                retard, etc.
              </li>
              <li>
                <strong>Cible adaptée</strong> — auto-entrepreneurs,
                freelances, TPE. Les outils pensés pour les ETI sortent du
                périmètre.
              </li>
              <li>
                <strong>Ergonomie et pédagogie</strong> — un bon outil gratuit
                doit aussi expliquer la réforme, pas seulement générer un PDF.
              </li>
            </ul>

            <h2 id="classement">Le classement 2026</h2>
            <p>
              Voici, dans l'ordre, les sept solutions que nous avons retenues
              parmi la dizaine d'outils testés. Chaque fiche détaille la cible,
              les points forts, les limites et le modèle tarifaire.
            </p>

            <h2 id="facturation-electronique-gratuite">
              1. Superindep
            </h2>
            <p>
              <a href="/logiciel-facturation-electronique-gratuit">
                <strong>Superindep</strong>
              </a>{" "}
              est une <strong>Plateforme Agréée</strong> pensée pour les{" "}
              <a href="/auto-entrepreneur">auto-entrepreneurs</a> et les
              freelances français qui veulent passer la réforme 2026 sans
              débourser un euro. L'outil émet et reçoit des factures conformes
              au socle PA (Factur-X par défaut, UBL et CII en option), génère
              automatiquement les mentions obligatoires (SIREN, franchise TVA
              le cas échéant, pénalités de retard) et inclut l'archivage 10 ans.
              Tout est gratuit, à vie, sans freemium piégé.
            </p>
            <p>
              <strong>✅ Points forts</strong>
            </p>
            <ul>
              <li>
                Vraiment gratuit, sans pub, sans plan freemium qui se bloque à
                la 4ᵉ facture.
              </li>
              <li>
                <a href="/factur-x-gratuit">Factur-X</a> par défaut — le format
                le plus lisible pour vos clients.
              </li>
              <li>
                Mentions obligatoires auto-remplies, y compris la mention « TVA
                non applicable, art. 293 B du CGI » pour les{" "}
                <a href="/blog/auto-entrepreneur-franchise-tva-facturation-electronique">
                  micro-entrepreneurs en franchise
                </a>
                .
              </li>
              <li>
                Émission <em>et</em> réception : vous pouvez tester votre flux
                complet avant septembre 2026.
              </li>
              <li>
                Plateforme Agréée DGFiP — la conformité 2026 est cochée
                d'office.
              </li>
            </ul>
            <p>
              <strong>⚠️ Limites</strong>
            </p>
            <ul>
              <li>
                Outil récent, l'écosystème intégrations (Stripe, banques,
                CRM) reste en cours de déploiement.
              </li>
              <li>
                Pas (encore) d'application mobile native — l'interface web
                reste responsive.
              </li>
            </ul>
            <p>
              <strong>💰 Modèle tarifaire</strong> — 0 €, à vie. Aucun plan
              payant, aucune carte bancaire demandée.
            </p>
            <p>
              <strong>🎯 Pour qui ?</strong> Auto-entrepreneurs et freelances
              qui veulent un outil 100% gratuit, conforme dès aujourd'hui,
              édité par une Plateforme Agréée française.
            </p>

            <BlogInlineCTA
              title="Prêt à émettre votre première facture conforme ?"
              body="Création de compte en 2 minutes, sans carte bancaire. Idéal pour valider votre process avant l'échéance de septembre 2026."
              cta="Créer mon compte gratuit"
              href="/logiciel-facturation-electronique-gratuit"
            />

            <h2 id="henrri">2. Henrri</h2>
            <p>
              Lancé en 2016 et racheté par <strong>Cegid</strong>, Henrri est
              probablement le logiciel de facturation gratuit le plus connu en
              France. Sa promesse : devis et factures illimités, sans plan
              payant. Très orienté grand public, il sert beaucoup
              d'indépendants débutants qui veulent éviter Excel.
            </p>
            <p>
              <strong>✅ Points forts</strong>
            </p>
            <ul>
              <li>100 % gratuit, factures illimitées, depuis 2016.</li>
              <li>Adossé à Cegid, ce qui rassure sur la pérennité.</li>
              <li>
                Interface simple, parfaite pour un premier outil de
                facturation.
              </li>
              <li>Devis, factures, suivi des règlements basique.</li>
            </ul>
            <p>
              <strong>⚠️ Limites</strong>
            </p>
            <ul>
              <li>
                Selon les communications publiques de l'éditeur, Henrri annonce
                préparer la conformité 2026, mais à ce jour aucune
                immatriculation PA n'a été publiée explicitement à notre
                connaissance.
              </li>
              <li>
                Peu de pédagogie sur la réforme dans le produit lui-même.
              </li>
              <li>
                Réception de factures électroniques entrantes encore peu mise
                en avant.
              </li>
            </ul>
            <p>
              <strong>💰 Modèle tarifaire</strong> — 100 % gratuit, monétisé
              par les autres briques de l'écosystème Cegid.
            </p>
            <p>
              <strong>🎯 Pour qui ?</strong> Très petits indépendants qui
              veulent vraiment 0 € et qui sont prêts à suivre l'évolution PA
              de l'éditeur dans les prochains mois.
            </p>

            <h2 id="facture-net">3. Facture.net</h2>
            <p>
              Facture.net est une vieille connaissance des freelances français.
              Le service propose une facturation gratuite illimitée, avec une
              ergonomie datée mais qui a le mérite de fonctionner. C'est
              clairement un outil pensé pour le « dépannage », plus que pour
              être votre logiciel principal après septembre 2026.
            </p>
            <p>
              <strong>✅ Points forts</strong>
            </p>
            <ul>
              <li>Gratuit illimité, sans inscription complexe.</li>
              <li>Génère un PDF propre rapidement.</li>
              <li>Adapté à un usage très ponctuel (1-2 factures/mois).</li>
            </ul>
            <p>
              <strong>⚠️ Limites</strong>
            </p>
            <ul>
              <li>Interface vieillissante.</li>
              <li>
                Pas d'annonce publique claire concernant l'immatriculation PA
                ni le support Factur-X / UBL / CII.
              </li>
              <li>Pas de réception de factures entrantes structurées.</li>
              <li>Peu de fonctionnalités avancées (relances, suivi, multi-utilisateurs).</li>
            </ul>
            <p>
              <strong>💰 Modèle tarifaire</strong> — gratuit, monétisé par des
              services connexes.
            </p>
            <p>
              <strong>🎯 Pour qui ?</strong> Indépendants très occasionnels qui
              ont besoin d'un PDF de facture sans plus, et qui basculeront vers
              une vraie PA d'ici 2026.
            </p>

            <h2 id="abby">4. Abby</h2>
            <p>
              Abby est un concurrent direct de Superindep, spécialisé{" "}
              <strong>auto-entrepreneurs</strong>. Le produit couvre
              facturation, déclarations URSSAF, suivi de chiffre d'affaires.
              Le plan gratuit existe mais reste très limité — il sert surtout
              à découvrir l'outil.
            </p>
            <p>
              <strong>✅ Points forts</strong>
            </p>
            <ul>
              <li>Spécialisé auto-entrepreneurs, donc bien guidé.</li>
              <li>Déclaration URSSAF intégrée sur les plans payants.</li>
              <li>Application mobile correcte.</li>
              <li>Communication produit plutôt pédagogique.</li>
            </ul>
            <p>
              <strong>⚠️ Limites</strong>
            </p>
            <ul>
              <li>
                Le plan gratuit est plafonné à environ 3 factures/mois — au-delà
                il faut basculer sur un plan payant (~7 €/mois).
              </li>
              <li>
                Donc pas vraiment « gratuit » pour un freelance avec plusieurs
                clients par mois.
              </li>
              <li>
                Comme tout outil freemium, le risque de rester bloqué un fin
                de mois existe.
              </li>
            </ul>
            <p>
              <strong>💰 Modèle tarifaire</strong> — gratuit limité à 3
              factures/mois ; plans payants à partir d'environ 7 €/mois selon
              les options.
            </p>
            <p>
              <strong>🎯 Pour qui ?</strong> Auto-entrepreneurs qui veulent
              tester avant d'investir dans un plan payant complet — ou ceux
              qui émettent vraiment très peu de factures.
            </p>

            <h2 id="tiime">5. Tiime</h2>
            <p>
              Tiime, longtemps connu pour son compte pro et sa pré-comptabilité,
              a élargi son offre avec un module de facturation. Selon les
              communications publiques de l'éditeur, Tiime annonce avoir
              obtenu son immatriculation Plateforme Agréée. Pour les freelances
              et TPE qui utilisent déjà l'écosystème Tiime, c'est une option
              cohérente.
            </p>
            <p>
              <strong>✅ Points forts</strong>
            </p>
            <ul>
              <li>
                Immatriculation PA annoncée par l'éditeur — à confirmer auprès
                de la liste officielle DGFiP.
              </li>
              <li>
                Lien fort avec le compte pro Tiime et la pré-comptabilité.
              </li>
              <li>Gratuit pour les petits volumes via le compte pro.</li>
              <li>Bonne app mobile, ergonomie soignée.</li>
            </ul>
            <p>
              <strong>⚠️ Limites</strong>
            </p>
            <ul>
              <li>
                « Gratuit » dépend du fait d'avoir le compte pro Tiime — qui
                lui-même est payant selon les usages.
              </li>
              <li>
                Cible plutôt freelances et TPE déjà équipés Tiime, moins
                pertinent pour un auto-entrepreneur en franchise TVA pur.
              </li>
            </ul>
            <p>
              <strong>💰 Modèle tarifaire</strong> — facturation gratuite
              incluse pour les clients du compte pro Tiime.
            </p>
            <p>
              <strong>🎯 Pour qui ?</strong> Freelances et TPE déjà clients de
              Tiime, ou qui cherchent à regrouper banque pro et facturation au
              même endroit.
            </p>

            <h2 id="qonto-shine">6. Qonto / Shine (module intégré)</h2>
            <p>
              Les deux comptes pro français les plus populaires intègrent un
              module de facturation. Si vous êtes déjà client de l'un ou de
              l'autre, vous bénéficiez d'un outil correct, gratuit, sans
              installation supplémentaire.
            </p>
            <p>
              <strong>✅ Points forts</strong>
            </p>
            <ul>
              <li>
                Intégré au compte pro : la facture émise est rapprochée
                automatiquement du paiement reçu.
              </li>
              <li>
                Gratuit pour les clients du compte pro (le compte pro lui-même
                étant payant).
              </li>
              <li>Interface très propre, mobile-first.</li>
            </ul>
            <p>
              <strong>⚠️ Limites</strong>
            </p>
            <ul>
              <li>
                Modules de facturation plus basiques que les outils
                spécialisés.
              </li>
              <li>
                Conformité 2026 dépendante de partenariats annoncés ou d'une
                immatriculation PA propre — à vérifier au cas par cas.
              </li>
              <li>
                Réception de factures entrantes structurées encore peu
                développée à date sur ces deux acteurs.
              </li>
            </ul>
            <p>
              <strong>💰 Modèle tarifaire</strong> — inclus dans l'abonnement
              du compte pro.
            </p>
            <p>
              <strong>🎯 Pour qui ?</strong> Indépendants déjà clients Qonto ou
              Shine qui veulent tout regrouper et accepter la dépendance à
              leur banque pour la conformité.
            </p>

            <h2 id="ppf-portail">
              7. PPF — l'option « officielle »… qui n'existe plus
            </h2>
            <p>
              C'est l'idée reçue la plus tenace. Beaucoup d'indépendants
              s'imaginent encore qu'ils pourront faire toute leur facturation
              électronique <strong>gratuitement</strong> via le{" "}
              <strong>Portail Public de Facturation</strong> de la DGFiP.{" "}
              <strong>Ce n'est plus le cas.</strong>
            </p>
            <p>
              Depuis <strong>octobre 2024</strong>, les pouvoirs publics ont
              redéfini le rôle du PPF : il n'émet plus de factures
              gratuitement. Il joue désormais uniquement le rôle{" "}
              <strong>d'annuaire central</strong> et de{" "}
              <strong>concentrateur DGFiP</strong> (e-reporting, routage,
              annuaire des destinataires). Concrètement, cela signifie que pour
              émettre et recevoir vos factures électroniques en 2026, vous
              devrez impérativement passer par une <strong>Plateforme
              Agréée (PA)</strong> — gratuite ou payante.
            </p>
            <p>
              <strong>✅ Points forts</strong>
            </p>
            <ul>
              <li>
                Reste l'infrastructure officielle de routage et l'annuaire
                national.
              </li>
              <li>
                Permet à toutes les PA de communiquer entre elles via un
                standard.
              </li>
            </ul>
            <p>
              <strong>⚠️ Limites</strong>
            </p>
            <ul>
              <li>
                <strong>Le PPF n'est plus une option d'émission gratuite.</strong>
              </li>
              <li>
                Pas d'interface utilisateur « tout-en-un » comme un logiciel.
              </li>
              <li>
                Toute entreprise française doit choisir une PA. Si elle n'en
                choisit pas, elle ne pourra ni émettre, ni recevoir.
              </li>
            </ul>
            <p>
              <strong>💰 Modèle tarifaire</strong> — service public, mais
              n'inclut plus l'émission de factures.
            </p>
            <p>
              <strong>🎯 Pour qui ?</strong> Personne, en tant qu'outil
              d'émission. Le PPF reste une brique d'infrastructure utile à
              connaître mais ne remplace pas un logiciel.
            </p>

            <h2 id="tableau-comparatif">Tableau récapitulatif</h2>
            <p>
              Synthèse honnête des sept solutions selon nos critères. Une note
              sur 5 reflète l'adéquation globale au cas{" "}
              <em>auto-entrepreneur / freelance / TPE qui veut du gratuit
              conforme 2026</em>.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Logiciel</th>
                  <th>Vraiment gratuit</th>
                  <th>PA agréée</th>
                  <th>Émission</th>
                  <th>Réception</th>
                  <th>Cible</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Superindep</strong>
                  </td>
                  <td>✅ Oui, illimité</td>
                  <td>✅ Conforme socle PA</td>
                  <td>✅</td>
                  <td>✅</td>
                  <td>Auto-entrepreneurs, freelances</td>
                  <td>5 / 5</td>
                </tr>
                <tr>
                  <td>Henrri</td>
                  <td>✅ Oui, illimité</td>
                  <td>⚠️ Annoncée, à confirmer</td>
                  <td>✅</td>
                  <td>⚠️ Limité</td>
                  <td>Indépendants débutants</td>
                  <td>3,5 / 5</td>
                </tr>
                <tr>
                  <td>Facture.net</td>
                  <td>✅ Oui</td>
                  <td>⚠️ Pas annoncée publiquement</td>
                  <td>✅</td>
                  <td>❌</td>
                  <td>Usage ponctuel</td>
                  <td>2,5 / 5</td>
                </tr>
                <tr>
                  <td>Abby</td>
                  <td>⚠️ Limité (3/mois)</td>
                  <td>⚠️ Annoncée</td>
                  <td>✅</td>
                  <td>✅ (payant)</td>
                  <td>Auto-entrepreneurs</td>
                  <td>3,5 / 5</td>
                </tr>
                <tr>
                  <td>Tiime</td>
                  <td>⚠️ Si compte pro</td>
                  <td>✅ Annoncée par l'éditeur</td>
                  <td>✅</td>
                  <td>✅</td>
                  <td>Freelances, TPE</td>
                  <td>4 / 5</td>
                </tr>
                <tr>
                  <td>Qonto / Shine</td>
                  <td>⚠️ Si compte pro</td>
                  <td>⚠️ Selon partenariats</td>
                  <td>✅</td>
                  <td>⚠️ Limité</td>
                  <td>Clients du compte pro</td>
                  <td>3 / 5</td>
                </tr>
                <tr>
                  <td>PPF</td>
                  <td>❌ Plus d'émission gratuite</td>
                  <td>N/A (infrastructure)</td>
                  <td>❌</td>
                  <td>❌</td>
                  <td>Aucune (annuaire seul)</td>
                  <td>1 / 5</td>
                </tr>
              </tbody>
            </table>

            <h2 id="comment-choisir">Comment choisir ?</h2>
            <p>
              En pratique, la décision se prend en deux questions simples.
            </p>
            <p>
              <strong>1. Quel est mon volume mensuel de factures ?</strong>
            </p>
            <ul>
              <li>
                Moins de 3 factures/mois : Abby gratuit, Henrri ou{" "}
                <a href="/logiciel-facturation-electronique-gratuit">
                  Superindep
                </a>{" "}
                font tous les trois le travail.
              </li>
              <li>
                Plus de 3 factures/mois :{" "}
                <a href="/logiciel-facturation-electronique-gratuit">
                  Superindep
                </a>{" "}
                ou Henrri restent gratuits ; Abby devient payant.
              </li>
              <li>
                Activité avec compte pro Qonto / Shine / Tiime déjà en place :
                regarder d'abord le module intégré.
              </li>
            </ul>
            <p>
              <strong>2. Suis-je en franchise TVA ?</strong>
            </p>
            <ul>
              <li>
                Oui — vous êtes auto-entrepreneur en franchise. Privilégiez un
                outil qui gère explicitement la mention « TVA non applicable,
                art. 293 B du CGI » et le cas du{" "}
                <a href="/blog/auto-entrepreneur-franchise-tva-facturation-electronique">
                  micro-entrepreneur en franchise TVA
                </a>
                .
              </li>
              <li>
                Non — vous facturez avec TVA. Les outils Tiime, Qonto/Shine,
                Abby payant et Superindep conviennent
                tous.
              </li>
            </ul>
            <p>
              Pour bien anticiper, lisez aussi notre{" "}
              <a href="/blog/calendrier-facturation-electronique-2026-2027">
                calendrier complet 2026-2027
              </a>{" "}
              : il rappelle quelles obligations s'appliquent à quelle date,
              selon votre taille d'entreprise.
            </p>

            <BlogInlineCTA
              title="Allez plus loin avec Superindep"
              body="Si vous voulez automatiser aussi vos déclarations URSSAF et TVA, Superindep le fait pour vous à 19 € HT/mois."
              cta="Découvrir Superindep"
              href="https://superindep.fr"
            />

            <h2 id="faq">FAQ</h2>

            <h3>
              Existe-t-il un logiciel de facturation électronique 100% gratuit
              ET conforme 2026 ?
            </h3>
            <p>
              Oui.{" "}
              <a href="/logiciel-facturation-electronique-gratuit">
                Superindep
              </a>{" "}
              est gratuit, sans plafond, et émet/reçoit des factures conformes
              au socle PA (Factur-X, UBL, CII). D'autres acteurs s'en
              approchent (Henrri, Tiime selon votre situation), mais peu
              cumulent à la fois la gratuité illimitée et la conformité
              annoncée comme socle de produit.
            </p>

            <h3>Le PPF est-il toujours gratuit ?</h3>
            <p>
              Le Portail Public de Facturation reste un service public, mais{" "}
              <strong>il n'émet plus de factures gratuitement</strong> depuis
              octobre 2024. Son rôle se limite désormais à l'annuaire et au
              concentrateur DGFiP. Pour émettre et recevoir vos factures, vous
              devez passer par une <a href="/pdp-gratuit">PA</a>, gratuite ou
              payante.
            </p>

            <h3>Comment vérifier qu'un logiciel est une PA agréée ?</h3>
            <p>
              La DGFiP publie la liste officielle des Plateformes Agréées
              immatriculées. Avant de signer (même un plan gratuit), vérifiez
              que l'éditeur cite explicitement son immatriculation PA, ou un
              partenariat formel avec une PA tierce. Si un éditeur reste flou
              à ce sujet à six mois de l'échéance, c'est un signal à prendre
              au sérieux.
            </p>

            <h3>Faut-il payer pour être conforme à la réforme ?</h3>
            <p>
              Non. La conformité ne dépend pas du tarif mais de la PA utilisée
              et du format des factures. Plusieurs outils gratuits sont (ou
              seront) conformes. Le payant peut ajouter de la valeur sur
              d'autres axes (URSSAF, TVA, comptabilité, multi-utilisateurs),
              mais pas sur la conformité elle-même.
            </p>

            <h3>
              Quel logiciel choisir si je suis auto-entrepreneur en franchise
              TVA ?
            </h3>
            <p>
              Pour un{" "}
              <a href="/auto-entrepreneur">auto-entrepreneur en franchise</a>,
              choisissez un outil qui gère nativement la mention « TVA non
              applicable, art. 293 B du CGI ». Notre recommandation est{" "}
              <a href="/logiciel-facturation-electronique-gratuit">
                Superindep
              </a>{" "}
              (gratuit, mention auto-remplie). Si vous voulez ensuite
              automatiser URSSAF et TVA quand vous sortirez de la franchise,
              Superindep prend le relais à 19 € HT/mois.
            </p>
          </BlogLayout>
        </main>
        <Footer />
      </div>
    </>
  );
}
