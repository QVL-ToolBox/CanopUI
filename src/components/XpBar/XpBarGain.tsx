import Box from "@mui/material/Box";
import { AnimatePresence, motion } from "framer-motion";
import { Text } from "../Text";
import { CENTERED_ON_HEAD, GAIN_POP, INSTANT } from "./xpBarMotion";
import { xpBarGainSx } from "./xpBarSx";

const MotionBox = motion.create(Box);

interface XpBarGainProps {
  text?: string;
  gainKey?: number;
  ratio: number;
  play: boolean;
}

const RESTING = { opacity: 1, y: "0rem", scale: 1, x: CENTERED_ON_HEAD };

export function XpBarGain({ text, gainKey, ratio, play }: XpBarGainProps) {
  return (
    <AnimatePresence>
      {text !== undefined && gainKey !== undefined ? (
        <MotionBox
          key={gainKey}
          aria-hidden
          data-xp-gain
          initial={play ? { opacity: 0, y: "0.5rem", scale: 0.6, x: CENTERED_ON_HEAD } : RESTING}
          animate={RESTING}
          exit={
            play
              ? { opacity: 0, y: "-0.75rem", x: CENTERED_ON_HEAD }
              : { opacity: 0, transition: INSTANT }
          }
          transition={play ? GAIN_POP : INSTANT}
          sx={xpBarGainSx(ratio)}
        >
          <Text variant="label" weight="bold" tone="inherit" tabularNums>
            {text}
          </Text>
        </MotionBox>
      ) : null}
    </AnimatePresence>
  );
}
