"use client";

import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";

type FaqItem = { q: string; a: React.ReactNode };

function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border border-t border-b border-border">
      {items.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              className="w-full flex items-start justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span
                className="text-base lg:text-lg text-foreground"
                style={{
                  fontFamily: "var(--font-maison-neue-extended)",
                  fontWeight: 600,
                }}
              >
                {item.q}
              </span>
              <span
                className={`mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen
                    ? "bg-foreground text-white"
                    : "bg-foreground/5 text-foreground"
                }`}
              >
                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
              </span>
            </button>
            {isOpen && (
              <div
                className="pb-6 pr-10 text-base text-muted-foreground leading-relaxed"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const freeIncluded = [
  "Émission de factures électroniques illimitée",
  "Réception et archivage des factures fournisseurs",
  "Format Factur-X (PDF/A-3 + XML) par défaut",
  "Mentions obligatoires 2026 ajoutées automatiquement",
  "Archivage à valeur probante pendant 10 ans",
  "Multi-format : Factur-X, UBL, CII (Peppol BIS)",
  "Annuaire entreprises connecté au PPF",
  "Support communauté & base de connaissances",
];

const freeNotIncluded = [
  "Déclarations URSSAF automatisées",
  "Déclarations TVA & CFE",
  "Conseiller fiscal dédié",
];

const proIncluded = [
  "Tout le plan gratuit",
  "Déclaration URSSAF automatique chaque mois",
  "Déclarations TVA & CFE",
  "Suivi des revenus & dashboard de trésorerie",
  "Synchronisation bancaire (toutes banques FR)",
  "Veille fiscale proactive 24/7",
  "Conseiller dédié par chat & visio",
  "Audit URSSAF gratuit à l'inscription",
  "Accès à un expert-comptable partenaire",
];

const faqItems: FaqItem[] = [
  {
    q: "Le logiciel de facturation est-il vraiment 100% gratuit ?",
    a: (
      <>
        Oui. Pas de freemium piégé, pas de quota, pas de carte bancaire
        demandée. La{" "}
        <a
          href="/logiciel-facturation-electronique-gratuit"
          className="underline underline-offset-4 hover:text-foreground"
        >
          version gratuite
        </a>{" "}
        couvre l&apos;émission, la réception, l&apos;archivage 10 ans et
        l&apos;intégralité des formats Factur-X / UBL / CII conformes à la
        réforme.
      </>
    ),
  },
  {
    q: "Pourquoi proposer un plan payant à 19 €/mois alors ?",
    a: "Parce que la facturation n'est qu'une partie de l'administratif. Superindep ajoute par-dessus : déclarations URSSAF, TVA, CFE, suivi de trésorerie, conseiller dédié et audit gratuit. C'est un service distinct, optionnel.",
  },
  {
    q: "Y a-t-il un engagement sur le plan Superindep ?",
    a: "Non. Le plan Superindep est sans engagement : vous pouvez résilier à tout moment depuis votre compte. La facturation est mensuelle, ou annuelle avec une remise.",
  },
  {
    q: "Mes factures sont-elles toujours accessibles si j'arrête ?",
    a: (
      <>
        Toujours. Vous gardez un accès en lecture seule à toutes vos factures
        archivées pendant 10 ans, conformément au Code de commerce. Vous
        pouvez aussi tout exporter en PDF + XML à n&apos;importe quel moment.
      </>
    ),
  },
  {
    q: "Puis-je passer du plan gratuit au plan Superindep plus tard ?",
    a: "Bien sûr. C'est même le parcours classique : on commence avec la facturation gratuite, puis quand l'administratif devient lourd, on bascule vers Superindep en quelques clics. Vos données sont déjà là.",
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
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-20">
              <span
                className="inline-block rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Tarifs
              </span>
              <h1
                className="mt-5 text-[40px] lg:text-[60px] leading-[1.05] text-foreground max-w-3xl"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Des tarifs honnêtes : gratuit ou 19 € HT/mois
              </h1>
              <p
                className="mt-5 text-lg text-muted-foreground max-w-2xl"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                La facturation électronique est gratuite, sans piège ni quota.
                Si vous voulez aussi automatiser URSSAF, TVA et la suite,
                Superindep coûte 19 € HT/mois — sans engagement.
              </p>
            </div>
          </section>

          <section className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-[1280px] px-6">
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Free plan */}
                <div className="rounded-3xl border border-border bg-white p-8 lg:p-10 flex flex-col">
                  <span
                    className="inline-block self-start rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Le plus populaire
                  </span>
                  <h2
                    className="mt-5 text-2xl lg:text-3xl text-foreground"
                    style={{
                      fontFamily: "var(--font-ginto-nord)",
                      fontWeight: 500,
                    }}
                  >
                    Logiciel de facturation
                  </h2>
                  <div
                    className="mt-4 flex items-baseline gap-2"
                    style={{ fontFamily: "var(--font-ginto-nord)" }}
                  >
                    <span className="text-5xl text-foreground" style={{ fontWeight: 500 }}>
                      0 €
                    </span>
                    <span
                      className="text-base text-muted-foreground"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      / pour toujours
                    </span>
                  </div>
                  <p
                    className="mt-3 text-base text-muted-foreground"
                    style={{ fontFamily: "var(--font-maison-neue)" }}
                  >
                    Tout ce qu&apos;il faut pour être conforme à la réforme
                    2026-2027. Sans carte bancaire.
                  </p>

                  <ul
                    className="mt-6 space-y-2.5 text-base text-foreground flex-1"
                    style={{ fontFamily: "var(--font-maison-neue)" }}
                  >
                    {freeIncluded.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span className="text-green-deep mt-1">✓</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-6 border-t border-border">
                    <p
                      className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3"
                      style={{
                        fontFamily: "var(--font-maison-neue-extended)",
                      }}
                    >
                      Non inclus
                    </p>
                    <ul
                      className="space-y-2 text-sm text-muted-foreground"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {freeNotIncluded.map((it) => (
                        <li key={it} className="flex items-start gap-2">
                          <span className="mt-1">—</span>
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="/logiciel-facturation-electronique-gratuit"
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Créer mon compte gratuit →
                  </a>
                </div>

                {/* Superindep plan */}
                <div
                  className="rounded-3xl p-8 lg:p-10 text-white flex flex-col"
                  style={{
                    background:
                      "linear-gradient(135deg, #1E1068 0%, #2c1788 50%, #DA5175 120%)",
                  }}
                >
                  <span
                    className="inline-block self-start rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Pour aller plus loin
                  </span>
                  <h2
                    className="mt-5 text-2xl lg:text-3xl"
                    style={{
                      fontFamily: "var(--font-ginto-nord)",
                      fontWeight: 500,
                    }}
                  >
                    Superindep — Tout-en-un
                  </h2>
                  <div
                    className="mt-4 flex items-baseline gap-2"
                    style={{ fontFamily: "var(--font-ginto-nord)" }}
                  >
                    <span className="text-5xl" style={{ fontWeight: 500 }}>
                      19 €
                    </span>
                    <span
                      className="text-base text-white/80"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      HT / mois — sans engagement
                    </span>
                  </div>
                  <p
                    className="mt-3 text-base text-white/85"
                    style={{ fontFamily: "var(--font-maison-neue)" }}
                  >
                    La facturation, plus toute votre administration de
                    micro-entreprise dans un seul outil pensé en France.
                  </p>

                  <ul
                    className="mt-6 space-y-2.5 text-base flex-1"
                    style={{ fontFamily: "var(--font-maison-neue)" }}
                  >
                    {proIncluded.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span className="mt-1">✓</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://superindep.fr"
                    target="_blank"
                    rel="noopener"
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#1E1068] hover:bg-white/90 transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Découvrir Superindep →
                  </a>
                </div>
              </div>

              {/* Feature comparison */}
              <div className="mt-16">
                <h2
                  className="text-2xl lg:text-3xl text-foreground"
                  style={{
                    fontFamily: "var(--font-ginto-nord)",
                    fontWeight: 500,
                  }}
                >
                  Comparaison rapide des fonctionnalités
                </h2>
                <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full text-left">
                    <thead className="bg-beige">
                      <tr
                        style={{
                          fontFamily: "var(--font-maison-neue-extended)",
                        }}
                      >
                        <th className="px-5 py-4 text-sm font-semibold text-foreground">
                          Fonctionnalité
                        </th>
                        <th className="px-5 py-4 text-sm font-semibold text-foreground text-center">
                          Gratuit
                        </th>
                        <th className="px-5 py-4 text-sm font-semibold text-foreground text-center">
                          Superindep 19 €
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      className="text-base"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {[
                        ["Facturation électronique conforme 2026", true, true],
                        ["Format Factur-X par défaut", true, true],
                        ["Archivage 10 ans à valeur probante", true, true],
                        ["Annuaire entreprises connecté au PPF", true, true],
                        ["Multi-format UBL & CII", true, true],
                        ["Déclaration URSSAF mensuelle", false, true],
                        ["Déclaration TVA & CFE", false, true],
                        ["Synchronisation bancaire", false, true],
                        ["Conseiller dédié & visio", false, true],
                        ["Audit URSSAF gratuit", false, true],
                        ["Accès expert-comptable partenaire", false, true],
                      ].map(([label, free, pro]) => (
                        <tr
                          key={label as string}
                          className="border-t border-border"
                        >
                          <td className="px-5 py-3.5 text-foreground">
                            {label}
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            {free ? (
                              <span className="text-green-deep font-semibold">
                                ✓
                              </span>
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            {pro ? (
                              <span className="text-green-deep font-semibold">
                                ✓
                              </span>
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          <SuperIndepCallout />

          {/* FAQ */}
          <section className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-[920px] px-6">
              <div className="text-center mb-12">
                <span
                  className="inline-block rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Questions tarifs
                </span>
                <h2
                  className="mt-4 text-2xl lg:text-3xl"
                  style={{
                    fontFamily: "var(--font-ginto-nord)",
                    fontWeight: 500,
                  }}
                >
                  5 questions sur nos tarifs
                </h2>
              </div>
              <FAQAccordion items={faqItems} />
              <p
                className="mt-10 text-center text-sm text-muted-foreground"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Une autre question ?{" "}
                <a
                  href="/contact"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Contactez-nous
                </a>{" "}
                ou consultez la{" "}
                <a
                  href="/faq"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  FAQ complète
                </a>
                .
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-beige py-16">
            <div className="mx-auto max-w-[1280px] px-6 text-center">
              <h2
                className="text-2xl lg:text-3xl text-foreground"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Prêt à émettre votre première facture conforme ?
              </h2>
              <p
                className="mt-4 text-base text-muted-foreground max-w-xl mx-auto"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Inscription en 2 minutes, sans carte bancaire. Vous restez
                propriétaire de vos données et de vos archives.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="/logiciel-facturation-electronique-gratuit"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Créer mon compte gratuit <ArrowRight size={14} />
                </a>
                <a
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Lire le blog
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
