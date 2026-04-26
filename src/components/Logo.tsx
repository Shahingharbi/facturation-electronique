type LogoProps = {
  variant?: "default" | "white";
  className?: string;
};

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const wordColor = variant === "white" ? "#ffffff" : "#1e0f58";
  const dotColor = "#ff779b";
  const sub = variant === "white" ? "text-white/65" : "text-foreground/55";

  return (
    <a
      href="/"
      aria-label="Superindep — Facturation électronique gratuite"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline">
          <span
            className="text-[22px] tracking-[-0.02em]"
            style={{
              fontFamily: "var(--font-ginto-nord)",
              fontWeight: 500,
              color: wordColor,
            }}
          >
            superindep
          </span>
          <span
            aria-hidden
            className="ml-0.5 inline-block h-[7px] w-[7px] rounded-full"
            style={{ background: dotColor }}
          />
        </span>
        <span
          className={`mt-0.5 text-[10px] uppercase tracking-[0.16em] ${sub}`}
          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
        >
          Facturation électronique gratuite
        </span>
      </span>
    </a>
  );
}
