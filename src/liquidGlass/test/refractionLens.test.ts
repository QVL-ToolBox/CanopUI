import { afterEach, describe, expect, it, vi } from "vitest";
import { displacementPixels, type DisplacementMapGeometry } from "../displacementMap";
import {
  cachedRefractionLens,
  createRefractionLens,
  type CanopRefractionTile,
} from "../refractionLens";
import { installerCanvas, revenirAJsdom } from "../../test/liquidGlassTestKit";

const CANAUX = 4;
const NEUTRE = 128;
const OPAQUE = 255;

interface ImagePeinte {
  data: Uint8ClampedArray;
  width: number;
  height: number;
}

afterEach(revenirAJsdom);

function installerCanvasLisible(): Map<string, ImagePeinte> {
  const images = new Map<string, ImagePeinte>();
  const peintes = new WeakMap<HTMLCanvasElement, ImagePeinte>();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (
    this: HTMLCanvasElement,
  ) {
    return {
      createImageData: (width: number, height: number) => ({
        data: new Uint8ClampedArray(width * height * CANAUX),
        width,
        height,
      }),
      putImageData: (image: ImagePeinte) => peintes.set(this, image),
    };
  } as unknown as HTMLCanvasElement["getContext"]);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockImplementation(function (
    this: HTMLCanvasElement,
  ) {
    const href = `tranche:${images.size}`;
    const image = peintes.get(this);
    if (image) images.set(href, image);
    return href;
  });
  return images;
}

function surfaceNeutre(largeur: number, hauteur: number): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(largeur * hauteur * CANAUX).fill(NEUTRE);
  for (let alpha = CANAUX - 1; alpha < pixels.length; alpha += CANAUX) pixels[alpha] = OPAQUE;
  return pixels;
}

function etirer(
  surface: Uint8ClampedArray,
  largeur: number,
  tranche: CanopRefractionTile,
  image: ImagePeinte,
): void {
  for (let y = 0; y < tranche.height; y += 1) {
    const ligne = Math.min(image.height - 1, Math.floor((y * image.height) / tranche.height));
    for (let x = 0; x < tranche.width; x += 1) {
      const colonne = Math.min(image.width - 1, Math.floor((x * image.width) / tranche.width));
      const source = (ligne * image.width + colonne) * CANAUX;
      const cible = ((tranche.y + y) * largeur + tranche.x + x) * CANAUX;
      surface.set(image.data.subarray(source, source + CANAUX), cible);
    }
  }
}

function lentilleReconstituee(geometrie: DisplacementMapGeometry): Uint8ClampedArray {
  const images = installerCanvasLisible();
  const tranches = createRefractionLens(geometrie) ?? [];
  const surface = surfaceNeutre(geometrie.width, geometrie.height);
  tranches.forEach((tranche) => {
    const image = images.get(tranche.href);
    if (image) etirer(surface, geometrie.width, tranche, image);
  });
  return surface;
}

function octetsDesImages(geometrie: DisplacementMapGeometry): number {
  const images = installerCanvasLisible();
  createRefractionLens(geometrie);
  return Array.from(images.values()).reduce((total, image) => total + image.data.length, 0);
}

describe("lentille en tranches - meme carte de deplacement que la carte entiere", () => {
  it.each<[string, DisplacementMapGeometry]>([
    ["carte frosted courante", { width: 913, height: 417, radius: 36, bevel: 36, exponent: 3 }],
    [
      "rayon plus grand que le biseau",
      { width: 401, height: 263, radius: 46, bevel: 21, exponent: 3 },
    ],
    [
      "biseau plus grand que le rayon",
      { width: 389, height: 251, radius: 8, bevel: 36, exponent: 5 },
    ],
    ["biseau fractionnaire", { width: 307, height: 211, radius: 22.5, bevel: 31.5, exponent: 2.4 }],
    [
      "bandeau moins haut que deux biseaux",
      { width: 611, height: 59, radius: 36, bevel: 36, exponent: 3 },
    ],
    [
      "colonne moins large que deux biseaux",
      { width: 67, height: 409, radius: 36, bevel: 36, exponent: 3 },
    ],
    [
      "pastille plus petite que deux biseaux",
      { width: 71, height: 53, radius: 36, bevel: 36, exponent: 3 },
    ],
    ["juste au-dessus du seuil", { width: 72, height: 72, radius: 35, bevel: 35, exponent: 3 }],
    ["sans rayon", { width: 233, height: 147, radius: 0, bevel: 18, exponent: 3 }],
  ])("%s", (_cas, geometrie) => {
    expect(Array.from(lentilleReconstituee(geometrie))).toEqual(
      Array.from(displacementPixels(geometrie)),
    );
  });
});

