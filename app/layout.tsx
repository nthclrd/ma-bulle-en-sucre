import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Parisienne } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BulleWhatsapp } from "@/components/BulleWhatsapp";
import { site } from "@/content/site";
import "./globals.css";

/* Trois voix, chacune son rôle : le script pour la signature,
   le serif pour les titres, la linéale pour tout le reste. */
const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const sans = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const logo = Parisienne({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: "400",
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable} ${logo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-creme-50">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ficheEtablissement) }}
        />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <BulleWhatsapp />
      </body>
    </html>
  );
}
