"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Calendar,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Building2,
} from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";

const formats = [
  {
    name: "Factur-X",
    desc: "Format hybride PDF/A-3 + XML. Standard franco-allemand. Lisible humain + machine.",
    use: "Recommandé en B2B classique",
  },
  {
    name: "UBL",
    desc: "Universal Business Language. Format XML pur, utilisé en B2B avancé et marchés publics européens.",
    use: "ERP, plateformes B2B",
  },
  {
    name: "CII",
    desc: "Cross Industry Invoice. Format XML UN/CEFACT, base technique de Factur-X.",
    use: "EDI inter-entreprises",
  },
];

const playerCards = [
  {
    icon: ShieldCheck,
    title: "PA — Plateforme Agréée",
    desc: "Anciennement PDP. Immatriculée DGFiP. Émet, reçoit, transmet vos factures à l'administration.",
  },
  {
    icon: Building2,
    title: "OD — Opérateur de Dématérialisation",
    desc: "Logiciel tiers, doit obligatoirement transiter par une PA pour transmettre.",
  },
  {
    icon: FileCheck,
    title: "PPF — Portail Public",
    desc: "Annuaire et concentrateur DGFiP. N'émet plus de factures depuis octobre 2024.",
  },
];

const internalLinks = [
  { href: "/logiciel-facturation-electronique-gratuit", label: "Logiciel gratuit" },
  { href: "/factur-x-gratuit", label: "Tout sur Factur-X" },
  { href: "/pdp-gratuit", label: "Choisir sa PA gratuite" },
  { href: "/calendrier-facturation-electronique", label: "Calendrier 2026-2027" },
  { href: "/auto-entrepreneur", label: "Pour auto-entrepreneurs" },
  { href: "/freelance", label: "Pour freelances" },
  { href: "/tpe-pme", label: "Pour TPE & PME" },
  { href: "/blog/calendrier-facturation-electronique-2026-2027", label: "Article : calendrier" },
  { href: "/blog/comparatif-logiciels-facturation-electronique-gratuits", label: "Comparatif" },
  { href: "/blog/auto-entrepreneur-franchise-tva-facturation-electronique", label: "Franchise TVA" },
];

