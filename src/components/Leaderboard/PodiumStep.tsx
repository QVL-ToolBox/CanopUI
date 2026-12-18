import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { Heading } from "../Heading";
import { PODIUM_RANK_SIZE, type PodiumPlace } from "./podiumPlaces";
import { medalContrastColor, podiumStepSx } from "./podiumSx";
import type { PodiumMotion } from "./usePodiumPlaceMotion";

const MotionBox = motion.create(Box);

interface PodiumStepProps {
  place: PodiumPlace;
  tone: CanopPaletteColorName;
  rankText: string;
  entrance: PodiumMotion;
}

export function PodiumStep({ place, tone, rankText, entrance }: PodiumStepProps) {
  return (
    <MotionBox
      aria-hidden
      initial={entrance.initial}
      animate={entrance.animate}
      transition={entrance.transition}
      sx={podiumStepSx(place, tone)}
    >
      <Heading
        component="span"
        size={PODIUM_RANK_SIZE[place]}
        color={medalContrastColor(tone)}
        gutterBottom={false}
      >
        {rankText}
      </Heading>
    </MotionBox>
  );
}
