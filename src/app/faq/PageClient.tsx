"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";
import { allFaqs, type FaqItem } from "./faq-data";

function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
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
              <p
                className="pb-6 pr-10 text-base text-muted-foreground leading-relaxed"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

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
                FAQ
              </span>
              <h1
                className="mt-5 text-[40px] lg:text-[60px] leading-[1.05] text-foreground max-w-3xl"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                FAQ facturation électronique 2026
              </h1>
              <p
                className="mt-5 text-lg text-muted-foreground max-w-2xl"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                27 questions/réponses pour comprendre la réforme française :
                obligations, dates, formats, outils et sanctions. Toutes les
                réponses sont à jour 2026.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {allFaqs.map((s) => (
                  <a
                    key={s.section}
                    href={`#${slugify(s.section)}`}
                    className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-foreground hover:bg-beige-dark transition-colors"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    {s.section}
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-[920px] px-6 space-y-16">
              {allFaqs.map((section) => (
                <div key={section.section} id={slugify(section.section)}>
                  <h2
                    className="text-2xl lg:text-3xl text-foreground"
                    style={{
                      fontFamily: "var(--font-ginto-nord)",
                      fontWeight: 500,
                      scrollMarginTop: "110px",
                    }}
                  >
                    {section.section}
                  </h2>
                  {section.intro && (
                    <p
                      className="mt-3 mb-8 text-base text-muted-foreground"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {section.intro}
                    </p>
                  )}
                  <FAQAccordion items={section.items} />
                </div>
              ))}
            </div>
          </section>

          <SuperIndepCallout />

          <section className="bg-beige py-16">
            <div className="mx-auto max-w-[1280px] px-6 text-center">
              <h2
                className="text-2xl lg:text-3xl text-foreground"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Vous n&apos;avez pas trouvé votre réponse ?
              </h2>
              <p
                className="mt-4 text-base text-muted-foreground max-w-xl mx-auto"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Posez votre question à notre équipe ou consultez nos guides
                complets sur le blog.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="/contact"
                  className="rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Nous contacter
                </a>
                <a
                  href="/blog"
                  className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Lire les guides
                </a>
                <a
                  href="/logiciel-facturation-electronique-gratuit"
                  className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Créer mon compte gratuit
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

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
