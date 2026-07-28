import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BulleWhatsapp } from "@/components/BulleWhatsapp";
import { ReglagesMotion } from "@/components/ReglagesMotion";
import { noteGoogle } from "@/content/avis";
import { allergenes, facon } from "@/content/maison";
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

/* ============================================================
   RÉFÉRENCEMENT
   Deux principes, et ils suffisent.

   1. Une page ne promet que ce qu'elle contient. Le titre dit
      le métier, la ville et le prénom ; la description dit ce
      qu'on trouve en dessous. Rien de plus.

   2. Pas de bourrage. La balise « keywords » a disparu : aucun
      moteur ne la lit depuis 2009, et sa présence est un des
      signaux les plus sûrs qu'un site a été référencé à la
      va-vite. Ce qui la remplace, c'est le texte des pages —
      et il est maintenant écrit avec ses mots à elle.
   ============================================================ */

const TITRE_ACCUEIL = `${site.nom} — Gâteaux sur mesure à ${site.adresse.ville}, près de Liège`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: TITRE_ACCUEIL,
    /* « Gâteaux d'anniversaire sur mesure — Ma Bulle en Sucre ».
       Le nom de la maison ferme chaque titre : c'est lui qu'on
       reconnaît dans une liste de résultats. */
    template: `%s — ${site.nom}`,
  },
  description: site.accroche,
  applicationName: site.nom,
  authors: [{ name: `${site.prenom}, ${site.nom}` }],
  creator: `${site.prenom}, ${site.nom}`,
  publisher: site.nom,
  category: "Pâtisserie",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "fr_BE",
    url: site.url,
    siteName: site.nom,
    title: TITRE_ACCUEIL,
    description: site.accroche,
    images: [{ url: "/logo-og.jpg", width: 900, height: 900, alt: site.nom }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITRE_ACCUEIL,
    description: site.accroche,
    images: ["/logo-og.jpg"],
  },
  formatDetection: { telephone: true, address: true, email: true },
};

/* ============================================================
   LA FICHE D'ÉTABLISSEMENT
   C'est ce qui alimente l'encart Google : adresse, téléphone,
   horaires, note. Tout y est vrai et vérifiable ailleurs —
   c'est la seule règle qui compte ici, parce qu'une donnée
   structurée fausse est la façon la plus rapide de se faire
   retirer ses résultats enrichis.

   · La note vient de content/avis.ts, et elle est affichée sur
     la page d'accueil. Un moteur n'a le droit de reprendre une
     note que si le visiteur la voit aussi.
   · Les horaires viennent de sa fiche Google, qu'elle tient
     elle-même à jour.
   · Pas de « geo » : je n'ai pas ses coordonnées exactes, et un
     point approximatif ferait plus de dégâts qu'une absence.
   ============================================================ */
/* Les codes courts de content/site.ts vers le vocabulaire de
   schema.org. Les jours fermés n'apparaissent pas : une absence
   dit « fermé » aussi bien qu'une déclaration vide. */
const JOURS_SCHEMA: Record<string, string> = {
  Mo: "Monday",
  Tu: "Tuesday",
  We: "Wednesday",
  Th: "Thursday",
  Fr: "Friday",
  Sa: "Saturday",
  Su: "Sunday",
};

function joursOuverts() {
  return site.horaires
    .filter((h) => h.ouvre && h.ferme)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${JOURS_SCHEMA[h.code]}`,
      opens: h.ouvre,
      closes: h.ferme,
    }));
}

const ficheEtablissement = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": `${site.url}/#patisserie`,
  name: site.nom,
  alternateName: "Ma Bulle En Sucre",
  description: site.accroche,
  slogan: "Rien ne flotte : tout est posé.",
  telephone: `+${site.whatsapp}`,
  email: site.email,
  url: site.url,
  image: `${site.url}/logo-og.jpg`,
  logo: `${site.url}/logo-og.jpg`,
  hasMap: site.adresse.plan,
  currenciesAccepted: "EUR",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.adresse.rue,
    postalCode: site.adresse.codePostal,
    addressLocality: site.adresse.ville,
    addressRegion: "Liège",
    addressCountry: "BE",
  },
  areaServed: [
    { "@type": "City", name: site.adresse.ville },
    { "@type": "City", name: site.adresse.commune },
    { "@type": "City", name: "Liège" },
  ],
  /* Katty est la maison : elle répond aux avis, elle signe ses
     publications, elle monte chaque pièce. La fiche le dit. */
  founder: {
    "@type": "Person",
    name: site.prenom,
    jobTitle: "Pâtissière et cake designer",
  },
  sameAs: [site.reseaux.instagram, site.reseaux.facebook],
  openingHoursSpecification: joursOuverts(),
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Gâteau d'anniversaire sur mesure" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Gâteau de mariage" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Cupcakes et biscuits décorés" } },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Product", name: "Sachet gourmand d'anniversaire" },
      price: "5",
      priceCurrency: "EUR",
      eligibleQuantity: { "@type": "QuantitativeValue", unitText: "par enfant" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Atelier Cupcakes & Meringues pour enfants" },
      price: "60",
      priceCurrency: "EUR",
      eligibleQuantity: { "@type": "QuantitativeValue", unitText: "par enfant" },
    },
  ],
  /* Ce qu'elle ne fait pas est une information de recherche
     autant que ce qu'elle fait. */
  knowsAbout: [
    "Cake design",
    "Décor à la crème",
    facon.neFaitPas,
    "Gâteau d'anniversaire personnalisé",
    "Wedding cake",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: noteGoogle.note.replace(",", "."),
    reviewCount: noteGoogle.nombre,
    bestRating: 5,
    worstRating: 1,
  },
};

/* Le site lui-même, pour que les moteurs relient les pages
   entre elles plutôt que de les traiter isolément. */
const ficheSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#site`,
  url: site.url,
  name: site.nom,
  inLanguage: "fr-BE",
  publisher: { "@id": `${site.url}/#patisserie` },
};

/* Les allergènes déclarés, à la place où un moteur ira les
   chercher. C'est une obligation du secteur alimentaire — autant
   qu'elle soit lisible par une machine comme par une cliente. */
const ficheAllergenes = {
  "@context": "https://schema.org",
  "@type": "WebPageElement",
  name: "Allergènes présents dans l'atelier",
  about: allergenes.filter((a) => a.present).map((a) => a.nom),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr-BE" className={`${titre.variable} ${texte.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-fond text-encre">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              ficheEtablissement,
              ficheSite,
              ficheAllergenes,
            ]),
          }}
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
