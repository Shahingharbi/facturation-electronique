"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  FileCheck,
  FileText,
  ChevronRight,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";

const profiles = [
  {
    name: "MINIMUM",
    desc: "Données de base, usage très restreint",
  },
  {
    name: "BASIC WL",
    desc: "Sans lignes de facture détaillées",
  },
  {
    name: "BASIC",
    desc: "Profil le plus courant en B2B France",
  },
  {
    name: "EN 16931",
    desc: "Conforme intégralement à la norme européenne",
  },
  {
    name: "EXTENDED",
    desc: "Cas avancés (export, secteur public)",
  },
];

const formats = [
  {
    name: "Factur-X",
    badge: "Hybride PDF + XML",
    desc: "Le format de référence franco-allemand. Un seul fichier PDF/A-3 contenant le XML structuré. Idéal en B2B classique, lisible par un humain.",
    when: "Recommandé pour 99% des indépendants et TPE",
  },
  {
    name: "UBL",
    badge: "XML pur",
    desc: "Universal Business Language. Format XML structuré utilisé dans les plateformes B2B internationales et les ERP.",
    when: "Utilisé en B2B avancé, marchés publics européens",
  },
  {
    name: "CII",
    badge: "XML pur",
    desc: "Cross Industry Invoice. Format XML développé par l'UN/CEFACT, base technique de Factur-X.",
    when: "Échanges EDI inter-entreprises de grande taille",
  },
];

const steps = [
  {
    num: "01",
    title: "Saisissez votre client",
    text: "SIREN, adresse de livraison, mentions spéciales : nous récupérons automatiquement les infos via la base SIRENE.",
  },
  {
    num: "02",
    title: "Composez votre facture",
    text: "Lignes, taux de TVA, nature de l'opération : un assistant valide en temps réel les 4 mentions obligatoires.",
  },
  {
    num: "03",
    title: "Téléchargez votre Factur-X",
    text: "1 clic = un PDF/A-3 contenant le XML EN 16931. Transmission via PA pour vos clients B2B français.",
  },
];

const internalLinks = [
  { href: "/logiciel-facturation-electronique-gratuit", label: "Logiciel gratuit" },
  { href: "/pdp-gratuit", label: "Choisir sa PA gratuite" },
  { href: "/qu-est-ce-que-la-facturation-electronique", label: "Définition complète" },
  { href: "/calendrier-facturation-electronique", label: "Calendrier 2026-2027" },
  { href: "/auto-entrepreneur", label: "Pour auto-entrepreneurs" },
  { href: "/freelance", label: "Pour freelances" },
  { href: "/tpe-pme", label: "Pour TPE & PME" },
  { href: "/blog/calendrier-facturation-electronique-2026-2027", label: "Article : calendrier détaillé" },
  { href: "/blog/comparatif-logiciels-facturation-electronique-gratuits", label: "Comparatif des logiciels" },
  { href: "/blog/auto-entrepreneur-franchise-tva-facturation-electronique", label: "Franchise TVA & facturation" },
];

