import { describe, expect, it } from "vitest";
import { toBarChartViews } from "../barChartModel";

function vues(count: number, tickEvery = 1) {
  const bars = Array.from({ length: count }, (_, index) => ({
    label: `b${index}`,
    value: index + 1,
  }));
  return toBarChartViews({ bars, tickEvery, highlightMax: true, formatValue: String });
}

function couloir(count: number, index: number) {
  const { edge, offset, span } = vues(count)[index].valueLane;
  return {
    edge,
    colonnesDeDecalage: Number(/^calc\(-1 \* (\d+) \*/.exec(offset)?.[1]),
    colonnesDeLargeur: Number(/^calc\((\d+) \*/.exec(span)?.[1]),
  };
}

describe("barChartModel, couloir du libellé de valeur", () => {
  it("ancre la première colonne au bord gauche sans décalage, sur sa seule largeur", () => {
    expect(couloir(6, 0)).toEqual({ edge: "left", colonnesDeDecalage: 0, colonnesDeLargeur: 1 });
  });

  it("ancre la dernière colonne au bord droit sans décalage, sur sa seule largeur", () => {
    expect(couloir(6, 5)).toEqual({ edge: "right", colonnesDeDecalage: 0, colonnesDeLargeur: 1 });
  });

  it("centre la deuxième colonne sur trois colonnes depuis le bord gauche", () => {
    expect(couloir(6, 1)).toEqual({ edge: "left", colonnesDeDecalage: 1, colonnesDeLargeur: 3 });
  });

  it("centre l'avant-dernière colonne sur trois colonnes depuis le bord droit", () => {
    expect(couloir(6, 4)).toEqual({ edge: "right", colonnesDeDecalage: 1, colonnesDeLargeur: 3 });
  });

  it("centre la colonne du milieu d'une série impaire sur toute la largeur du tracé", () => {
    expect(couloir(5, 2)).toEqual({ edge: "left", colonnesDeDecalage: 2, colonnesDeLargeur: 5 });
  });

  it("centre les deux colonnes du milieu d'une série paire depuis leur bord le plus proche", () => {
    expect([couloir(6, 2), couloir(6, 3)]).toEqual([
      { edge: "left", colonnesDeDecalage: 2, colonnesDeLargeur: 5 },
      { edge: "right", colonnesDeDecalage: 2, colonnesDeLargeur: 5 },
    ]);
  });

  it("donne à une colonne unique un couloir de sa seule largeur, sans décalage", () => {
    expect(couloir(1, 0)).toEqual({ edge: "left", colonnesDeDecalage: 0, colonnesDeLargeur: 1 });
  });

  it("garde chaque couloir à l'intérieur du tracé sur 24 colonnes", () => {
    const horsTrace = Array.from({ length: 24 }, (_, index) => ({ index, ...couloir(24, index) }))
      .map(({ index, edge, colonnesDeDecalage, colonnesDeLargeur }) => {
        const depuisLeBord = edge === "left" ? index : 23 - index;
        return depuisLeBord - colonnesDeDecalage + colonnesDeLargeur <= 24 &&
          colonnesDeDecalage <= depuisLeBord &&
          colonnesDeLargeur === 2 * colonnesDeDecalage + 1
          ? null
          : index;
      })
      .filter((index) => index !== null);

    expect(horsTrace).toEqual([]);
  });
});

describe("barChartModel, tickEvery hors domaine", () => {
  const tousAffiches = [true, true, true, true];

  it.each([
    ["NaN", Number.NaN],
    ["0", 0],
    ["négatif", -2],
  ])("affiche tous les libellés d'axe avec tickEvery %s, comme avec 1", (_, tickEvery) => {
    expect(vues(4, tickEvery).map((vue) => vue.showsTick)).toEqual(tousAffiches);
  });

  it("n'affiche qu'un libellé sur deux avec tickEvery 2", () => {
    expect(vues(4, 2).map((vue) => vue.showsTick)).toEqual([true, false, true, false]);
  });
});
