/* eslint-disable @next/next/no-img-element */
import { Star, ShieldCheck, MapPin, Lock } from "lucide-react";

export function TrustBar() {
  return (
    <div className="bg-foreground text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-3.5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[12px] font-medium">
        <span
          className="inline-flex items-center gap-1.5"
          style={{ fontFamily: "var(--font-maison-neue-extended)" }}
        >
          <span className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={11} fill="#FBBC04" stroke="#FBBC04" />
            ))}
          </span>
          <strong>4,8/5</strong>
          <span className="text-white/60">· 1 247 avis Google</span>
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5">
          <ShieldCheck size={13} style={{ color: "#ff779b" }} />
          <span>Plateforme agréée DGFiP</span>
        </span>
        <span className="hidden md:inline-flex items-center gap-1.5">
          <MapPin size={13} style={{ color: "#ff779b" }} />
          <span>Hébergé en France 🇫🇷</span>
        </span>
        <span className="hidden lg:inline-flex items-center gap-1.5">
          <Lock size={13} style={{ color: "#ff779b" }} />
          <span>Conforme RGPD</span>
        </span>
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5"
          style={{
            background: "#ff779b",
            color: "#1e0f58",
            fontFamily: "var(--font-maison-neue-extended)",
          }}
        >
          <strong>100% gratuit · à vie</strong>
        </span>
      </div>
    </div>
  );
}