const faqQuestions = [
  {
    q: "Qu'est-ce que Factur-X exactement ?",
    a: "Factur-X est un format hybride franco-allemand de facture électronique. Un même fichier contient à la fois un PDF/A-3 lisible par un humain et un fichier XML structuré lisible par un logiciel comptable. Cela permet à n'importe quel destinataire de visualiser la facture, et aux logiciels d'extraire automatiquement toutes les données (montants, mentions, taux de TVA…).",
  },
  {
    q: "Factur-X, UBL et CII : quelle différence ?",
    a: "Les trois formats sont autorisés par la réforme et conformes à la norme européenne EN 16931. Factur-X est hybride (PDF + XML), pratique pour les TPE et indépendants. UBL et CII sont des formats purement XML utilisés en B2B avancé et dans les plateformes ERP. Notre logiciel supporte les trois et utilise Factur-X par défaut.",
  },
  {
    q: "Quels profils Factur-X mon logiciel doit-il supporter ?",
    a: "La norme Factur-X définit 5 profils : MINIMUM, BASIC WL, BASIC, EN 16931 et EXTENDED. La réforme française impose au minimum BASIC pour les factures B2B classiques et le profil EN 16931 pour les transactions intracommunautaires. Notre logiciel génère par défaut au profil EN 16931 pour couvrir tous les cas.",
  },
  {
    q: "Puis-je convertir mes anciens PDF en Factur-X ?",
    a: "Vous pouvez régénérer une nouvelle facture Factur-X à partir des données d'une ancienne facture, mais un PDF existant ne devient pas magiquement une Factur-X : le XML structuré doit être créé. Notre logiciel propose un assistant de reprise qui réimporte vos anciennes factures et les rééditer au format Factur-X conforme.",
  },
  {
    q: "Le format Factur-X est-il accepté hors de France ?",
    a: "Oui. Factur-X est conforme à la norme européenne EN 16931, ce qui en fait un format reconnu dans toute l'UE pour la facturation B2B et les marchés publics. C'est aussi le format de référence en Allemagne sous le nom ZUGFeRD 2.x.",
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
                  Format officiel 2026
                </span>
                <h1
                  className="text-[40px] lg:text-[60px] leading-[1.05]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Factur-X : le format officiel,
                  <br />
                  <span className="relative inline-block">
                    <span className="relative z-10">gratuit en 1 clic.</span>
                    <span
                      aria-hidden
                      className="absolute left-0 right-0 bottom-1 h-3 bg-green -z-0"
                      style={{ borderRadius: 4 }}
                    />
                  </span>
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-foreground">
                  Le standard <strong>franco-allemand hybride</strong> imposé par la réforme :
                  un seul fichier qui contient un <strong>PDF lisible par un humain</strong> et un{" "}
                  <strong>XML structuré lisible par un logiciel</strong>. Conforme à la norme européenne EN 16931.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <a
                    href="https://app.superindep.fr/signup"
                    className="rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-white hover:bg-foreground/85 transition-colors text-center"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Générer une Factur-X
                  </a>
                  <a
                    href="#anatomie"
                    className="rounded-full border border-foreground px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground hover:text-white transition-colors text-center inline-flex items-center justify-center gap-2"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Voir l'anatomie d'une Factur-X
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* WHAT IS IT */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Définition
                  </p>
                  <h2
                    className="text-3xl lg:text-[40px] leading-[1.1]"
                    style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                  >
                    Qu'est-ce que Factur-X ?
                  </h2>
                  <p className="mt-5 text-base leading-relaxed">
                    Factur-X est un format de facture électronique <strong>hybride</strong> co-développé
                    par la France (FNFE-MPE) et l'Allemagne (FeRD). Le fichier produit est un{" "}
                    <strong>PDF/A-3</strong> classique — visuellement identique à une facture papier — qui
                    contient en pièce jointe un fichier <strong>XML structuré</strong> respectant la norme
                    européenne <strong>EN 16931</strong>.
                  </p>
                  <p className="mt-4 text-base leading-relaxed">
                    Concrètement : votre client peut ouvrir le PDF normalement, et son logiciel comptable
                    peut <em>en parallèle</em> lire automatiquement le XML pour extraire montants, TVA,
                    mentions et lignes de facture.
                  </p>
                </div>
                <div className="rounded-2xl bg-beige p-7">
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Les 5 profils Factur-X
                  </p>
                  <ul className="space-y-3">
                    {profiles.map((p) => (
                      <li key={p.name} className="flex items-start gap-3">
                        <span
                          className="mt-0.5 inline-flex items-center rounded-md bg-foreground text-white px-2 py-0.5 text-[11px] shrink-0"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          {p.name}
                        </span>
                        <span className="text-sm text-muted-foreground">{p.desc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 rounded-xl bg-mint p-4 text-sm">
                    <strong>Notre choix par défaut :</strong> profil <code>EN 16931</code> pour
                    couvrir 100% des cas (B2B France + intracommunautaire).
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ANATOMY */}
          <section id="anatomie" className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Anatomie d'une Factur-X
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Un fichier, deux lecteurs.
                </h2>
              </div>

              <div className="grid lg:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-white border border-border p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green">
                      <FileText size={20} className="text-foreground" />
                    </div>
                    <div>
                      <p
                        className="font-bold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        PDF/A-3 (couche humaine)
                      </p>
                      <p className="text-xs text-muted-foreground">Lisible par tout le monde</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-beige p-4 space-y-2 text-sm">
                    <div className="flex justify-between border-b border-border/60 pb-2">
                      <span className="text-muted-foreground">Émetteur</span>
                      <span className="font-semibold">Studio Léa M.</span>
                    </div>
                    <div className="flex justify-between border-b border-border/60 pb-2">
                      <span className="text-muted-foreground">SIREN client</span>
                      <span className="font-semibold">920 145 332</span>
                    </div>
                    <div className="flex justify-between border-b border-border/60 pb-2">
                      <span className="text-muted-foreground">Nature opération</span>
                      <span className="font-semibold">Prestation services</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total TTC</span>
                      <span
                        className="font-bold"
                        style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                      >
                        4 800,00 €
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-foreground text-white p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green">
                      <FileCheck size={20} className="text-foreground" />
                    </div>
                    <div>
                      <p
                        className="font-bold"
                        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                      >
                        XML EN 16931 (couche machine)
                      </p>
                      <p className="text-xs text-white/65">Lisible par les logiciels</p>
                    </div>
                  </div>
                  <pre className="text-[11px] leading-relaxed text-green/90 overflow-x-auto font-mono">
{`<rsm:CrossIndustryInvoice>
  <rsm:ExchangedDocument>
    <ram:ID>FE-2026-0117</ram:ID>
    <ram:TypeCode>380</ram:TypeCode>
  </rsm:ExchangedDocument>
  <rsm:Buyer>
    <ram:ID>920145332</ram:ID>
  </rsm:Buyer>
  <rsm:GrandTotalAmount
    currencyID="EUR">4800.00
  </rsm:GrandTotalAmount>
</rsm:CrossIndustryInvoice>`}
                  </pre>
                </div>
              </div>
            </div>
          </section>

          {/* OTHER FORMATS */}
          <section className="bg-white">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Les 3 formats officiels
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Factur-X, UBL et CII : pourquoi 3 formats ?
                </h2>
                <p className="mt-4 text-muted-foreground">
                  La réforme française autorise les trois, tous conformes à la norme européenne EN 16931.
                  Notre logiciel les supporte tous, et utilise Factur-X par défaut.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {formats.map((f) => (
                  <div key={f.name} className="rounded-2xl bg-beige p-7">
                    <span
                      className="inline-block bg-foreground text-white px-2.5 py-1 rounded-md text-[11px] mb-4"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {f.badge}
                    </span>
                    <h3
                      className="text-xl font-semibold"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {f.name}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                    <p className="mt-4 text-xs font-semibold text-green-deep">{f.when}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* HOW WE GENERATE */}
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
              <div className="max-w-3xl mb-12">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Génération en 3 étapes
                </p>
                <h2
                  className="text-3xl lg:text-[40px] leading-[1.1]"
                  style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
                >
                  Comment notre logiciel génère votre Factur-X.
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

              <div className="mt-10 grid md:grid-cols-3 gap-5">
                {[
                  { icon: Zap, t: "Conforme par défaut", d: "Profil EN 16931, mentions auto" },
                  { icon: ShieldCheck, t: "Validation en temps réel", d: "Le XML est vérifié avant envoi" },
                  { icon: Check, t: "Téléchargement gratuit", d: "Sans abonnement, illimité" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.t}
                      className="rounded-2xl bg-mint/40 border border-border p-5 flex items-center gap-4"
                    >
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-foreground text-white">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p
                          className="text-sm font-bold"
                          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                        >
                          {item.t}
                        </p>
                        <p className="text-xs text-muted-foreground">{item.d}</p>
                      </div>
                    </div>
                  );
                })}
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
                  Factur-X, en pratique.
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
                Générez votre 1ère Factur-X en 1 clic.
              </h2>
              <p className="mt-4 text-white/75 max-w-2xl mx-auto">
                Logiciel gratuit, conforme PA, sans abonnement. Profil EN 16931 par défaut.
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
