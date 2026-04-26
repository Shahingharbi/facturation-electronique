/* eslint-disable @next/next/no-img-element */

const testimonials = [
  {
    name: "Camille R.",
    role: "Designer freelance · Lyon",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&q=80",
    quote:
      "J'avais peur de la réforme parce que je ne comprenais rien aux PA, PDP, e-reporting… Le logiciel m'a fait ma première Factur-X en moins de 3 minutes. Conforme. Gratuit. Aucun stress.",
  },
  {
    name: "Yanis B.",
    role: "Développeur web · Bordeaux",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&q=80",
    quote:
      "Mes clients corporate veulent du Factur-X dès maintenant. J'ai testé 4 logiciels avant de tomber sur celui-là. C'est le seul à être à la fois vraiment gratuit et 100% conforme.",
  },
  {
    name: "Sophie M.",
    role: "Coach professionnelle · Nantes",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&q=80",
    quote:
      "Je suis en franchise de TVA, je pensais ne pas être concernée. Le guide me l'a expliqué en 5 minutes. Maintenant je suis prête bien avant l'échéance. Et l'équipe Superindep gère le reste.",
  },
];

const logos = [
  "Cabinet Lefèvre",
  "Atelier Verde",
  "Studio Marie M.",
  "Café des Halles",
  "Pixel Park",
  "Boutique Loire",
];

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 lg:py-[86px]" id="temoignages">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="text-center mb-14">
          <span
            className="inline-block rounded-full bg-foreground/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Témoignages
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px] max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            Ils sont déjà prêts pour 2026.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <figure
              key={t.name}
              className={`flex flex-col rounded-3xl p-7 lg:p-8 ${
                idx === 1 ? "bg-mint" : "bg-beige"
              }`}
            >
              <blockquote
                className="flex-1 text-[15px] lg:text-base text-foreground leading-relaxed"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                « {t.quote} »
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 pt-5 border-t border-foreground/10">
                <img
                  src={t.avatar}
                  alt={`Photo de ${t.name}`}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p
                    className="text-sm font-bold text-foreground"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                    }}
                  >
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Logo strip */}
        <div className="mt-14 pt-10 border-t border-border">
          <p
            className="text-center text-xs uppercase tracking-[0.18em] text-muted-foreground mb-7"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Adopté par +1 200 indépendants français
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-5 opacity-60">
            {logos.map((logo) => (
              <span
                key={logo}
                className="text-base font-bold text-foreground tracking-tight"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
