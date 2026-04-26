"use client";

import { useState } from "react";
import {
  Building2,
  Check,
  FileText,
  Receipt,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";
import { freelanceFaq } from "./faq";

const factsKeys = [
  {
    icon: Building2,
    title: "80% B2B = e-invoicing",
    text: "Vos clients pro vont exiger des factures électroniques conformes via une PA.",
  },
  {
    icon: FileText,
    title: "20% B2C = e-reporting",
    text: "Vos clients particuliers et internationaux passent par l'e-reporting (transmission de données).",
  },
  {
    icon: Sparkles,
    title: "Factur-X dès 2026",
    text: "Les grands comptes vont demander Factur-X dès septembre 2026. Anticipez.",
  },
  {
    icon: Zap,
    title: "Pas prêt = mission perdue",
    text: "Si vous ne pouvez pas émettre conformément, le client choisira un freelance qui peut.",
  },
];

const obligations = [
  {
    step: "1",
    title: "S'inscrire sur une Plateforme Agréée",
    text: "Le PPF n'émet plus de factures. Vous passez par une PA — la nôtre est gratuite et conforme.",
  },
  {
    step: "2",
    title: "Émettre en Factur-X (ou UBL/CII)",
    text: "Le format structuré devient la norme. Plus de PDF brut envoyé par email pour la facturation B2B.",
  },
  {
    step: "3",
    title: "Séparer e-invoicing et e-reporting",
    text: "Clients pro France = e-invoicing. International ou B2C = e-reporting. La distinction est cruciale.",
  },
  {
    step: "4",
    title: "Suivre vos paiements en temps réel",
    text: "Statut « émise », « reçue », « rejetée », « payée » : tout est centralisé dans la PA.",
  },
];

const features = [
  {
    icon: Receipt,
    title: "Mentions automatiques",
    text: "SIREN client, type d'opération, mentions légales : tout est pré-rempli, plus rien à oublier.",
  },
  {
    icon: Sparkles,
    title: "Factur-X en un clic",
    text: "PDF lisible + XML structuré, généré automatiquement à chaque émission.",
  },
  {
    icon: Building2,
    title: "Séparation B2B / B2C / international",
    text: "Le bon flux est sélectionné automatiquement selon le type de client.",
  },
  {
    icon: Zap,
    title: "Suivi des paiements en temps réel",
    text: "Relances automatiques, statut des factures, alertes pour les retards.",
  },
];

const audienceLinks = [
  {
    href: "/auto-entrepreneur",
    label: "Pour les auto-entrepreneurs",
    text: "Franchise de TVA, simplicité, gratuit.",
  },
  {
    href: "/tpe-pme",
    label: "Pour les TPE & PME",
    text: "Volume, multi-utilisateurs, intégration comptable.",
  },
];

export function PageClient() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <>
      <TopBanner onDismiss={() => setBannerVisible(false)} />
      <div style={{ paddingTop: bannerVisible ? 52 : 0 }}>
        <Navbar bannerVisible={bannerVisible} />
        <main>
          {/* Hero */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-24">
              <div className="max-w-3xl">
                <span
                  className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-foreground"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Pour les freelances
                </span>
                <h1
                  className="mt-6 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Facturer ses clients pro en 2026, version freelance.
                </h1>
                <p
                  className="mt-6 text-lg lg:text-xl text-muted-foreground max-w-2xl"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Designer, dev, consultant, rédacteur : vos clients vont
                  exiger des e-factures conformes. Émettez-les gratuitement,
                  dans les 3 formats officiels (Factur-X, UBL, CII).
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="/logiciel-facturation-electronique-gratuit"
                    className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-green-hover transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Créer mon compte gratuit
                  </a>
                  <a
                    href="/blog/comparatif-logiciels-facturation-electronique-gratuits"
                    className="rounded-full border border-foreground px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Comparatif des logiciels
                  </a>
                </div>
                <p
                  className="mt-6 text-sm text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  3 formats supportés · Factur-X par défaut · 🇫🇷 Hébergé en
                  France
                </p>
              </div>
            </div>
          </section>

          {/* Réforme 1 minute */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl lg:text-4xl text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  La réforme en 1 minute, version freelance 🎯
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Ce qui change vraiment quand on facture une majorité de
                  clients pro.
                </p>
              </div>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {factsKeys.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.title}
                      className="rounded-2xl bg-beige p-6"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green text-foreground">
                        <Icon size={20} />
                      </div>
                      <h3
                        className="mt-4 text-base font-semibold text-foreground"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {f.title}
                      </h3>
                      <p
                        className="mt-2 text-sm text-muted-foreground"
                        style={{ fontFamily: "var(--font-maison-neue)" }}
                      >
                        {f.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Obligations */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl lg:text-4xl text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Vos obligations concrètes 🛠
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Quatre étapes pour rester pro et garder vos missions.
                </p>
              </div>
              <ol className="mt-10 grid gap-5 lg:grid-cols-2">
                {obligations.map((o) => (
                  <li
                    key={o.step}
                    className="rounded-2xl bg-white border border-border p-6 lg:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-white text-sm font-bold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {o.step}
                      </div>
                      <div>
                        <h3
                          className="text-lg font-semibold text-foreground"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          {o.title}
                        </h3>
                        <p
                          className="mt-2 text-sm text-muted-foreground"
                          style={{ fontFamily: "var(--font-maison-neue)" }}
                        >
                          {o.text}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Features */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl lg:text-4xl text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Pourquoi notre logiciel pour freelance 🚀
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Tout ce qu&apos;il faut pour émettre des factures pro,
                  conformément, sans changer vos outils.
                </p>
              </div>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.title}
                      className="rounded-2xl bg-beige p-6"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green text-foreground">
                        <Icon size={20} />
                      </div>
                      <h3
                        className="mt-4 text-base font-semibold text-foreground"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {f.title}
                      </h3>
                      <p
                        className="mt-2 text-sm text-muted-foreground"
                        style={{ fontFamily: "var(--font-maison-neue)" }}
                      >
                        {f.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SuperIndep callout */}
          <SuperIndepCallout
            title="Freelance : votre admin, sur pilote automatique."
            subtitle="Superindep regroupe facturation, URSSAF, TVA et tréso dans un seul outil — pour que vous restiez concentré sur vos missions."
            ctaLabel="Découvrir Superindep"
          />

          {/* FAQ */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl lg:text-4xl text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Les 5 questions des freelances 💬
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Celles qu&apos;on entend tous les jours dans notre boîte mail.
                </p>
              </div>
              <div className="mt-10 space-y-3">
                {freelanceFaq.map((q) => (
                  <details
                    key={q.question}
                    className="group rounded-2xl bg-white border border-border p-6 lg:p-7"
                  >
                    <summary
                      className="cursor-pointer list-none text-base font-semibold text-foreground flex justify-between items-start gap-4"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {q.question}
                      <span className="shrink-0 text-xl text-muted-foreground transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p
                      className="mt-4 text-sm text-muted-foreground leading-relaxed"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {q.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Cross-link audiences */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <h2
                className="text-2xl lg:text-3xl text-foreground"
                style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
              >
                Vous n&apos;êtes pas freelance ?
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {audienceLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="rounded-2xl bg-beige p-6 hover:bg-mint transition-colors block"
                  >
                    <p
                      className="text-base font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {l.label} →
                    </p>
                    <p
                      className="mt-2 text-sm text-muted-foreground"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {l.text}
                    </p>
                  </a>
                ))}
              </div>
              <p
                className="mt-6 text-sm text-muted-foreground"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Voir aussi :{" "}
                <a
                  href="/logiciel-facturation-electronique-gratuit"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Le logiciel gratuit
                </a>
                {" · "}
                <a
                  href="/blog"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Le blog
                </a>
              </p>
            </div>
          </section>

          {/* CTA final */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="rounded-3xl bg-foreground text-white p-10 lg:p-16 text-center">
                <h2
                  className="text-3xl lg:text-4xl"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Sécurisez vos missions corporate dès maintenant.
                </h2>
                <p
                  className="mt-4 text-base text-white/80 max-w-xl mx-auto"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  En 5 minutes, vous émettez votre première Factur-X conforme.
                  Plus jamais d&apos;excuse pour rater une mission.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href="/logiciel-facturation-electronique-gratuit"
                    className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-green-hover transition-colors inline-flex items-center gap-2"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    <Check size={16} />
                    Créer mon compte gratuit
                  </a>
                  <a
                    href="/factur-x-gratuit"
                    className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-foreground transition-colors inline-flex items-center gap-2"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    <Users size={16} />
                    Comprendre Factur-X
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
