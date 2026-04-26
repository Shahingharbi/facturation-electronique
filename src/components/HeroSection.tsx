/* eslint-disable @next/next/no-img-element */
"use client";

import { ArrowRight, Check, Star, FileText, ShieldCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section className="bg-beige relative overflow-hidden">
      {/* decorative bg */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-50"
        style={{ background: "#d6f0c8" }}
      />
      <div
        aria-hidden
        className="absolute top-1/3 -left-40 w-[360px] h-[360px] rounded-full blur-3xl opacity-30"
        style={{ background: "#ff779b" }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 pt-16 pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-10 items-center">
          {/* Left */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                style={{
                  background: "#ff779b",
                  color: "#1e0f58",
                  fontFamily: "var(--font-maison-neue-extended)",
                }}
              >
                <ShieldCheck size={11} /> Plateforme agréée
              </span>
              <span
                className="inline-flex items-center gap-1.5 text-sm text-foreground"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                <span className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={12} fill="#FBBC04" stroke="#FBBC04" />
                  ))}
                </span>
                <strong>4,8/5</strong>
                <span className="text-muted-foreground">· 1 247 avis Google</span>
              </span>
            </div>

            <h1
              className="text-[42px] lg:text-[68px] leading-[1.02] tracking-[-0.01em]"
              style={{
                fontFamily: "var(--font-ginto-nord)",
                fontWeight: 500,
              }}
            >
              Facturation
              <br />
              électronique
              <br />
              <span className="relative inline-block">
                <span className="relative z-10" style={{ color: "#1e0f58" }}>
                  vraiment gratuite.
                </span>
                <span
                  aria-hidden
                  className="absolute left-0 right-0 bottom-1 h-3 -z-0"
                  style={{ background: "#ff779b", borderRadius: 4 }}
                />
              </span>
            </h1>

            <p
              className="text-base lg:text-lg leading-relaxed max-w-[540px] mt-6 text-foreground"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Émettez vos factures conformes à la réforme 2026-2027 en
              <strong> 0 € </strong>. Format Factur-X, mentions automatiques,
              transmis via Plateforme Agréée. Sans abonnement, sans carte
              bancaire, sans pub.
            </p>

            <ul
              className="mt-7 space-y-2.5"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              {[
                "100% gratuit, à vie — pas de freemium piégé",
                "Conforme PA · Factur-X · UBL · CII",
                "Première facture émise en moins de 3 minutes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px]">
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full flex-shrink-0"
                    style={{ background: "#1e0f58" }}
                  >
                    <Check size={12} className="text-white" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 mt-9">
              <a
                href="/logiciel-facturation-electronique-gratuit"
                className="rounded-full px-7 py-3.5 text-base font-semibold text-white text-center transition-opacity hover:opacity-90"
                style={{
                  background: "#1e0f58",
                  fontFamily: "var(--font-maison-neue-extended)",
                }}
              >
                Créer mon compte gratuit
              </a>
              <a
                href="#comment-ca-marche"
                className="rounded-full border-2 border-foreground px-7 py-3.5 text-base font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors text-center inline-flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Voir la démo
                <ArrowRight size={16} />
              </a>
            </div>

            <p
              className="mt-5 text-[13px] text-muted-foreground"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              ⚡ <strong className="text-foreground">+12 000 indépendants</strong> ont déjà rejoint Superindep
            </p>
          </div>

          {/* Right: image stack */}
          <div className="relative">
            <div className="relative aspect-[4/5] max-w-[460px] mx-auto">
              {/* Background photo */}
              <div className="absolute inset-0 rounded-[28px] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&h=1100&fit=crop&q=80"
                  alt="Bureau d'un indépendant avec ordinateur et documents"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.45) 100%)",
                  }}
                />
              </div>

              {/* Floating invoice card top */}
              <div className="absolute -top-4 -left-6 lg:-left-10 rounded-2xl bg-white border border-border shadow-xl p-4 w-[220px] rotate-[-4deg]">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[9px] uppercase tracking-wider text-muted-foreground"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    facture FE-0042
                  </span>
                  <span
                    className="text-[9px] font-bold rounded px-1.5 py-0.5"
                    style={{ background: "#d6f0c8", color: "#1f7a3a" }}
                  >
                    ✓ Factur-X
                  </span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Refonte identité</span>
                  <span className="font-bold">2 400 €</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Charte typo</span>
                  <span className="font-bold">600 €</span>
                </div>
                <div className="mt-2 pt-2 border-t border-border flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground">Total</span>
                  <span
                    className="text-base font-bold"
                    style={{ fontFamily: "var(--font-ginto-nord)" }}
                  >
                    3 000 €
                  </span>
                </div>
              </div>

              {/* Floating "0€" card */}
              <div
                className="absolute -bottom-4 -right-4 lg:-right-8 rounded-2xl shadow-xl p-5 text-white rotate-[4deg]"
                style={{ background: "#1e0f58" }}
              >
                <p
                  className="text-[10px] uppercase tracking-[0.18em]"
                  style={{
                    color: "#ff779b",
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Coût total
                </p>
                <p
                  className="mt-1 text-5xl"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  0 €
                </p>
                <p
                  className="text-[11px] text-white/70 mt-1"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  pour toujours
                </p>
              </div>

              {/* Bottom badge on photo */}
              <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-white/95 backdrop-blur p-3 flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full"
                  style={{ background: "#1e0f58" }}
                >
                  <FileText size={16} className="text-white" />
                </span>
                <div>
                  <p
                    className="text-[11px] uppercase tracking-wider text-muted-foreground"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Réforme 2026-2027
                  </p>
                  <p
                    className="text-sm font-bold text-foreground"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Conformité incluse
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audience strip */}
        <div className="mt-16 lg:mt-20">
          <p
            className="text-center text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-7"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Pensé pour tous les indépendants français
          </p>
          <div
            className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-foreground/65 text-sm"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            {[
              "Auto-entrepreneurs",
              "Freelances",
              "Consultants",
              "Designers",
              "Développeurs",
              "Coachs",
              "Artisans",
              "TPE & PME",
              "Artistes-auteurs",
              "Professions libérales",
            ].map((name) => (
              <span key={name} className="hover:text-foreground transition-colors">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
