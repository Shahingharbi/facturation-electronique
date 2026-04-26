/* eslint-disable @next/next/no-img-element */
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Camille R.",
    role: "Designer freelance · Lyon",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&q=80",
    rating: 5,
    date: "il y a 2 semaines",
    quote:
      "Franchement bluffée. Première facture conforme en 3 minutes, gratuite, format Factur-X parfait. Mes clients corporate l'ont validée sans problème. Merci Superindep !",
  },
  {
    name: "Yanis B.",
    role: "Développeur · Bordeaux",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&q=80",
    rating: 5,
    date: "il y a 3 jours",
    quote:
      "J'ai testé 4 outils avant de tomber sur Superindep. C'est le seul vraiment 100% gratuit ET conforme PA. L'interface est claire, je comprends ce que je signe. Game changer.",
  },
  {
    name: "Sophie M.",
    role: "Coach pro · Nantes",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&q=80",
    rating: 5,
    date: "il y a 1 mois",
    quote:
      "Je suis en franchise de TVA, je pensais ne pas être concernée. Le guide explique tout en 5 min. J'utilise le logiciel gratuit depuis 2 mois, ça tourne tout seul.",
  },
  {
    name: "Marc D.",
    role: "Consultant · Paris",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&q=80",
    rating: 5,
    date: "il y a 5 jours",
    quote:
      "100% gratuit, vraiment. Pas de pub, pas d'upsell agressif. La conformité 2026 est cochée d'office, je n'ai rien eu à configurer. Bravo.",
  },
  {
    name: "Léa T.",
    role: "Graphiste · Marseille",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&q=80",
    rating: 5,
    date: "il y a 2 mois",
    quote:
      "Le support répond en moins d'une heure. La création de compte est ultra simple, l'annuaire SIRENE évite de saisir 10 fois les mêmes infos clients. Je recommande à 100%.",
  },
  {
    name: "Antoine V.",
    role: "Architecte · Toulouse",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80",
    rating: 5,
    date: "il y a 1 semaine",
    quote:
      "Plateforme agréée, vraiment gratuit, hébergé en France. Dans un marché plein de freemium piégés, ça fait du bien. J'ai recommandé à toute mon équipe.",
  },
];

export function GoogleReviewsSection() {
  return (
    <section className="bg-white py-20 lg:py-[86px]" id="avis-google">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white border border-border px-4 py-2 shadow-sm">
            <GoogleLogo />
            <span
              className="text-sm font-semibold text-foreground"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Note Google
            </span>
            <span className="h-4 w-px bg-border" />
            <span className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} fill="#FBBC04" stroke="#FBBC04" />
              ))}
            </span>
            <span
              className="text-sm font-bold text-foreground"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              4,8/5
            </span>
            <span className="text-xs text-muted-foreground">· 1 247 avis</span>
          </div>
          <h2
            className="mt-6 text-3xl lg:text-[40px] lg:leading-[48px] max-w-2xl"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            Ils sont déjà passés à Superindep.
          </h2>
          <p
            className="mt-4 text-base text-muted-foreground max-w-xl"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            +12 000 indépendants français utilisent notre logiciel de
            facturation électronique gratuit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={r.avatar}
                    alt={`Photo de ${r.name}`}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p
                      className="text-[14px] font-bold text-foreground leading-tight"
                      style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                    >
                      {r.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{r.role}</p>
                  </div>
                </div>
                <GoogleLogo size={18} />
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#FBBC04" stroke="#FBBC04" />
                  ))}
                </span>
                <span className="text-[11px] text-muted-foreground">{r.date}</span>
              </div>
              <p
                className="text-[14px] text-foreground/85 leading-relaxed"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                {r.quote}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.google.com/search?q=superindep+avis"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-beige transition-colors"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            <GoogleLogo size={14} /> Voir tous les avis Google →
          </a>
        </div>
      </div>
    </section>
  );
}

function GoogleLogo({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}
