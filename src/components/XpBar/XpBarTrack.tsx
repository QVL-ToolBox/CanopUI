import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { FILL_SPRING, FLASH_FADE, INSTANT, fillOffset } from "./xpBarMotion";
import { xpBarFillSx, xpBarFlashSx, xpBarTrackSx } from "./xpBarSx";

const MotionBox = motion.create(Box);

interface XpBarTrackProps {
  ratio: number;
  current: number;
  max: number;
  color: CanopPaletteColorName;
  play: boolean;
  accessibleName: string;
  valueText: string;
  gainKey?: number;
}

export function XpBarTrack({
  ratio,
  current,
  max,
  color,
  play,
  accessibleName,
  valueText,
  gainKey,
}: XpBarTrackProps) {
  return (
    <Box
      role="progressbar"
      aria-label={accessibleName}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={current}
      aria-valuetext={valueText}
      sx={xpBarTrackSx()}
    >
      <MotionBox
        data-fill
        initial={play ? { x: fillOffset(0) } : false}
        animate={{ x: fillOffset(ratio) }}
        transition={play ? FILL_SPRING : INSTANT}
        sx={xpBarFillSx(color)}
      >
        {play && gainKey !== undefined ? (
          <MotionBox
            key={gainKey}
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            transition={FLASH_FADE}
            sx={xpBarFlashSx()}
          />
        ) : null}
      </MotionBox>
    </Box>
  );
}
