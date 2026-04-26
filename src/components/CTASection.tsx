"use client";

import { ArrowRight, Check } from "lucide-react";

export function CTASection() {
  return (
    <section className="px-4 lg:px-6 py-6" id="commencer">
      <div className="mx-auto max-w-[1280px] rounded-[28px] bg-mint px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: pitch */}
          <div>
            <span
              className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Démarrer
            </span>
            <h2
              className="mt-4 text-3xl lg:text-[44px] lg:leading-[52px]"
              style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
            >
              Soyez prêt avant
              <br />
              vos concurrents.
            </h2>
            <p
              className="mt-5 text-base text-foreground/85 leading-relaxed"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              La réforme arrive le 1er septembre 2026. Plus tôt vous testez le
              logiciel, plus tôt vous serez serein. C&apos;est gratuit, ça
              prend 2 minutes.
            </p>
            <ul
              className="mt-7 space-y-2.5 text-[15px]"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              {[
                "Sans carte bancaire",
                "Sans engagement",
                "Compte créé en 2 minutes",
                "Première facture conforme aujourd'hui",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-deep">
                    <Check size={12} className="text-white" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: signup card */}
          <div className="rounded-3xl bg-white p-8 lg:p-10 shadow-xl">
            <p
              className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Inscription
            </p>
            <h3
              className="mt-2 text-2xl text-foreground"
              style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
            >
              Démarrez en 2 minutes.
            </h3>
            <form
              className="mt-6 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = "/logiciel-facturation-electronique-gratuit";
              }}
            >
              <div>
                <label
                  className="block text-[11px] uppercase tracking-wider text-muted-foreground mb-1"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Email professionnel
                </label>
                <input
                  type="email"
                  required
                  placeholder="vous@votreemail.fr"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-foreground transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                />
              </div>
              <div>
                <label
                  className="block text-[11px] uppercase tracking-wider text-muted-foreground mb-1"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  SIREN ou nom de l&apos;entreprise
                </label>
                <input
                  type="text"
                  placeholder="813 456 789"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-foreground transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-foreground px-6 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors inline-flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Créer mon compte gratuit
                <ArrowRight size={16} />
              </button>
            </form>
            <p className="mt-4 text-center text-[11px] text-muted-foreground">
              Plateforme agréée · Hébergé en France 🇫🇷 · Conforme RGPD
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
