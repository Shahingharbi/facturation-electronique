"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Calendar,
  AlertTriangle,
  Inbox,
  PenLine,
} from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";

const checklistItems = [
  {
    n: "01",
    t: "Choisir votre Plateforme Agréée",
    d: "61 PA sont immatriculées DGFiP au 16 sept 2024. Notre logiciel est branché sur une PA officielle, gratuite.",
    href: "/pdp-gratuit",
    cta: "Comparer les PA",
  },
  {
    n: "02",
    t: "Collecter les SIREN de vos clients B2B",
    d: "Le SIREN client devient une mention obligatoire. Anticipez en mettant à jour votre fichier clients.",
    href: "/logiciel-facturation-electronique-gratuit",
    cta: "Importer mes clients",
  },
  {
    n: "03",
    t: "Tester une émission Factur-X",
    d: "Mieux vaut découvrir les bugs maintenant qu'au 1er septembre 2026. 5 minutes suffisent.",
    href: "/factur-x-gratuit",
    cta: "Générer un test",
  },
  {
    n: "04",
    t: "Vérifier les 4 nouvelles mentions",
    d: "SIREN client, adresse de livraison, nature de l'opération, option TVA débits. Notre logiciel les remplit auto.",
    href: "/qu-est-ce-que-la-facturation-electronique",
    cta: "Voir le détail",
  },
];

const internalLinks = [
  { href: "/logiciel-facturation-electronique-gratuit", label: "Logiciel gratuit" },
  { href: "/factur-x-gratuit", label: "Tout sur Factur-X" },
  { href: "/pdp-gratuit", label: "Choisir sa PA gratuite" },
  { href: "/qu-est-ce-que-la-facturation-electronique", label: "Définition complète" },
  { href: "/auto-entrepreneur", label: "Pour auto-entrepreneurs" },
  { href: "/freelance", label: "Pour freelances" },
  { href: "/tpe-pme", label: "Pour TPE & PME" },
  { href: "/blog/calendrier-facturation-electronique-2026-2027", label: "Article : calendrier" },
  { href: "/blog/comparatif-logiciels-facturation-electronique-gratuits", label: "Comparatif" },
  { href: "/blog/auto-entrepreneur-franchise-tva-facturation-electronique", label: "Franchise TVA" },
];

