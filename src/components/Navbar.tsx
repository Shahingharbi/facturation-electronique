"use client";

import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

type NavLink = { href: string; label: string };
type NavGroup = { label: string; items: NavLink[] };

const productMenu: NavGroup = {
  label: "Logiciel",
  items: [
    { href: "/logiciel-facturation-electronique-gratuit", label: "Logiciel gratuit" },
    { href: "/factur-x-gratuit", label: "Factur-X & formats" },
    { href: "/pdp-gratuit", label: "Choisir sa PDP" },
    { href: "/blog/comparatif-logiciels-facturation-electronique-gratuits", label: "Comparatif 2026" },
  ],
};

const audienceMenu: NavGroup = {
  label: "Pour qui ?",
  items: [
    { href: "/auto-entrepreneur", label: "Auto-entrepreneurs" },
    { href: "/freelance", label: "Freelances" },
    { href: "/tpe-pme", label: "TPE & PME" },
  ],
};

const resourcesMenu: NavGroup = {
  label: "Ressources",
  items: [
    { href: "/qu-est-ce-que-la-facturation-electronique", label: "Qu'est-ce que c'est ?" },
    { href: "/calendrier-facturation-electronique", label: "Calendrier 2026-2027" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
  ],
};

export function Navbar({ bannerVisible }: { bannerVisible: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky z-40 bg-white rounded-b-2xl transition-shadow duration-300"
      style={{
        top: bannerVisible ? 52 : 0,
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
      }}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 lg:px-6">
        <Logo />

        <div className="hidden lg:flex items-center gap-1">
          <NavDropdown group={productMenu} />
          <NavDropdown group={audienceMenu} />
          <NavDropdown group={resourcesMenu} />
          <a
            href="/tarifs"
            className="px-3 py-2 text-sm font-semibold text-foreground hover:opacity-70 transition-opacity"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Tarifs
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://app.superindep.fr/login"
            className="hidden sm:block text-sm text-foreground hover:opacity-70 transition-opacity"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Se connecter
          </a>
          <a
            href="/logiciel-facturation-electronique-gratuit"
            className="rounded-full bg-green px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-green-hover transition-colors"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Créer mon compte gratuit
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 -mr-2"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white px-4 py-4 space-y-4">
          {[productMenu, audienceMenu, resourcesMenu].map((g) => (
            <div key={g.label}>
              <p
                className="text-xs uppercase tracking-wider text-muted-foreground mb-2"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                {g.label}
              </p>
              <ul className="space-y-2">
                {g.items.map((it) => (
                  <li key={it.href}>
                    <a
                      href={it.href}
                      className="block py-1 text-base font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <a
            href="/tarifs"
            className="block pt-2 border-t border-border text-base font-semibold text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            Tarifs
          </a>
        </div>
      )}
    </header>
  );
}

function NavDropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-foreground hover:opacity-70 transition-opacity"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        {group.label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          className="absolute left-0 top-full pt-2 min-w-[260px]"
          role="menu"
        >
          <div className="rounded-2xl border border-border bg-white p-2 shadow-lg">
            {group.items.map((it) => (
              <a
                key={it.href}
                href={it.href}
                role="menuitem"
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-beige transition-colors"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                {it.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
