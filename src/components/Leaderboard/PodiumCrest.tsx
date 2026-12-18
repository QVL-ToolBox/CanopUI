import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { motion } from "framer-motion";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { Avatar } from "../Avatar";
import { Icon } from "../Icon";
import { Text } from "../Text";
import { LeaderboardYouTag } from "./LeaderboardYouTag";
import { PODIUM_AVATAR_SIZE, type PodiumPlace } from "./podiumPlaces";
import { podiumCrestSx, podiumMedalRingSx, podiumPseudoSx } from "./podiumSx";
import type { PodiumMotion } from "./usePodiumPlaceMotion";

const MotionStack = motion.create(Stack);

interface PodiumCrestProps {
  place: PodiumPlace;
  tone: CanopPaletteColorName;
  pseudo: string;
  xpText: string;
  current: boolean;
  youLabel: string;
  entrance: PodiumMotion;
}

export function PodiumCrest({
  place,
  tone,
  pseudo,
  xpText,
  current,
  youLabel,
  entrance,
}: PodiumCrestProps) {
  return (
    <MotionStack
      spacing={0.75}
      useFlexGap
      initial={entrance.initial}
      animate={entrance.animate}
      transition={entrance.transition}
      sx={podiumCrestSx(place)}
    >
      {place === 0 ? <Icon name="award" variant="solid" size="md" color="accent" /> : null}
      <Box component="span" aria-hidden sx={podiumMedalRingSx(tone)}>
        <Avatar name={pseudo} size={PODIUM_AVATAR_SIZE[place]} />
      </Box>
      <Box sx={podiumPseudoSx}>
        <Text weight="bold" align="center" tone={current ? "primary" : "default"} noWrap>
          {pseudo}
        </Text>
      </Box>
      <Text variant="caption" as="span" tabularNums tone="muted">
        {xpText}
      </Text>
      {current ? <LeaderboardYouTag label={youLabel} /> : null}
    </MotionStack>
  );
}
