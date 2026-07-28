import { BulleAuTrait } from "@/components/CadreAttente";
import { Plaque } from "@/components/Plaque";

/* ============================================================
   LA PAGE INTROUVABLE
   Un plateau vide au milieu de la page. Le vocabulaire du site,
   pris au mot : ici, il n'y a rien de posé.
   ============================================================ */

export default function Introuvable() {
  return (
    <section className="mx-auto flex min-h-[62vh] max-w-[73.75rem] items-center px-5 py-24 sm:px-8">
      <div className="socle mx-auto w-full max-w-xl px-8 py-20 text-center">
        <BulleAuTrait className="mx-auto h-16 w-16 text-trait-fort" />

        <h1 className="mt-8 text-t1 texte-equilibre">
          Il n&rsquo;y a rien sur ce plateau
        </h1>

        <p className="mx-auto mt-5 max-w-[42ch] text-corps-l text-encre-doux texte-joli">
          La page que vous cherchez a changé d&rsquo;adresse, ou n&rsquo;a jamais
          existé. La galerie, elle, est toujours pleine.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Plaque href="/galerie" interne>
            Voir la galerie
          </Plaque>
          <Plaque href="/" interne variante="secondaire">
            Retour à l&rsquo;accueil
          </Plaque>
        </div>
      </div>
    </section>
  );
}
