import { Calendar, AlertTriangle } from "lucide-react";

const timeline = [
  {
    date: "1er sept. 2026",
    title: "Réception obligatoire pour TOUTES les entreprises",
    detail:
      "Toutes les entreprises assujetties à la TVA — y compris les auto-entrepreneurs en franchise — doivent être capables de recevoir des factures électroniques au format structuré.",
    badge: "Tout le monde",
    color: "bg-green text-foreground",
  },
  {
    date: "1er sept. 2026",
    title: "Émission obligatoire pour Grandes Entreprises et ETI",
    detail:
      "Les entreprises de plus de 250 salariés (PME), les ETI et les grandes entreprises doivent émettre 100% de leurs factures B2B au format e-invoicing.",
    badge: "GE & ETI",
    color: "bg-foreground text-white",
  },
  {
    date: "1er sept. 2027",
    title: "Émission obligatoire pour PME, TPE et auto-entrepreneurs",
    detail:
      "Toutes les autres entreprises basculent. Plus aucun PDF classique accepté en B2B. Format Factur-X, UBL ou CII obligatoire, transit par PA imposé.",
    badge: "Tout le reste",
    color: "bg-mint text-foreground",
  },
];

const compactStats = [
  { value: "61", label: "PA immatriculées au 16 sept. 2024", source: "DGFiP" },
  { value: "50 €", label: "amende par facture non conforme", source: "Loi de finances" },
  { value: "15 000 €", label: "plafond annuel des sanctions", source: "Loi de finances" },
  { value: "10 ans", label: "durée d'archivage légal des factures", source: "Code général des impôts" },
];

export function WalletStatsSection() {
  return (
    <section className="bg-beige py-20 lg:py-[86px]" id="calendrier">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="text-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            <Calendar size={12} /> Calendrier officiel
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px]"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            La réforme en 2 dates clés.
          </h2>
          <p
            className="text-base text-muted-foreground mt-4 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Le calendrier a été confirmé en avril 2025. L&apos;amendement de
            report a été rejeté par l&apos;Assemblée nationale.
          </p>
        </div>

        <div className="mt-14 relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-foreground/15 hidden lg:block" />
          <div className="space-y-8">
            {timeline.map((step, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col lg:flex-row gap-5 lg:gap-12 ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <div className="rounded-2xl bg-white border border-border p-7 shadow-sm">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span
                        className="text-2xl text-foreground"
                        style={{
                          fontFamily: "var(--font-ginto-nord)",
                          fontWeight: 500,
                        }}
                      >
                        {step.date}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${step.color}`}
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {step.badge}
                      </span>
                    </div>
                    <h3
                      className="text-lg text-foreground"
                      style={{
                        fontFamily: "var(--font-maison-neue-extended)",
                        fontWeight: 600,
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="mt-3 text-sm text-muted-foreground leading-relaxed"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {step.detail}
                    </p>
                  </div>
                </div>
                <div className="hidden lg:flex w-12 items-start justify-center pt-7">
                  <span className="block w-4 h-4 rounded-full bg-green-deep ring-4 ring-beige" />
                </div>
                <div className="hidden lg:block flex-1" />
              </div>
            ))}
          </div>
        </div>

        {/* Compact stats grid */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {compactStats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white p-6 text-center shadow-sm"
            >
              <p
                className="text-3xl lg:text-4xl text-foreground"
                style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
              >
                {s.value}
              </p>
              <p
                className="mt-2 text-sm text-muted-foreground leading-snug"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                {s.label}
              </p>
              <p className="text-[11px] text-muted-foreground/55 mt-1">
                Source : {s.source}
              </p>
            </div>
          ))}
        </div>

        {/* Risk callout */}
        <div className="mt-10 rounded-2xl bg-foreground text-white p-6 lg:p-8 flex flex-col lg:flex-row gap-5 items-start lg:items-center">
          <div className="flex-shrink-0 h-12 w-12 rounded-full bg-white/10 flex items-center justify-center">
            <AlertTriangle size={22} className="text-green" />
          </div>
          <div className="flex-1">
            <p
              className="text-lg"
              style={{
                fontFamily: "var(--font-maison-neue-extended)",
                fontWeight: 600,
              }}
            >
              Si vous attendez septembre 2026, c&apos;est déjà trop tard.
            </p>
            <p
              className="mt-1 text-sm text-white/75"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Vos clients corporate vont exiger Factur-X dès la rentrée 2026.
              Les éditeurs prennent jusqu&apos;à 4 semaines pour activer un
              compte.
            </p>
          </div>
          <a
            href="/blog/calendrier-facturation-electronique-2026-2027"
            className="rounded-full bg-green px-6 py-3 text-sm font-bold text-foreground hover:bg-green-hover transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Lire le calendrier complet →
          </a>
        </div>
      </div>
    </section>
  );
}
