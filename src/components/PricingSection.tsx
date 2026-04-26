import { Check, X } from "lucide-react";

const freeFeatures = [
  "Émission de factures électroniques illimitées",
  "Réception de factures via PA",
  "Format Factur-X par défaut",
  "Mentions obligatoires automatiques",
  "Annuaire entreprises (SIREN auto-fill)",
  "Archivage 10 ans",
  "Multi-format (UBL, CII)",
  "Support communauté",
];

const superindepFeatures = [
  "Tout ce qui est inclus dans la version gratuite",
  "Déclaration URSSAF automatisée",
  "Déclaration TVA automatisée",
  "Déclaration CFE & revenus",
  "Synchronisation bancaire",
  "Veille proactive 24/7",
  "Conseiller dédié + accès expert-comptable",
  "Audit URSSAF gratuit inclus",
];

export function PricingSection() {
  return (
    <section className="bg-white py-20 lg:py-[86px]" id="tarifs">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="text-center">
          <span
            className="inline-block rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Tarifs
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px]"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            La facturation électronique, c&apos;est <span style={{ color: "#ff779b" }}>0 €</span>.
            <br />
            Pour toujours.
          </h2>
          <p
            className="text-base text-muted-foreground mt-4 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Aucun abonnement, aucune carte bancaire, aucun freemium piégé.
            Émission, réception, archivage 10 ans : tout est inclus, à vie.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Free plan */}
          <div className="relative flex flex-col rounded-3xl border-2 border-foreground p-8 lg:p-10">
            <div className="flex items-baseline gap-3">
              <h3
                className="text-2xl"
                style={{
                  fontFamily: "var(--font-maison-neue-extended)",
                  fontWeight: 600,
                }}
              >
                Gratuit
              </h3>
              <span
                className="text-[10px] font-bold uppercase tracking-wider rounded-full bg-mint px-2.5 py-1 text-foreground"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Pour toujours
              </span>
            </div>
            <div className="mt-5 flex items-baseline gap-1.5">
              <span
                className="text-6xl lg:text-7xl text-foreground"
                style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
              >
                0 €
              </span>
              <span className="text-base text-muted-foreground">/ pour toujours</span>
            </div>
            <p
              className="mt-3 text-sm text-muted-foreground leading-relaxed"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Pour être conforme à la réforme 2026-2027 sans payer 1 €.
              Aucune carte bancaire, aucune limite cachée.
            </p>
            <ul className="mt-7 space-y-3 flex-1">
              {freeFeatures.map((f) => (
                <li key={f} className="flex gap-3 items-start text-sm">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-deep flex-shrink-0">
                    <Check size={12} className="text-white" strokeWidth={3} />
                  </span>
                  <span style={{ fontFamily: "var(--font-maison-neue)" }}>{f}</span>
                </li>
              ))}
              <li className="flex gap-3 items-start text-sm text-muted-foreground/70">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-foreground/10 flex-shrink-0">
                  <X size={12} strokeWidth={3} />
                </span>
                <span style={{ fontFamily: "var(--font-maison-neue)" }}>
                  Pas de déclarations URSSAF/TVA automatisées
                </span>
              </li>
            </ul>
            <a
              href="/logiciel-facturation-electronique-gratuit"
              className="mt-8 block text-center rounded-full bg-foreground px-6 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Créer mon compte gratuit →
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Sans carte bancaire · Compte créé en 2 min
            </p>
          </div>

          {/* Superindep plan */}
          <div
            className="relative flex flex-col rounded-3xl p-8 lg:p-10 text-white overflow-hidden"
            style={{ background: "#1e0f58" }}
          >
            <span
              className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full"
              style={{
                background: "#ff779b",
                color: "#1e0f58",
                fontFamily: "var(--font-maison-neue-extended)",
              }}
            >
              Pour aller plus loin
            </span>
            <div className="flex items-baseline gap-3">
              <h3
                className="text-2xl"
                style={{
                  fontFamily: "var(--font-maison-neue-extended)",
                  fontWeight: 600,
                }}
              >
                Superindep
              </h3>
              <span
                className="text-[10px] font-bold uppercase tracking-wider rounded-full bg-white/15 px-2.5 py-1"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Tout-en-un
              </span>
            </div>
            <div className="mt-5 flex items-baseline gap-1.5">
              <span
                className="text-6xl lg:text-7xl"
                style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
              >
                19 €
              </span>
              <span className="text-base text-white/70">HT / mois</span>
            </div>
            <p
              className="mt-3 text-sm text-white/80 leading-relaxed"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Le copilote administratif des auto-entrepreneurs : facturation
              + URSSAF + TVA + suivi de tréso. Tout dans un seul outil pensé
              en France.
            </p>
            <ul className="mt-7 space-y-3 flex-1">
              {superindepFeatures.map((f) => (
                <li key={f} className="flex gap-3 items-start text-sm">
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full flex-shrink-0"
                    style={{ background: "#ff779b" }}
                  >
                    <Check size={12} style={{ color: "#1e0f58" }} strokeWidth={3} />
                  </span>
                  <span style={{ fontFamily: "var(--font-maison-neue)" }}>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://superindep.fr"
              target="_blank"
              rel="noopener"
              className="mt-8 block text-center rounded-full px-6 py-3.5 text-sm font-bold transition-opacity hover:opacity-90"
              style={{
                background: "#ff779b",
                color: "#1e0f58",
                fontFamily: "var(--font-maison-neue-extended)",
              }}
            >
              En savoir plus →
            </a>
            <p className="mt-3 text-center text-xs text-white/60">
              Sans engagement · Conseiller dédié · Audit gratuit
            </p>
          </div>
        </div>

        <p
          className="mt-10 text-center text-xs text-muted-foreground max-w-xl mx-auto"
          style={{ fontFamily: "var(--font-maison-neue)" }}
        >
          Superindep · Plateforme agréée pour la facturation électronique en France.
        </p>
      </div>
    </section>
  );
}
