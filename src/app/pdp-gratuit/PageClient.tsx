"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  AlertTriangle,
  ChevronRight,
  Building2,
  RefreshCw,
  FileCheck,
  Inbox,
} from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";

const roles = [
  {
    icon: ShieldCheck,
    title: "PA — Plateforme Agréée",
    badge: "Immatriculée DGFiP",
    desc: "Anciennement PDP. Émet et reçoit les factures pour le compte des entreprises, transmet à la DGFiP, gère le e-reporting.",
    role: "Le seul acteur autorisé à transmettre vos e-factures à l'administration.",
  },
  {
    icon: RefreshCw,
    title: "OD — Opérateur de Dématérialisation",
    badge: "Pas d'immatriculation directe",
    desc: "Outil tiers (logiciel de facturation, ERP) qui produit des factures et les confie à une PA pour transmission.",
    role: "Doit obligatoirement transiter par une PA pour atteindre la DGFiP.",
  },
  {
    icon: Building2,
    title: "PPF — Portail Public",
    badge: "Annuaire / concentrateur",
    desc: "Le portail de l'État. Depuis octobre 2024, il n'émet plus de factures : il agit comme annuaire des destinataires et concentrateur.",
    role: "Plus possible d'y créer ses factures gratuitement depuis fin 2024.",
  },
];

const criteria = [
  {
    icon: ShieldCheck,
    title: "Immatriculation DGFiP",
    desc: "Vérifiez le numéro d'immatriculation officielle. La PA doit figurer sur la liste publique de la DGFiP (61 immatriculées au 16 sept 2024).",
  },
  {
    icon: FileCheck,
    title: "Formats supportés",
    desc: "Factur-X, UBL et CII : les trois formats EN 16931. Une bonne PA doit pouvoir tous les traiter, en émission et réception.",
  },
  {
    icon: Inbox,
    title: "Connexion à l'annuaire",
    desc: "Capacité à interroger l'annuaire central pour identifier le bon destinataire et router automatiquement la facture.",
  },
  {
    icon: RefreshCw,
    title: "Archivage 10 ans",
    desc: "L'archivage probant légal sur 10 ans doit être inclus, pas en option payante. Hébergement France/UE recommandé.",
  },
  {
    icon: AlertTriangle,
    title: "Transparence du modèle",
    desc: "Méfiez-vous des freemium piégés. Une PA sérieuse explique clairement ce qui est gratuit et ce qui ne l'est pas.",
  },
];

