import type { CanopLessonSign } from "./lessonPathTypes";

export const SIGN_POINTS: Record<Exclude<CanopLessonSign, "disc">, string> = {
  diamond: "50,4 96,50 50,96 4,50",
  triangle: "50,7 95,91 5,91",
  octagon: "31,4 69,4 96,31 96,69 69,96 31,96 4,69 4,31",
};

export const SIGN_CENTER: Record<CanopLessonSign, { x: number; y: number }> = {
  diamond: { x: 50, y: 50 },
  triangle: { x: 50, y: 63 },
  octagon: { x: 50, y: 50 },
  disc: { x: 50, y: 50 },
};

export const SIGN_INNER_SCALE: Record<CanopLessonSign, number> = {
  diamond: 0.8,
  triangle: 0.62,
  octagon: 0.86,
  disc: 0.84,
};

export const DISC_RADIUS = 46;
export const SIGN_VIEWBOX_SIZE = 100;
export const SIGN_DEPTH = 8;

export function glyphShiftPercent(sign: CanopLessonSign): number {
  return SIGN_CENTER[sign].y - SIGN_VIEWBOX_SIZE / 2;
}
