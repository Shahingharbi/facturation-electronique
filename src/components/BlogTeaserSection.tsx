/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Calendar } from "lucide-react";

const articles = [
  {
    href: "/blog/calendrier-facturation-electronique-2026-2027",
    category: "Conformité",
    title: "Calendrier 2026-2027 : qui est concerné, quand ?",
    excerpt:
      "Le calendrier officiel complet : 1er sept. 2026 (réception + GE/ETI), 1er sept. 2027 (PME/TPE/micro). Tout ce qu'il faut retenir.",
    minutes: 12,
    image:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=900&h=550&fit=crop&q=80",
    alt: "Calendrier sur un bureau",
  },
  {
    href: "/blog/comparatif-logiciels-facturation-electronique-gratuits",
    category: "Comparatif",
    title: "Top 7 des logiciels de facturation électronique gratuits 2026",
    excerpt:
      "Notre classement honnête des solutions gratuites du marché. Henrri, Facture.net, Tiime… et le piège du PPF.",
    minutes: 14,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&h=550&fit=crop&q=80",
    alt: "Personne en train de comparer des outils",
  },
  {
    href: "/blog/auto-entrepreneur-franchise-tva-facturation-electronique",
    category: "Auto-entrepreneur",
    title: "Auto-entrepreneur en franchise TVA : suis-je concerné ?",
    excerpt:
      "Spoiler : oui. Voici exactement ce que vous devez faire (et quand) pour être conforme dès septembre 2026.",
    minutes: 11,
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&h=550&fit=crop&q=80",
    alt: "Bureau d'un auto-entrepreneur",
  },
];

export function BlogTeaserSection() {
  return (
    <section className="bg-beige py-20 lg:py-[86px]" id="ressources">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 mb-12">
          <div>
            <span
              className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Ressources
            </span>
            <h2
              className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px] max-w-2xl"
              style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
            >
              Comprenez la réforme avant les autres.
            </h2>
          </div>
          <a
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground hover:text-green-deep"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Voir tous les articles <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="group flex flex-col rounded-3xl bg-white border border-border overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={a.image}
                  alt={a.alt}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span
                  className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  {a.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3
                  className="text-lg text-foreground leading-snug"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                    fontWeight: 600,
                  }}
                >
                  {a.title}
                </h3>
                <p
                  className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  {a.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} /> {a.minutes} min de lecture
                  </span>
                  <span
                    className="inline-flex items-center gap-1 font-bold text-foreground group-hover:gap-1.5 transition-all"
                    style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                  >
                    Lire <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
