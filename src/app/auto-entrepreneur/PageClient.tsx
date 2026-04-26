"use client";

import { useState } from "react";
import {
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
import { autoEntrepreneurFaq } from "./faq";

const factsKeys = [
  {
    icon: Calendar,
    title: "Réception : 1er septembre 2026",
    text: "Vous devez pouvoir recevoir des factures électroniques de vos fournisseurs B2B.",
  },
  {
    icon: FileText,
    title: "Émission : 1er septembre 2027",
    text: "Vous devez émettre toutes vos factures B2B au format électronique.",
  },
  {
    icon: ShieldCheck,
    title: "Franchise de TVA = concerné",
    text: "Même sans facturer la TVA, la réforme s'applique à votre auto-entreprise.",
  },
  {
    icon: Sparkles,
    title: "Format Factur-X par défaut",
    text: "PDF lisible + XML structuré : un seul fichier, lisible humain et machine.",
  },
];

const obligations = [
  {
    step: "1",
    title: "Choisir une Plateforme Agréée (PA)",
    text: "Le PPF n'émet plus de factures depuis octobre 2024. Vous devez passer par une PA pour émettre et recevoir.",
  },
  {
    step: "2",
    title: "Ajouter les 4 nouvelles mentions",
    text: "SIREN du client, type d'opération (biens/services/mixte), option de paiement de la TVA, adresse de livraison si différente.",
  },
  {
    step: "3",
    title: "Émettre en Factur-X (ou UBL/CII)",
    text: "Le PDF seul ne suffit plus. Une facture conforme inclut un fichier structuré (XML) embarqué.",
  },
  {
    step: "4",
    title: "Recevoir vos factures fournisseurs",
    text: "Vos prestataires vont vous envoyer leurs factures via la même plateforme. Vous les récupérez en un clic.",
  },
];

const features = [
  {
    icon: Receipt,
    title: "Factures conformes en 5 minutes",
    text: "Modèle simple, mentions obligatoires pré-remplies, export Factur-X automatique.",
  },
  {
    icon: ShieldCheck,
    title: "100% gratuit, sans piège",
    text: "Pas d'abonnement, pas de limite de factures, pas de carte bancaire demandée.",
  },
  {
    icon: Users,
    title: "Pensé pour la franchise de TVA",
    text: "Mention « TVA non applicable, art. 293 B du CGI » pré-cochée, calcul désactivé par défaut.",
  },
  {
    icon: Sparkles,
    title: "Conforme dès aujourd'hui",
    text: "Vous prenez de l'avance sans changer vos habitudes : la même facture, en mieux.",
  },
];

const audienceLinks = [
  {
    href: "/freelance",
    label: "Pour les freelances",
    text: "Designer, dev, consultant : factures pro pour clients corporate.",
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
                  Pour les auto-entrepreneurs
                </span>
                <h1
                  className="mt-6 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  La facturation électronique pour les auto-entrepreneurs,
                  gratuitement.
                </h1>
                <p
                  className="mt-6 text-lg lg:text-xl text-muted-foreground max-w-2xl"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Vous êtes auto-entrepreneur ? Même en franchise de TVA, vous
                  êtes concerné par la réforme. Avec notre logiciel gratuit,
                  soyez conforme dès aujourd&apos;hui — sans abonnement, sans piège.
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
                    href="/blog/calendrier-facturation-electronique-2026-2027"
                    className="rounded-full border border-foreground px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Voir le calendrier complet
                  </a>
                </div>
                <p
                  className="mt-6 text-sm text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Sans CB · Sans engagement · Conforme PA · 🇫🇷 Hébergé en France
                </p>
              </div>
            </div>
          </section>

          {/* La réforme en 1 minute */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl lg:text-4xl text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  La réforme en 1 minute, version auto-entrepreneur 🕐
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Quatre faits clés à retenir pour comprendre ce qui change
                  pour vous.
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

          {/* Obligations concrètes - timeline */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl lg:text-4xl text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Vos obligations concrètes 📋
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Ce que vous devez faire, étape par étape, sans jargon.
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

          {/* Pourquoi notre logiciel */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl lg:text-4xl text-foreground"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Pourquoi notre logiciel ✨
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Conçu spécifiquement pour les auto-entrepreneurs : simple,
                  gratuit, conforme.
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
            title="Auto-entrepreneur : et si tout passait par un seul outil ?"
            subtitle="Avec Superindep, vous gérez en plus l'URSSAF, la TVA et le suivi de votre tréso, sans changer de logiciel."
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
                  Questions fréquentes des auto-entrepreneurs 💬
                </h2>
                <p
                  className="mt-4 text-base text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Les 5 questions qu&apos;on nous pose le plus.
                </p>
              </div>
              <div className="mt-10 space-y-3">
                {autoEntrepreneurFaq.map((q) => (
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
                Vous n&apos;êtes pas auto-entrepreneur ?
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
                  Prêt à émettre votre première facture conforme ?
                </h2>
                <p
                  className="mt-4 text-base text-white/80 max-w-xl mx-auto"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  En 5 minutes, sans CB, vous émettez votre première facture
                  électronique conforme à la réforme 2026-2027.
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
                    href="/faq"
                    className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-foreground transition-colors"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Voir la FAQ générale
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
