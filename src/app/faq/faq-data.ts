export type FaqItem = { q: string; a: string };
export type FaqSection = { section: string; intro?: string; items: FaqItem[] };

export const allFaqs: FaqSection[] = [
  {
    section: "Réforme générale",
    intro:
      "Le cadre, les dates et les acteurs de la réforme française de la facturation électronique.",
    items: [
      {
        q: "Qu'est-ce que la facturation électronique au sens de la réforme française ?",
        a: "Une facture électronique est un document structuré (XML, ou PDF + XML au format Factur-X) émis, transmis et reçu de manière dématérialisée via une Plateforme Agréée (PA). Un PDF classique envoyé par email n'est pas considéré comme une facture électronique au sens de la loi.",
      },
      {
        q: "Quand entre en vigueur la réforme de la facturation électronique ?",
        a: "Deux dates clés : le 1er septembre 2026, toutes les entreprises assujetties à la TVA doivent pouvoir recevoir des factures électroniques, et les grandes entreprises et ETI doivent les émettre. Le 1er septembre 2027, l'obligation d'émission s'étend aux PME, TPE et micro-entreprises.",
      },
      {
        q: "Qui est concerné par la facturation électronique en France ?",
        a: "Toutes les entreprises établies en France et assujetties à la TVA, y compris les auto-entrepreneurs en franchise en base de TVA. Les transactions B2B domestiques sont concernées par l'e-invoicing ; le B2C et l'international relèvent de l'e-reporting.",
      },
      {
        q: "Quelle est la différence entre PA, OD et PPF ?",
        a: "La PA (Plateforme Agréée, anciennement PDP) est immatriculée par la DGFiP et peut émettre, recevoir et transmettre des e-factures. L'OD (Opérateur de Dématérialisation) est un prestataire technique qui doit transiter par une PA. Le PPF est l'annuaire officiel central de routage entre PA.",
      },
      {
        q: "Le PPF est-il toujours gratuit ?",
        a: "Le PPF n'émet plus de factures gratuitement. Depuis octobre 2024, il est recentré sur deux missions : annuaire central et concentrateur de données pour la DGFiP. Toutes les entreprises doivent passer par une PA privée pour émettre.",
      },
      {
        q: "Quels formats sont autorisés pour les factures électroniques ?",
        a: "Trois formats normés : Factur-X (PDF/A-3 + XML, lisible humain et machine), UBL et CII. Factur-X est devenu le standard de fait en France. Les PA doivent supporter ces trois formats au minimum.",
      },
      {
        q: "Quelles sont les nouvelles mentions obligatoires en 2026 ?",
        a: "Quatre nouvelles mentions s'ajoutent : le numéro SIREN du client, l'adresse de livraison si différente du siège, la nature de l'opération (livraison de biens / prestation de services / mixte), et l'option pour le paiement de la TVA d'après les débits le cas échéant.",
      },
      {
        q: "Qu'est-ce que l'e-reporting et qui est concerné ?",
        a: "L'e-reporting est la transmission à la DGFiP des données de transactions qui ne sont pas couvertes par l'e-invoicing : ventes B2C, ventes à des entreprises étrangères, et données de paiement. Il est obligatoire en parallèle de l'e-invoicing aux mêmes échéances.",
      },
    ],
  },
  {
    section: "Auto-entrepreneurs",
    intro:
      "Cas pratiques pour les micro-entrepreneurs et auto-entrepreneurs en franchise en base de TVA.",
    items: [
      {
        q: "Suis-je concerné si je suis auto-entrepreneur en franchise de TVA ?",
        a: "Oui. La franchise en base de TVA n'exonère pas de la facturation électronique. Vous devez pouvoir recevoir des e-factures au 1er septembre 2026, et émettre les vôtres au 1er septembre 2027.",
      },
      {
        q: "Dois-je avoir un logiciel de facturation pour être conforme ?",
        a: "Pas n'importe lequel : il doit transiter par une PA immatriculée par la DGFiP. Notre logiciel est gratuit et conforme. Vous pouvez aussi passer par votre expert-comptable s'il a un partenariat PA.",
      },
      {
        q: "Que se passe-t-il pour mes clients particuliers ?",
        a: "Les transactions B2C ne passent pas par une PA mais relèvent de l'e-reporting. Vous devrez transmettre périodiquement à la DGFiP les données de vos ventes aux particuliers, via votre PA ou logiciel.",
      },
      {
        q: "Faut-il afficher la mention 'TVA non applicable, art. 293 B du CGI' sur les factures électroniques ?",
        a: "Oui, exactement comme avant. La franchise en base de TVA reste une mention obligatoire sur la facture, même au format Factur-X. Le logiciel l'ajoute automatiquement si vous renseignez votre régime fiscal.",
      },
      {
        q: "Combien de temps dois-je conserver mes factures électroniques ?",
        a: "10 ans à valeur probante, comme pour les factures papier (article L. 123-22 du Code de commerce). L'archivage est inclus gratuitement dans notre logiciel.",
      },
      {
        q: "Et si je ne fais quasi pas de factures par an ?",
        a: "L'obligation s'applique dès la première facture émise à un client professionnel. Aucun seuil minimum. La bonne nouvelle : notre logiciel reste gratuit même pour 1 facture par an.",
      },
    ],
  },
  {
    section: "Outils & logiciels",
    intro:
      "Comment choisir un logiciel conforme et compatible avec votre stack actuelle.",
    items: [
      {
        q: "Comment choisir une Plateforme Agréée (PA) ?",
        a: "Vérifiez que l'éditeur figure dans la liste officielle des PA immatriculées par la DGFiP. Regardez ensuite les formats supportés (Factur-X minimum, idéalement UBL et CII), la qualité de l'annuaire entreprises, l'archivage 10 ans, et la transparence tarifaire.",
      },
      {
        q: "Existe-t-il un logiciel 100% gratuit et conforme ?",
        a: "Oui. FacturationÉlectroniqueGratuite.fr est gratuit, sans freemium piégé, conforme : transit via PA, format Factur-X par défaut, mentions obligatoires automatiques, archivage 10 ans inclus.",
      },
      {
        q: "Mon expert-comptable peut-il continuer à utiliser ses outils ?",
        a: "Oui, à condition que ces outils transitent par une PA pour l'émission B2B. La plupart des logiciels comptables ont annoncé un partenariat PA. Notre logiciel s'intègre via export Factur-X / UBL standard.",
      },
      {
        q: "Puis-je utiliser plusieurs PA en même temps ?",
        a: "Oui. Le PPF gère le routage entre PA. Vous pouvez par exemple utiliser une PA pour vos émissions et une autre via votre expert-comptable pour la collecte ; tout reste interopérable.",
      },
      {
        q: "Quelles intégrations sont nécessaires côté outils existants ?",
        a: "Il faut surtout pouvoir importer vos contacts (annuaire SIREN), exporter vos factures au format Factur-X / UBL, et idéalement avoir une API ou un connecteur vers votre logiciel comptable. Les principaux outils du marché (Sage, Pennylane, etc.) sont compatibles.",
      },
      {
        q: "Mes anciennes factures PDF sont-elles à reprendre ?",
        a: "Non. La réforme s'applique aux factures émises à partir des dates d'entrée en vigueur. Vos archives antérieures restent valides au format papier ou PDF, à conserver 10 ans.",
      },
      {
        q: "Faut-il signer électroniquement les factures Factur-X ?",
        a: "Pas obligatoirement si vous passez par une PA agréée : la PA garantit la valeur probante via piste d'audit fiable. La signature électronique reste possible mais redondante dans ce cadre.",
      },
      {
        q: "Comment connaître la PA de mon client pour lui envoyer une facture ?",
        a: "Le PPF agit comme annuaire central : votre PA interroge le PPF avec le SIREN du client et obtient la PA destinataire. Le routage est invisible pour vous — vous indiquez juste le SIREN.",
      },
    ],
  },
  {
    section: "Sanctions & non-conformité",
    intro:
      "Ce que vous risquez en cas de non-respect, et comment l'éviter sans stress.",
    items: [
      {
        q: "Quelles sanctions en cas de non-émission d'une facture électronique ?",
        a: "Amende de 15 € par facture, plafonnée à 15 000 € par année civile. Une clause de bienveillance est prévue pour la première infraction sur 4 ans, à condition de régulariser sous 30 jours.",
      },
      {
        q: "Et pour l'e-reporting non transmis ?",
        a: "Amende de 250 € par transmission manquante, plafonnée à 15 000 € par année civile. Idem : clause de bienveillance la première fois.",
      },
      {
        q: "Que se passe-t-il si j'envoie un PDF classique après le 1er septembre 2026 ?",
        a: "Si vous êtes émetteur en GE ou ETI, votre facture est juridiquement non conforme. Sanction de 15 € par facture, plafonnée à 15 000 €/an. À partir du 1er septembre 2027, cela s'étend aux PME et auto-entrepreneurs.",
      },
      {
        q: "Y a-t-il un risque de redressement TVA en cas de non-conformité ?",
        a: "Oui. Une facture non conforme peut être rejetée comme justificatif de TVA déductible côté client, et exposer l'émetteur à une remise en cause de la déduction. L'enjeu n'est donc pas que l'amende administrative.",
      },
      {
        q: "Comment éviter tout risque ?",
        a: "Trois étapes simples : (1) choisir un logiciel passant par une PA agréée, (2) renseigner correctement les mentions obligatoires (notamment SIREN client et nature d'opération), (3) tester l'émission sur quelques factures avant la date d'entrée en vigueur. Notre logiciel automatise les trois.",
      },
    ],
  },
];
