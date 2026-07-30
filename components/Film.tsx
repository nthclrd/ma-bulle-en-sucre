"use client";

import { useEffect, useRef } from "react";
import { LienPose } from "./Plaque";
import { chapitres, film } from "@/content/film";
import { lienWhatsapp, site } from "@/content/site";

/* ============================================================
   LE FILM
   Huit secondes de gâteau qui se démonte, découpées en 110
   images fixes que le défilement fait avancer.

   Pourquoi une séquence d'images et pas une balise <video> :
   une vidéo se lit à sa vitesse à elle. Ici c'est la main du
   visiteur qui commande — il peut s'arrêter sur l'image où la
   génoise apparaît, revenir en arrière, prendre son temps.

   Ce que ce composant respecte, comme le reste du site :

   — Rien ne flotte. La toile est posée sur son plateau blanc,
     exactement comme les photos de la galerie. Ce qui décolle,
     ça se passe dans l'image, et c'est le gâteau qui le fait.
   — Aucune ombre portée, aucun flou, aucun panneau translucide.
   — Le seul mouvement du texte est « poser » : descendre de dix
     pixels et s'arrêter net (voir components/Pose.tsx).
   — Sans JavaScript, ou si le visiteur a demandé moins
     d'animation, le bloc reste en mode « statique » : une image
     fixe et les cinq chapitres lisibles à la suite. Rien ne
     manque, rien ne bouge.
   ============================================================ */

/* Le lissage : la toile ne saute pas sur l'image visée, elle la
   rattrape. Plus bas, plus mou. */
const LISSAGE = 0.11;

/* Le ralenti autour de chaque chapitre. On étire la séquence là
   où il y a à lire, on la resserre entre deux. La force reste
   modeste : on veut que le visiteur sente le rythme, pas qu'il
   croie que sa molette est cassée. */
const LARGEUR_CREUX = 0.05;
const FORCE_CREUX = 2.2;
const TAILLE_TABLE = 2048;

/* Où tombe le milieu du plan quand la boîte le recadre. Un peu
   au-dessus du centre : c'est là qu'est le gâteau. */
const ANCRAGE = 0.44;

const REQUETE_MOBILE = "(max-width: 780px)";
const REQUETE_SOBRE = "(prefers-reduced-motion: reduce)";

const PREMIER = chapitres[0].centre;
const DERNIER = chapitres[chapitres.length - 1].centre;

/* Un demi-intervalle : les fenêtres des chapitres se touchent
   sans se chevaucher — aucun temps mort, aucun télescopage. */
const DEMI_FENETRE = (DERNIER - PREMIER) / (chapitres.length - 1) / 2;

type Magasin = {
  dossier: string;
  images: (HTMLImageElement | null)[];
  charge: Uint8Array;
  promesses: (Promise<HTMLImageElement | null> | null)[];
};

/* Ce dont le moteur a besoin. Il le reçoit tout monté : c'est le
   composant qui vérifie que le navigateur a bien rendu tout ça. */
type Noeuds = {
  racine: HTMLElement;
  piste: HTMLDivElement;
  scene: HTMLDivElement;
  boite: HTMLDivElement;
  toile: HTMLCanvasElement;
  blocs: (HTMLLIElement | null)[];
  bulles: (HTMLButtonElement | null)[];
  /* Le moteur rend ici de quoi viser un chapitre au clic : à
     quel défilement se trouve tel avancement du film. */
  publier: (defilementPour: (avance: number) => number) => void;
};

/* Branche la séquence sur le défilement. Renvoie de quoi tout
   débrancher — le composant s'en sert au démontage. */
