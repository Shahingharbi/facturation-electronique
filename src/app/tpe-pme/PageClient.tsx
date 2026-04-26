"use client";

import { useState } from "react";
import {
  Building2,
  Calendar,
  Check,
  FileText,
  Receipt,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";
import { tpePmeFaq } from "./faq";

const factsKeys = [
  {
    icon: Calendar,
    title: "Réception : 1er septembre 2026",
    text: "Toute entreprise doit pouvoir recevoir des factures électroniques B2B.",
  },
  {
    icon: FileText,
    title: "Émission : 1er septembre 2027",
    text: "Pour les TPE/PME, l'émission devient obligatoire pour toutes les factures B2B.",
  },
  {
    icon: Building2,
    title: "Si ETI / GE : émission dès 2026",
    text: "Les grandes entreprises et ETI passent à l'émission dès septembre 2026.",
  },
  {
    icon: Sparkles,
    title: "3 formats officiels supportés",
    text: "Factur-X, UBL, CII — vous gardez le contrôle selon vos clients et votre compta.",
  },
];

const obligations = [
  {
    step: "1",
    title: "Choisir votre Plateforme Agréée",
    text: "Une PA pour émettre, recevoir, archiver. La nôtre est gratuite, conforme, hébergée en France.",
  },
  {
    step: "2",
    title: "Configurer vos rôles & équipes",
    text: "Multi-utilisateurs, droits d'accès, validation à plusieurs niveaux pour le contrôle interne.",
  },
  {
    step: "3",
    title: "Brancher votre comptabilité",
    text: "Export FEC, intégration Pennylane / Cegid / Sage, accès expert-comptable en lecture.",
  },
  {
    step: "4",
    title: "Gérer e-invoicing & e-reporting",
    text: "B2B France = e-invoicing. International + B2C = e-reporting. Les deux flux sont gérés.",
  },
];

const features = [
  {
    icon: Users,
    title: "Multi-utilisateurs & rôles",
    text: "Admin, éditeur, lecteur. Journal d'actions complet pour le contrôle interne.",
  },
  {
    icon: Receipt,
    title: "Volume sans surcoût",
    text: "Pas de limite de factures, pas de paliers tarifaires : c'est gratuit, point.",
  },
  {
    icon: ShieldCheck,
    title: "Conforme PA & 3 formats",
    text: "Plateforme Agréée par l'État, Factur-X / UBL / CII, archivage 10 ans.",
  },
  {
    icon: Building2,
    title: "Intégration comptable",
    text: "Export FEC, CSV, accès expert-comptable, connecteurs Pennylane / Cegid / Sage.",
  },
];

const audienceLinks = [
  {
    href: "/auto-entrepreneur",
    label: "Pour les auto-entrepreneurs",
    text: "Franchise de TVA, simplicité, gratuit.",
  },
  {
    href: "/freelance",
    label: "Pour les freelances",
    text: "Designer, dev, consultant : factures pro pour clients corporate.",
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
                  Pour les TPE & PME
                </span>
                <h1
                  className="mt-6 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  TPE & PME : passez à la facturation électronique sans douleur.
                </h1>
                <p
                  className="mt-6 text-lg lg:text-xl text-muted-foreground max-w-2xl"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Réception obligatoire au 1er septembre 2026. Émission au 1er
                  septembre 2027. Notre logiciel vous met en conformité dès
                  aujourd&apos;hui — sans changer de process comptable.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="/logiciel-facturation-electronique-gratuit"
                    className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-green-hover transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Tester gratuitement
                  </a>
                  <a
                    href="/pdp-gratuit"
                    className="rounded-full border border-foreground px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Choisir sa PA
                  </a>
                </div>
                <p
                  className="mt-6 text-sm text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Multi-utilisateurs · 3 formats · Export FEC · 🇫🇷 Hébergé en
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
                  La réforme en 1 minute, version TPE/PME 🏢
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  L&apos;essentiel à comprendre pour planifier la mise en
                  conformité de votre entreprise.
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
                  Vos obligations concrètes 🧭
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Quatre étapes pour mettre votre TPE/PME en conformité, sans
                  perturber votre quotidien.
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
                  Pourquoi notre logiciel pour TPE/PME 💼
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Les 4 piliers qui comptent pour une entreprise multi-équipes.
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
            title="Une équipe d'indépendants à bord ? Superindep s'en occupe."
            subtitle="Si votre TPE travaille avec des freelances ou des auto-entrepreneurs, Superindep leur offre la même simplicité administrative — gratuit, intégré."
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
                  Les 5 questions des dirigeants TPE/PME 💬
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  De l&apos;expert-comptable au seuil PME, voici nos réponses.
                </p>
              </div>
              <div className="mt-10 space-y-3">
                {tpePmeFaq.map((q) => (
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
                Vous n&apos;êtes pas une TPE/PME ?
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
                  Mettez votre entreprise en conformité dès aujourd&apos;hui.
                </h2>
                <p
                  className="mt-4 text-base text-white/80 max-w-xl mx-auto"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Multi-utilisateurs, 3 formats, intégration comptable. Tout
                  est inclus, et tout est gratuit.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href="/logiciel-facturation-electronique-gratuit"
                    className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-green-hover transition-colors inline-flex items-center gap-2"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    <Check size={16} />
                    Tester gratuitement
                  </a>
                  <a
                    href="/pdp-gratuit"
                    className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-foreground transition-colors inline-flex items-center gap-2"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    <Building2 size={16} />
                    Choisir sa PA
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
