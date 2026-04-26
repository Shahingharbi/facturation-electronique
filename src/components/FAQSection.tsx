"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "La facturation électronique est-elle obligatoire pour les auto-entrepreneurs ?",
    a: "Oui. Tous les assujettis à la TVA — y compris les auto-entrepreneurs en franchise en base de TVA — sont concernés. Vous devez pouvoir recevoir des factures électroniques au 1er septembre 2026 et émettre les vôtres au 1er septembre 2027.",
  },
  {
    q: "Le PPF (Portail Public de Facturation) est-il toujours gratuit ?",
    a: "Le PPF n'émet plus de factures gratuitement. Depuis l'annonce DGFiP d'octobre 2024, il est recentré sur deux missions : annuaire central et concentrateur de données pour la DGFiP. Toutes les entreprises doivent passer par une PA (Plateforme Agréée) privée pour émettre.",
  },
  {
    q: "Existe-t-il un logiciel 100% gratuit ET conforme à la réforme 2026 ?",
    a: "Oui : Superindep, plateforme agréée, propose une facturation électronique 100% gratuite. Pas de freemium piégé, pas de carte bancaire. Transit via PA, format Factur-X par défaut, mentions obligatoires automatiques, archivage 10 ans inclus.",
  },
  {
    q: "Quelle est la différence entre PA, OD et PPF ?",
    a: "La PA (Plateforme Agréée, anciennement PDP) est immatriculée par la DGFiP et peut émettre, recevoir et transmettre des e-factures à la DGFiP. L'OD (Opérateur de Dématérialisation) est un prestataire technique qui doit transiter par une PA. Le PPF est l'annuaire officiel de routage entre PA.",
  },
  {
    q: "Quelles sont les nouvelles mentions obligatoires en 2026 ?",
    a: "Quatre nouvelles mentions s'ajoutent : le numéro SIREN du client, l'adresse de livraison si différente du siège, la nature de l'opération (livraison de biens / prestation de services / mixte), et l'option pour le paiement de la TVA d'après les débits le cas échéant.",
  },
  {
    q: "Que se passe-t-il si j'envoie un PDF classique après le 1er septembre 2026 ?",
    a: "Si vous êtes émetteur en GE ou ETI, votre facture sera juridiquement non conforme. Sanction : 50 € par facture, plafonnée à 15 000 €/an. Une clause de bienveillance est prévue pour la première infraction sur 4 ans, à condition de régulariser sous 30 jours.",
  },
  {
    q: "Comment choisir une Plateforme Agréée ?",
    a: "Vérifiez d'abord que l'éditeur figure dans la liste officielle des PA immatriculées par la DGFiP. Ensuite, regardez les formats supportés (Factur-X minimum, idéalement UBL et CII), la qualité de l'annuaire entreprises, l'archivage 10 ans, et la transparence tarifaire.",
  },
  {
    q: "Mon expert-comptable peut-il continuer à utiliser ses outils ?",
    a: "Oui, à condition que ces outils transitent par une PA pour l'émission B2B. La plupart des logiciels de comptabilité ont annoncé un partenariat avec une PA. Notre logiciel s'intègre via export Factur-X / UBL standard.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 lg:py-[86px]" id="faq">
      <div className="mx-auto max-w-[920px] px-6">
        <div className="text-center mb-12">
          <span
            className="inline-block rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
            style={{ fontFamily: "var(--font-maison-neue-extended)" }}
          >
            FAQ
          </span>
          <h2
            className="mt-4 text-3xl lg:text-[40px] lg:leading-[48px]"
            style={{ fontFamily: "var(--font-ginto-nord)", fontWeight: 500 }}
          >
            Questions fréquentes sur la réforme.
          </h2>
          <p
            className="text-base text-muted-foreground mt-4 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Les réponses concrètes que vous cherchez sur la facturation
            électronique. Si votre question n&apos;est pas listée,{" "}
            <a
              href="/contact"
              className="underline underline-offset-4 hover:text-foreground"
            >
              contactez-nous
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-border border-t border-b border-border">
          {faqs.map((faq, idx) => {
            const isOpen = open === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-start justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className="text-base lg:text-lg text-foreground"
                    style={{
                      fontFamily: "var(--font-maison-neue-extended)",
                      fontWeight: 600,
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className={`mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-foreground text-white"
                        : "bg-foreground/5 text-foreground"
                    }`}
                  >
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                {isOpen && (
                  <p
                    className="pb-6 pr-10 text-base text-muted-foreground leading-relaxed"
                    style={{ fontFamily: "var(--font-maison-neue)" }}
                  >
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p
            className="text-sm text-muted-foreground mb-4"
            style={{ fontFamily: "var(--font-maison-neue)" }}
          >
            Vous avez encore des questions ?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
            style={{
              background: "#1e0f58",
              fontFamily: "var(--font-maison-neue-extended)",
            }}
          >
            Contactez l&apos;équipe Superindep →
          </a>
        </div>
      </div>
    </section>
  );
}

export const homepageFaqs = faqs;
