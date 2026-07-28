import Link from "next/link";
import { lienWhatsapp, site } from "@/content/site";
import { Marque } from "./Marque";
import { Plaque } from "./Plaque";

/* ============================================================
   LE PIED DE PAGE
   Fond encre, et le logo qui reste sur son disque blanc : c'est
   là que la règle de la zone réservée se voit le mieux. Sur ses
   boîtes, le logo est une pastille collée sur un bandeau foncé.
   Ici aussi.
   ============================================================ */

const PLAN = [
  { href: "/gateaux", nom: "Gâteaux sur mesure" },
  { href: "/mariages", nom: "Mariages" },
  { href: "/ateliers", nom: "Ateliers gourmands" },
  { href: "/boutique", nom: "Boutique du moment" },
  { href: "/galerie", nom: "Galerie" },
  { href: "/contact", nom: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-12 bg-encre text-plateau">
      <div className="mx-auto max-w-[73.75rem] px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Marque taille={72} ton="plateau" />

            <p className="mt-6 max-w-[38ch] text-corps-l text-framboise-300 texte-joli">
              {site.accroche}
            </p>

            <div className="mt-8">
              <Plaque
                href={lienWhatsapp(
                  `Bonjour ${site.nom} ! Je vous écris depuis votre site.`,
                )}
                variante="clair"
              >
                Contactez-moi sur WhatsApp
              </Plaque>
            </div>
          </div>

          <nav>
            <h2 className="text-etiquette uppercase text-framboise-300">
              Le site
            </h2>
            <ul className="ligne-pose-claire mt-4 pt-4">
              {PLAN.map((lien) => (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    className="lien-pose block py-1.5 text-corps text-plateau/80 transition-colors duration-[var(--duree-vif)] hover:text-plateau"
                  >
                    {lien.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-etiquette uppercase text-framboise-300">
              L&rsquo;atelier
            </h2>
            <address className="ligne-pose-claire mt-4 space-y-3 pt-4 text-corps not-italic text-plateau/80">
              <p>
                {site.adresse.rue}
                <br />
                <span data-chiffres>{site.adresse.codePostal}</span>{" "}
                {site.adresse.ville}
              </p>
              <p>
                <a
                  href={`tel:+${site.whatsapp}`}
                  data-chiffres
                  className="lien-pose hover:text-plateau"
                >
                  {site.telephoneAffiche}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="lien-pose break-all hover:text-plateau"
                >
                  {site.email}
                </a>
              </p>
            </address>

            <div className="mt-6 flex gap-3">
              <Reseau
                href={site.reseaux.instagram}
                label="Instagram"
                chemin="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14c-.3.76-.5 1.64-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32m0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0"
              />
              <Reseau
                href={site.reseaux.facebook}
                label="Facebook"
                chemin="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.02 24 18.06 24 12.07"
              />
            </div>
          </div>
        </div>

        <div className="ligne-pose-claire mt-16 flex flex-col gap-2 pt-6 text-petit text-plateau/65 sm:flex-row sm:justify-between">
          <p>
            <span data-chiffres>© {new Date().getFullYear()}</span> {site.nom} —{" "}
            {site.adresse.ville}, {site.adresse.pays}
          </p>
          <p>Tout est fait ici, à la main, à la commande.</p>
        </div>
      </div>
    </footer>
  );
}

function Reseau({
  href,
  label,
  chemin,
}: {
  href: string;
  label: string;
  chemin: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-plaque text-plateau/70 transition-colors duration-[var(--duree-vif)] hover:bg-plateau/10 hover:text-plateau"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d={chemin} />
      </svg>
    </a>
  );
}
