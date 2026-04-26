"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function TopBanner({
  onDismiss,
}: {
  onDismiss: () => void;
}) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 text-white"
      style={{
        background: "#1e0f58",
        height: 52,
      }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <span
            className="hidden sm:inline rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider"
            style={{
              background: "#ff779b",
              color: "#1e0f58",
              fontFamily: "var(--font-maison-neue-extended)",
            }}
          >
            100% gratuit
          </span>
          <p
            className="text-[13px] sm:text-sm font-medium"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            <span className="hidden md:inline">Émettez vos factures électroniques 2026 — </span>
            <span style={{ color: "#ff779b" }}>0 €, sans abonnement, sans CB.</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            onDismiss();
          }}
          aria-label="Fermer la bannière"
          className="p-1.5 -mr-1 hover:opacity-70 transition-opacity"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