describe("lentille en tranches - decoupe", () => {
  const GEOMETRIE: DisplacementMapGeometry = {
    width: 913,
    height: 417,
    radius: 36,
    bevel: 36,
    exponent: 3,
  };

  it("decoupe une grande surface en quatre coins et quatre bords, sans le centre", () => {
    installerCanvas();
    const tranches = createRefractionLens(GEOMETRIE) ?? [];
    expect(tranches.map(({ x, y, width, height }) => [x, y, width, height])).toEqual([
      [0, 0, 36, 36],
      [36, 0, 841, 36],
      [877, 0, 36, 36],
      [0, 36, 36, 345],
      [877, 36, 36, 345],
      [0, 381, 36, 36],
      [36, 381, 841, 36],
      [877, 381, 36, 36],
    ]);
  });

  it("envoie au moins cinquante fois moins de pixels que la carte entiere", () => {
    const entiere = GEOMETRIE.width * GEOMETRIE.height * CANAUX;
    expect(octetsDesImages(GEOMETRIE) * 50).toBeLessThan(entiere);
  });

  it("garde une seule image pour une surface plus petite que deux biseaux", () => {
    installerCanvas();
    const tranches = createRefractionLens({ ...GEOMETRIE, width: 70, height: 52 }) ?? [];
    expect(tranches.map(({ x, y, width, height }) => [x, y, width, height])).toEqual([
      [0, 0, 70, 52],
    ]);
  });

  it("ne pose aucune tranche sans biseau ni rayon", () => {
    installerCanvas();
    expect(createRefractionLens({ ...GEOMETRIE, radius: 0, bevel: 0 })).toEqual([]);
  });
});

describe("lentille en tranches - cache", () => {
  const GEOMETRIE_DU_CACHE: DisplacementMapGeometry = {
    width: 137,
    height: 91,
    radius: 13,
    bevel: 7,
    exponent: 4,
  };
  const TRANCHES = 8;

  it("ne peint qu'une fois deux surfaces de meme geometrie", () => {
    const toDataURL = installerCanvas();
    const premiere = createRefractionLens(GEOMETRIE_DU_CACHE);
    const seconde = createRefractionLens({ ...GEOMETRIE_DU_CACHE });
    expect(toDataURL).toHaveBeenCalledTimes(TRANCHES);
    expect(seconde).toEqual(premiere);
  });

  it("ne repeint pas pour une autre taille de meme biseau et de meme rayon", () => {
    const toDataURL = installerCanvas();
    createRefractionLens({ ...GEOMETRIE_DU_CACHE, bevel: 9 });
    const autreTaille = createRefractionLens({ ...GEOMETRIE_DU_CACHE, bevel: 9, width: 463 });
    expect(toDataURL).toHaveBeenCalledTimes(TRANCHES);
    expect(autreTaille?.at(-1)).toMatchObject({ x: 450, y: 78, width: 13, height: 13 });
  });

  it("peint de nouveau pour un biseau different", () => {
    const toDataURL = installerCanvas();
    createRefractionLens({ ...GEOMETRIE_DU_CACHE, bevel: 10 });
    createRefractionLens({ ...GEOMETRIE_DU_CACHE, bevel: 11 });
    expect(toDataURL).toHaveBeenCalledTimes(2 * TRANCHES);
  });

  it("ne rend rien du cache avant la premiere peinture", () => {
    installerCanvas();
    const geometrie = { ...GEOMETRIE_DU_CACHE, bevel: 12 };
    expect(cachedRefractionLens(geometrie)).toBeNull();
    createRefractionLens(geometrie);
    expect(cachedRefractionLens(geometrie)).toHaveLength(TRANCHES);
  });
});
