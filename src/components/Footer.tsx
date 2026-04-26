import { Logo } from "./Logo";

const productLinks = [
  { href: "/logiciel-facturation-electronique-gratuit", label: "Logiciel gratuit" },
  { href: "/factur-x-gratuit", label: "Factur-X & formats" },
  { href: "/pdp-gratuit", label: "Choisir sa PDP" },
  { href: "/blog/comparatif-logiciels-facturation-electronique-gratuits", label: "Comparatif 2026" },
  { href: "/tarifs", label: "Tarifs" },
];

const audienceLinks = [
  { href: "/auto-entrepreneur", label: "Auto-entrepreneurs" },
  { href: "/freelance", label: "Freelances" },
  { href: "/tpe-pme", label: "TPE & PME" },
];

const resourceLinks = [
  { href: "/qu-est-ce-que-la-facturation-electronique", label: "Qu'est-ce que c'est ?" },
  { href: "/calendrier-facturation-electronique", label: "Calendrier 2026-2027" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

const legalLinks = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-confidentialite", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-white pt-20 pb-8">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top: 100% gratuit promo strip */}
        <div
          className="rounded-3xl p-8 lg:p-10 mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{ background: "#1e0f58" }}
        >
          <div className="max-w-2xl">
            <p
              className="text-xs uppercase tracking-[0.2em] mb-2"
              style={{
                color: "#ff779b",
                fontFamily: "var(--font-maison-neue-extended)",
              }}
            >
              Plateforme agréée · 100% gratuit
            </p>
            <h3
              className="text-2xl lg:text-3xl text-white"
              style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
            >
              Superindep, la facturation électronique gratuite des indépendants.
            </h3>
            <p
              className="mt-3 text-sm lg:text-base text-white/80"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Émission, réception, archivage 10 ans, mentions obligatoires
              automatiques. 0 € pour toujours. Conforme réforme 2026-2027.
            </p>
          </div>
          <a
            href="/logiciel-facturation-electronique-gratuit"
            className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-bold whitespace-nowrap"
            style={{
              background: "#ff779b",
              color: "#1e0f58",
              fontFamily: "var(--font-maison-neue-extended)",
            }}
          >
            Créer mon compte gratuit →
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          <div className="col-span-2">
            <Logo variant="white" />
            <p
              className="mt-5 text-sm text-white/60 leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Superindep, plateforme agréée pour la facturation électronique.
              Conforme réforme 2026-2027. 100% gratuit, à vie.
            </p>
            <p
              className="mt-6 text-xs text-white/50"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Hébergé en France 🇫🇷 · Conforme RGPD · 4,8/5 sur Google
            </p>
          </div>

          <FooterColumn title="Logiciel" links={productLinks} />
          <FooterColumn title="Pour qui ?" links={audienceLinks} />
          <FooterColumn title="Ressources" links={resourceLinks} />
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Superindep · Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-5">
            {legalLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs text-white/50 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4
        className="text-sm font-semibold mb-4 uppercase tracking-wider text-white/80"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="text-sm text-white/65 hover:text-white transition-colors"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
