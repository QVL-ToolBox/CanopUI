import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import type { CanopAvatarSize } from "../Avatar";
import type { CanopHeadingSize } from "../Heading";

export const PODIUM_PLACES = [0, 1, 2] as const;

export type PodiumPlace = (typeof PODIUM_PLACES)[number];

export type PodiumStepHeight = Record<"xs" | "md", string>;

export const PODIUM_COLUMN: Record<PodiumPlace, number> = { 0: 2, 1: 1, 2: 3 };

export const PODIUM_STEP_HEIGHT: Record<PodiumPlace, PodiumStepHeight> = {
  0: { xs: "5.5rem", md: "7rem" },
  1: { xs: "4rem", md: "5rem" },
  2: { xs: "3rem", md: "3.75rem" },
};

export const PODIUM_AVATAR_SIZE: Record<PodiumPlace, CanopAvatarSize> = {
  0: "lg",
  1: "md",
  2: "md",
};

export const PODIUM_RANK_SIZE: Record<PodiumPlace, CanopHeadingSize> = { 0: 4, 1: 5, 2: 5 };

export const PODIUM_REVEAL_DELAY_SECONDS: Record<PodiumPlace, number> = { 0: 0.3, 1: 0.15, 2: 0 };

const MEDAL_TONES: readonly CanopPaletteColorName[] = ["accent", "secondary", "warning"];

export function medalTone(rank: number): CanopPaletteColorName {
  if (rank < 1) return "primary";
  return MEDAL_TONES[rank - 1] ?? "primary";
}