const internalLinks = [
  { href: "/logiciel-facturation-electronique-gratuit", label: "Logiciel gratuit" },
  { href: "/factur-x-gratuit", label: "Tout sur Factur-X" },
  { href: "/qu-est-ce-que-la-facturation-electronique", label: "Définition complète" },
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
    q: "Pourquoi parle-t-on désormais de PA et plus de PDP ?",
    a: "Le terme officiel a changé en 2024 : les anciennes Plateformes de Dématérialisation Partenaires (PDP) sont désormais appelées Plateformes Agréées (PA). C'est purement une évolution de nomenclature à la suite des reports de la réforme et de la refonte du dispositif PPF — le rôle (transmission des e-factures et e-reporting via la DGFiP) reste identique.",
  },
  {
    q: "Quelle différence entre une PA et un Opérateur de Dématérialisation (OD) ?",
    a: "Une PA est immatriculée directement par la DGFiP et a le droit de transmettre les factures à l'administration. Un OD ne dispose pas de cette immatriculation : il doit transiter par une PA pour faire le travail de transmission. Pour l'utilisateur final, choisir directement une PA garantit la conformité sans intermédiaire.",
  },
  {
    q: "Existe-t-il une liste officielle des PA ?",
    a: "Oui. La DGFiP tient à jour la liste des PA immatriculées. Au 16 septembre 2024, 61 plateformes étaient immatriculées. Cette liste est consultable sur le site impots.gouv.fr et est régulièrement mise à jour.",
  },
  {
    q: "Le PPF gratuit n'émet vraiment plus de factures ?",
    a: "Exact. Depuis octobre 2024, le Portail Public de Facturation a été recentré sur ses missions d'annuaire et de concentrateur. Il ne fournit plus de service gratuit d'émission/réception de factures à destination des entreprises : il faut désormais passer par une PA, gratuite ou payante.",
  },
  {
    q: "Comment notre logiciel peut-il être gratuit s'il faut une PA ?",
    a: "Notre logiciel est édité par Superindep, qui finance la PA via sa suite premium à 19€ HT/mois. La couche de facturation conforme PA reste 100% gratuite pour tous les utilisateurs, sans freemium piégé. C'est notre porte d'entrée vers la suite Superindep — mais rien ne vous oblige à y souscrire.",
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
                  Nouveau nom : PA, ex-PDP
                </span>
                <h1
                  className="text-[40px] lg:text-[60px] leading-[1.05]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Plateforme Agréée gratuite :
                  <br />
                  <span className="relative inline-block">
                    <span className="relative z-10">comment choisir en 2026.</span>
                    <span
                      aria-hidden
                      className="absolute left-0 right-0 bottom-1 h-3 bg-green -z-0"
                      style={{ borderRadius: 4 }}
                    />
                  </span>
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-foreground">
                  Depuis 2024, les <strong>PDP</strong> s'appellent officiellement{" "}
                  <strong>Plateformes Agréées (PA)</strong>. Au <strong>16 septembre 2024</strong>,
                  61 plateformes sont immatriculées par la DGFiP. Voici comment en choisir une
                  gratuite, sans piège.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <a
                    href="https://app.superindep.fr/signup"
                    className="rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-white hover:bg-foreground/85 transition-colors text-center"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Utiliser notre PA gratuite
                  </a>
                  <a
                    href="#criteres"
                    className="rounded-full border border-foreground px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors text-center inline-flex items-center justify-center gap-2"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Voir les 5 critères
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* WHO DOES WHAT */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Qui fait quoi
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  PA, OD ou PPF : à chacun son rôle.
                </h2>
              </div>
              <div className="grid lg:grid-cols-3 gap-5">
                {roles.map((r) => {
                  const Icon = r.icon;
                  return (
                    <div key={r.title} className="rounded-2xl bg-beige p-7 flex flex-col">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green mb-4">
                        <Icon size={20} className="text-foreground" />
                      </div>
                      <span
                        className="text-[10px] uppercase tracking-wider text-green-deep font-bold mb-2"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {r.badge}
                      </span>
                      <h3
                        className="text-lg font-semibold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        {r.title}
                      </h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                      <p className="mt-4 text-sm font-semibold text-foreground border-t border-border pt-4">
                        {r.role}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* PPF RECENTRAGE */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 bg-foreground text-white px-3 py-1.5 rounded-full text-xs font-semibold mb-5">
                    <AlertTriangle size={14} />
                    Important — octobre 2024
                  </div>
                  <h2
                    className="text-3xl lg:text-[40px] leading-[1.1]"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    Pourquoi le PPF gratuit n'émet plus de factures.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed">
                    À l'origine, le <strong>Portail Public de Facturation (PPF)</strong> devait
                    proposer un service gratuit d'émission et de réception de factures pour toutes
                    les entreprises françaises. Ce volet a été <strong>abandonné en octobre 2024</strong>{" "}
                    après les reports successifs de la réforme.
                  </p>
                  <p className="mt-4 text-base leading-relaxed">
                    Le PPF a été recentré sur deux missions techniques : <strong>annuaire</strong>{" "}
                    des destinataires et <strong>concentrateur</strong> à destination de la DGFiP.
                    Pour émettre une facture conforme, il faut désormais{" "}
                    <strong>obligatoirement passer par une PA</strong> — payante ou gratuite.
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    C'est précisément le vide que ce site comble : une couche logicielle gratuite
                    branchée sur une PA, financée par la suite premium Superindep.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-border p-8">
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Avant / après le recentrage
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 rounded-xl bg-beige p-4">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-foreground/10">
                        <AlertTriangle size={12} className="text-muted-foreground" />
                      </span>
                      <div>
                        <p
                          className="text-sm font-bold line-through opacity-60"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          PPF : émission gratuite pour tous
                        </p>
                        <p className="text-xs text-muted-foreground">Abandonné en oct. 2024</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-xl bg-mint/40 p-4">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-deep">
                        <Check size={12} className="text-white" strokeWidth={3} />
                      </span>
                      <div>
                        <p
                          className="text-sm font-bold"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          PA obligatoire (gratuite ou payante)
                        </p>
                        <p className="text-xs text-muted-foreground">
                          61 PA immatriculées au 16 sept. 2024
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CRITERIA */}
          <section id="criteres" className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  5 critères de choix
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Comment choisir une PA fiable et gratuite.
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {criteria.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.title} className="rounded-2xl bg-beige p-7 flex gap-5">
                      <div className="shrink-0">
                        <span
                          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground text-white"
                          style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Icon size={16} className="text-green-deep" />
                          <h3
                            className="text-base font-semibold"
                            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                          >
                            {c.title}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* OUR SOLUTION */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Notre solution
                  </p>
                  <h2
                    className="text-3xl lg:text-[40px] leading-[1.1]"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    Pourquoi notre PA gratuite est viable.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed">
                    <strong>Superindep</strong> est une <strong>Plateforme Agréée</strong>{" "}
                    immatriculée DGFiP. La couche facturation électronique est <strong>gratuite à vie</strong> :
                    pas de freemium piégé, pas de carte bancaire demandée, pas de pub.
                  </p>
                  <p className="mt-4 text-base leading-relaxed">
                    L&apos;émission, la réception, l&apos;archivage 10 ans et les mentions
                    obligatoires sont inclus. C&apos;est notre engagement : la conformité 2026
                    ne doit rien coûter aux indépendants.
                  </p>
                  <a
                    href="https://app.superindep.fr/signup"
                    className="mt-7 inline-flex rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-white hover:bg-foreground/85 transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Créer un compte gratuit
                  </a>
                </div>
                <div className="rounded-2xl bg-white border border-border p-8">
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Notre check-list de conformité
                  </p>
                  <ul className="space-y-3">
                    {[
                      "PA immatriculée DGFiP",
                      "Factur-X, UBL, CII supportés",
                      "Mentions obligatoires automatiques",
                      "Archivage 10 ans inclus",
                      "Hébergement France · RGPD",
                      "Support FR humain",
                      "0€ pour toujours, sans freemium piégé",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-green">
                          <Check size={12} className="text-foreground" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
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
                  PA, PDP, PPF : on démêle tout.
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

          {/* FINAL CTA */}
          <section className="bg-foreground text-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20 text-center">
              <h2
                className="text-3xl lg:text-[40px] leading-[1.1]"
                style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
              >
                Branchez-vous à une PA agréée, gratuitement.
              </h2>
              <p className="mt-4 text-white/75 max-w-2xl mx-auto">
                Émission, réception, Factur-X, archivage 10 ans : tout inclus. 0€, sans engagement.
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
