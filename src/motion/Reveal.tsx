import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReveal } from "./useReveal";

const MotionBox = motion.create(Box);

const ALWAYS_PRINTED = {
  "@media print": { opacity: "1 !important", transform: "none !important" },
};

export interface RevealProps {
  /** Retard en secondes, pour enchaîner plusieurs blocs voisins. */
  delay?: number;
  children: ReactNode;
}

/**
 * Fait monter légèrement un bloc quand il entre à l'écran, une seule fois. Un bloc déjà visible au
 * montage reste en place, et le contenu s'affiche normalement si l'animation n'est pas disponible.
 */
export function Reveal({ delay = 0, children }: RevealProps) {
  const { ref, style } = useReveal(delay);
  return (
    <MotionBox ref={ref} style={style} sx={{ minWidth: 0, ...ALWAYS_PRINTED }}>
      {children}
    </MotionBox>
  );
}
