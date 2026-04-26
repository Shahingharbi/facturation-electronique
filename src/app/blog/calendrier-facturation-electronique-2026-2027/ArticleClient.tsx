"use client";

import { useState } from "react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogLayout, BlogInlineCTA, type TocItem } from "@/components/blog/BlogLayout";

const toc: TocItem[] = [
  { id: "calendrier-resume", label: "Le calendrier en 2 dates" },
  { id: "1er-septembre-2026", label: "1er septembre 2026" },
  { id: "1er-septembre-2027", label: "1er septembre 2027" },
  { id: "qui-est-concerne", label: "Qui est concerné ?" },
  { id: "auto-entrepreneur-franchise", label: "Cas des auto-entrepreneurs" },
  { id: "ppf-pa-od", label: "PPF, PA, OD : qui fait quoi" },
  { id: "preparer-entreprise", label: "Préparer son entreprise" },
  { id: "sanctions", label: "Sanctions en cas de non-conformité" },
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
            title="Facturation électronique 2026-2027 : le calendrier complet et qui est concerné"
            description="Réforme confirmée, dates verrouillées, obligations clarifiées. Voici le guide à jour de la facturation électronique française : qui doit faire quoi, et quand."
            author="L'équipe Superindep"
            publishedAt="2026-04-26T09:00:00Z"
            readingMinutes={12}
            category="Conformité"
            coverImage="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1400&h=700&fit=crop&q=80"
            coverAlt="Calendrier 2026-2027 de la facturation électronique"
            toc={toc}
          >
            <p>
              <strong>TL;DR.</strong> La réforme française de la facturation
              électronique entre en vigueur en deux temps : le{" "}
              <strong>1er septembre 2026</strong>, toutes les entreprises
              assujetties à la TVA doivent être capables de{" "}
              <strong>recevoir</strong> des factures électroniques, et les
              grandes entreprises (GE) et entreprises de taille intermédiaire
              (ETI) doivent commencer à les <strong>émettre</strong>. Le{" "}
              <strong>1er septembre 2027</strong>, l&apos;obligation
              d&apos;émission s&apos;étend aux <strong>PME, TPE et
              micro-entreprises</strong>. Oui, les auto-entrepreneurs sont
              concernés, même en franchise de TVA. Et non, le PPF n&apos;est
              plus une option d&apos;émission gratuite : il faut passer par une{" "}
              <strong>plateforme agréée (PA)</strong>.
            </p>

            <p>
              Si vous lisez cet article, c&apos;est probablement parce que les
              annonces s&apos;enchaînent depuis 2023, que les dates ont bougé,
              et que vous voulez enfin une réponse claire. On vous la donne.
            </p>

            <h2 id="calendrier-resume">Le calendrier en 2 dates</h2>
            <p>
              Après plusieurs reports, le calendrier est désormais{" "}
              <strong>verrouillé</strong>. En avril 2025, un amendement
              parlementaire qui proposait un nouveau report a été rejeté : les
              échéances officielles tiennent. Voici ce qu&apos;il faut retenir.
            </p>
            <ul>
              <li>
                <strong>1er septembre 2026</strong> — Toutes les entreprises
                assujetties à la TVA en France doivent pouvoir{" "}
                <strong>recevoir</strong> des factures électroniques. Les GE et
                ETI doivent en plus commencer à <strong>émettre</strong> leurs
                factures au format électronique.
              </li>
              <li>
                <strong>1er septembre 2027</strong> — L&apos;obligation
                d&apos;émission est étendue aux <strong>PME</strong>, aux{" "}
                <strong>TPE</strong> et aux <strong>micro-entreprises</strong>.
                À partir de cette date, plus aucune entreprise française
                concernée ne peut envoyer une facture B2B en PDF classique ou
                en papier.
              </li>
            </ul>
            <p>
              Ces dates s&apos;appuient sur la loi de finances 2024 et les
              textes ultérieurs qui ont fixé le cadre définitif. Elles ne
              concernent que les transactions <strong>B2B domestiques</strong>{" "}
              entre assujettis à la TVA établis en France. Le reste (B2C,
              international, paiements) bascule dans le dispositif d&apos;
              <strong>e-reporting</strong>, complémentaire mais distinct.
            </p>

            <h2 id="1er-septembre-2026">1er septembre 2026 : ce qui change vraiment</h2>
            <p>
              Cette première échéance est souvent sous-estimée. Pourtant, elle
              touche <strong>toutes les entreprises sans exception</strong>. À
              partir du 1er septembre 2026 :
            </p>
            <ul>
              <li>
                <strong>Toute entreprise</strong> assujettie à la TVA doit être
                capable de <strong>recevoir</strong> une facture électronique
                conforme via une plateforme agréée. Concrètement, vous devez
                avoir une PA déclarée sur l&apos;annuaire central et capable
                de réceptionner pour vous les flux Factur-X, UBL ou CII.
              </li>
              <li>
                Les <strong>grandes entreprises (GE)</strong> — plus de 5 000
                salariés ou plus de 1,5 milliard d&apos;euros de chiffre
                d&apos;affaires — doivent <strong>émettre</strong> leurs
                factures B2B en format structuré. Aucun PDF simple ne sera
                accepté.
              </li>
              <li>
                Les <strong>entreprises de taille intermédiaire (ETI)</strong>{" "}
                — entre 250 et 5 000 salariés — entrent dans le même périmètre
                d&apos;émission obligatoire dès cette date.
              </li>
              <li>
                L&apos;<strong>e-reporting</strong> démarre simultanément pour
                ces mêmes catégories : les transactions B2C et internationales
                doivent faire l&apos;objet d&apos;une transmission de données
                à l&apos;administration.
              </li>
            </ul>
            <p>
              Si vous êtes une TPE ou un freelance et que vous travaillez avec
              des grands comptes, vous serez probablement les premiers
              destinataires de factures électroniques émises par vos
              fournisseurs ou clients. Vous devez donc être prêt côté{" "}
              <strong>réception</strong> dès septembre 2026 — pas en 2027.
              C&apos;est l&apos;erreur la plus fréquente.
            </p>

            <h2 id="1er-septembre-2027">1er septembre 2027 : la généralisation</h2>
            <p>
              C&apos;est le « grand soir » de la réforme. À partir du 1er
              septembre 2027, <strong>toutes</strong> les entreprises
              françaises assujetties à la TVA doivent émettre leurs factures
              B2B au format électronique structuré. Cela englobe :
            </p>
            <ul>
              <li>
                Les <strong>PME</strong> (jusqu&apos;à 250 salariés et 50 M€
                de CA),
              </li>
              <li>
                Les <strong>TPE</strong> (moins de 10 salariés),
              </li>
              <li>
                Les <strong>micro-entrepreneurs</strong>, y compris ceux en
                franchise de TVA (voir plus loin),
              </li>
              <li>
                Les <strong>professions libérales</strong>, les artisans, les
                commerçants, les holdings, les SCI à activité commerciale, etc.
              </li>
            </ul>
            <p>
              À cette date, le PDF classique disparaît officiellement comme
              format légal de facturation B2B en France. Vous devez avoir une
              plateforme agréée (PA) opérationnelle, capable d&apos;émettre
              des factures au bon format, de les transmettre à votre client et
              de remonter les données fiscales à la DGFiP.
            </p>
            <p>
              La bonne nouvelle, c&apos;est que vous pouvez{" "}
              <a href="/logiciel-facturation-electronique-gratuit">
                commencer dès aujourd&apos;hui avec un logiciel gratuit
              </a>
              , au lieu d&apos;attendre la dernière minute. La transition est
              beaucoup plus douce quand on prend de l&apos;avance.
            </p>

            <BlogInlineCTA
              title="Vous êtes auto-entrepreneur ou TPE ?"
              body="Avec FacturationÉlectroniqueGratuite.fr (édité par Superindep), commencez à émettre vos factures conformes dès aujourd'hui — gratuitement. Vous serez prêt bien avant l'échéance."
              cta="Créer mon compte gratuit"
              href="/logiciel-facturation-electronique-gratuit"
            />

            <h2 id="qui-est-concerne">Qui est concerné ? Le tableau récapitulatif</h2>
            <p>
              Voici un résumé de ce que chaque type d&apos;entreprise doit
              faire, et à quelle date. Tous les acteurs assujettis à la TVA en
              France sont concernés, mais leurs obligations s&apos;échelonnent.
            </p>

            <table>
              <thead>
                <tr>
                  <th>Taille d&apos;entreprise</th>
                  <th>Réception (2026)</th>
                  <th>Émission</th>
                  <th>Format obligatoire</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Grandes entreprises (GE)</td>
                  <td>1er sept. 2026</td>
                  <td>1er sept. 2026</td>
                  <td>Factur-X, UBL ou CII</td>
                </tr>
                <tr>
                  <td>ETI</td>
                  <td>1er sept. 2026</td>
                  <td>1er sept. 2026</td>
                  <td>Factur-X, UBL ou CII</td>
                </tr>
                <tr>
                  <td>PME</td>
                  <td>1er sept. 2026</td>
                  <td>1er sept. 2027</td>
                  <td>Factur-X, UBL ou CII</td>
                </tr>
                <tr>
                  <td>TPE</td>
                  <td>1er sept. 2026</td>
                  <td>1er sept. 2027</td>
                  <td>Factur-X recommandé</td>
                </tr>
                <tr>
                  <td>Micro-entrepreneurs (avec ou sans TVA)</td>
                  <td>1er sept. 2026</td>
                  <td>1er sept. 2027</td>
                  <td>Factur-X recommandé</td>
                </tr>
              </tbody>
            </table>

            <p>
              Les formats listés respectent la norme européenne{" "}
              <strong>EN 16931</strong>. Le format <strong>Factur-X</strong>{" "}
              (un PDF/A-3 lisible par l&apos;œil humain accompagné d&apos;un
              fichier XML structuré) est de loin le plus accessible pour les
              indépendants — c&apos;est le standard que nous recommandons. Un
              guide dédié au{" "}
              <a href="/factur-x-gratuit">format Factur-X gratuit</a>{" "}
              est disponible sur le site.
            </p>

            <h2 id="auto-entrepreneur-franchise">Cas des auto-entrepreneurs (même en franchise de TVA)</h2>
            <p>
              C&apos;est la question qui revient le plus souvent : « Je suis en
              franchise en base de TVA, suis-je vraiment concerné ? »{" "}
              <strong>Oui.</strong>
            </p>
            <p>
              La réforme s&apos;applique à toutes les entreprises{" "}
              <strong>assujetties</strong> à la TVA. Or, un micro-entrepreneur
              en franchise de TVA est <strong>assujetti mais non redevable</strong>{" "}
              : il entre donc dans le champ d&apos;application. Vous devez :
            </p>
            <ul>
              <li>
                Pouvoir <strong>recevoir</strong> des factures électroniques
                dès le 1er septembre 2026,
              </li>
              <li>
                <strong>Émettre</strong> vos factures au format électronique
                structuré dès le 1er septembre 2027,
              </li>
              <li>
                Continuer à indiquer la mention « TVA non applicable, art. 293
                B du CGI » sur vos factures, en plus des nouvelles mentions
                obligatoires.
              </li>
            </ul>
            <p>
              Pour aller plus loin, consultez notre guide complet pour les{" "}
              <a href="/auto-entrepreneur">auto-entrepreneurs</a> ou
              l&apos;article dédié{" "}
              <a href="/blog/auto-entrepreneur-franchise-tva-facturation-electronique">
                « Auto-entrepreneur en franchise TVA : suis-je concerné ? »
              </a>
              .
            </p>

            <h2 id="ppf-pa-od">PPF, PA, OD : qui fait quoi dans la nouvelle architecture</h2>
            <p>
              Le sigle a changé plusieurs fois — c&apos;est légitime de s&apos;y
              perdre. Voici la cartographie à jour, après l&apos;annonce de la
              DGFiP du 15 octobre 2024.
            </p>
            <ul>
              <li>
                <strong>PPF (Portail Public de Facturation)</strong> — Géré par
                l&apos;État, il a été <strong>recentré</strong> sur deux
                missions : tenir l&apos;<strong>annuaire central</strong> des
                entreprises (qui contient l&apos;adresse électronique de chaque
                destinataire) et servir de{" "}
                <strong>concentrateur de données</strong> pour la DGFiP.{" "}
                <strong>Le PPF n&apos;émet plus de factures gratuitement</strong>{" "}
                à la place des entreprises. Il n&apos;est donc plus une
                alternative aux plateformes privées.
              </li>
              <li>
                <strong>PA (Plateforme Agréée)</strong>, anciennement appelée
                PDP — C&apos;est <strong>l&apos;acteur central</strong>. Toute
                entreprise française doit obligatoirement passer par une PA
                pour émettre et recevoir ses factures électroniques. Une
                première liste officielle de <strong>61 PA immatriculées</strong>{" "}
                a été publiée le 16 septembre 2024, et la liste continue de
                s&apos;étoffer. Pour vous aider à choisir, consultez notre{" "}
                <a href="/pdp-gratuit">guide pour choisir sa PDP gratuite</a>{" "}
                ou notre{" "}
                <a href="/comparatif-logiciels-facturation-electronique">
                  comparatif des plateformes
                </a>
                .
              </li>
              <li>
                <strong>OD (Opérateur de Dématérialisation)</strong> — Un
                logiciel ou une plateforme <strong>non immatriculée</strong>{" "}
                comme PA, qui vous aide à créer vos factures, mais qui doit
                passer par une PA pour les transmettre. Beaucoup de logiciels
                de facturation grand public sont des OD, et c&apos;est tout à
                fait acceptable — à condition qu&apos;ils soient connectés à
                une PA reconnue.
              </li>
            </ul>

            <h2 id="preparer-entreprise">Comment préparer votre entreprise (en 5 étapes)</h2>
            <p>
              On ne va pas vous dire « anticipez ! » sans vous donner un plan.
              Voici les étapes concrètes à suivre dès maintenant.
            </p>
            <ol>
              <li>
                <strong>Vérifiez votre statut.</strong> Êtes-vous assujetti à
                la TVA ? Si oui (et c&apos;est le cas de quasiment toutes les
                entreprises, même en franchise), vous êtes dans le périmètre.
              </li>
              <li>
                <strong>Choisissez une plateforme agréée (PA).</strong> Soit
                directement, soit via un logiciel OD qui en utilise une. Pour
                un freelance ou une TPE, des solutions{" "}
                <a href="/logiciel-facturation-electronique-gratuit">
                  100 % gratuites et conformes
                </a>{" "}
                existent.
              </li>
              <li>
                <strong>Mettez à jour vos modèles de factures.</strong> Quatre{" "}
                <strong>nouvelles mentions obligatoires</strong> entrent en
                vigueur : le SIREN du client, l&apos;adresse de livraison si
                elle diffère de l&apos;adresse de facturation, la nature de
                l&apos;opération (biens, services, ou les deux), et l&apos;
                option de paiement de la TVA d&apos;après les débits le cas
                échéant.
              </li>
              <li>
                <strong>Récupérez les SIREN de vos clients pros.</strong> Sans
                SIREN, votre PA ne saura pas à qui adresser la facture via
                l&apos;annuaire central. Profitez de 2026 pour nettoyer votre
                base clients.
              </li>
              <li>
                <strong>Testez la réception en conditions réelles</strong> avec
                vos premiers clients « grands comptes » dès qu&apos;ils
                commencent à émettre, à partir de septembre 2026.
              </li>
            </ol>
            <p>
              Pour un panorama plus large des outils, le{" "}
              <a href="/blog/comparatif-logiciels-facturation-electronique-gratuits">
                comparatif des logiciels gratuits 2026
              </a>{" "}
              vous aidera à choisir sans vous tromper.
            </p>

            <h2 id="sanctions">Sanctions en cas de non-conformité</h2>
            <p>
              L&apos;administration fiscale a prévu un régime de sanctions
              spécifique. Inutile de paniquer : il existe une{" "}
              <strong>clause de bienveillance</strong> pour la première
              infraction. Mais autant connaître les règles.
            </p>
            <ul>
              <li>
                <strong>Sanctions e-invoicing</strong> — 50 € par facture non
                conforme, plafonnées à <strong>15 000 € par an</strong> et par
                entreprise. La <strong>première infraction sur une période de
                quatre ans</strong> est <strong>dispensée</strong> de
                sanction si vous régularisez la situation dans un délai de 30
                jours.
              </li>
              <li>
                <strong>Sanctions e-reporting</strong> — Selon les textes en
                vigueur, environ <strong>500 € par transmission</strong> non
                effectuée, avec un plafond de <strong>45 000 € par an</strong>.
              </li>
              <li>
                <strong>Refus d&apos;une facture papier ou PDF</strong> par un
                client après l&apos;échéance : c&apos;est juridiquement
                acceptable. Une facture non conforme n&apos;est tout
                simplement pas valide pour la déduction de TVA chez le client,
                qui est en droit de la rejeter.
              </li>
            </ul>
            <p>
              Pour les détails à jour, vous pouvez consulter la page officielle{" "}
              <a
                href="https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique"
                target="_blank"
                rel="noopener"
              >
                « Je passe à la facturation électronique » sur impots.gouv.fr
              </a>
              .
            </p>

            <BlogInlineCTA
              title="Préparez-vous l'esprit tranquille"
              body="Superindep prend en charge votre conformité 2026-2027 + URSSAF + TVA dans un seul outil. Pensé pour les indépendants français."
              cta="Tester Superindep"
              href="https://superindep.fr"
            />

            <h2 id="faq">FAQ : vos questions les plus fréquentes</h2>

            <h3>La facturation électronique est-elle obligatoire pour les auto-entrepreneurs ?</h3>
            <p>
              Oui. Tous les micro-entrepreneurs sont concernés, y compris ceux
              en franchise de TVA. Vous devez pouvoir <strong>recevoir</strong>{" "}
              une facture électronique dès le 1er septembre 2026 et{" "}
              <strong>émettre</strong> vos factures au format électronique dès
              le 1er septembre 2027. Plus de détails dans notre guide{" "}
              <a href="/auto-entrepreneur">dédié auto-entrepreneurs</a>.
            </p>

            <h3>Que se passe-t-il si je continue à envoyer des PDF après le 1er septembre 2026 ?</h3>
            <p>
              Tant que vous êtes une PME, TPE ou micro-entreprise, vous pouvez
              encore émettre des factures non électroniques jusqu&apos;au 31
              août 2027. En revanche, si votre client est une GE ou une ETI, il
              est en droit de refuser votre PDF dès septembre 2026, car son
              propre process est désormais 100 % structuré. Vous risquez aussi
              des litiges sur la déductibilité de la TVA chez votre client.
            </p>

            <h3>Le PPF est-il toujours gratuit ?</h3>
            <p>
              Le PPF (Portail Public de Facturation) ne propose plus de service
              gratuit d&apos;émission depuis l&apos;annonce DGFiP du 15 octobre
              2024. Son rôle a été recentré sur deux missions : tenir
              l&apos;annuaire central et concentrer les données fiscales pour
              la DGFiP. Il existe toutefois des{" "}
              <a href="/pdp-gratuit">PA et logiciels gratuits</a> qui permettent
              d&apos;être conforme sans payer.
            </p>

            <h3>Quelle est la différence entre PDP, PA, OD et PPF ?</h3>
            <p>
              <strong>PA</strong> (Plateforme Agréée), anciennement appelée PDP,
              est une plateforme privée immatriculée par l&apos;État et
              autorisée à émettre, recevoir et transmettre des factures
              électroniques. <strong>OD</strong> est un opérateur de
              dématérialisation (un logiciel) qui s&apos;appuie sur une PA pour
              transmettre les factures. <strong>PPF</strong> est l&apos;
              annuaire central et le concentrateur de données géré par
              l&apos;État. Voir notre{" "}
              <a href="/qu-est-ce-que-la-facturation-electronique">
                guide complet « Qu&apos;est-ce que la facturation électronique »
              </a>
              .
            </p>

            <h3>Quelles sont les nouvelles mentions obligatoires en 2026 ?</h3>
            <p>
              Quatre mentions s&apos;ajoutent à celles déjà existantes : le{" "}
              <strong>SIREN du client</strong>, l&apos;<strong>adresse de
              livraison</strong> (si elle diffère de l&apos;adresse de
              facturation), la <strong>nature de l&apos;opération</strong>{" "}
              (biens, services, ou mixte), et l&apos;<strong>option de
              paiement de la TVA d&apos;après les débits</strong> le cas
              échéant. Les mentions habituelles (numéro de facture, date,
              montants HT/TVA/TTC, etc.) restent évidemment obligatoires.
            </p>

            <h3>Comment choisir une plateforme agréée (PA) ?</h3>
            <p>
              Vérifiez d&apos;abord qu&apos;elle figure dans la liste officielle
              des PA immatriculées (61 plateformes au 16 septembre 2024, et la
              liste continue de croître). Comparez ensuite les fonctionnalités
              utiles à votre activité (gestion des devis, relances, intégration
              comptable, multi-utilisateurs) et le prix. Pour un freelance ou
              une TPE, plusieurs solutions{" "}
              <a href="/logiciel-facturation-electronique-gratuit">
                100 % gratuites
              </a>{" "}
              suffisent largement. Notre{" "}
              <a href="/comparatif-logiciels-facturation-electronique">
                comparatif des logiciels de facturation électronique
              </a>{" "}
              passe en revue les principales options.
            </p>

            <h3>Sources officielles</h3>
            <p>
              Pour creuser plus loin, les références fiables sont{" "}
              <a
                href="https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique"
                target="_blank"
                rel="noopener"
              >
                impots.gouv.fr
              </a>
              , economie.gouv.fr et la rubrique « Entreprendre » de
              service-public.gouv.fr. Les textes évoluent régulièrement —
              cet article est à jour en avril 2026 et sera révisé à chaque
              annonce officielle.
            </p>
          </BlogLayout>
        </main>
        <Footer />
      </div>
    </>
  );
}