function brancherLeFilm({
  racine,
  piste,
  scene,
  boite,
  toile,
  blocs,
  bulles,
  publier,
}: Noeuds): () => void {
  const contexte = toile.getContext("2d", { alpha: false });
  if (!contexte) return () => {};
  const pinceau: CanvasRenderingContext2D = contexte;


  const N = film.nombreImages;

  const sobre = window.matchMedia(REQUETE_SOBRE);
  const petit = window.matchMedia(REQUETE_MOBILE);

  /* Le fond de la toile est celui du plateau : si un pixel de
     bord dépassait, il se confondrait avec le carton blanc.
     On ne l'écrit pas en dur — il vient de globals.css. */
  const fond =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--color-plateau")
      .trim() || "#ffffff";

  /* ── Les images ────────────────────────────────────────
     Deux jeux : 900 × 1600 et 540 × 960. On ne charge que
     celui dont on a besoin, et on garde l'autre au cas où la
     fenêtre changerait de largeur en cours de route. */

  const creerMagasin = (dossier: string): Magasin => ({
    dossier,
    images: new Array(N).fill(null),
    charge: new Uint8Array(N),
    promesses: new Array(N).fill(null),
  });

  const magasins = {
    grand: creerMagasin(`${film.dossier}/desktop`),
    petit: creerMagasin(`${film.dossier}/mobile`),
  };

  let actif = petit.matches ? magasins.petit : magasins.grand;
  let vivant = true;
  let boucle = 0;
  let onglietVisible = true;
  let imageCourante = 0;
  let derniereDessinee = -1;
  let debut = 0;
  let course = 1;

  const adresse = (i: number, m: Magasin) =>
    `${m.dossier}/frame-${String(i + 1).padStart(4, "0")}.webp`;

  /* Un échec réseau ne doit pas laisser un trou : on retente
     une fois, puis on abandonne cette image — le repli par
     image la plus proche s'en occupera. */
  function charger(i: number, m: Magasin = actif) {
    if (m.charge[i]) return Promise.resolve(m.images[i]);
    const encours = m.promesses[i];
    if (encours) return encours;

    const promesse = new Promise<HTMLImageElement | null>((resoudre) => {
      const essai = (restant: number) => {
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          m.images[i] = image;
          m.charge[i] = 1;
          resoudre(image);
        };
        image.onerror = () => {
          if (restant > 0) window.setTimeout(() => essai(restant - 1), 140);
          else {
            m.promesses[i] = null;
            resoudre(null);
          }
        };
        image.src = adresse(i, m);
      };
      essai(1);
    });

    m.promesses[i] = promesse;
    return promesse;
  }

  /* Par petits paquets, pour ne pas saturer la file du
     navigateur pendant que le visiteur défile. */
  async function chargerParLots(indices: number[], m: Magasin) {
    for (let d = 0; d < indices.length && vivant; d += 8) {
      await Promise.all(indices.slice(d, d + 8).map((i) => charger(i, m)));
    }
  }

  /* Tant que l'image visée n'est pas arrivée, on affiche la
     plus proche déjà chargée. C'est ce qui évite le
     clignotement blanc pendant le chargement. */
  function plusProcheChargee(i: number) {
    if (actif.charge[i]) return i;
    for (let e = 1; e < N; e += 1) {
      if (i - e >= 0 && actif.charge[i - e]) return i - e;
      if (i + e < N && actif.charge[i + e]) return i + e;
    }
    return -1;
  }

  /* ── Le dessin ─────────────────────────────────────────── */

  function redimensionner() {
    /* Au-delà de 2, on paie des pixels que personne ne voit. */
    const densite = Math.min(window.devicePixelRatio || 1, 2);
    const l = Math.round(boite.clientWidth * densite);
    const h = Math.round(boite.clientHeight * densite);
    if (l > 0 && h > 0 && (toile.width !== l || toile.height !== h)) {
      toile.width = l;
      toile.height = h;
      derniereDessinee = -1;
    }
  }

  function dessiner(i: number) {
    const trouvee = plusProcheChargee(Math.max(0, Math.min(N - 1, i)));
    if (trouvee < 0 || trouvee === derniereDessinee) return;
    const image = actif.images[trouvee];
    if (!image || !image.naturalWidth) return;

    const l = toile.width;
    const h = toile.height;
    pinceau.fillStyle = fond;
    pinceau.fillRect(0, 0, l, h);

    /* Sur grand écran la boîte a les proportions du plan et ce
       « cover » ne rogne rien. Sur téléphone elle est en 4/5 :
       il recadre, et il le fait un peu au-dessus du milieu.
       Le gâteau est dans le tiers haut, les bulles montent —
       c'est le bas du plan, le sol et le bord du plateau, qui
       peut partir. */
    const echelle = Math.max(l / image.naturalWidth, h / image.naturalHeight);
    const largeur = image.naturalWidth * echelle;
    const hauteur = image.naturalHeight * echelle;
    const y = Math.min(0, Math.max(h - hauteur, h * ANCRAGE - hauteur / 2));
    pinceau.drawImage(image, (l - largeur) / 2, y, largeur, hauteur);
    derniereDessinee = trouvee;
  }

  /* ── Le ralenti ────────────────────────────────────────
     On construit une table qui dit, pour chaque avancement du
     film, combien de défilement il a coûté. Autour d'un centre
     de chapitre la densité monte : il faut défiler davantage
     pour avancer d'une image. Entre deux, ça repart. */

  const defilementPour = new Float64Array(TAILLE_TABLE + 1);

  (function construireTable() {
    let total = 0;
    let precedent = 0;
    for (let i = 0; i <= TAILLE_TABLE; i += 1) {
      const avance = i / TAILLE_TABLE;
      let densite = 1;
      for (const chapitre of chapitres) {
        const ecart = (avance - chapitre.centre) / LARGEUR_CREUX;
        densite += FORCE_CREUX * Math.exp(-0.5 * ecart * ecart);
      }
      if (i > 0) total += (precedent + densite) * 0.5;
      precedent = densite;
      defilementPour[i] = total;
    }
    for (let i = 0; i <= TAILLE_TABLE; i += 1) defilementPour[i] /= total;
  })();

  /* Défilement → avancement du film. */
  function avancePour(defilement: number) {
    let bas = 0;
    let haut = TAILLE_TABLE;
    while (bas < haut) {
      const milieu = (bas + haut) >> 1;
      if (defilementPour[milieu] < defilement) bas = milieu + 1;
      else haut = milieu;
    }
    const i = Math.max(1, bas);
    const portee = defilementPour[i] - defilementPour[i - 1] || 1;
    const melange = (defilement - defilementPour[i - 1]) / portee;
    return Math.max(0, Math.min(1, (i - 1 + melange) / TAILLE_TABLE));
  }

  /* L'inverse, pour le chapelet : à quel défilement se trouve
     le centre d'un chapitre. */
  publier((avance: number) => {
    const position = Math.max(0, Math.min(1, avance)) * TAILLE_TABLE;
    const i = Math.min(TAILLE_TABLE - 1, Math.floor(position));
    return (
      defilementPour[i] +
      (defilementPour[i + 1] - defilementPour[i]) * (position - i)
    );
  });

  /* ── Les mesures ───────────────────────────────────────
     Lues au redimensionnement seulement, jamais dans la
     boucle : y lire une position force le navigateur à
     recalculer toute la page, soixante fois par seconde. */
  function mesurer() {
    const cadre = piste.getBoundingClientRect();
    const coiffe = parseFloat(getComputedStyle(scene).top) || 0;
    debut = window.scrollY + cadre.top - coiffe;
    course = Math.max(1, cadre.height - scene.offsetHeight);
  }

  function defilementCourant() {
    return Math.max(0, Math.min(1, (window.scrollY - debut) / course));
  }

  /* ── Les chapitres et le chapelet ──────────────────────
     Pilotés par l'avancement converti mais NON lissé : le
     texte ne doit pas traîner derrière l'image. */
  let proche = -1;

  function majChapitres(avance: number) {
    let candidat = 0;
    let distanceMin = Infinity;

    for (let i = 0; i < chapitres.length; i += 1) {
      const distance = Math.abs(avance - chapitres[i].centre);
      if (distance < distanceMin) {
        distanceMin = distance;
        candidat = i;
      }
      const bloc = blocs[i];
      const ouvert = distance <= DEMI_FENETRE;
      if (bloc && (bloc.dataset.actif === "true") !== ouvert) {
        bloc.dataset.actif = String(ouvert);
        bloc.setAttribute("aria-hidden", String(!ouvert));
      }
    }

    if (candidat === proche) return;
    proche = candidat;
    bulles.forEach((bulle, i) => {
      if (!bulle) return;
      bulle.dataset.etat =
        i === candidat ? "actif" : i < candidat ? "passe" : "avenir";
      if (i === candidat) bulle.setAttribute("aria-current", "step");
      else bulle.removeAttribute("aria-current");
    });
  }

  /* Le filet du chapelet se remplit entre la première et la
     dernière bulle, pas sur toute la largeur. */
  function majFilet(avance: number) {
    const part = (avance - PREMIER) / (DERNIER - PREMIER);
    racine.style.setProperty(
      "--film-progres",
      Math.max(0, Math.min(1, part)).toFixed(4),
    );
  }

  /* ── La boucle ─────────────────────────────────────────── */

  function tour() {
    if (!vivant || !onglietVisible) return;
    const avance = avancePour(defilementCourant());
    const visee = Math.round(avance * (N - 1));
    imageCourante += (visee - imageCourante) * LISSAGE;
    dessiner(Math.round(imageCourante));
    majChapitres(avance);
    majFilet(avance);
    boucle = requestAnimationFrame(tour);
  }

  /* ── Le démarrage ──────────────────────────────────────── */

  async function demarrer() {
    /* Moins d'animation : une seule image, celle où le gâteau
       est ouvert et la génoise visible. C'est la photo du bloc,
       et les cinq chapitres restent lisibles à la suite. */
    if (sobre.matches) {
      const arret = Math.round(0.72 * (N - 1));
      redimensionner();
      if (await charger(arret)) {
        dessiner(arret);
        racine.dataset.pret = "true";
      }
      return;
    }

    racine.dataset.mode = "film";
    redimensionner();
    mesurer();

    /* D'abord les images qui portent les chapitres, plus la
       première et la dernière : le visiteur peut déjà tout
       parcourir pendant que le reste arrive. */
    const critiques = Array.from(
      new Set([
        0,
        ...chapitres.map((c) => Math.round(c.centre * (N - 1))),
        N - 1,
      ]),
    ).sort((a, b) => a - b);

    if (await charger(0)) dessiner(0);
    await Promise.all(critiques.map((i) => charger(i)));
    if (!vivant) return;

    if (plusProcheChargee(0) < 0) {
      /* Aucune image n'est arrivée : on retourne au mode
         statique, où l'affiche et les cinq chapitres suffisent. */
      racine.dataset.mode = "statique";
      return;
    }

    dessiner(plusProcheChargee(0));
    racine.dataset.pret = "true";
    tour();

    const reste: number[] = [];
    for (let i = 0; i < N; i += 1) if (!critiques.includes(i)) reste.push(i);
    chargerParLots(reste, actif);
  }

  /* ── Les écoutes ───────────────────────────────────────── */

  const surRedimensionnement = () => {
    redimensionner();
    mesurer();
  };

  /* La page au-dessus peut encore bouger après le premier
     rendu — polices échangées, image qui arrive. Tant qu'elle
     bouge, le point de départ de la piste change avec elle. */
  const observateur = new ResizeObserver(mesurer);
  observateur.observe(document.body);

  const surVisibilite = () => {
    onglietVisible = !document.hidden;
    /* Onglet caché : on arrête de dessiner. */
    if (onglietVisible && vivant && racine.dataset.mode === "film") {
      cancelAnimationFrame(boucle);
      tour();
    }
  };

  /* La fenêtre passe d'un jeu d'images à l'autre : on recharge
     autour de l'image courante d'abord. */
  const surLargeur = async (e: MediaQueryListEvent) => {
    actif = e.matches ? magasins.petit : magasins.grand;
    derniereDessinee = -1;
    surRedimensionnement();
    const i = Math.max(0, Math.min(N - 1, Math.round(imageCourante)));
    if (await charger(i, actif)) dessiner(i);
    const ordre = Array.from({ length: N }, (_, k) => k).sort(
      (a, b) => Math.abs(a - i) - Math.abs(b - i),
    );
    chargerParLots(ordre, actif);
  };

  window.addEventListener("resize", surRedimensionnement, { passive: true });
  document.addEventListener("visibilitychange", surVisibilite);
  petit.addEventListener("change", surLargeur);
  demarrer();

  return () => {
    vivant = false;
    cancelAnimationFrame(boucle);
    observateur.disconnect();
    window.removeEventListener("resize", surRedimensionnement);
    document.removeEventListener("visibilitychange", surVisibilite);
    petit.removeEventListener("change", surLargeur);
  };
}

