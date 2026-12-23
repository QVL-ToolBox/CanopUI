import Box from "@mui/material/Box";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import { Icon, type CanopIconName } from "../Icon";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { checkListItemSwipePanelSx } from "./checkListItemSwipeSx";
import type { CheckListItemSwipeReveal } from "./useCheckListItemSwipe";

interface CheckListItemSwipePanelProps {
  reveal: CheckListItemSwipeReveal;
  offset: MotionValue<number>;
}

interface SwipeLook {
  icon: CanopIconName;
  color: CanopPaletteColorName;
}

const ICON_HALF_WITH_GAP = 16;
const ICON_MAX_DRIFT = 40;
const ICON_FULLY_VISIBLE_AT = 36;
const RESTING_ICON_SCALE = 0.8;
const ARMED_ICON_SCALE = 1.15;

function lookOf({ side, undoes }: CheckListItemSwipeReveal): SwipeLook {
  if (side === "delete") return { icon: "trash", color: "error" };
  return undoes ? { icon: "refresh", color: "primary" } : { icon: "check", color: "success" };
}

export function CheckListItemSwipePanel({ reveal, offset }: CheckListItemSwipePanelProps) {
  const reduced = useReducedMotion();
  const { side, armed } = reveal;
  const { icon, color } = lookOf(reveal);

  const x = useTransform(offset, (value: number) => {
    const drift = Math.abs(value) / 2 - ICON_HALF_WITH_GAP;
    return -Math.sign(value) * Math.min(Math.max(drift, 0), ICON_MAX_DRIFT);
  });
  const opacity = useTransform(offset, (value: number) =>
    Math.min(Math.abs(value) / ICON_FULLY_VISIBLE_AT, 1),
  );

  return (
    <Box aria-hidden data-swipe={side} sx={checkListItemSwipePanelSx(side, color, armed, reduced)}>
      <motion.span style={{ x, opacity, display: "flex" }}>
        <motion.span
          initial={false}
          animate={{ scale: armed ? ARMED_ICON_SCALE : RESTING_ICON_SCALE }}
          transition={reduced ? { duration: 0 } : motionSpring.bouncy}
          style={{ display: "flex" }}
        >
          <Icon name={icon} size="md" />
        </motion.span>
      </motion.span>
    </Box>
  );
}
