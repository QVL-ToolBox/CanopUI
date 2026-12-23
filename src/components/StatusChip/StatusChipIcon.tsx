import Box from "@mui/material/Box";
import { AnimatePresence, motion } from "framer-motion";
import { motionDurationSeconds, motionEasing } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import { Icon, type CanopIconName, type CanopIconSize } from "../Icon";

interface StatusChipIconProps {
  name: CanopIconName;
  size: CanopIconSize;
  reduced: boolean;
  className?: string;
}

const STACKED = { gridArea: "1 / 1", display: "flex" } as const;
const FOLDED = { opacity: 0, scale: 0.4 } as const;
const INSTANT = { duration: 0 } as const;

const LEAVE = {
  duration: motionDurationSeconds.fast,
  ease: motionEasing.accelerate,
} as const;

export function StatusChipIcon({ name, size, reduced, className }: StatusChipIconProps) {
  return (
    <Box
      component="span"
      aria-hidden
      className={className}
      sx={{ display: "grid", flexShrink: 0, placeItems: "center" }}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={name}
          initial={reduced ? false : { ...FOLDED, rotate: -70 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ ...FOLDED, rotate: 70, transition: reduced ? INSTANT : LEAVE }}
          transition={reduced ? INSTANT : motionSpring.bouncy}
          style={STACKED}
        >
          <Icon name={name} size={size} variant="solid" />
        </motion.span>
      </AnimatePresence>
    </Box>
  );
}
