import Box from "@mui/material/Box";
import { AnimatePresence, motion, type Transition } from "framer-motion";
import { motionDurationSeconds, motionEasing } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import type { CanopIconSize } from "../Icon";

export interface SaveButtonCheckProps {
  shown: boolean;
  reduced: boolean;
  iconSize: CanopIconSize;
  color: string;
}

const CHECK_PATH = "M6.5 11.5L10.5 15.5L17.5 8.5";
const FOLDED_SCALE = 0.6;
const INSTANT: Transition = { duration: 0 };

const { instant, fast, slow } = motionDurationSeconds;

const DRAW: Transition = {
  pathLength: { duration: slow, ease: motionEasing.organic, delay: instant },
  opacity: { duration: 0.01, delay: instant },
};

const checkSize: Record<CanopIconSize, string> = {
  xs: "1rem",
  sm: "1.25rem",
  md: "1.5rem",
  lg: "2rem",
  xl: "3rem",
};

export function SaveButtonCheck({ shown, reduced, iconSize, color }: SaveButtonCheckProps) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        color,
      }}
    >
      <AnimatePresence>
        {shown ? (
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            initial={reduced ? false : { scale: FOLDED_SCALE }}
            animate={{ scale: 1 }}
            exit={{
              scale: FOLDED_SCALE,
              opacity: 0,
              transition: reduced ? INSTANT : { duration: fast, ease: motionEasing.standard },
            }}
            transition={reduced ? INSTANT : motionSpring.bouncy}
            style={{ width: checkSize[iconSize], height: checkSize[iconSize] }}
          >
            <motion.path
              d={CHECK_PATH}
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={reduced ? INSTANT : DRAW}
            />
          </motion.svg>
        ) : null}
      </AnimatePresence>
    </Box>
  );
}
