import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function TitreSection({
  surtitre,
  titre,
  chapo,
  centre = false,
}: {
  surtitre?: string;
  titre: ReactNode;
  chapo?: string;
  centre?: boolean;
}) {
  return (
    <Reveal className={centre ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {surtitre ? (
        <p
          className={`flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-sauge-600 ${
            centre ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-or-400" />
          {surtitre}
        </p>
      ) : null}

      <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.1] text-sauge-900 texte-equilibre">
        {titre}
      </h2>

      {chapo ? (
        <p className="mt-5 text-[16px] leading-relaxed text-sauge-700 texte-joli">
          {chapo}
        </p>
      ) : null}
    </Reveal>
  );
}
