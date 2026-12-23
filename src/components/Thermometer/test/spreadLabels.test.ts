import { describe, expect, it } from "vitest";
import { columnTop, heightPercent, ratioOf } from "../thermometerGeometry";
import { spreadLabels } from "../spreadLabels";

const LIGNE_SM = 12.5;
const ARRONDI = 0.001;

function positions(marques: number[], min: number, max: number): number[] {
  return marques.map((marque) => heightPercent(columnTop(ratioOf(marque, min, max))));
}

describe("spreadLabels", () => {
  it("ne bouge rien quand les seuils sont espacés", () => {
    const parDefaut = positions([85, 70, 0], 0, 100);
    expect(spreadLabels(parDefaut, LIGNE_SM)).toEqual(parDefaut);
  });

  it.each([
    ["26 et 30 de -20 à 45", [30, 26, -20], -20, 45],
    ["seuils égaux", [50, 50, 0], 0, 100],
    ["seuils collés en haut", [100, 100, 99, 0], 0, 100],
    ["seuils collés en bas", [1, 0, 0, 0], 0, 100],
  ])("écarte les libellés dans l'ordre et dans la colonne : %s", (_, marques, min, max) => {
    const libelles = spreadLabels(positions(marques, min, max), LIGNE_SM);

    libelles.slice(1).forEach((haut, index) => {
      expect(haut - (libelles[index] ?? 0)).toBeGreaterThanOrEqual(LIGNE_SM);
    });
    expect(Math.min(...libelles)).toBeGreaterThanOrEqual(LIGNE_SM / 2 - ARRONDI);
    expect(Math.max(...libelles)).toBeLessThanOrEqual(100 - LIGNE_SM / 2 + ARRONDI);
  });
});
