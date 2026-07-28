import { questions } from "@/content/questions";
import { Pose } from "./Pose";
import { delaiCascade } from "@/lib/rythme";
import { Titre } from "./Titre";
import { typoFr } from "@/lib/typo";

/* ============================================================
   LES QUESTIONS FRÉQUENTES
   Le texte affiché et le balisage FAQPage sortent du même
   fichier — content/questions.ts. Ils ne peuvent donc pas se
   désynchroniser, ce qui est exactement le piège de ce type de
   donnée structurée.

   Pas d'accordéon : une question dont la réponse est cachée
   derrière un clic ne rend service à personne, et un moteur qui
   la trouve repliée s'en méfie. Tout est ouvert, tout se lit.
   ============================================================ */

const ficheQuestions = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: { "@type": "Answer", text: q.reponse },
  })),
};

export function Questions() {
  return (
    <section className="mx-auto max-w-[73.75rem] px-5 pb-24 sm:px-8 sm:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ficheQuestions) }}
      />

      <Titre
        titre="Les questions qu'on me pose"
        chapo="Les mêmes reviennent toutes les semaines dans mes messages. Autant qu'elles soient écrites une bonne fois."
      />

      <dl className="mt-14 grid gap-x-16 sm:grid-cols-2">
        {questions.map((q, i) => (
          <Pose key={q.question} delai={delaiCascade(i)}>
            <div className="ligne-pose py-8">
              {/* Un « dt » n'est pas un titre au sens du HTML : il
                  faut lui rendre à la main les axes de Fraunces,
                  sinon la question tombe en Karla et sort du
                  système typographique. */}
              <dt className="en-titre max-w-[28ch] text-t2 texte-equilibre">
                {typoFr(q.question)}
              </dt>
              <dd className="mt-3 max-w-[52ch] text-corps text-encre-doux texte-joli">
                {typoFr(q.reponse)}
              </dd>
            </div>
          </Pose>
        ))}
      </dl>
    </section>
  );
}
