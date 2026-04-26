import { FileText, Send, Inbox, ArrowRight } from "lucide-react";

export function HowItWorksSection() {
  return (
    <section className="px-4 lg:px-6 py-6" id="comment-ca-marche">
      <div className="mx-auto max-w-[1280px] rounded-[28px] bg-beige px-6 lg:px-12 py-16 lg:py-[86px]">
        <div className="text-center">
          <span
            className="inline-block rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Mode d&apos;emploi
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px]"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            Votre première facture électronique en 5 minutes.
          </h2>
          <p
            className="text-center text-base text-muted-foreground mt-4 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Pas de configuration compliquée. Pas d&apos;installation. Pas de
            formation. Vous facturez, on gère la conformité.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Step 1 */}
          <Step
            num={1}
            title="Créez votre compte"
            body="2 minutes. Email, SIREN, adresse. Notre annuaire récupère votre raison sociale automatiquement."
            visual={
              <div className="rounded-2xl bg-white border border-border shadow-sm overflow-hidden">
                <div className="px-4 py-2.5 border-b border-border bg-beige flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-foreground/15" />
                    <span className="w-2 h-2 rounded-full bg-foreground/15" />
                    <span className="w-2 h-2 rounded-full bg-foreground/15" />
                  </div>
                  <span
                    className="text-[10px] uppercase tracking-wider text-muted-foreground ml-1"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    inscription
                  </span>
                </div>
                <div className="p-4 space-y-3">
                  <Field label="Email" value="marie@studio.fr" />
                  <Field label="SIREN" value="813 456 789" />
                  <div className="rounded-lg bg-mint/60 border border-green/30 px-3 py-2">
                    <p className="text-[10px] text-foreground">
                      ✓ Studio Marie M. — Auto-entrepreneur
                    </p>
                  </div>
                  <button
                    className="w-full rounded-full bg-foreground py-2 text-[11px] font-bold text-white"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Activer mon compte
                  </button>
                </div>
              </div>
            }
          />

          {/* Step 2 */}
          <Step
            num={2}
            title="Émettez votre facture"
            body="Saisissez votre client, le détail. Mentions obligatoires pré-remplies. Format Factur-X généré en un clic."
            visual={
              <div className="rounded-2xl bg-white border border-border shadow-sm p-4">
                <div className="flex items-center gap-2 mb-3">
                  <FileText size={14} className="text-green-deep" />
                  <span
                    className="text-[10px] uppercase tracking-wider text-muted-foreground"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Nouvelle facture
                  </span>
                </div>
                <div className="space-y-2">
                  <Field label="Client" value="Atelier Verde · 920..." />
                  <Field label="Nature" value="Prestation de services" />
                  <div className="rounded-lg bg-beige p-2.5 flex justify-between text-[11px]">
                    <span>Refonte identité</span>
                    <span className="font-bold">2 400,00 €</span>
                  </div>
                  <div className="rounded-lg bg-beige p-2.5 flex justify-between text-[11px]">
                    <span>Charte typo</span>
                    <span className="font-bold">600,00 €</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground">Total HT</span>
                  <span
                    className="text-base font-bold"
                    style={{ fontFamily: "var(--font-ginto-nord)" }}
                  >
                    3 000 €
                  </span>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-mint px-2 py-1 text-[10px] font-bold text-foreground">
                  <FileText size={11} /> Factur-X généré
                </div>
              </div>
            }
          />

          {/* Step 3 */}
          <Step
            num={3}
            title="On la transmet via PA"
            body="Votre facture transite par une Plateforme Agréée. Conforme DGFiP. Suivi de la livraison + statut de paiement."
            visual={
              <div className="rounded-2xl bg-white border border-border shadow-sm p-4 space-y-2">
                <StatusRow icon={<Send size={12} />} label="Émise" status="✓" date="14:32" />
                <StatusRow icon={<ArrowRight size={12} />} label="Transmise via PA" status="✓" date="14:32" />
                <StatusRow icon={<Inbox size={12} />} label="Reçue par le client" status="✓" date="14:33" />
                <StatusRow icon={<Check />} label="Lue" status="✓" date="14:58" highlight />
                <div className="mt-2 rounded-lg bg-mint/40 border border-green/30 px-2.5 py-2">
                  <p className="text-[10px] font-bold text-green-deep">
                    100% conforme · Archivée 10 ans
                  </p>
                </div>
              </div>
            }
          />
        </div>

        <div className="flex justify-center mt-12">
          <a
            href="/logiciel-facturation-electronique-gratuit"
            className="rounded-full bg-foreground px-8 py-3.5 text-base font-semibold text-white hover:bg-foreground/85 transition-colors"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Démarrer maintenant — c&apos;est gratuit
          </a>
        </div>
      </div>
    </section>
  );
}

function Step({
  num,
  title,
  body,
  visual,
}: {
  num: number;
  title: string;
  body: string;
  visual: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-11 h-11 rounded-full bg-foreground flex items-center justify-center mb-6">
        <span
          className="text-white text-base font-bold"
          style={{ fontFamily: "var(--font-ginto-nord)" }}
        >
          {num}
        </span>
      </div>
      <div className="w-full mb-6 min-h-[260px]">{visual}</div>
      <h3
        className="text-xl lg:text-2xl"
        style={{ fontFamily: "var(--font-maison-neue-extended)", fontWeight: 600 }}
      >
        {title}
      </h3>
      <p
        className="mt-3 text-[15px] text-muted-foreground leading-relaxed max-w-xs"
        style={{ fontFamily: "var(--font-maison-neue)" }}
      >
        {body}
      </p>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="text-[9px] uppercase tracking-wider text-muted-foreground w-14 text-right"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        {label}
      </span>
      <div className="flex-1 h-7 rounded bg-beige border border-border px-2.5 flex items-center">
        <span className="text-[11px] text-foreground">{value}</span>
      </div>
    </div>
  );
}

function StatusRow({
  icon,
  label,
  date,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  status: string;
  date: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg px-2.5 py-2 ${
        highlight ? "bg-mint border border-green/30" : "bg-beige"
      }`}
    >
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full ${
          highlight ? "bg-green-deep text-white" : "bg-foreground text-white"
        }`}
      >
        {icon}
      </span>
      <span
        className="text-[11px] font-semibold flex-1 text-left"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        {label}
      </span>
      <span className="text-[10px] text-muted-foreground">{date}</span>
    </div>
  );
}

function Check() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
