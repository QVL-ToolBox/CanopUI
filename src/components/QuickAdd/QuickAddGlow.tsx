import Box from "@mui/material/Box";
import { squircleClip } from "../../squircle";

const GLOW = "canop-quick-add-glow";

const glowSx = {
  position: "absolute",
  inset: 0,
  ...squircleClip("0.75rem"),
  backgroundColor: "primary.main",
  opacity: 0,
  pointerEvents: "none",
  animation: `${GLOW} var(--canop-motion-duration-slower) var(--canop-motion-ease-standard)`,
  animationDelay: "var(--canop-motion-duration-instant)",
  [`@keyframes ${GLOW}`]: {
    "35%": { opacity: 0.2 },
  },
} as const;

export function QuickAddGlow() {
  return <Box aria-hidden sx={glowSx} />;
}
