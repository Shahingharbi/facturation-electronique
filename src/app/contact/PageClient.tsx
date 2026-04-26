"use client";

import { useState, type FormEvent } from "react";
import { Mail, Building, FileText, ArrowRight } from "lucide-react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const contactCards = [
  {
    icon: Mail,
    title: "Support général",
    description:
      "Une question sur la facturation, la conformité, la création de compte ou un bug.",
    email: "contact@facturationelectroniquegratuite.fr",
  },
  {
    icon: Building,
    title: "Partenariats",
    description:
      "Vous êtes éditeur, expert-comptable ou cabinet ? Parlons intégration et co-marketing.",
    email: "partnerships@facturationelectroniquegratuite.fr",
  },
  {
    icon: FileText,
    title: "Presse & média",
    description:
      "Demande d'interview, kit presse ou question sur la réforme à destination de votre rédaction.",
    email: "press@facturationelectroniquegratuite.fr",
  },
];

export function PageClient() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <TopBanner onDismiss={() => setBannerVisible(false)} />
      <div style={{ paddingTop: bannerVisible ? 52 : 0 }}>
        <Navbar bannerVisible={bannerVisible} />
        <main>
          <section className="bg-beige">
            <div className="mx-auto max-w-[1280px] px-6 py-20">
              <span
                className="inline-block rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground"
                style={{
                  fontFamily: "var(--font-maison-neue-extended)",
                }}
              >
                Contact
              </span>
              <h1
                className="mt-5 text-[40px] lg:text-[60px] leading-[1.05] text-foreground max-w-3xl"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Parlons facturation électronique
              </h1>
              <p
                className="mt-5 text-lg text-muted-foreground max-w-2xl"
                style={{ fontFamily: "var(--font-maison-neue)" }}
              >
                Notre équipe basée en France vous répond généralement sous
                24h ouvrées. Choisissez le canal qui correspond à votre
                besoin, ou écrivez-nous via le formulaire.
              </p>
            </div>
          </section>

          <section className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-[1280px] px-6">
              <div className="grid gap-10 lg:grid-cols-2">
                {/* Left: cards */}
                <div className="space-y-5">
                  {contactCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={card.email}
                        className="rounded-2xl border border-border bg-white p-6"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-mint">
                            <Icon size={18} className="text-foreground" />
                          </div>
                          <div className="flex-1">
                            <h2
                              className="text-lg text-foreground"
                              style={{
                                fontFamily:
                                  "var(--font-maison-neue-extended)",
                                fontWeight: 600,
                              }}
                            >
                              {card.title}
                            </h2>
                            <p
                              className="mt-1.5 text-sm text-muted-foreground leading-relaxed"
                              style={{
                                fontFamily: "var(--font-maison-neue)",
                              }}
                            >
                              {card.description}
                            </p>
                            <a
                              href={`mailto:${card.email}`}
                              className="mt-3 inline-block text-sm font-semibold text-green-deep underline underline-offset-4 hover:text-foreground"
                              style={{
                                fontFamily: "var(--font-maison-neue)",
                              }}
                            >
                              {card.email}
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div
                    className="rounded-2xl p-6 text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #1E1068 0%, #2c1788 60%, #DA5175 110%)",
                    }}
                  >
                    <p
                      className="text-[11px] uppercase tracking-[0.18em] text-white/70"
                      style={{
                        fontFamily: "var(--font-maison-neue-extended)",
                      }}
                    >
                      Question fiscale ?
                    </p>
                    <p
                      className="mt-2 text-base font-semibold"
                      style={{
                        fontFamily: "var(--font-maison-neue-extended)",
                      }}
                    >
                      Parlez à un conseiller Superindep
                    </p>
                    <p
                      className="mt-2 text-sm text-white/85"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      Pour les questions URSSAF, TVA, CFE ou choix de régime
                      fiscal, l&apos;équipe Superindep prend le relais — audit
                      gratuit à l&apos;inscription.
                    </p>
                    <a
                      href="https://superindep.fr"
                      target="_blank"
                      rel="noopener"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-white underline underline-offset-4 hover:text-white/80"
                      style={{
                        fontFamily: "var(--font-maison-neue-extended)",
                      }}
                    >
                      Découvrir Superindep <ArrowRight size={14} />
                    </a>
                  </div>
                </div>

                {/* Right: form */}
                <div className="rounded-3xl border border-border bg-white p-8 lg:p-10">
                  <h2
                    className="text-2xl lg:text-3xl text-foreground"
                    style={{
                      fontFamily: "var(--font-ginto-nord)",
                      fontWeight: 500,
                    }}
                  >
                    Écrivez-nous
                  </h2>
                  <p
                    className="mt-3 text-sm text-muted-foreground"
                    style={{ fontFamily: "var(--font-maison-neue)" }}
                  >
                    On lit chaque message et on répond sous 24h ouvrées.
                  </p>

                  {submitted ? (
                    <div
                      className="mt-6 rounded-2xl border-2 border-green/40 bg-mint/40 p-5"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      <p className="font-semibold text-foreground">
                        Merci, message bien reçu.
                      </p>
                      <p className="mt-1 text-sm text-foreground/85">
                        Vous recevrez une réponse de notre équipe à
                        l&apos;adresse indiquée. À très vite.
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="mt-6 space-y-4"
                      style={{ fontFamily: "var(--font-maison-neue)" }}
                    >
                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-sm font-semibold text-foreground mb-1.5"
                        >
                          Sujet
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-green/40"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Choisir un sujet
                          </option>
                          <option value="support">Support général</option>
                          <option value="conformity">
                            Question conformité 2026
                          </option>
                          <option value="partnership">Partenariat</option>
                          <option value="press">Presse & média</option>
                          <option value="other">Autre</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-foreground mb-1.5"
                        >
                          Votre email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="vous@exemple.fr"
                          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-green/40"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-semibold text-foreground mb-1.5"
                        >
                          Votre message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          placeholder="Posez votre question ou décrivez votre besoin…"
                          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-green/40 resize-vertical"
                        />
                      </div>

                      <button
                        type="submit"
                        className="rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
                        style={{
                          fontFamily: "var(--font-maison-neue-extended)",
                        }}
                      >
                        Envoyer le message
                      </button>

                      <p className="text-xs text-muted-foreground">
                        En envoyant ce formulaire, vous acceptez notre{" "}
                        <a
                          href="/politique-confidentialite"
                          className="underline underline-offset-2 hover:text-foreground"
                        >
                          politique de confidentialité
                        </a>
                        .
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-beige py-16">
            <div className="mx-auto max-w-[1280px] px-6 text-center">
              <h2
                className="text-2xl lg:text-3xl text-foreground"
                style={{
                  fontFamily: "var(--font-ginto-nord)",
                  fontWeight: 500,
                }}
              >
                Ou trouvez votre réponse ailleurs
              </h2>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="/faq"
                  className="rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-white hover:bg-foreground/85 transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Voir la FAQ complète
                </a>
                <a
                  href="/blog"
                  className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Lire les guides
                </a>
                <a
                  href="/tarifs"
                  className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Voir les tarifs
                </a>
                <a
                  href="/logiciel-facturation-electronique-gratuit"
                  className="rounded-full border border-border bg-white px-7 py-3.5 text-sm font-bold text-foreground hover:bg-beige-dark transition-colors"
                  style={{
                    fontFamily: "var(--font-maison-neue-extended)",
                  }}
                >
                  Créer mon compte gratuit
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
