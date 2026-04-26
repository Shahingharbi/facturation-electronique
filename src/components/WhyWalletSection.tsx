import { X, Check } from "lucide-react";

const problems = [
  {
    problem: "Le PDF par mail, c'est terminé",
    detail:
      "Dès le 1er septembre 2026, vos clients pro doivent recevoir des factures structurées. Un PDF classique sera juridiquement non conforme.",
    source: "impots.gouv.fr",
  },
  {
    problem: "Le PPF n'émet plus de factures gratuitement",
    detail:
      "Depuis octobre 2024, le Portail Public de Facturation a été recentré sur le rôle d'annuaire. Toutes les entreprises doivent passer par une PA privée.",
    source: "DGFiP",
  },
  {
    problem: "4 nouvelles mentions obligatoires",
    detail:
      "SIREN client, adresse de livraison, nature de l'opération, option pour le paiement TVA d'après débits. Oubli = facture rejetée.",
    source: "Service-Public",
  },
  {
    problem: "Sanctions jusqu'à 15 000 €/an",
    detail:
      "50 € par facture non conforme, plafonnée à 15 000 € par année. Une seule clause de bienveillance sur 4 ans.",
    source: "Loi de finances",
  },
];

const solutionPoints = [
  "Émission et réception via Plateforme Agréée incluses",
  "Mentions obligatoires pré-remplies, validées en temps réel",
  "Format Factur-X par défaut (PDF lisible + XML conforme)",
  "Annuaire entreprises intégré pour retrouver le SIREN client",
  "100% gratuit, sans pub, sans piège — édité par Superindep",
];

export function WhyWalletSection() {
  return (
    <section className="bg-white py-20 lg:py-[86px]" id="pourquoi-passer">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="text-center">
          <span
            className="inline-block rounded-full bg-foreground/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Le contexte
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px]"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            La réforme arrive. <span className="text-green-deep">Êtes-vous prêt ?</span>
          </h2>
          <p
            className="text-center text-base text-muted-foreground mt-4 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            En 2026, toute facture B2B française devra être structurée et
            transiter par une plateforme agréée. Votre process actuel risque de
            ne plus être valide.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Problems */}
          <div>
            <h3
              className="text-sm font-semibold text-red-500 mb-7 uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Ce qui change pour vous
            </h3>
            <div className="space-y-5">
              {problems.map((item) => (
                <div key={item.problem} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X size={16} className="text-red-500" />
                  </div>
                  <div>
                    <p
                      className="text-base font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {item.problem}
                    </p>
                    <p
                      className="text-sm text-muted-foreground mt-1 leading-relaxed"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {item.detail}
                    </p>
                    <p className="text-[11px] text-muted-foreground/60 mt-1">
                      Source : {item.source}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solution */}
          <div>
            <h3
              className="text-sm font-semibold text-green-deep mb-7 uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Notre réponse
            </h3>
            <div className="rounded-3xl bg-mint p-8 lg:p-9">
              <p
                className="text-xl lg:text-2xl font-semibold text-foreground mb-6"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Tout est déjà conforme. Vous facturez, on s'occupe du reste.
              </p>
              <div className="space-y-3.5">
                {solutionPoints.map((point) => (
                  <div key={point} className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-green-deep flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={14} className="text-white" strokeWidth={3} />
                    </div>
                    <p
                      className="text-base text-foreground"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {point}
                    </p>
                  </div>
                ))}
              </div>
              <a
                href="/logiciel-facturation-electronique-gratuit"
                className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-foreground px-6 py-3 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Tester gratuitement →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