const faqQuestions = [
  {
    q: "Quelle différence entre une facture électronique et un PDF envoyé par email ?",
    a: "Un PDF envoyé par email n'est pas une facture électronique au sens légal. La facture électronique est un fichier structuré (XML ou Factur-X hybride) transmis via une Plateforme Agréée à la DGFiP, qui en garantit l'intégrité, l'authenticité et la lisibilité. À partir de 2026-2027, les PDF par email ne suffiront plus pour les transactions B2B en France.",
  },
  {
    q: "Qui est concerné par la réforme ?",
    a: "Toutes les entreprises assujetties à la TVA en France, sans exception. Cela inclut les auto-entrepreneurs en franchise de TVA, les artistes-auteurs, les professions libérales, les TPE/PME, les ETI et les grandes entreprises. Seules les transactions B2C et internationales basculent en e-reporting au lieu d'e-invoicing.",
  },
  {
    q: "Quelles sont les dates clés ?",
    a: "Deux dates : le 1er septembre 2026, toutes les entreprises devront pouvoir recevoir des factures électroniques, et les grandes entreprises et ETI devront émettre. Le 1er septembre 2027, l'émission devient obligatoire pour toutes les TPE, PME et auto-entrepreneurs.",
  },
  {
    q: "E-invoicing et e-reporting, c'est pareil ?",
    a: "Non. L'e-invoicing concerne les factures B2B entre entreprises françaises : la facture transite par une PA. L'e-reporting concerne les transactions B2C et internationales : seules les données de la transaction sont déclarées à la DGFiP, sans transmettre la facture elle-même.",
  },
  {
    q: "Quel est le coût pour une entreprise ?",
    a: "Cela dépend du logiciel choisi. Le PPF (gratuit) ne propose plus l'émission depuis octobre 2024 : il faut une PA. Les solutions payantes coûtent 15 à 50€/mois. Notre logiciel utilise une PA agréée et reste 100% gratuit, financé par la suite Superindep en upsell.",
  },
  {
    q: "Quelles sanctions en cas de non-conformité ?",
    a: "L'émission de factures hors PA pour des clients B2B français entraîne une amende de 50€ par facture non conforme, plafonnée à 15 000€ par an et par entreprise. À cela s'ajoute le fait que la facture peut être considérée comme inopposable : risque de retard de paiement et de litige avec le client.",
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
          {/* HERO + TLDR */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl">
                <span
                  className="inline-block bg-green text-foreground text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Guide complet 2026
                </span>
                <h1
                  className="text-[40px] lg:text-[60px] leading-[1.05]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Qu'est-ce que la
                  <br />
                  <span className="relative inline-block">
                    <span className="relative z-10">facturation électronique ?</span>
                    <span
                      aria-hidden
                      className="absolute left-0 right-0 bottom-1 h-3 bg-green -z-0"
                      style={{ borderRadius: 4 }}
                    />
                  </span>
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-foreground">
                  Tout comprendre en 5 minutes : la définition, les formats officiels, le rôle des
                  PA, le calendrier de la réforme française et qui est concerné.
                </p>
              </div>

              {/* TLDR */}
              <div className="mt-10 rounded-3xl bg-foreground text-white p-8 lg:p-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-white/65 mb-4"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  TL;DR — en 30 secondes
                </p>
                <div className="grid md:grid-cols-2 gap-x-10 gap-y-3">
                  {[
                    "Une facture électronique est un fichier structuré (XML ou Factur-X) transmis via une Plateforme Agréée DGFiP.",
                    "Le PDF envoyé par email n'est plus suffisant pour le B2B français à partir de 2026-2027.",
                    "Toutes les entreprises assujetties TVA sont concernées — y compris les auto-entrepreneurs en franchise.",
                    "Trois formats officiels : Factur-X (le plus courant), UBL et CII, conformes à la norme EN 16931.",
                    "Réception obligatoire au 1er sept 2026, émission obligatoire au 1er sept 2027 pour TPE/PME.",
                    "Sanctions : 50€ par facture non conforme, plafond 15 000€/an.",
                  ].map((line) => (
                    <p key={line} className="text-sm flex items-start gap-2.5">
                      <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green">
                        <Check size={10} className="text-foreground" strokeWidth={3} />
                      </span>
                      <span className="text-white/90">{line}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* DEFINITION */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Définition légale
                  </p>
                  <h2
                    className="text-3xl lg:text-[40px] leading-[1.1]"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    Une facture électronique, ce n'est pas un PDF par email.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed">
                    Au sens du Code général des impôts, une facture électronique est une facture{" "}
                    <strong>émise, transmise et reçue sous forme dématérialisée structurée</strong>{" "}
                    qui comporte obligatoirement un socle minimum de données{" "}
                    <strong>sous forme XML</strong> permettant son traitement automatique.
                  </p>
                  <p className="mt-4 text-base leading-relaxed">
                    Le PDF envoyé par email — même s'il est numérique — ne respecte pas cette
                    structure machine et ne sera plus considéré comme une facture électronique
                    valide en B2B France à partir de la réforme.
                  </p>
                </div>
                <div className="rounded-2xl bg-beige p-7">
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Comparaison
                  </p>
                  <div className="space-y-4">
                    <div className="rounded-xl bg-white border border-border p-4">
                      <p
                        className="text-sm font-bold mb-2 flex items-center gap-2"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        <AlertTriangle size={14} className="text-muted-foreground" />
                        PDF par email
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Pas structuré, pas transmis via PA, pas tracé par la DGFiP.
                        <strong className="text-foreground"> Non conforme dès 2026.</strong>
                      </p>
                    </div>
                    <div className="rounded-xl bg-mint/40 border border-border p-4">
                      <p
                        className="text-sm font-bold mb-2 flex items-center gap-2"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        <Check size={14} className="text-green-deep" strokeWidth={3} />
                        Facture électronique
                      </p>
                      <p className="text-xs text-muted-foreground">
                        XML structuré (Factur-X / UBL / CII), transmis via PA agréée DGFiP, archivé
                        10 ans.
                        <strong className="text-foreground"> Conforme.</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CONTEXT */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Le contexte
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Pourquoi la France impose ça.
                </h2>
                <p className="mt-5 text-base leading-relaxed">
                  La réforme de la facturation électronique poursuit trois objectifs principaux,
                  inscrits dans la loi de finances 2020 et confirmés (avec reports) jusqu'en 2024 :
                </p>
              </div>
              <div className="mt-10 grid md:grid-cols-3 gap-5">
                {[
                  {
                    n: "01",
                    t: "Lutter contre la fraude TVA",
                    d: "Le manque à gagner pour l'État est estimé à 15 Md€/an. La transmission via PA permet à la DGFiP de croiser les données TVA en temps quasi-réel.",
                  },
                  {
                    n: "02",
                    t: "Simplifier la vie des entreprises",
                    d: "Pré-remplissage des déclarations TVA, paiement plus rapide, élimination des relances manuelles. Gain estimé : 4,5 Md€/an au global.",
                  },
                  {
                    n: "03",
                    t: "S'aligner sur l'Europe",
                    d: "La directive ViDA (VAT in the Digital Age) prévoit l'e-invoicing intracommunautaire à horizon 2030. La France anticipe.",
                  },
                ].map((x) => (
                  <div key={x.n} className="rounded-2xl bg-white border border-border p-7">
                    <span
                      className="text-3xl text-green-deep"
                      style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                    >
                      {x.n}
                    </span>
                    <h3
                      className="mt-3 text-lg font-semibold"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {x.t}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* E-INVOICING vs E-REPORTING */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Deux mécanismes
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  E-invoicing vs e-reporting.
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-beige border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th
                        className="text-left p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Critère
                      </th>
                      <th
                        className="text-left p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        E-invoicing
                      </th>
                      <th
                        className="text-left p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        E-reporting
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        k: "Concerne",
                        i: "B2B entre entreprises françaises",
                        r: "B2C, transactions internationales, encaissements",
                      },
                      {
                        k: "Objet",
                        i: "La facture entière transite par PA",
                        r: "Seules les données de la transaction sont déclarées",
                      },
                      {
                        k: "Format",
                        i: "Factur-X, UBL ou CII (norme EN 16931)",
                        r: "Données structurées XML/JSON via PA",
                      },
                      {
                        k: "Fréquence",
                        i: "À chaque facture émise",
                        r: "Périodique (généralement mensuelle)",
                      },
                      {
                        k: "Transmission",
                        i: "Émetteur → PA → PA destinataire → client",
                        r: "Émetteur → PA → DGFiP",
                      },
                    ].map((row, i) => (
                      <tr key={row.k} className={i % 2 === 1 ? "bg-white" : ""}>
                        <td
                          className="p-4 font-semibold"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          {row.k}
                        </td>
                        <td className="p-4">{row.i}</td>
                        <td className="p-4">{row.r}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* FORMATS */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Formats officiels
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Les 3 formats autorisés.
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Tous trois respectent la norme européenne EN 16931. Notre logiciel utilise{" "}
                  <strong>Factur-X</strong> par défaut.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {formats.map((f) => (
                  <div key={f.name} className="rounded-2xl bg-white border border-border p-7">
                    <h3
                      className="text-2xl"
                      style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                    >
                      {f.name}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                    <p
                      className="mt-4 text-xs uppercase tracking-wider text-green-deep font-bold"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {f.use}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PA / OD / PPF */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Les acteurs
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Le rôle des PA, OD et PPF.
                </h2>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {playerCards.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="rounded-2xl bg-beige p-7">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green mb-4">
                        <Icon size={20} className="text-foreground" />
                      </div>
                      <h3
                        className="text-base font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {p.title}
                      </h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 rounded-2xl bg-mint/40 border border-border p-5 text-sm">
                <strong>À retenir :</strong> au 16 septembre 2024, 61 PA étaient immatriculées par la DGFiP.
                Le PPF, recentré en annuaire/concentrateur depuis octobre 2024, ne propose plus
                l'émission gratuite — il faut désormais passer par une PA.{" "}
                <a href="/pdp-gratuit" className="font-semibold text-green-deep underline">
                  Voir comment choisir sa PA →
                </a>
              </div>
            </div>
          </section>

          {/* CALENDAR */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Calendrier
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Deux dates clés.
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-white border border-border p-7">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar size={18} className="text-green-deep" />
                    <span
                      className="text-xs uppercase tracking-wider font-bold text-green-deep"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      Étape 1
                    </span>
                  </div>
                  <p
                    className="text-3xl"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    1er septembre 2026
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex gap-2">
                      <Check size={16} className="text-green-deep mt-0.5 shrink-0" strokeWidth={3} />
                      <span>
                        <strong>Réception obligatoire</strong> pour toutes les entreprises (y
                        compris auto-entrepreneurs)
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <Check size={16} className="text-green-deep mt-0.5 shrink-0" strokeWidth={3} />
                      <span>
                        <strong>Émission obligatoire</strong> pour les Grandes Entreprises et ETI
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-white border border-border p-7">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar size={18} className="text-green-deep" />
                    <span
                      className="text-xs uppercase tracking-wider font-bold text-green-deep"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      Étape 2
                    </span>
                  </div>
                  <p
                    className="text-3xl"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    1er septembre 2027
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex gap-2">
                      <Check size={16} className="text-green-deep mt-0.5 shrink-0" strokeWidth={3} />
                      <span>
                        <strong>Émission obligatoire</strong> pour les TPE, PME et auto-entrepreneurs
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <Check size={16} className="text-green-deep mt-0.5 shrink-0" strokeWidth={3} />
                      <span>
                        <strong>E-reporting généralisé</strong> pour les transactions B2C et internationales
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 text-sm">
                <a
                  href="/calendrier-facturation-electronique"
                  className="inline-flex items-center gap-2 font-semibold text-green-deep underline"
                >
                  Voir le calendrier détaillé
                  <ArrowRight size={14} />
                </a>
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
                  Tout ce qui revient le plus souvent.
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
                Vous comprenez. Maintenant, mettez-vous en conformité gratuitement.
              </h2>
              <p className="mt-4 text-white/75 max-w-2xl mx-auto">
                Logiciel gratuit conforme PA, Factur-X, mentions auto. Sans abonnement.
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
