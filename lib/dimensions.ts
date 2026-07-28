import fs from "node:fs";

/* ============================================================
   LES DIMENSIONS D'UNE IMAGE
   Lecture directe de l'en-tête du fichier, sans bibliothèque :
   on n'a besoin que de la largeur et de la hauteur, et elles
   tiennent dans les premiers octets.

   À quoi ça sert : la charte veut que le grand format se mérite.
   Une photo de moins de 1000 px de large ne prendra jamais un
   emplacement large dans la mosaïque — elle serait pixelisée.
   Le contrôle qualité est donc dans le système, et personne n'a
   à s'en souvenir.
   ============================================================ */

export type Dimensions = { largeur: number; hauteur: number } | null;

export function dimensionsDe(chemin: string): Dimensions {
  let tete: Buffer;

  try {
    const fichier = fs.openSync(chemin, "r");
    tete = Buffer.alloc(65_536);
    const lus = fs.readSync(fichier, tete, 0, tete.length, 0);
    fs.closeSync(fichier);
    tete = tete.subarray(0, lus);
  } catch {
    return null;
  }

  return png(tete) ?? webp(tete) ?? jpeg(tete);
}

/* PNG : la largeur et la hauteur sont dans le bloc IHDR, toujours
   en premier, à un décalage fixe. */
function png(b: Buffer): Dimensions {
  if (b.length < 24 || b.readUInt32BE(0) !== 0x89504e47) return null;
  return { largeur: b.readUInt32BE(16), hauteur: b.readUInt32BE(20) };
}

/* WebP : trois variantes de conteneur, chacune son décalage. */
function webp(b: Buffer): Dimensions {
  if (b.length < 30 || b.toString("ascii", 0, 4) !== "RIFF") return null;
  if (b.toString("ascii", 8, 12) !== "WEBP") return null;

  const type = b.toString("ascii", 12, 16);

  if (type === "VP8X") {
    return {
      largeur: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)),
      hauteur: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)),
    };
  }

  if (type === "VP8 ") {
    return {
      largeur: b.readUInt16LE(26) & 0x3fff,
      hauteur: b.readUInt16LE(28) & 0x3fff,
    };
  }

  if (type === "VP8L") {
    const bits = b.readUInt32LE(21);
    return {
      largeur: (bits & 0x3fff) + 1,
      hauteur: ((bits >> 14) & 0x3fff) + 1,
    };
  }

  return null;
}

/* JPEG : il faut parcourir les segments jusqu'au marqueur « SOF »
   (début d'image), qui porte enfin les dimensions. */
function jpeg(b: Buffer): Dimensions {
  if (b.length < 4 || b.readUInt16BE(0) !== 0xffd8) return null;

  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) {
      i += 1;
      continue;
    }

    const marqueur = b[i + 1];

    /* Les SOF0 à SOF15, sauf les quatre qui ne sont pas des
       débuts d'image (DHT, JPG, DAC, RST). */
    const estSOF =
      marqueur >= 0xc0 &&
      marqueur <= 0xcf &&
      marqueur !== 0xc4 &&
      marqueur !== 0xc8 &&
      marqueur !== 0xcc;

    if (estSOF) {
      return { hauteur: b.readUInt16BE(i + 5), largeur: b.readUInt16BE(i + 7) };
    }

    i += 2 + b.readUInt16BE(i + 2);
  }

  return null;
}
