import type { Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import { GLOW_FILTER_TRANSITION } from "../../theme/neonGlow";
import { CHIP_RESIZING_ATTRIBUTE } from "./useChipMorph";

const RISE = "canop-status-chip-rise";

function settle(property: string): string {
  return `${property} var(--canop-motion-duration-slow) var(--canop-motion-ease-standard)`;
}

export function statusChipSx(reduced: boolean): SystemStyleObject<Theme> {
  return {
    transition: reduced
      ? "none"
      : [settle("background-color"), settle("color"), GLOW_FILTER_TRANSITION].join(", "),
    [`&[${CHIP_RESIZING_ATTRIBUTE}] .MuiChip-label`]: { textOverflow: "clip" },
  };
}

export function statusChipLabelSx(rising: boolean): SystemStyleObject<Theme> {
  if (!rising) return {};
  return {
    display: "block",
    overflow: "hidden",
    textOverflow: "inherit",
    animation: `${RISE} var(--canop-motion-duration-slow) var(--canop-motion-ease-organic)`,
    [`@keyframes ${RISE}`]: {
      from: { opacity: 0, transform: "translateY(0.375rem)" },
    },
  };
}
