import Link from "next/link";
import { Ambiance } from "@/components/Ambiance";

export default function Introuvable() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden px-5 py-32 sm:px-8">
      <Ambiance />

      <div className="mx-auto max-w-lg text-center">
        <p className="font-[family-name:var(--font-logo)] text-5xl text-sauge-300">
          Oups
        </p>
        <h1 className="mt-6 font-display text-4xl text-sauge-900 sm:text-5xl">
          Cette page a fondu
        </h1>
        <p className="mt-5 text-[16px] leading-relaxed text-sauge-700 texte-joli">
          Elle a peut-être changé d'adresse, ou n'a jamais existé. En attendant,
          la galerie est toujours là.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="lueur-survol rounded-full bg-sauge-700 px-6 py-3.5 font-sans text-[14px] text-creme-50 transition-colors duration-200 hover:bg-sauge-800"
          >
            Retour à l'accueil
          </Link>
          <Link
            href="/galerie"
            className="rounded-full border border-sauge-300 px-6 py-3.5 font-sans text-[14px] text-sauge-800 transition-colors duration-200 hover:border-sauge-500 hover:bg-sauge-50"
          >
            Voir la galerie
          </Link>
        </div>
      </div>
    </section>
  );
}
