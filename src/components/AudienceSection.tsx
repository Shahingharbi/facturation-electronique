/* eslint-disable @next/next/no-img-element */
import { ArrowRight } from "lucide-react";

const audiences = [
  {
    label: "Auto-entrepreneurs",
    title: "Pour les auto-entrepreneurs",
    pitch:
      "Même en franchise de TVA, vous êtes concerné. Mentions automatiques, Factur-X par défaut, 100% gratuit.",
    href: "/auto-entrepreneur",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&h=560&fit=crop&q=80",
    alt: "Bureau d'auto-entrepreneur avec ordinateur portable",
  },
  {
    label: "Freelances",
    title: "Pour les freelances",
    pitch:
      "Vos clients corporate vont exiger Factur-X. Soyez prêts avant qu'ils ne refusent vos PDF.",
    href: "/freelance",
    image:
      "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=700&h=560&fit=crop&q=80",
    alt: "Espace de coworking avec ordinateurs",
  },
  {
    label: "TPE & PME",
    title: "Pour les TPE & PME",
    pitch:
      "Multi-utilisateurs, formats UBL/CII supportés, e-reporting B2C inclus. Conformité dès aujourd'hui.",
    href: "/tpe-pme",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=560&fit=crop&q=80",
    alt: "Bureau moderne d'une TPE",
  },
];

export function AudienceSection() {
  return (
    <section className="bg-white py-20 lg:py-[86px]" id="pour-qui">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="text-center">
          <span
            className="inline-block rounded-full bg-foreground/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Pour qui ?
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px]"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            Conçu pour les indépendants français.
          </h2>
          <p
            className="text-base text-muted-foreground mt-4 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Trois pages pensées pour votre statut. Trouvez vos obligations
            précises et démarrez en moins de 3 minutes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {audiences.map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="group relative flex flex-col rounded-3xl overflow-hidden bg-white border border-border hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src={a.image}
                  alt={a.alt}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span
                  className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  {a.label}
                </span>
              </div>
              <div className="p-6">
                <h3
                  className="text-xl text-foreground"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                    fontWeight: 600,
                  }}
                >
                  {a.title}
                </h3>
                <p
                  className="mt-2 text-sm text-muted-foreground leading-relaxed min-h-[60px]"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  {a.pitch}
                </p>
                <span
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-foreground group-hover:gap-2.5 transition-all"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  Voir mes obligations
                  <ArrowRight size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
