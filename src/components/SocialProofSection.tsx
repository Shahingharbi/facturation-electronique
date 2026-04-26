import { ShieldCheck } from "lucide-react";

const conformityBadges = [
  { label: "Norme EN 16931", sub: "Standard européen" },
  { label: "Factur-X", sub: "Format franco-allemand" },
  { label: "UBL & CII", sub: "XML pur supportés" },
  { label: "Plateforme Agréée", sub: "Routage officiel" },
  { label: "Hébergement France", sub: "🇫🇷 Données souveraines" },
  { label: "RGPD", sub: "Conformité totale" },
];

export function SocialProofSection() {
  return (
    <section className="bg-white py-16 lg:py-20" id="conformite">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col items-center text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            <ShieldCheck size={14} /> Conformité réforme 2026-2027
          </span>
          <h2
            className="mt-5 text-2xl lg:text-[34px] leading-tight max-w-2xl"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            Tous les standards officiels, sans complexité.
          </h2>
          <p
            className="mt-4 text-base text-muted-foreground max-w-2xl"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Notre logiciel respecte la totalité du cadre réglementaire imposé
            par la DGFiP : formats structurés, mentions obligatoires, transit
            via Plateforme Agréée.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {conformityBadges.map((b) => (
            <div
              key={b.label}
              className="rounded-2xl border border-border bg-beige px-4 py-5 text-center hover:bg-mint/40 transition-colors"
            >
              <p
                className="text-sm font-bold text-foreground"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                {b.label}
              </p>
              <p
                className="mt-1 text-[11px] text-muted-foreground leading-tight"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                {b.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
