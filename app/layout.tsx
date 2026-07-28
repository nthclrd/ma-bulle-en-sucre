import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BulleWhatsapp } from "@/components/BulleWhatsapp";
import { ReglagesMotion } from "@/components/ReglagesMotion";
import { noteGoogle } from "@/content/avis";
import { site } from "@/content/site";
import "./globals.css";

/* Deux voix, pas trois.
   Fraunces pour les titres : ses empattements s'arrondissent
   quand on pousse l'axe SOFT, et l'axe WONK les fait pencher —
   c'est de la crème au beurre sortie de la douille.
   Karla pour le texte : lisible, un peu gauche, jamais bavarde.

   Le script, lui, reste dans le logo. Aucune police manuscrite
   n'est chargée : imiter sa signature serait la trahir. */
const titre = Fraunces({
  variable: "--police-titre",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const texte = Karla({
  variable: "--police-texte",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nom} — ${site.baseline} à ${site.adresse.ville}`,
    template: `%s — ${site.nom}`,
  },
  description: site.accroche,
  keywords: [
    "pâtisserie",
    "gâteau sur mesure",
    "wedding cake",
    "cupcakes",
    "atelier pâtisserie",
    site.adresse.ville,
    site.adresse.commune,
    "Liège",
  ],
  openGraph: {
    type: "website",
    locale: "fr_BE",
    siteName: site.nom,
    title: `${site.nom} — ${site.baseline}`,
    description: site.accroche,
    images: [{ url: "/logo-og.jpg", width: 900, height: 900, alt: site.nom }],
  },
  alternates: { canonical: "/" },
};

/* Fiche d'établissement pour les moteurs de recherche : c'est ce
   qui alimente l'encart Google avec l'adresse et le téléphone. */
const ficheEtablissement = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.nom,
  description: site.accroche,
  telephone: `+${site.whatsapp}`,
  email: site.email,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.adresse.rue,
    postalCode: site.adresse.codePostal,
    addressLocality: site.adresse.ville,
    addressCountry: "BE",
  },
  sameAs: [site.reseaux.instagram, site.reseaux.facebook],
  /* La note est affichée sur la page d'accueil — c'est la
     condition pour qu'un moteur ait le droit de la reprendre. */
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: noteGoogle.note.replace(",", "."),
    reviewCount: noteGoogle.nombre,
    bestRating: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-fond text-encre">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ficheEtablissement) }}
        />

        {/* Premier arrêt de tabulation : on saute la navigation. */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-plaque focus:bg-encre focus:px-5 focus:py-3 focus:text-petit focus:text-plateau"
        >
          Aller au contenu
        </a>

        <ReglagesMotion>
          <Nav />
          <main id="contenu" className="flex-1">
            {children}
          </main>
          <Footer />
          <BulleWhatsapp />
        </ReglagesMotion>
      </body>
    </html>
  );
}
