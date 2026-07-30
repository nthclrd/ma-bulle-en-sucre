import type { Metadata } from "next";
import { DemandeWhatsapp } from "@/components/DemandeWhatsapp";
import { LienPose, Plaque } from "@/components/Plaque";
import { Pose } from "@/components/Pose";
import { Questions } from "@/components/Questions";
import { lienWhatsapp, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact, horaires et accès à l'atelier",
  description: `L'atelier de ${site.nom} se trouve ${site.adresse.rue}, ${site.adresse.codePostal} ${site.adresse.ville}. Ouvert du mardi au vendredi de 9h à 17h et le samedi de 10h à 12h. Commandes et devis par WhatsApp au ${site.telephoneAffiche}.`,
  alternates: { canonical: "/contact" },
};

export default function PageContact() {
  return (
    <>
      <section className="mx-auto max-w-[73.75rem] px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
        <p className="text-etiquette uppercase text-encre-doux">Contact</p>
        <h1 className="mt-6 max-w-[13ch] text-affiche texte-equilibre">
          Le plus simple, c&rsquo;est WhatsApp
        </h1>
        <p className="mt-8 max-w-[54ch] text-corps-l text-encre-doux texte-joli">
          C&rsquo;est là que je réponds le plus vite, et c&rsquo;est aussi là
          qu&rsquo;on peut s&rsquo;envoyer des photos d&rsquo;inspiration sans se
          compliquer la vie.
        </p>

        <div className="mt-10">
          <Plaque
            href={lienWhatsapp(
              `Bonjour ${site.nom} ! Je vous écris depuis votre site.`,
            )}
          >
            Ouvrir la conversation
          </Plaque>
        </div>
      </section>

      <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <Bloc titre="L'atelier">
              <p>
                {site.adresse.rue}
                <br />
                <span data-chiffres>{site.adresse.codePostal}</span>{" "}
                {site.adresse.ville}
                <br />
                <span className="text-encre-doux">
                  Commune d&rsquo;{site.adresse.commune}, {site.adresse.pays}
                </span>
              </p>
              <p className="mt-4">
                <LienPose href={site.adresse.plan}>
                  Ouvrir dans Google Maps
                </LienPose>
              </p>
            </Bloc>

            <Bloc titre="Me joindre">
              <ul className="space-y-2">
                <li>
                  <a
                    href={lienWhatsapp(
                      `Bonjour ${site.nom} ! Je vous écris depuis votre site.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lien-pose"
                    data-chiffres
                  >
                    WhatsApp — {site.telephoneAffiche}
                  </a>
                </li>
                <li>
                  <a href={`tel:+${site.whatsapp}`} className="lien-pose">
                    Par téléphone
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="lien-pose break-all"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
            </Bloc>

            <Bloc titre="Les horaires">
              <dl>
                {site.horaires.map((h) => (
                  <div
                    key={h.jour}
                    className={`flex justify-between gap-6 py-1.5 ${
                      h.ouvre ? "" : "text-encre-doux/55"
                    }`}
                  >
                    <dt>{h.jour}</dt>
                    <dd className="text-right" data-chiffres>
                      {h.heures}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-petit text-encre-doux texte-joli">
                L&rsquo;atelier n&rsquo;est pas une boutique où l&rsquo;on
                pousse la porte : on y vient chercher une commande, ou pour un
                rendez-vous convenu à l&rsquo;avance.
              </p>
            </Bloc>

            <Bloc titre="Le délai">
              <p className="texte-joli">
                Je conseille de me contacter au plus tard{" "}
                {site.delaiCommande}{" "}
                à l&rsquo;avance. Même si le délai est plus court, tentez votre
                chance : je ferai toujours de mon mieux pour vous aider.
              </p>
            </Bloc>
          </div>

          <Pose>
            <DemandeWhatsapp
              sujet="une demande"
              titre="Dites-moi tout"
              chapo="Remplissez ce qui vous vient, même partiellement. On complètera ensemble dans la conversation."
            />
          </Pose>
        </div>
      </section>

      <Questions />

      {/* Le plan d'accès — la transgression de cette page : il
          sort du conteneur et rejoint les deux bords de l'écran. */}
      <section className="pb-24 sm:pb-32">
        <Pose>
          <iframe
            title={`Plan d'accès — ${site.nom}`}
            src="https://www.openstreetmap.org/export/embed.html?bbox=5.6790%2C50.7180%2C5.7190%2C50.7380&layer=mapnik&marker=50.7280%2C5.6990"
            className="h-[360px] w-full border-0 grayscale-[0.4]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Pose>

        <div className="mx-auto mt-8 flex max-w-[73.75rem] flex-wrap gap-3 px-5 sm:px-8">
          <Plaque href={site.adresse.plan}>Ouvrir l&rsquo;itinéraire</Plaque>
          <Plaque
            variante="secondaire"
            href={lienWhatsapp(
              `Bonjour ${site.nom} ! Je voudrais convenir d'un moment pour passer à l'atelier.`,
            )}
          >
            Convenir d&rsquo;un rendez-vous
          </Plaque>
        </div>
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
    <div className="ligne-pose py-8">
      <h2 className="text-etiquette uppercase text-encre-doux">{titre}</h2>
      <div className="mt-4 text-corps-l">{children}</div>
    </div>
  );
}
