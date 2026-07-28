import type { Metadata } from "next";
import { Ambiance } from "@/components/Ambiance";
import { DemandeWhatsapp } from "@/components/DemandeWhatsapp";
import { Reveal } from "@/components/Reveal";
import { lienWhatsapp, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contactez ${site.nom} à ${site.adresse.ville} : ${site.telephoneAffiche}, ${site.email}. Devis gratuit par WhatsApp.`,
};

export default function PageContact() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pb-12 pt-32 sm:px-8 sm:pt-40">
        <Ambiance />

        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.22em] text-sauge-600">
              <span className="h-px w-8 bg-or-400" />
              Contact
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.06] text-sauge-900 texte-equilibre">
              Le plus simple, c'est WhatsApp
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-sauge-700 texte-joli">
              C'est là que je réponds le plus vite, et c'est aussi là qu'on peut
              s'envoyer des photos d'inspiration sans se compliquer la vie.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="space-y-8">
              <Bloc titre="L'atelier">
                <p className="leading-relaxed">
                  {site.adresse.rue}
                  <br />
                  {site.adresse.codePostal} {site.adresse.ville}
                  <br />
                  <span className="text-sauge-600">
                    Commune d'{site.adresse.commune}, {site.adresse.pays}
                  </span>
                </p>
                <a
                  href={site.adresse.plan}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lien-souligne mt-4 inline-block text-[14px] text-sauge-700 hover:text-sauge-900"
                >
                  Ouvrir dans Google Maps
                </a>
              </Bloc>

              <Bloc titre="Me joindre">
                <ul className="space-y-2.5">
                  <li>
                    <a
                      href={lienWhatsapp(
                        `Bonjour ${site.nom} ! Je vous écris depuis votre site.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lien-souligne text-sauge-800 hover:text-sauge-900"
                    >
                      WhatsApp — {site.telephoneAffiche}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:+${site.whatsapp}`}
                      className="lien-souligne text-sauge-800 hover:text-sauge-900"
                    >
                      Par téléphone
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="lien-souligne break-all text-sauge-800 hover:text-sauge-900"
                    >
                      {site.email}
                    </a>
                  </li>
                </ul>
              </Bloc>

              <Bloc titre="Les horaires">
                <dl className="space-y-2.5">
                  {site.horaires.map((h) => (
                    <div key={h.jour} className="flex justify-between gap-6">
                      <dt>{h.jour}</dt>
                      <dd className="text-right text-sauge-600">{h.heures}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[13px] leading-relaxed text-sauge-600">
                  L'atelier n'est pas une boutique : les retraits et rendez-vous
                  se conviennent au cas par cas.
                </p>
              </Bloc>

              <Bloc titre="Le délai">
                <p className="leading-relaxed">
                  Comptez {site.delaiCommande} pour une commande courante, et
                  plusieurs mois pour un mariage en pleine saison.
                </p>
              </Bloc>
            </div>
          </Reveal>

          <Reveal delai={0.1}>
            <DemandeWhatsapp
              sujet="une demande"
              titre="Dites-moi tout"
              chapo="Remplissez ce qui vous vient, même partiellement. On complètera ensemble dans la conversation."
            />
          </Reveal>
        </div>
      </section>

      {/* Le plan d'accès. */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-sauge-100">
            <iframe
              title={`Plan d'accès — ${site.nom}`}
              src="https://www.openstreetmap.org/export/embed.html?bbox=5.6790%2C50.7180%2C5.7190%2C50.7380&layer=mapnik&marker=50.7280%2C5.6990"
              className="h-[380px] w-full border-0 grayscale-[0.35]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={site.adresse.plan}
              target="_blank"
              rel="noopener noreferrer"
              className="lueur-survol rounded-full bg-sauge-700 px-6 py-3.5 font-sans text-[14px] font-medium text-creme-50 transition-colors duration-200 hover:bg-sauge-800"
            >
              Ouvrir l'itinéraire
            </a>
            <a
              href={lienWhatsapp(
                `Bonjour ${site.nom} ! Je voudrais convenir d'un moment pour passer à l'atelier.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-sauge-300 px-6 py-3.5 font-sans text-[14px] text-sauge-800 transition-colors duration-200 hover:border-sauge-500 hover:bg-sauge-50"
            >
              Convenir d'un rendez-vous
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Bloc({
  titre,
  children,
}: {
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-sauge-200 pt-6">
      <h2 className="font-sans text-[11px] uppercase tracking-[0.18em] text-sauge-500">
        {titre}
      </h2>
      <div className="mt-4 text-[15px] text-sauge-800">{children}</div>
    </div>
  );
}
