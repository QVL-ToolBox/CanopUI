import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { motion } from "framer-motion";
import { hoverOrKeyboardFocus } from "../../interaction";
import { squircleFill, squircleSurface } from "../../squircle";
import { Icon, type CanopIconName, type CanopIconSize } from "../Icon";
import type { CanopLightboxMotion } from "./useLightbox";

const MotionBox = motion.create(Box);

export type LightboxControlPlacement = "corner" | "start" | "end";

export interface LightboxControlProps {
  icon: CanopIconName;
  iconSize: CanopIconSize;
  label: string;
  placement: LightboxControlPlacement;
  animation: CanopLightboxMotion;
  onClick: () => void;
}

const EDGE = "var(--canop-spacing-md)";

const placementSx = {
  corner: { top: EDGE, right: EDGE },
  start: { left: EDGE, top: "50%", transform: "translateY(-50%)" },
  end: { right: EDGE, top: "50%", transform: "translateY(-50%)" },
} as const satisfies Record<LightboxControlPlacement, object>;

const controlSx = {
  color: "text.primary",
  ...squircleSurface({
    radius: "50%",
    shape: "circle",
    background: "var(--canop-palette-surface-overlay)",
    shadow: "var(--canop-drop-shadow-e3)",
  }),
  minWidth: "3rem",
  minHeight: "3rem",
  [hoverOrKeyboardFocus()]: squircleFill("var(--canop-palette-surface-base)"),
} as const;

export function LightboxControl({
  icon,
  iconSize,
  label,
  placement,
  animation,
  onClick,
}: LightboxControlProps) {
  return (
    <MotionBox
      initial={animation.initial}
      animate={animation.animate}
      exit={animation.exit}
      transition={animation.transition}
      sx={{ position: "absolute", zIndex: 1, ...placementSx[placement] }}
    >
      <IconButton aria-label={label} onClick={onClick} sx={controlSx}>
        <Icon name={icon} size={iconSize} />
      </IconButton>
    </MotionBox>
  );
}
