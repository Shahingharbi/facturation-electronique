export const freelanceFaq: { question: string; answer: string }[] = [
  {
    question: "Mes clients vont-ils refuser mes PDF en 2026 ?",
    answer:
      "À partir de septembre 2026, vos clients corporate (grandes entreprises et ETI) ne pourront recevoir que des factures via une Plateforme Agréée. Un PDF par email ne suffira plus. À partir de septembre 2027, c'est valable pour tous les clients B2B. Anticiper, c'est sécuriser vos missions et vos paiements.",
  },
  {
    question: "Comment gérer les paiements en plusieurs fois ?",
    answer:
      "Notre logiciel gère les acomptes, les factures intermédiaires et les soldes. Chaque facture peut référencer une commande ou une facture précédente, comme l'exigent les nouvelles règles. Le suivi des encaissements est intégré : vous voyez en un coup d'œil ce qui est payé, ce qui est en retard.",
  },
  {
    question: "Puis-je continuer à utiliser Notion + Stripe ?",
    answer:
      "Pour gérer vos clients et encaisser, oui. Mais pour émettre une facture conforme à la réforme 2026, vous devez passer par un format structuré (Factur-X, UBL ou CII) transmis via une PA. Notion ou un PDF Stripe ne génère pas ces formats. Notre logiciel s'occupe de cette couche conforme — vous gardez vos outils de prospection.",
  },
  {
    question: "Factur-X c'est compliqué ?",
    answer:
      "Pas du tout, et vous n'avez rien à coder. Factur-X, c'est juste un PDF qui contient en plus un fichier XML invisible avec les données de la facture. Vous le voyez comme un PDF normal, votre client aussi, et la machine peut le lire automatiquement. Notre logiciel le génère pour vous en un clic.",
  },
  {
    question: "Et pour les missions internationales (e-reporting) ?",
    answer:
      "Pour vos clients hors UE ou aux particuliers (B2C), vous n'émettez pas de facture électronique au sens strict, mais vous devez transmettre les données à l'administration : c'est l'e-reporting. Notre logiciel sépare automatiquement vos opérations e-invoicing (clients pro France) et e-reporting (international + B2C) pour rester conforme sans réfléchir.",
  },
];
