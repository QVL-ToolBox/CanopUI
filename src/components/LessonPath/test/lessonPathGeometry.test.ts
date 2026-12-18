import { describe, expect, it } from "vitest";
import {
  BUBBLE_DRIFT_REM,
  BUBBLE_GAP_REM,
  BUBBLE_MIN_WIDTH_REM,
  CURRENT_SCALE,
  SIGN_SIZE_REM,
  bubbleMaxWidthFor,
  bubbleSideFor,
  layoutLessonPath,
} from "../lessonPathGeometry";

const WIDTHS = [20, 22, 25, 28, 31.9, 32, 40];

function outerEdge(x: number, width: number, maxWidth: number) {
  const side = bubbleSideFor({ x, y: 0 }, width);
  const reach = (SIGN_SIZE_REM / 2 + BUBBLE_GAP_REM + maxWidth + BUBBLE_DRIFT_REM) * CURRENT_SCALE;
  return side === "right" ? x + reach : x - reach;
}

describe("lessonPathGeometry, bulle du jalon en cours", () => {
  it("place la bulle côté droit pour un jalon centré sur un écran de 20rem", () => {
    expect(bubbleSideFor({ x: 10, y: 0 }, 20)).toBe("right");
  });

  it("place la bulle côté gauche pour un jalon à droite du centre", () => {
    expect(bubbleSideFor({ x: 15.5, y: 0 }, 20)).toBe("left");
  });

  it("borne la largeur de la bulle d'un jalon centré à 20rem", () => {
    const maxWidth = bubbleMaxWidthFor({ x: 10, y: 0 }, 20, "right");
    expect(maxWidth).toBeGreaterThanOrEqual(BUBBLE_MIN_WIDTH_REM);
    expect(maxWidth).toBeLessThan(6);
  });

  it("laisse plus de largeur à la bulle quand la place est abondante", () => {
    const serre = bubbleMaxWidthFor({ x: 10, y: 0 }, 20, "right");
    const large = bubbleMaxWidthFor({ x: 4.5, y: 0 }, 20, "right");
    expect(large).toBeGreaterThan(serre);
  });

  it("ne fait jamais descendre la largeur sous le minimum", () => {
    expect(bubbleMaxWidthFor({ x: 1, y: 0 }, 6, "right")).toBe(BUBBLE_MIN_WIDTH_REM);
  });

  it.each(WIDTHS)(
    "garde la bulle dans le conteneur de %srem pour chaque position latérale",
    (width) => {
      const { points } = layoutLessonPath(16, width, 0);

      points.forEach((point) => {
        const side = bubbleSideFor(point, width);
        const maxWidth = bubbleMaxWidthFor(point, width, side);
        const edge = outerEdge(point.x, width, maxWidth);
        if (maxWidth > BUBBLE_MIN_WIDTH_REM) {
          expect(edge).toBeGreaterThanOrEqual(-0.001);
          expect(edge).toBeLessThanOrEqual(width + 0.001);
        }
      });
    },
  );
});
