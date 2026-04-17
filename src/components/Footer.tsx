export function Footer() {
  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div>
            <a
              href="/"
              className="text-2xl font-bold text-white tracking-tight"
              style={{ fontFamily: "var(--font-ginto-nord)" }}
            >
              FidPass
            </a>
            <p
              className="mt-4 text-sm text-white/60 leading-relaxed"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              La carte de fidélité digitale pour les commerces de proximité.
              Apple Wallet & Google Wallet.
            </p>
            <p
              className="mt-6 text-sm text-white/60"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              Fait avec <span className="text-red-400">&#10084;</span> en France
            </p>
          </div>

          {/* Column 2: Produit */}
          <div>
            <h4
              className="text-base font-semibold mb-4"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Produit
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#features"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Comment ça marche
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Tarifs
                </a>
              </li>
              <li>
                <a
                  href="#stats"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Le wallet en chiffres
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Légal */}
          <div>
            <h4
              className="text-base font-semibold mb-4"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Légal
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Mentions légales
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Conditions générales de vente
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4
              className="text-base font-semibold mb-4"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:contact@fidpass.fr"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  contact@fidpass.fr
                </a>
              </li>
            </ul>

            {/* Social links */}
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 transition-colors text-xs font-bold"
              >
                in
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 transition-colors text-xs font-bold"
              >
                ig
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 transition-colors text-xs font-bold"
              >
                X
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 transition-colors text-xs font-bold"
              >
                f
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; 2026 FidPass. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Mentions légales
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              CGV
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
