"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  FileCheck,
  ShieldCheck,
  Inbox,
  PenLine,
  Zap,
  RefreshCw,
  Calendar,
  AlertTriangle,
  User,
  Briefcase,
  Building2,
  ChevronRight,
  FileText,
} from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";

const features = [
  {
    icon: PenLine,
    title: "Émission illimitée",
    description:
      "Créez vos factures Factur-X en moins d'une minute. Aucun quota, aucune limite, aucun freemium.",
  },
  {
    icon: Inbox,
    title: "Réception centralisée",
    description:
      "Recevez automatiquement les factures de vos fournisseurs via la PA. Tout dans une boîte, classé.",
  },
  {
    icon: ShieldCheck,
    title: "Mentions obligatoires auto",
    description:
      "SIREN client, adresse de livraison, nature opération, option TVA débits : tout est rempli pour vous.",
  },
  {
    icon: FileCheck,
    title: "Formats officiels",
    description:
      "Factur-X (PDF/A-3 + XML), UBL, CII. Conformes à la norme européenne EN 16931.",
  },
  {
    icon: RefreshCw,
    title: "Archivage 10 ans",
    description:
      "Stockage légal sécurisé en France pour toute la durée légale, sans surcoût.",
  },
  {
    icon: Zap,
    title: "E-reporting automatique",
    description:
      "Les transactions B2C et internationales sont déclarées à la DGFiP automatiquement.",
  },
];

const compareRows = [
  { label: "Émission via PA agréée DGFiP", us: true, ppf: false, paid: true },
  { label: "Format Factur-X par défaut", us: true, ppf: "partiel", paid: "varie" },
  { label: "Réception illimitée", us: true, ppf: true, paid: true },
  { label: "Mentions obligatoires automatiques", us: true, ppf: false, paid: "varie" },
  { label: "Archivage 10 ans inclus", us: true, ppf: true, paid: "souvent payant" },
  { label: "E-reporting B2C / international", us: true, ppf: true, paid: true },
  { label: "Sans abonnement, sans carte", us: true, ppf: true, paid: false },
  { label: "Hébergement France", us: true, ppf: true, paid: "varie" },
  { label: "Support FR humain", us: true, ppf: false, paid: "varie" },
];

const testimonials = [
  {
    name: "Léa Marchand",
    job: "Graphiste freelance",
    city: "Nantes",
    icon: User,
    quote:
      "Je facturais en PDF depuis 6 ans. La bascule en Factur-X a pris 10 minutes, mes mentions obligatoires sont auto-remplies, je n'ai plus aucun stress côté conformité 2026.",
  },
  {
    name: "Karim Benoît",
    job: "Développeur indépendant",
    city: "Lyon",
    icon: Briefcase,
    quote:
      "Ce qui m'a convaincu : 0€ vraiment, et une vraie PA derrière. J'ai testé 4 outils, c'est le seul qui ne m'a pas demandé ma carte bancaire pour générer une Factur-X.",
  },
  {
    name: "Sophie Renaud",
    job: "Artisan menuisière (TPE)",
    city: "Bordeaux",
    icon: Building2,
    quote:
      "Mon expert-comptable m'a dit qu'il fallait absolument passer par une plateforme agréée. Celle-ci coche toutes les cases, et je peux brancher Superindep le jour où je veux automatiser ma TVA.",
  },
];

const steps = [
  {
    num: "01",
    title: "Créez votre compte",
    text: "30 secondes, sans carte bancaire. SIREN, e-mail, mot de passe. C'est tout.",
  },
  {
    num: "02",
    title: "Personnalisez vos modèles",
    text: "Logo, mentions, RIB, taux de TVA. Importez votre numérotation existante en 1 clic.",
  },
  {
    num: "03",
    title: "Émettez votre 1ère Factur-X",
    text: "Saisissez le client par SIREN, ajoutez les lignes, validez. La PA s'occupe du reste.",
  },
];