export function Film() {
  const refRacine = useRef<HTMLElement>(null);
  const refPiste = useRef<HTMLDivElement>(null);
  const refScene = useRef<HTMLDivElement>(null);
  const refBoite = useRef<HTMLDivElement>(null);
  const refToile = useRef<HTMLCanvasElement>(null);
  const refChapitres = useRef<(HTMLLIElement | null)[]>([]);
  const refBulles = useRef<(HTMLButtonElement | null)[]>([]);
  const refDefilementPour = useRef<((avance: number) => number) | null>(null);

  useEffect(() => {
    const racine = refRacine.current;
    const piste = refPiste.current;
    const scene = refScene.current;
    const boite = refBoite.current;
    const toile = refToile.current;
    if (!racine || !piste || !scene || !boite || !toile) return;

    return brancherLeFilm({
      racine,
      piste,
      scene,
      boite,
      toile,
      blocs: refChapitres.current,
      bulles: refBulles.current,
      publier: (defilementPour) => {
        refDefilementPour.current = defilementPour;
      },
    });
  }, []);

  /* Cliquer une bulle emmène à son chapitre. C'est aussi le seul
     moyen de traverser la séquence au clavier. */
  function allerAu(index: number) {
    const piste = refPiste.current;
    const scene = refScene.current;
    const racine = refRacine.current;
    const defilementPour = refDefilementPour.current;
    if (!piste || !scene || !racine || !defilementPour) return;
    if (racine.dataset.mode !== "film") return;

    const cadre = piste.getBoundingClientRect();
    const coiffe = parseFloat(getComputedStyle(scene).top) || 0;
    const course = Math.max(1, cadre.height - scene.offsetHeight);

    window.scrollTo({
      top:
        window.scrollY +
        cadre.top -
        coiffe +
        defilementPour(chapitres[index].centre) * course,
      behavior: "smooth",
    });
  }

  return (
    <section
      ref={refRacine}
      className="film"
      data-mode="statique"
      aria-labelledby="film-titre"
    >
      <h2 id="film-titre" className="sr-only">
        Le gâteau à bulles, en {film.duree}
      </h2>

      <div className="film-piste" ref={refPiste}>
        <div className="film-scene" ref={refScene}>
          <div className="mx-auto h-full w-full max-w-[73.75rem] px-5 sm:px-8">
            {/* Le plateau : le même carton blanc que sous les
                photos de la galerie, à l'échelle d'une page. */}
            <div className="socle flex h-full flex-col px-5 pt-5 sm:px-7 sm:pt-7">
              <div className="flex min-h-0 flex-1 flex-col gap-6 lg:flex-row-reverse lg:gap-14">
                {/* Le film */}
                <div className="flex min-h-0 flex-1 justify-center lg:flex-none">
                  <div
                    ref={refBoite}
                    className="film-boite relative overflow-hidden"
                  >
                    {/* L'affiche. Elle est là avant le moteur et
                        reste dessous : la toile se pose par-dessus
                        quand elle est prête, donc jamais de trou
                        blanc. Pas de next/image ici — il réécrirait
                        l'adresse et téléchargerait une deuxième
                        fois ce que la toile charge déjà. */}
                    <picture>
                      <source
                        media={REQUETE_MOBILE}
                        srcSet={`${film.dossier}/mobile/frame-0001.webp`}
                      />
                      <img
                        src={`${film.dossier}/desktop/frame-0001.webp`}
                        alt={film.description}
                        width={900}
                        height={1600}
                        /* Le même recadrage que la toile. */
                        className="h-full w-full object-cover [object-position:50%_44%]"
                      />
                    </picture>

                    <canvas
                      ref={refToile}
                      aria-hidden="true"
                      className="film-toile absolute inset-0 h-full w-full"
                    />
                  </div>
                </div>

                {/* Le texte */}
                {/* La hauteur est réservée d'avance : les cinq
                    chapitres se relaient au même endroit, et rien
                    ne doit bouger autour quand ils se relaient.
                    Sur un écran court, elle cède au gâteau —
                    mais pas en dessous de 12,5 rem : les chapitres
                    sont posés les uns sur les autres, ils ne
                    poussent rien, et le plus long finissait par
                    déborder sur le chapelet de pastilles. */}
                <ol className="film-chapitres min-h-[min(15.5rem,max(12.5rem,32svh))] shrink-0 lg:min-h-[17rem] lg:flex-1 lg:self-center">
                  {chapitres.map((chapitre, i) => (
                    <li
                      key={chapitre.centre}
                      ref={(n) => {
                        refChapitres.current[i] = n;
                      }}
                      className="film-chapitre"
                      data-actif={i === 0 ? "true" : "false"}
                    >
                      <p className="text-etiquette uppercase text-encre-doux">
                        {chapitre.etiquette}
                      </p>
                      <p className="en-titre mt-4 max-w-[17ch] text-t2 texte-equilibre lg:text-t1">
                        {chapitre.titre}
                      </p>
                      <p className="mt-4 max-w-[46ch] text-corps text-encre-doux texte-joli lg:mt-5 lg:text-corps-l">
                        {chapitre.texte}
                      </p>

                      {i === chapitres.length - 1 ? (
                        <p className="mt-5">
                          <LienPose
                            href={lienWhatsapp(
                              `Bonjour ${site.nom} ! J'ai vu le gâteau à bulles sur votre site, j'aimerais un devis.`,
                            )}
                          >
                            Demander un devis
                          </LienPose>
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Le débord du plateau. Sous chaque photo du site,
                  c'est la place de la légende ; ici elle porte le
                  chapelet de bulles — cinq pastilles posées sur
                  leur filet, la cascade du film en miniature. */}
              <div className="ligne-pose mt-5 flex items-center justify-between gap-6 pt-3">
                <ol className="film-rail relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-[22px] right-[22px] my-auto h-px bg-trait"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-[22px] right-[22px] my-auto h-px origin-left bg-framboise-300"
                    style={{ transform: "scaleX(var(--film-progres, 0))" }}
                  />
                  {chapitres.map((chapitre, i) => (
                    <li key={chapitre.centre} className="relative">
                      <button
                        type="button"
                        ref={(n) => {
                          refBulles.current[i] = n;
                        }}
                        data-etat={i === 0 ? "actif" : "avenir"}
                        onClick={() => allerAu(i)}
                        className="grid h-11 w-11 place-items-center rounded-plaque"
                      >
                        <span className="sr-only">{chapitre.etiquette}</span>
                        <span
                          aria-hidden="true"
                          className="film-pastille block h-1.5 w-1.5 rounded-full"
                        />
                      </button>
                    </li>
                  ))}
                </ol>

                <p className="hidden text-petit text-encre-doux sm:block">
                  <span data-chiffres>{film.nombreImages}</span> images,{" "}
                  <span data-chiffres>{film.duree}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
