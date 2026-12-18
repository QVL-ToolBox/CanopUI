import type { CanopLessonSign, CanopLessonStatus } from "./lessonPathTypes";

export interface LessonSignColors {
  face: string;
  rim: string;
  edge: string;
  glyph: string;
}

const WHITE = "var(--canop-palette-common-white)";
const BLACK = "var(--canop-palette-common-black)";

function edgeBelow(rim: string): string {
  return `color-mix(in srgb, ${rim} 68%, ${BLACK})`;
}

function signColors(face: string, rim: string, glyph: string): LessonSignColors {
  return { face, rim, edge: edgeBelow(rim), glyph };
}

const OPEN_SIGN: Record<CanopLessonSign, LessonSignColors> = {
  diamond: signColors(
    "var(--canop-palette-accent-main)",
    WHITE,
    "var(--canop-palette-accent-contrastText)",
  ),
  triangle: signColors(WHITE, "var(--canop-palette-error-main)", BLACK),
  octagon: signColors(
    "var(--canop-palette-error-main)",
    WHITE,
    "var(--canop-palette-error-contrastText)",
  ),
  disc: signColors(
    "var(--canop-palette-info-main)",
    WHITE,
    "var(--canop-palette-info-contrastText)",
  ),
};

const LOCKED_SIGN = signColors(
  "var(--canop-palette-surface-sunken)",
  "var(--canop-palette-divider)",
  "var(--canop-palette-text-disabled)",
);

export function lessonSignColors(
  sign: CanopLessonSign,
  status: CanopLessonStatus,
): LessonSignColors {
  return status === "locked" ? LOCKED_SIGN : OPEN_SIGN[sign];
}
