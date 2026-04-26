"use client";

import { useState } from "react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogLayout, BlogInlineCTA, type TocItem } from "@/components/blog/BlogLayout";

const toc: TocItem[] = [
  { id: "reponse-courte", label: "La réponse en 30 secondes" },
  { id: "pourquoi-concerne", label: "Pourquoi vous êtes concerné" },
  { id: "vos-obligations", label: "Ce que vous devrez faire" },
  { id: "calendrier", label: "Vos dates clés" },
  { id: "outils-gratuits", label: "Quels outils gratuits utiliser ?" },
  { id: "mentions-obligatoires", label: "Les nouvelles mentions sur vos factures" },
  { id: "exceptions", label: "Cas particuliers et exceptions" },
  { id: "checklist", label: "Votre checklist 2026" },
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
            title="Auto-entrepreneur en franchise de TVA : suis-je vraiment concerné par la facturation électronique ?"
            description="Vous êtes en micro-entreprise, vous ne facturez pas de TVA et vous vous demandez si la réforme vous concerne. Réponse courte : oui. Réponse longue : voici exactement ce que vous devez faire — sans jargon, sans panique."
            author="L'équipe Superindep"
            publishedAt="2026-04-26T11:00:00Z"
            readingMinutes={11}
            toc={toc}
            category="Auto-entrepreneur"
            coverImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1400&h=700&fit=crop&q=80"
            coverAlt="Bureau d'un auto-entrepreneur avec ordinateur portable"
          >
            {/* Réponse en 30 secondes */}
            <h2 id="reponse-courte">La réponse en 30 secondes</h2>

            <div className="not-prose my-6 rounded-2xl border-2 border-green/40 bg-mint/40 p-5 lg:p-6">
              <p
                className="text-[11px] uppercase tracking-[0.18em] text-green-deep mb-2"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                ⚡ TL;DR
              </p>
              <p
                className="text-lg font-semibold text-foreground"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Oui, vous êtes concerné — voici ce qu'il faut retenir :
              </p>
              <ul
                className="mt-3 space-y-2 text-base text-foreground/85 list-disc pl-5"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                <li>
                  Si vous facturez d'autres entreprises (B2B), vous devrez recevoir
                  vos factures en électronique dès le <strong>1er septembre 2026</strong>.
                </li>
                <li>
                  Vous devrez les <strong>émettre</strong> en format structuré (Factur-X)
                  à partir du <strong>1er septembre 2027</strong>.
                </li>
                <li>
                  Le PDF simple par email est <strong>interdit</strong> en B2B après ces dates.
                </li>
                <li>
                  Vous devez choisir une <strong>Plateforme Agréée (PA)</strong> — il
                  en existe des gratuites pour les auto-entrepreneurs.
                </li>
              </ul>
            </div>

            <p>
              Vous êtes graphiste, développeur, consultant, coach, artisan… Vous
              avez créé votre micro-entreprise, vous bénéficiez de la franchise
              en base de TVA et vous pensiez que cette histoire de « facturation
              électronique » concernait surtout les grosses entreprises ?
              Mauvaise nouvelle : la réforme vous concerne aussi. Bonne nouvelle :
              c'est plus simple que ça en a l'air, et il existe des outils
              gratuits pour s'y mettre sans douleur.
            </p>

            {/* Pourquoi vous êtes concerné */}
            <h2 id="pourquoi-concerne">Pourquoi vous êtes concerné</h2>

            <p>
              La règle est claire dans les textes : <strong>tout assujetti à la TVA
              établi en France</strong> est concerné par la facturation électronique
              entre entreprises. Le mot piège, c'est « assujetti ».
            </p>

            <p>
              Quand vous êtes en franchise en base de TVA, vous n'êtes pas{" "}
              <em>redevable</em> de la TVA — c'est-à-dire que vous ne la facturez
              pas et vous ne la reversez pas. Mais vous êtes bien <strong>assujetti</strong>{" "}
              au sens fiscal du terme. C'est pour ça que vous mettez « TVA non
              applicable, art. 293 B du CGI » sur vos factures : vous êtes dans
              le champ de la TVA, mais exempté de son paiement.
            </p>

            <p>
              Conclusion : la réforme s'applique à vous. Le statut micro-entrepreneur
              ne donne aucune dispense. Vous devrez, comme un cabinet d'avocats ou
              une PME, passer à la facturation électronique pour vos clients
              professionnels.
            </p>

            <p>
              Pour aller plus loin sur le contexte général,{" "}
              <a href="/qu-est-ce-que-la-facturation-electronique">notre guide
              complet sur la facturation électronique</a> détaille les principes
              de la réforme.
            </p>

            {/* Vos obligations */}
            <h2 id="vos-obligations">Ce que vous devrez faire</h2>

            <p>
              Concrètement, en tant qu'auto-entrepreneur en franchise de TVA qui
              travaille avec des clients professionnels (B2B), vous aurez trois
              obligations :
            </p>

            <h3>1. Émettre vos factures dans un format structuré</h3>
            <p>
              Fini le PDF simple envoyé par mail. Vos factures devront être
              générées dans un format « lisible par une machine » : <strong>Factur-X</strong>{" "}
              (un PDF qui contient un fichier XML caché à l'intérieur),
              UBL ou CII. Pour 99 % des micros, le bon choix sera Factur-X — c'est
              le plus pratique car il reste un PDF lisible à l'œil nu, et l'XML est
              embarqué automatiquement.
            </p>

            <h3>2. Transmettre via une Plateforme Agréée (PA)</h3>
            <p>
              Vous ne pouvez plus envoyer la facture vous-même par email. Elle
              doit transiter par une <a href="/pdp-gratuit">Plateforme Agréée
              (anciennement appelée PDP)</a>. La PA s'occupe d'envoyer la facture
              à la PA de votre client, et de transmettre les données fiscales à
              l'administration.
            </p>

            <h3>3. Recevoir vos propres factures fournisseurs</h3>
            <p>
              Côté réception, vous devrez aussi pouvoir recevoir des factures
              électroniques de vos fournisseurs (votre comptable, votre hébergeur
              web, votre logiciel pro…). Là encore, c'est votre PA qui s'en
              charge. La plupart des PA gratuites incluent la réception sans
              limite.
            </p>

            <BlogInlineCTA
              title="Émettez votre première facture conforme en 5 minutes"
              body="FacturationÉlectroniqueGratuite.fr est pensé pour les auto-entrepreneurs. Mentions obligatoires pré-remplies, format Factur-X par défaut, gratuit."
              cta="Créer mon compte"
              href="/logiciel-facturation-electronique-gratuit"
            />

            {/* Calendrier */}
            <h2 id="calendrier">Vos dates clés</h2>

            <p>
              Le calendrier de la réforme distingue la <strong>réception</strong>{" "}
              (passive : vous recevez les factures de vos fournisseurs) et
              l'<strong>émission</strong> (active : vous envoyez vos propres
              factures).
            </p>

            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Ce qui change pour vous (auto-entrepreneur)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>1<sup>er</sup> septembre 2026</strong>
                  </td>
                  <td>
                    Vous devez être capable de <strong>recevoir</strong> des
                    factures électroniques de vos fournisseurs. Concrètement :
                    avoir un compte sur une PA et y être enregistré.
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>1<sup>er</sup> septembre 2027</strong>
                  </td>
                  <td>
                    Vous devez <strong>émettre</strong> toutes vos factures B2B
                    en format structuré, via une PA. Le PDF simple n'est plus
                    accepté.
                  </td>
                </tr>
              </tbody>
            </table>

            <p>
              On vous laisse donc un an et demi pour vous préparer côté réception,
              puis encore un an pour vous mettre à l'émission. Largement assez
              pour ne pas paniquer — mais il vaut mieux s'y mettre dès maintenant
              pour éviter le rush de la rentrée 2026.
            </p>

            <p>
              Détail complet du calendrier dans notre{" "}
              <a href="/blog/calendrier-facturation-electronique-2026-2027">guide
              calendrier 2026-2027</a>.
            </p>

            {/* Outils gratuits */}
            <h2 id="outils-gratuits">Quels outils gratuits utiliser ?</h2>

            <p>
              Bonne nouvelle : vous n'avez <strong>pas besoin de payer</strong>.
              Plusieurs options gratuites existent, à condition de bien comprendre
              ce qu'elles couvrent.
            </p>

            <h3>Option n°1 — FacturationÉlectroniqueGratuite.fr (notre choix)</h3>
            <p>
              C'est l'outil que nous avons construit pour les auto-entrepreneurs et
              les freelances. 100 % gratuit, conforme à la réforme, format Factur-X
              par défaut, et toutes les nouvelles mentions obligatoires
              pré-remplies. <a href="/logiciel-facturation-electronique-gratuit">Créer
              un compte</a> prend 2 minutes, sans carte bancaire.
            </p>

            <h3>Option n°2 — Les autres logiciels gratuits du marché</h3>
            <p>
              Henrri, Facture.net, Tiime, Abby (en freemium)… Plusieurs acteurs
              proposent des offres gratuites. Tous ne sont pas encore
              officiellement immatriculés comme PA. Notre{" "}
              <a href="/blog/comparatif-logiciels-facturation-electronique-gratuits">comparatif
              des logiciels gratuits 2026</a> détaille les forces et limites de
              chacun.
            </p>

            <h3>Option n°3 — Le PPF (oubliez)</h3>
            <p>
              Il y a quelques mois, l'État avait promis un service public gratuit
              d'émission via le Portail Public de Facturation (PPF).{" "}
              <strong>Cette option n'existe plus</strong> : depuis octobre 2024, le
              PPF a abandonné son rôle d'émetteur. Il ne sert plus que de
              concentrateur (annuaire et routage). Vous <em>devez</em> passer par
              une PA, qu'elle soit gratuite ou payante.
            </p>

            <p>
              Si vous voulez creuser le sujet du format,{" "}
              <a href="/factur-x-gratuit">notre page sur Factur-X</a> explique
              concrètement à quoi ressemble une facture conforme.
            </p>

            {/* Mentions obligatoires */}
            <h2 id="mentions-obligatoires">Les nouvelles mentions sur vos factures</h2>

            <p>
              La réforme ajoute <strong>4 nouvelles mentions obligatoires</strong>{" "}
              sur les factures, en plus de toutes celles que vous connaissez déjà
              (date, numéro, SIREN, mention TVA non applicable, etc.). Voici ce qui
              change concrètement quand on est en franchise de TVA.
            </p>

            <table>
              <thead>
                <tr>
                  <th>Avant la réforme</th>
                  <th>Après la réforme — ce que vous devez faire</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pas de SIREN du client</td>
                  <td>
                    <strong>SIREN du client</strong> obligatoire si c'est un
                    professionnel. À récupérer une fois et à stocker dans votre
                    fiche client.
                  </td>
                </tr>
                <tr>
                  <td>Une seule adresse (facturation)</td>
                  <td>
                    <strong>Adresse de livraison</strong> à indiquer si elle
                    diffère de l'adresse de facturation. Pour la majorité des
                    prestations de service, c'est la même → rien à faire.
                  </td>
                </tr>
                <tr>
                  <td>Pas de précision de nature</td>
                  <td>
                    <strong>Nature de l'opération</strong> : biens, services, ou
                    les deux. Pour un graphiste, un dev, un coach → cocher
                    « services ».
                  </td>
                </tr>
                <tr>
                  <td>Pas concerné</td>
                  <td>
                    <strong>Option de paiement de la TVA d'après les débits</strong>.
                    En franchise de TVA, cette option ne s'applique généralement
                    pas → ignorez-la, ou mettez « non applicable ».
                  </td>
                </tr>
              </tbody>
            </table>

            <p>
              Bonne nouvelle : avec un logiciel conforme, ces mentions sont
              générées automatiquement à partir de votre fiche client. Vous ne
              tapez rien à la main.
            </p>

            {/* Exceptions */}
            <h2 id="exceptions">Cas particuliers et exceptions</h2>

            <h3>Vous facturez uniquement des particuliers (B2C)</h3>
            <p>
              Les coiffeuses à domicile, les coachs sportifs, les profs de yoga,
              les artistes qui vendent à des particuliers : <strong>pas
              d'e-invoicing pour vous</strong>. La facturation électronique
              structurée ne s'applique qu'aux flux entre entreprises.
            </p>

            <p>
              <strong>Mais</strong> — et c'est important — vous êtes soumis à
              l'<strong>e-reporting</strong> : vous devrez transmettre à
              l'administration les données globales de vos transactions B2C
              (montants, TVA collectée le cas échéant…) à des fréquences
              régulières. C'est moins lourd qu'une facture électronique pièce par
              pièce, mais ça reste une obligation.
            </p>

            <h3>Vous facturez parfois des pros, parfois des particuliers</h3>
            <p>
              Cas le plus courant pour beaucoup de freelances. Vous appliquez les
              deux régimes : e-invoicing pour les factures B2B, e-reporting pour
              les ventes B2C. Un logiciel conforme gère les deux automatiquement
              en fonction du type de client.
            </p>

            <h3>Vous facturez à l'étranger</h3>
            <p>
              Pour les clients hors de France (UE ou hors UE), c'est de
              l'<strong>e-reporting de transactions internationales</strong>. La
              facture peut rester sous forme de PDF classique, mais vous devez
              déclarer les données à l'administration.
            </p>

            <h3>Et les sanctions ?</h3>
            <p>
              <strong>50 € par facture non conforme</strong>, dans la limite de{" "}
              <strong>15 000 € par an</strong>. Pour rassurer tout le monde, une
              clause de bienveillance est prévue pour la première infraction sur
              une période de 4 ans : pas de sanction immédiate. Mais ne comptez
              pas dessus à long terme.
            </p>

            <p>
              La page officielle de l'administration est à jour ici :{" "}
              <a
                href="https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique"
                target="_blank"
                rel="noopener"
              >
                impots.gouv.fr — Je passe à la facturation électronique
              </a>
              .
            </p>

            {/* Checklist */}
            <h2 id="checklist">Votre checklist 2026</h2>

            <p>
              Voici les actions concrètes à mener pour être prêt, dans l'ordre
              où on vous conseille de les faire :
            </p>

            <ul>
              <li>
                <strong>Lister vos clients pros</strong> et récupérer leur SIREN
                (à demander une bonne fois pour toutes par mail).
              </li>
              <li>
                <strong>Choisir une Plateforme Agréée</strong> — au minimum
                gratuite (par exemple{" "}
                <a href="/logiciel-facturation-electronique-gratuit">FacturationÉlectroniqueGratuite.fr</a>
                ).
              </li>
              <li>
                <strong>Créer votre compte</strong> et déclarer votre numéro
                SIREN comme émetteur/récepteur.
              </li>
              <li>
                <strong>Importer vos clients existants</strong> (avec leur
                SIREN) dans l'outil.
              </li>
              <li>
                <strong>Émettre une première facture test</strong> au format
                Factur-X et vérifier qu'elle s'ouvre bien chez votre client.
              </li>
              <li>
                <strong>Vérifier la mention « TVA non applicable, art. 293 B du
                CGI »</strong> sur le modèle (elle doit être présente
                automatiquement).
              </li>
              <li>
                <strong>Tester la réception</strong> — demandez à un fournisseur
                ou un confrère freelance de vous envoyer une facture
                électronique de test.
              </li>
              <li>
                <strong>Activer l'e-reporting</strong> si vous avez des clients
                particuliers ou étrangers.
              </li>
              <li>
                <strong>Archiver vos factures</strong> en conservant le PDF/A-3
                Factur-X (durée légale : 10 ans).
              </li>
              <li>
                <strong>Bloquer 1 heure dans votre agenda</strong> avant le 1er
                septembre 2026 pour vérifier que tout est en place.
              </li>
            </ul>

            <p>
              Pour un panorama plus large des obligations administratives quand
              on est en micro-entreprise, voyez notre page dédiée{" "}
              <a href="/auto-entrepreneur">auto-entrepreneurs</a>.
            </p>

            <BlogInlineCTA
              title="Vos déclarations URSSAF et TVA aussi ?"
              body="Superindep automatise toutes vos obligations administratives à partir de 19 € HT/mois. La compta sans prise de tête."
              cta="Découvrir Superindep"
              href="https://superindep.fr"
            />

            {/* FAQ */}
            <h2 id="faq">FAQ</h2>

            <h3>Je facture uniquement à des particuliers, suis-je concerné ?</h3>
            <p>
              Vous n'êtes pas concerné par la facturation électronique
              structurée (e-invoicing) entre entreprises. En revanche, vous
              devrez transmettre les données de vos transactions B2C à
              l'administration via l'<strong>e-reporting</strong>, à partir du
              1<sup>er</sup> septembre 2026 pour la réception et du
              1<sup>er</sup> septembre 2027 pour l'émission. C'est une
              obligation distincte mais bien réelle.
            </p>

            <h3>Dois-je payer pour être conforme ?</h3>
            <p>
              Non. Plusieurs Plateformes Agréées (PA) proposent une offre
              gratuite pour les auto-entrepreneurs, notamment{" "}
              <a href="/logiciel-facturation-electronique-gratuit">FacturationÉlectroniqueGratuite.fr</a>.
              L'État (PPF) ne propose plus de service d'émission gratuit depuis
              octobre 2024 : il faut donc passer par une PA, mais une offre
              gratuite suffit largement pour un usage micro.
            </p>

            <h3>
              Que se passe-t-il si j'envoie un PDF classique après le 1<sup>er</sup>{" "}
              septembre 2026 ?
            </h3>
            <p>
              Pour vos clients professionnels, le PDF simple ne sera plus
              accepté légalement. Vous devrez émettre une facture au format
              Factur-X (ou autre format structuré) via une PA. Une clause de
              bienveillance s'applique pour la première infraction sur 4 ans,
              mais la sanction prévue est de <strong>50 € par facture</strong>,
              dans la limite de <strong>15 000 € par an</strong>.
            </p>

            <h3>
              Suis-je obligé de mettre la TVA sur mes factures alors que je
              suis en franchise ?
            </h3>
            <p>
              Non, vous restez en franchise de TVA et vous continuez d'inscrire
              la mention « TVA non applicable, art. 293 B du CGI ». Mais votre
              facture, elle, doit désormais être émise sous un format
              électronique structuré (Factur-X) avec les nouvelles mentions
              obligatoires : SIREN du client professionnel, adresse de livraison
              si différente, nature de l'opération.
            </p>

            <h3>Comment savoir si mon logiciel actuel sera conforme ?</h3>
            <p>
              Demandez à votre éditeur s'il est immatriculé en tant que{" "}
              <strong>Plateforme Agréée (PA)</strong> auprès de la DGFiP, et
              s'il génère bien le format Factur-X (PDF/A-3 + XML). S'il ne
              l'est pas, prévoyez une migration. La liste officielle des PA est
              publiée par l'administration fiscale.
            </p>

            <h3>Le PPF gratuit, c'est toujours valable ?</h3>
            <p>
              Non. Depuis octobre 2024, le Portail Public de Facturation (PPF)
              ne propose plus de service d'émission gratuit. Il joue uniquement
              le rôle de concentrateur et d'annuaire. Pour émettre vos factures
              électroniques, vous devez passer par une{" "}
              <a href="/pdp-gratuit">Plateforme Agréée (PA)</a>, qu'elle soit
              gratuite ou payante.
            </p>
          </BlogLayout>
        </main>
        <Footer />
      </div>
    </>
  );
}
