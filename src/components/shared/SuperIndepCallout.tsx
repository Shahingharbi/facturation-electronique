type Variant = "default" | "compact" | "inline";

const SUPERINDEP_BG = "#1e0f58";
const SUPERINDEP_PINK = "#ff779b";

export function SuperIndepCallout({
  variant = "default",
  title,
  subtitle,
  ctaLabel = "Créer mon compte gratuit",
  ctaHref = "/logiciel-facturation-electronique-gratuit",
}: {
  variant?: Variant;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const heading =
    title ?? "Superindep, votre plateforme agréée pour la facturation électronique";
  const sub =
    subtitle ??
    "100% gratuit, conforme à la réforme 2026-2027. Émission, réception et archivage inclus. Pensé pour les indépendants français.";

  if (variant === "inline") {
    return (
      <a
        href={ctaHref}
        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
        style={{
          background: SUPERINDEP_BG,
          fontFamily: "var(--font-maison-neue-extended)",
        }}
      >
        {ctaLabel} →
      </a>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className="rounded-2xl p-5 text-white"
        style={{ background: SUPERINDEP_BG }}
      >
        <p
          className="text-[11px] uppercase tracking-[0.18em]"
          style={{
            color: SUPERINDEP_PINK,
            fontFamily: "var(--font-maison-neue-extended)",
          }}
        >
          Plateforme agréée
        </p>
        <p
          className="mt-2 text-base font-semibold"
          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
        >
          {heading}
        </p>
        <p className="mt-2 text-sm text-white/85" style={{ fontFamily: "var(--font-maison-neue)" }}>
          {sub}
        </p>
        <a
          href={ctaHref}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold"
          style={{
            background: SUPERINDEP_PINK,
            color: SUPERINDEP_BG,
            fontFamily: "var(--font-maison-neue-extended)",
          }}
        >
          {ctaLabel} →
        </a>
      </div>
    );
  }

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-[1280px] px-6">
        <div
          className="rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center gap-6 text-white"
          style={{ background: SUPERINDEP_BG }}
        >
          <div className="flex-1">
            <p
              className="text-xs uppercase tracking-[0.2em]"
              style={{
                color: SUPERINDEP_PINK,
                fontFamily: "var(--font-maison-neue-extended)",
              }}
            >
              Plateforme agréée · 100% gratuit
            </p>
            <h2
              className="mt-2 text-2xl lg:text-[32px] leading-tight"
              style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
            >
              {heading}
            </h2>
            <p
              className="mt-3 text-base text-white/85 max-w-2xl"
              style={{ fontFamily: "var(--font-maison-neue)" }}
            >
              {sub}
            </p>
          </div>
          <a
            href={ctaHref}
            className="rounded-full px-7 py-3.5 text-sm font-bold whitespace-nowrap"
            style={{
              background: SUPERINDEP_PINK,
              color: SUPERINDEP_BG,
              fontFamily: "var(--font-maison-neue-extended)",
            }}
          >
            {ctaLabel} →
          </a>
        </div>
      </div>
    </section>
  );
}
