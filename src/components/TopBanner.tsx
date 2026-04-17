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
    <div className="fixed top-0 left-0 right-0 z-50 bg-black text-white h-[52px] flex items-center justify-center px-6">
      <p
        className="text-sm font-semibold tracking-tight"
        style={{ fontFamily: "var(--font-maison-neue-extended)" }}
      >
        Essai gratuit 14 jours, sans engagement, sans carte bancaire
      </p>
      <a
        href="#pricing"
        className="ml-6 border border-white rounded-full px-6 py-1.5 text-sm text-white hover:bg-white hover:text-black transition-colors duration-200"
      >
        Commencer maintenant
      </a>
      <button
        onClick={() => {
          setVisible(false);
          onDismiss();
        }}
        className="absolute right-6 text-white hover:opacity-70 transition-opacity"
        aria-label="Fermer la bannière"
      >
        <X size={16} />
      </button>
    </div>
  );
}