const faqQuestions = [
  {
    q: "Quelles sont les dates officielles à retenir ?",
    a: "Deux dates : le 1er septembre 2026, toutes les entreprises devront pouvoir recevoir des factures électroniques et les Grandes Entreprises (GE) et ETI devront émettre. Le 1er septembre 2027, l'émission devient obligatoire pour les TPE, PME et auto-entrepreneurs.",
  },
  {
    q: "La réforme a-t-elle déjà été reportée ?",
    a: "Oui, plusieurs fois. Initialement prévue à compter du 1er juillet 2024, elle a été reportée en 2024 puis fixée définitivement aux dates de septembre 2026 et 2027. Le PPF a également été recentré en octobre 2024 sur ses missions d'annuaire/concentrateur, abandonnant l'émission gratuite.",
  },
  {
    q: "Suis-je concerné si je suis auto-entrepreneur en franchise de TVA ?",
    a: "Oui. La franchise de TVA n'exonère pas de la facturation électronique. Vous devrez recevoir des factures électroniques dès le 1er septembre 2026 et émettre les vôtres via une PA dès le 1er septembre 2027.",
  },
  {
    q: "Que faire dès maintenant pour anticiper ?",
    a: "Trois actions concrètes : 1) choisir une Plateforme Agréée (gratuite ou payante) ; 2) collecter le SIREN de tous vos clients B2B et leurs adresses de livraison ; 3) tester l'émission d'une Factur-X dès maintenant pour ne pas découvrir les bugs en septembre 2026.",
  },
  {
    q: "Que se passe-t-il en cas de retard de mise en conformité ?",
    a: "Une amende de 50€ par facture non conforme s'applique, plafonnée à 15 000€ par an et par entreprise. Au-delà de la sanction financière, votre client peut refuser la facture si elle ne lui parvient pas via PA — avec un risque de retard de paiement.",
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
          {/* HERO */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl">
                <span
                  className="inline-block bg-green text-foreground text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Calendrier officiel · Source DGFiP
                </span>
                <h1
                  className="text-[40px] lg:text-[60px] leading-[1.05]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Le calendrier officiel
                  <br />
                  <span className="relative inline-block">
                    <span className="relative z-10">de la facturation électronique.</span>
                    <span
                      aria-hidden
                      className="absolute left-0 right-0 bottom-1 h-3 bg-green -z-0"
                      style={{ borderRadius: 4 }}
                    />
                  </span>
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-foreground">
                  Deux dates clés. Quatre profils d'entreprise. Une vue d'ensemble pour savoir qui
                  doit faire quoi, et quand. Mis à jour avec la dernière version de la réforme.
                </p>
              </div>
            </div>
          </section>

          {/* TIMELINE */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Timeline
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Deux dates pour tout retenir.
                </h2>
              </div>

              <div className="relative">
                {/* Vertical line */}
                <div
                  aria-hidden
                  className="hidden md:block absolute left-1/2 top-12 bottom-12 w-0.5 bg-green"
                />
                <div className="space-y-10 md:space-y-16">
                  {/* Step 1 */}
                  <div className="md:grid md:grid-cols-2 md:gap-12 md:items-center">
                    <div className="md:text-right md:pr-12">
                      <span
                        className="inline-block bg-foreground text-white px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold mb-3"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Étape 1
                      </span>
                      <h3
                        className="text-3xl lg:text-4xl"
                        style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                      >
                        1er septembre 2026
                      </h3>
                      <p className="mt-3 text-muted-foreground">
                        L'entrée en vigueur générale de la réforme.
                      </p>
                    </div>
                    <div className="relative md:pl-12 mt-5 md:mt-0">
                      <div
                        aria-hidden
                        className="hidden md:block absolute -left-2.5 top-3 h-5 w-5 rounded-full bg-green border-4 border-white"
                      />
                      <div className="rounded-2xl bg-mint/40 border border-border p-6">
                        <div className="flex items-start gap-3 mb-3">
                          <Inbox size={18} className="text-green-deep mt-0.5" />
                          <div>
                            <p
                              className="font-bold"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              Réception obligatoire
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Pour <strong>toutes les entreprises</strong>, sans exception.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <PenLine size={18} className="text-green-deep mt-0.5" />
                          <div>
                            <p
                              className="font-bold"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              Émission obligatoire
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Pour les <strong>Grandes Entreprises et ETI</strong> uniquement.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="md:grid md:grid-cols-2 md:gap-12 md:items-center">
                    <div className="relative md:pr-12 md:order-1 mt-5 md:mt-0 order-2">
                      <div
                        aria-hidden
                        className="hidden md:block absolute -right-2.5 top-3 h-5 w-5 rounded-full bg-green border-4 border-white"
                      />
                      <div className="rounded-2xl bg-mint/40 border border-border p-6">
                        <div className="flex items-start gap-3 mb-3">
                          <PenLine size={18} className="text-green-deep mt-0.5" />
                          <div>
                            <p
                              className="font-bold"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              Émission obligatoire
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Pour les <strong>TPE, PME et auto-entrepreneurs</strong>.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Calendar size={18} className="text-green-deep mt-0.5" />
                          <div>
                            <p
                              className="font-bold"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              E-reporting généralisé
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Transactions B2C et internationales déclarées via PA.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="md:order-2 md:pl-12">
                      <span
                        className="inline-block bg-foreground text-white px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold mb-3"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Étape 2
                      </span>
                      <h3
                        className="text-3xl lg:text-4xl"
                        style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                      >
                        1er septembre 2027
                      </h3>
                      <p className="mt-3 text-muted-foreground">
                        Le passage complet pour les indépendants français.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TABLE */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Vue détaillée
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Quelle obligation, quand, pour qui.
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-white border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th
                        className="text-left p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Taille d'entreprise
                      </th>
                      <th
                        className="p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Réception
                      </th>
                      <th
                        className="p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Émission
                      </th>
                      <th
                        className="p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        E-reporting
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        size: "Grandes Entreprises (GE)",
                        rec: "1er sept. 2026",
                        em: "1er sept. 2026",
                        er: "1er sept. 2026",
                      },
                      {
                        size: "ETI",
                        rec: "1er sept. 2026",
                        em: "1er sept. 2026",
                        er: "1er sept. 2026",
                      },
                      {
                        size: "PME",
                        rec: "1er sept. 2026",
                        em: "1er sept. 2027",
                        er: "1er sept. 2027",
                      },
                      {
                        size: "TPE",
                        rec: "1er sept. 2026",
                        em: "1er sept. 2027",
                        er: "1er sept. 2027",
                      },
                      {
                        size: "Auto-entrepreneurs",
                        rec: "1er sept. 2026",
                        em: "1er sept. 2027",
                        er: "1er sept. 2027",
                      },
                    ].map((row, i) => (
                      <tr key={row.size} className={i % 2 === 1 ? "bg-beige/40" : ""}>
                        <td
                          className="p-4 font-semibold"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          {row.size}
                        </td>
                        <td className="p-4 text-center text-green-deep font-semibold">{row.rec}</td>
                        <td className="p-4 text-center text-green-deep font-semibold">{row.em}</td>
                        <td className="p-4 text-center text-green-deep font-semibold">{row.er}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Source : Direction générale des Finances publiques (impots.gouv.fr).
              </p>
            </div>
          </section>

          {/* BEFORE 2026 */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Et avant 2026 ?
                  </p>
                  <h2
                    className="text-3xl lg:text-[40px] leading-[1.1]"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    Rappel des reports 2024-2025.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed">
                    La réforme a connu plusieurs reports avant d'être stabilisée. Pour mémoire :
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      d: "Initial — loi de finances 2020",
                      l: "Entrée en vigueur prévue au 1er juillet 2024 pour toutes les entreprises.",
                      bad: true,
                    },
                    {
                      d: "Été 2023 — premier report",
                      l: "Décalage à 2026 pour les GE/ETI, 2027 pour les TPE/PME.",
                      bad: true,
                    },
                    {
                      d: "Octobre 2024 — recentrage du PPF",
                      l: "Le portail public abandonne l'émission gratuite, recentré en annuaire et concentrateur.",
                      bad: true,
                    },
                    {
                      d: "Calendrier officiel actuel",
                      l: "Réception 1er sept. 2026 (tous), émission 1er sept. 2026 (GE/ETI) et 1er sept. 2027 (TPE/PME/AE).",
                      bad: false,
                    },
                  ].map((step) => (
                    <div
                      key={step.d}
                      className={`rounded-2xl p-5 border ${
                        step.bad ? "bg-beige border-border" : "bg-mint/40 border-border"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                          {step.bad ? (
                            <AlertTriangle size={12} className="text-muted-foreground" />
                          ) : (
                            <Check size={12} className="text-green-deep" strokeWidth={3} />
                          )}
                        </span>
                        <div>
                          <p
                            className="text-sm font-bold"
                            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                          >
                            {step.d}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">{step.l}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CHECKLIST */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Action plan
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Que faire dès maintenant.
                </h2>
                <p className="mt-4 text-muted-foreground">
                  4 actions à mener pour ne pas découvrir les sujets en panique le 1er septembre 2026.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {checklistItems.map((it) => (
                  <div key={it.n} className="rounded-2xl bg-white border border-border p-7 flex flex-col">
                    <span
                      className="text-3xl text-green-deep"
                      style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                    >
                      {it.n}
                    </span>
                    <h3
                      className="mt-3 text-lg font-semibold"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {it.t}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                      {it.d}
                    </p>
                    <a
                      href={it.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-deep underline self-start"
                    >
                      {it.cta}
                      <ArrowRight size={14} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SUPERINDEP */}
          <SuperIndepCallout />

          {/* INTERNAL LINKS */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-12">
              <p
                className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Pour aller plus loin
              </p>
              <div className="flex flex-wrap gap-3">
                {internalLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-beige px-4 py-2 text-sm font-semibold hover:bg-mint transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    {l.label}
                    <ChevronRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Questions fréquentes
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Le calendrier en pratique.
                </h2>
              </div>
              <div className="space-y-4 max-w-4xl">
                {faqQuestions.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-2xl bg-white border border-border p-6"
                  >
                    <summary
                      className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {item.q}
                      <ChevronRight
                        size={18}
                        className="shrink-0 transition-transform group-open:rotate-90"
                      />
                    </summary>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-foreground text-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20 text-center">
              <h2
                className="text-3xl lg:text-[40px] leading-[1.1]"
                style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
              >
                Anticipez 2026, gratuitement.
              </h2>
              <p className="mt-4 text-white/75 max-w-2xl mx-auto">
                Démarrez aujourd'hui : 10 minutes pour être prêt, des années avant la deadline.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://app.superindep.fr/signup"
                  className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-green-hover transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Créer mon compte gratuit
                </a>
                <a
                  href="/logiciel-facturation-electronique-gratuit"
                  className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Voir le logiciel
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
