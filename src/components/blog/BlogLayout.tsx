/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { Calendar, User } from "lucide-react";

export type TocItem = { id: string; label: string };

type Props = {
  title: string;
  description: string;
  author: string;
  publishedAt: string; // ISO
  readingMinutes: number;
  toc: TocItem[];
  category?: string;
  coverImage?: string;
  coverAlt?: string;
  children: React.ReactNode;
};

export function BlogLayout({
  title,
  description,
  author,
  publishedAt,
  readingMinutes,
  toc,
  category,
  coverImage,
  coverAlt,
  children,
}: Props) {
  const [activeId, setActiveId] = useState<string | null>(toc[0]?.id ?? null);

  useEffect(() => {
    const handler = () => {
      const offsets = toc
        .map((it) => {
          const el = document.getElementById(it.id);
          if (!el) return null;
          return { id: it.id, top: el.getBoundingClientRect().top };
        })
        .filter((x): x is { id: string; top: number } => x !== null);
      const above = offsets.filter((x) => x.top < 140);
      const next = above.length ? above[above.length - 1] : offsets[0];
      if (next) setActiveId(next.id);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [toc]);

  const date = new Date(publishedAt).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="bg-white pt-12 pb-20">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-6">
        {/* Header */}
        <header className="mb-12 max-w-3xl">
          {category && (
            <span
              className="inline-block rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground"
              style={{ fontFamily: "var(--font-maison-neue-extended)" }}
            >
              {category}
            </span>
          )}
          <h1
            className="mt-5 text-[34px] lg:text-[52px] leading-[1.1] text-foreground"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            {title}
          </h1>
          <p
            className="mt-5 text-lg text-muted-foreground leading-relaxed"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            {description}
          </p>
          <div
            className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <User size={14} /> {author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} /> {date}
            </span>
            <span>· {readingMinutes} min de lecture</span>
          </div>
        </header>

        {coverImage && (
          <div className="mb-12 max-w-5xl rounded-3xl overflow-hidden aspect-[16/8]">
            <img
              src={coverImage}
              alt={coverAlt ?? title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Layout: TOC | Article | Sticky banner */}
        <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)_300px] gap-10">
          {/* TOC left */}
          <aside className="hidden lg:block">
            <div className="sticky top-[110px]">
              <p
                className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-4"
                style={{ fontFamily: "var(--font-maison-neue-extended)" }}
              >
                Sommaire
              </p>
              <nav>
                <ul className="space-y-2.5 border-l border-border">
                  {toc.map((item) => (
                    <li key={item.id} className="-ml-px">
                      <a
                        href={`#${item.id}`}
                        className={`block border-l-2 pl-4 py-1 text-[13px] leading-snug transition-colors ${
                          activeId === item.id
                            ? "border-green-deep text-foreground font-semibold"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                        style={{ fontFamily: "var(--font-maison-neue)" }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Article body */}
          <div className="prose-fe max-w-2xl text-foreground text-[17px]">{children}</div>

          {/* Sticky SuperIndep banner right */}
          <aside className="hidden lg:block">
            <div className="sticky top-[110px] space-y-5">
              <div
                className="rounded-3xl p-6 text-white overflow-hidden relative"
                style={{ background: "#1e0f58" }}
              >
                <span
                  className="text-[11px] uppercase tracking-[0.18em]"
                  style={{
                    color: "#ff779b",
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Plateforme agréée
                </span>
                <p
                  className="mt-1 text-2xl"
                  style={{
                    fontFamily: "var(--font-ginto-nord)",
                    fontWeight: 500,
                  }}
                >
                  superindep<span style={{ color: "#ff779b" }}>.</span>
                </p>
                <p
                  className="mt-3 text-sm text-white/85 leading-snug"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  La facturation électronique conforme 2026, vraiment gratuite.
                  Émission, réception, archivage : 0 € à vie.
                </p>
                <ul
                  className="mt-4 space-y-1.5 text-sm text-white/85"
                  style={{ fontFamily: "var(--font-maison-neue)" }}
                >
                  <li>✓ Conforme réforme 2026-2027</li>
                  <li>✓ Format Factur-X par défaut</li>
                  <li>✓ Sans abonnement, sans CB</li>
                </ul>
                <a
                  href="/logiciel-facturation-electronique-gratuit"
                  className="mt-5 block rounded-full px-5 py-2.5 text-center text-sm font-bold transition-opacity hover:opacity-90"
                  style={{
                    background: "#ff779b",
                    color: "#1e0f58",
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Créer mon compte
                </a>
                <p className="mt-3 text-[11px] text-white/55 text-center">
                  100% gratuit · Compte créé en 2 min
                </p>
              </div>

              <div className="rounded-2xl bg-beige p-5">
                <p
                  className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
                  style={{ fontFamily: "var(--font-maison-neue-extended)" }}
                >
                  À lire aussi
                </p>
                <ul className="mt-3 space-y-3">
                  <li>
                    <a
                      href="/blog/calendrier-facturation-electronique-2026-2027"
                      className="block text-sm font-semibold text-foreground hover:text-green-deep"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      Calendrier 2026-2027 : qui est concerné, quand ?
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog/comparatif-logiciels-facturation-electronique-gratuits"
                      className="block text-sm font-semibold text-foreground hover:text-green-deep"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      Comparatif des logiciels gratuits 2026
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog/auto-entrepreneur-franchise-tva-facturation-electronique"
                      className="block text-sm font-semibold text-foreground hover:text-green-deep"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      Auto-entrepreneur en franchise TVA : suis-je concerné ?
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export function BlogInlineCTA({
  title,
  body,
  cta = "Tester Superindep gratuitement",
  href = "https://superindep.fr",
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
}) {
  return (
    <div
      className="not-prose my-8 rounded-2xl border-2 border-green/40 bg-mint/40 p-5 lg:p-6"
    >
      <p
        className="text-[11px] uppercase tracking-[0.18em] text-green-deep mb-2"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        💡 Conseil de l'équipe
      </p>
      <p
        className="text-lg font-semibold text-foreground"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        {title}
      </p>
      <p
        className="mt-2 text-base text-foreground/85"
        style={{ fontFamily: "var(--font-maison-neue)" }}
      >
        {body}
      </p>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener" : undefined}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        {cta} →
      </a>
    </div>
  );
}
