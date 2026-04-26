import {
  FileCheck,
  ShieldCheck,
  Inbox,
  PenLine,
  Zap,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    icon: FileCheck,
    bg: "bg-mint/50",
    badge: "Format officiel",
    title: "Factur-X par défaut",
    body: "Vos factures sont générées en PDF/A-3 avec XML embarqué. Lisible humainement, conforme machinement. Compatible UBL et CII en option.",
  },
  {
    icon: ShieldCheck,
    bg: "bg-beige-dark",
    badge: "DGFiP-compliant",
    title: "Mentions automatiques",
    body: "SIREN client, nature opération, adresse de livraison, option TVA d'après débits : les 4 nouvelles mentions obligatoires sont pré-remplies et validées.",
  },
  {
    icon: Inbox,
    bg: "bg-mint/50",
    badge: "Inclus",
    title: "Réception aussi",
    body: "Un seul outil pour émettre ET recevoir vos e-factures. Boîte de réception centralisée, archivage 10 ans automatique.",
  },
  {
    icon: PenLine,
    bg: "bg-beige-dark",
    badge: "Auto-fill",
    title: "Annuaire entreprises",
    body: "Tapez le SIREN ou le nom : on remplit la raison sociale, l'adresse et les coordonnées. Plus besoin de chercher partout.",
  },
  {
    icon: Zap,
    bg: "bg-mint/50",
    badge: "0 effort",
    title: "Multi-format export",
    body: "Téléchargez vos factures en Factur-X, UBL ou CII selon les exigences de vos clients pro. Un seul clic.",
  },
  {
    icon: RefreshCw,
    bg: "bg-beige-dark",
    badge: "E-reporting",
    title: "B2C & international",
    body: "Vous facturez aussi des particuliers ou à l'étranger ? L'e-reporting est inclus : on transmet automatiquement les données à la DGFiP.",
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-white py-20 lg:py-[86px]" id="fonctionnalites">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="text-center">
          <span
            className="inline-block rounded-full bg-foreground/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Fonctionnalités
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px] max-w-3xl mx-auto"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            Tout ce dont vous avez besoin pour la réforme — rien de plus.
          </h2>
          <p
            className="text-base text-muted-foreground mt-4 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Une stack technique de pro, dans une interface pensée pour les
            indépendants. Pas d&apos;options inutiles, pas de jargon.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className={`${f.bg} p-7 flex items-center justify-center`}>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                  <f.icon size={26} className="text-green-deep" strokeWidth={1.8} />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span
                  className="text-[10px] font-bold text-white bg-foreground rounded-full px-3 py-1 self-start mb-3 uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  {f.badge}
                </span>
                <h3
                  className="text-xl text-foreground"
                  style={{ fontFamily: "var(--font-maison-neue-extended)", fontWeight: 600 }}
                >
                  {f.title}
                </h3>
                <p
                  className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  {f.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
