"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";
import { articles } from "./articles";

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
                Blog
              </span>
              <h1
                className="mt-5 text-[40px] lg:text-[60px] leading-[1.05] text-foreground max-w-3xl"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Le blog de la facturation électronique
              </h1>
              <p
                className="mt-5 text-lg text-muted-foreground max-w-2xl"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Guides à jour 2026, calendrier officiel et comparatifs honnêtes
                pour vous aider à préparer la réforme française de la
                facturation électronique. Sans jargon, droit au but.
              </p>
            </div>
          </section>

          <section className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-[1280px] px-6">
              <div className="grid gap-6 md:grid-cols-3">
                {articles.map((article) => (
                  <a
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="group flex flex-col rounded-3xl border border-border bg-white p-6 transition-shadow hover:shadow-lg"
                  >
                    <span
                      className="inline-block self-start rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
                      style={{
                        fontFamily: "var(--font-maison-neue-extended)",
                      }}
                    >
                      {article.category}
                    </span>
                    <h2
                      className="mt-4 text-xl lg:text-2xl text-foreground group-hover:text-green-deep transition-colors"
                      style={{
                        fontFamily: "var(--font-ginto-nord)",
                        fontWeight: 500,
                        lineHeight: 1.2,
                      }}
                    >
                      {article.title}
                    </h2>
                    <p
                      className="mt-3 text-base text-muted-foreground leading-relaxed flex-1"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {article.excerpt}
                    </p>
                    <div
                      className="mt-5 flex items-center justify-between text-sm"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      <span className="text-muted-foreground">
                        {article.readingMinutes} min de lecture
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-green-deep">
                        Lire <ArrowRight size={14} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-16 rounded-3xl bg-beige p-8 lg:p-10">
                <h2
                  className="text-2xl lg:text-3xl text-foreground"
                  style={{
                    fontFamily: "var(--font-ginto-nord)",
                    fontWeight: 500,
                  }}
                >
                  Pour aller plus loin
                </h2>
                <p
                  className="mt-3 text-base text-muted-foreground max-w-2xl"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Démarrez gratuitement avec notre logiciel, ou consultez nos
                  pages dédiées par profil et par sujet.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/logiciel-facturation-electronique-gratuit"
                    className="rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Créer mon compte gratuit
                  </a>
                  <a
                    href="/calendrier-facturation-electronique"
                    className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Calendrier 2026-2027
                  </a>
                  <a
                    href="/blog/comparatif-logiciels-facturation-electronique-gratuits"
                    className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Comparatif logiciels
                  </a>
                  <a
                    href="/auto-entrepreneur"
                    className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Auto-entrepreneurs
                  </a>
                  <a
                    href="/freelance"
                    className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    Freelances
                  </a>
                  <a
                    href="/tpe-pme"
                    className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    TPE & PME
                  </a>
                  <a
                    href="/faq"
                    className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    FAQ
                  </a>
                </div>
              </div>
            </div>
          </section>

          <SuperIndepCallout />
        </main>
        <Footer />
      </div>
    </>
  );
}