const internalLinks = [
  { href: "/factur-x-gratuit", label: "Tout sur Factur-X" },
  { href: "/pdp-gratuit", label: "Choisir sa PA gratuite" },
  { href: "/qu-est-ce-que-la-facturation-electronique", label: "Définition complète" },
  { href: "/calendrier-facturation-electronique", label: "Calendrier 2026-2027" },
  { href: "/auto-entrepreneur", label: "Pour auto-entrepreneurs" },
  { href: "/freelance", label: "Pour freelances" },
  { href: "/tpe-pme", label: "Pour TPE & PME" },
  { href: "/blog/calendrier-facturation-electronique-2026-2027", label: "Article : calendrier détaillé" },
  { href: "/blog/comparatif-logiciels-facturation-electronique-gratuits", label: "Comparatif des logiciels gratuits" },
  { href: "/blog/auto-entrepreneur-franchise-tva-facturation-electronique", label: "Auto-entrepreneur en franchise TVA" },
];

const faqQuestions = [
  {
    q: "Pourquoi votre logiciel de facturation électronique est-il vraiment gratuit ?",
    a: "Notre logiciel est édité par Superindep en porte d'entrée vers sa suite complète à 19€ HT/mois. La couche de facturation conforme PA est offerte sans limite, sans freemium piégé : émission, réception, Factur-X, mentions obligatoires automatiques. Les utilisateurs qui veulent aller plus loin (URSSAF, TVA, suivi de trésorerie) souscrivent à Superindep, mais rien ne les y oblige.",
  },
  {
    q: "Le logiciel est-il bien conforme à la réforme 2026-2027 ?",
    a: "Oui. Nous transitons via une Plateforme Agréée (PA) immatriculée par la DGFiP, supportons Factur-X (PDF/A-3 + XML), UBL et CII conformes à la norme EN 16931, intégrons les 4 nouvelles mentions obligatoires (SIREN client, adresse de livraison, nature opération, option TVA débits) et archivons vos factures pendant 10 ans.",
  },
  {
    q: "Suis-je concerné si je suis auto-entrepreneur en franchise de TVA ?",
    a: "Oui, totalement. La franchise de TVA n'exonère pas de la facturation électronique. Tout auto-entrepreneur assujetti à la TVA française (même en franchise) devra recevoir des factures électroniques dès le 1er septembre 2026 et émettre les siennes via une PA dès le 1er septembre 2027.",
  },
  {
    q: "Que se passe-t-il si je continue d'envoyer mes PDF par email ?",
    a: "À partir du 1er septembre 2027, l'émission de factures hors PA pour des clients B2B français sera sanctionnée : 50€ par facture non conforme, dans la limite de 15 000€ par an et par entreprise. Le PDF par email ne suffit plus, il faut transiter par une PA.",
  },
  {
    q: "Comment migrer depuis mon ancien outil de facturation ?",
    a: "Vous pouvez créer votre compte gratuitement et exporter votre historique depuis votre outil actuel (CSV ou PDF). Notre logiciel reprend votre numérotation existante pour assurer la continuité. La bascule en PA se fait en moins de 10 minutes, et vous gardez l'accès à tout votre historique.",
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
              <div className="flex flex-col lg:flex-row gap-12 lg:gap-10 items-center">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-7">
                    <span
                      className="bg-green text-foreground text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      100% gratuit
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Conforme PA · Factur-X · Mentions auto
                    </span>
                  </div>

                  <h1
                    className="text-[40px] lg:text-[60px] leading-[1.05]"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    Le logiciel de
                    <br />
                    <span className="relative inline-block">
                      <span className="relative z-10">facturation électronique</span>
                      <span
                        aria-hidden
                        className="absolute left-0 right-0 bottom-1 h-3 bg-green -z-0"
                        style={{ borderRadius: 4 }}
                      />
                    </span>
                    <br />
                    vraiment gratuit.
                  </h1>

                  <p className="mt-6 text-lg leading-relaxed max-w-[560px] text-foreground">
                    Émettez et recevez vos factures via une <strong>Plateforme Agréée</strong>{" "}
                    DGFiP, au format <strong>Factur-X</strong>. Sans abonnement, sans carte bancaire,
                    sans freemium piégé. Pensé pour les auto-entrepreneurs, freelances et TPE.
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {[
                      "PA officielle — émission + réception illimitée",
                      "Mentions obligatoires automatiques (SIREN, nature opération…)",
                      "Archivage 10 ans inclus — hébergé en France",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px]">
                        <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-deep">
                          <Check size={12} className="text-white" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-3 mt-9">
                    <a
                      href="https://app.superindep.fr/signup"
                      className="rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-white hover:bg-foreground/85 transition-colors text-center"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      Créer mon compte gratuit
                    </a>
                    <a
                      href="#fonctionnalites"
                      className="rounded-full border border-foreground px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors text-center inline-flex items-center justify-center gap-2"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      Voir les fonctionnalités
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>

                {/* Mockup */}
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="relative w-full max-w-[440px]">
                    <div
                      aria-hidden
                      className="absolute -inset-6 bg-mint/40 -z-10 rounded-[40px] rotate-3"
                    />
                    <div className="rounded-[28px] bg-white shadow-xl border border-border overflow-hidden">
                      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-beige">
                        <div className="flex gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                        </div>
                        <span
                          className="text-[10px] uppercase tracking-wider text-muted-foreground"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          facture FE-2026-0117
                        </span>
                        <span
                          className="text-[10px] font-bold text-green-deep"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          ✓ Factur-X
                        </span>
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-5">
                          <div>
                            <p
                              className="text-[10px] uppercase tracking-wider text-muted-foreground"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              Émetteur
                            </p>
                            <p
                              className="text-sm font-bold"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              Léa Marchand
                            </p>
                            <p className="text-xs text-muted-foreground">SIREN 853 411 029</p>
                          </div>
                          <div className="text-right">
                            <p
                              className="text-[10px] uppercase tracking-wider text-muted-foreground"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              Destinataire
                            </p>
                            <p
                              className="text-sm font-bold"
                              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                            >
                              Vibrant Studio
                            </p>
                            <p className="text-xs text-muted-foreground">SIREN 920 145 332</p>
                          </div>
                        </div>
                        <div className="rounded-xl bg-beige p-4 space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Direction artistique site</span>
                            <span className="font-semibold">3 200,00 €</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Charte iconographique</span>
                            <span className="font-semibold">800,00 €</span>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <span
                            className="text-xs uppercase tracking-wider text-muted-foreground"
                            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                          >
                            Total à payer
                          </span>
                          <span
                            className="text-2xl"
                            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                          >
                            4 000,00 €
                          </span>
                        </div>
                        <div className="mt-5 flex items-center gap-2 rounded-xl bg-mint p-3">
                          <FileText size={16} className="text-green-deep" />
                          <span
                            className="text-xs font-semibold"
                            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                          >
                            Transmise via PA · Conforme EN 16931
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -top-4 -right-4 rounded-2xl bg-foreground text-white px-3 py-2 text-[11px] shadow-lg rotate-3">
                      <div
                        className="font-bold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        PDF/A-3 + XML
                      </div>
                      <div className="text-white/70 text-[10px]">norme franco-allemande</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CONFORMITY BANNER */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-12 lg:py-14">
              <p
                className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Conformité officielle, vérifiée
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {[
                  "PA agréée DGFiP",
                  "Factur-X",
                  "UBL",
                  "CII",
                  "Norme EN 16931",
                  "Hébergement France",
                  "RGPD",
                  "Archivage 10 ans",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-beige px-4 py-2 text-sm font-semibold"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    <Check size={14} className="text-green-deep" strokeWidth={3} />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* WHY FREE */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Pourquoi gratuit ?
                  </p>
                  <h2
                    className="text-3xl lg:text-[40px] leading-[1.1]"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    On ne vous fera jamais sortir la carte bancaire pour rester conforme.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-foreground">
                    Notre logiciel est édité par <strong>Superindep</strong>, l'éditeur de la suite
                    administrative française des indépendants (19€ HT/mois). La couche{" "}
                    <strong>facturation électronique conforme PA</strong> est offerte à tous —
                    sans freemium piégé, sans limite de factures, sans pub.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-foreground">
                    L'idée : devenir la porte d'entrée naturelle des indépendants français vers
                    une compta moderne. Vous restez gratuit aussi longtemps que vous le souhaitez.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-border p-8">
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Notre engagement
                  </p>
                  <ul className="space-y-4">
                    {[
                      { t: "0€ pour toujours", d: "Émission, réception, Factur-X, archivage : sans abonnement." },
                      { t: "Pas de freemium piégé", d: "Aucune fonctionnalité de conformité bridée derrière un paywall." },
                      { t: "Pas de revente de données", d: "Vos factures restent vos factures. Hébergement France, RGPD." },
                      { t: "Transparence", d: "Le business model — Superindep en upsell — est explicite." },
                    ].map((item) => (
                      <li key={item.t} className="flex gap-3">
                        <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green">
                          <Check size={12} className="text-foreground" strokeWidth={3} />
                        </span>
                        <div>
                          <p
                            className="font-semibold"
                            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                          >
                            {item.t}
                          </p>
                          <p className="text-sm text-muted-foreground">{item.d}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* FEATURES */}
          <section id="fonctionnalites" className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Fonctionnalités produit
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Tout ce qu'il faut pour être conforme. Rien de plus, rien de moins.
                </h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.title} className="rounded-2xl bg-beige p-7">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green mb-4">
                        <Icon size={20} className="text-foreground" />
                      </div>
                      <h3
                        className="text-lg font-semibold mb-2"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {f.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* COMPARISON */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-10">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Comparatif honnête
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Notre logiciel vs PPF vs concurrents payants.
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Le PPF (portail public de facturation) ne génère plus de factures depuis octobre 2024 :
                  il est devenu un simple annuaire/concentrateur. Voici comment notre logiciel se compare.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-white border border-border">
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
                        className="p-4 font-semibold bg-mint/40"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Notre logiciel
                      </th>
                      <th
                        className="p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        PPF
                      </th>
                      <th
                        className="p-4 font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Concurrents payants
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {compareRows.map((row, i) => (
                      <tr key={row.label} className={i % 2 === 1 ? "bg-beige/40" : ""}>
                        <td className="p-4 font-medium">{row.label}</td>
                        <td className="p-4 text-center bg-mint/20">
                          {renderCell(row.us)}
                        </td>
                        <td className="p-4 text-center">{renderCell(row.ppf)}</td>
                        <td className="p-4 text-center">{renderCell(row.paid)}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-border">
                      <td
                        className="p-4 font-bold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        Prix
                      </td>
                      <td
                        className="p-4 text-center bg-mint/20 font-bold text-green-deep"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        0 €
                      </td>
                      <td className="p-4 text-center text-muted-foreground">
                        N'émet plus depuis 10/2024
                      </td>
                      <td className="p-4 text-center text-muted-foreground">
                        15 à 50 €/mois
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Ils sont passés en conformité
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Trois indépendants, trois bascules réussies.
                </h2>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {testimonials.map((t) => {
                  const Icon = t.icon;
                  return (
                    <div key={t.name} className="rounded-2xl bg-beige p-7 flex flex-col">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-green">
                          <Icon size={20} className="text-foreground" />
                        </div>
                        <div>
                          <p
                            className="font-bold"
                            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                          >
                            {t.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {t.job} · {t.city}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-foreground">
                        « {t.quote} »
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* HOW TO START */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Démarrer en 3 étapes
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  De l'inscription à la 1ère Factur-X en moins de 10 minutes.
                </h2>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {steps.map((s) => (
                  <div key={s.num} className="rounded-2xl bg-white border border-border p-7">
                    <span
                      className="text-3xl text-green-deep"
                      style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                    >
                      {s.num}
                    </span>
                    <h3
                      className="mt-3 text-lg font-semibold"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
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
                  Tout ce que vous voulez savoir avant de basculer.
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
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="bg-foreground text-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20 text-center">
              <h2
                className="text-3xl lg:text-[40px] leading-[1.1]"
                style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
              >
                Prêt pour la réforme 2026-2027 ?
              </h2>
              <p className="mt-4 text-white/75 max-w-2xl mx-auto">
                Créez votre compte gratuit et émettez votre 1ère Factur-X en moins de 10 minutes.
                Sans carte bancaire, sans engagement.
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
                  href="/calendrier-facturation-electronique"
                  className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Voir le calendrier officiel
                  <Calendar size={16} />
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

function renderCell(val: boolean | string) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-green">
        <Check size={14} className="text-foreground" strokeWidth={3} />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-foreground/10">
        <AlertTriangle size={14} className="text-muted-foreground" />
      </span>
    );
  }
  return (
    <span className="text-xs text-muted-foreground italic">{val}</span>
  );
}
