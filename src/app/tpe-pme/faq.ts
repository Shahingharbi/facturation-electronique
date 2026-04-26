export const tpePmeFaq: { question: string; answer: string }[] = [
  {
    question: "Le logiciel est-il compatible avec mon expert-comptable ?",
    answer:
      "Oui. Nous exportons en CSV, FEC et nous proposons un accès lecture pour votre cabinet comptable. Les factures émises sont aussi disponibles au format UBL ou CII, formats standards utilisés par les outils comptables professionnels (Pennylane, Cegid, Sage, etc.).",
  },
  {
    question: "Le logiciel est-il multi-utilisateurs ?",
    answer:
      "Oui, vous pouvez inviter autant de collaborateurs que nécessaire (commercial, compta, dirigeant). Chacun a un rôle (admin, éditeur, lecteur) et un journal d'actions trace toutes les modifications, comme l'exigent les bonnes pratiques de contrôle interne.",
  },
  {
    question: "Et si je dépasse le seuil PME en cours d'année ?",
    answer:
      "Pas de souci : la plateforme s'adapte. Le seuil PME (250 salariés, 50 M€ CA, 43 M€ bilan) ne change pas vos formats — vous restez sur Factur-X / UBL / CII. Ce qui change, c'est le calendrier d'obligation d'émission, qui est anticipé pour les ETI/GE (1er septembre 2026 au lieu de 2027).",
  },
  {
    question: "Comment migrer mon historique de factures ?",
    answer:
      "Vous pouvez importer vos factures existantes en CSV ou en bulk PDF (avec extraction automatique des données). Les factures historiques restent en mode « archive » — l'obligation de format électronique ne s'applique qu'aux factures émises après votre date d'entrée dans le dispositif.",
  },
  {
    question: "Quelle différence entre OD (Opérateur de Dématérialisation) et PA (Plateforme Agréée) ?",
    answer:
      "Une PA est immatriculée par l'État et peut transmettre des factures électroniques de bout en bout (émission, transmission, réception). Un OD ne peut pas le faire seul : il doit s'appuyer sur une PA. Pour être 100% conforme, choisissez une PA — comme la nôtre. Le PPF (Portail Public de Facturation), lui, n'émet plus de factures depuis octobre 2024.",
  },
];
