import type { SxProps, Theme } from "@mui/material/styles";
import { squircleClip } from "../../squircle";
import { tokens } from "../../tokens";
import { skeletonPulseSx } from "../Skeleton/skeletonPulseSx";
import type { CanopMediaFigureRatio, CanopMediaFigureVariant } from "./mediaFigureTypes";

const FRAME_RADIUS = "var(--canop-radius-lg)";
const SETTLING_SCALE = 1.03;
const REVEAL_TRANSITION = [
  "opacity var(--canop-motion-duration-slow) var(--canop-motion-ease-standard)",
  "transform var(--canop-motion-duration-slower) var(--canop-motion-ease-organic)",
].join(", ");

const ILLUSTRATION_BREATHING_ROOM = { xs: tokens.spacing.md, md: tokens.spacing.lg };

const fitByVariant: Record<CanopMediaFigureVariant, "cover" | "contain"> = {
  photo: "cover",
  illustration: "contain",
};

export const mediaFigureRootSx: SxProps<Theme> = {
  margin: 0,
  width: "100%",
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.xs,
};

export function mediaFigureFrameSx(ratio: CanopMediaFigureRatio): SxProps<Theme> {
  return {
    ...squircleClip(FRAME_RADIUS),
    position: "relative",
    width: "100%",
    aspectRatio: ratio,
    overflow: "hidden",
    backgroundColor: "surface.sunken",
  };
}

export function mediaFigureImageSx(
  variant: CanopMediaFigureVariant,
  shown: boolean,
): SxProps<Theme> {
  return {
    position: "absolute",
    inset: 0,
    display: "block",
    width: "100%",
    height: "100%",
    padding: variant === "illustration" ? ILLUSTRATION_BREATHING_ROOM : 0,
    objectFit: fitByVariant[variant],
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : `scale(${SETTLING_SCALE})`,
    transition: REVEAL_TRANSITION,
  };
}

export const mediaFigureLoadingSx: SxProps<Theme> = {
  position: "absolute",
  inset: 0,
  backgroundColor: "var(--canop-palette-divider)",
  ...skeletonPulseSx,
};

export const mediaFigureErrorSx: SxProps<Theme> = {
  position: "absolute",
  inset: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: tokens.spacing.xs,
  padding: tokens.spacing.md,
  textAlign: "center",
};
