import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { Icon } from "../Icon";
import { Text } from "../Text";
import { VisuallyHidden } from "../VisuallyHidden";
import { badgeEntrance, tileEntrance } from "./sessionSummaryMotion";
import { statBadgeSx, statContentSx, statTileSx, statValueSx } from "./sessionSummarySx";
import type { SessionSummaryStat } from "./useSessionSummary";

const MotionBox = motion.create(Box);
const MotionItem = motion.li;

interface SessionSummaryStatTileProps {
  stat: SessionSummaryStat;
  index: number;
  play: boolean;
}

export function SessionSummaryStatTile({ stat, index, play }: SessionSummaryStatTileProps) {
  return (
    <MotionItem data-stat={stat.id} {...tileEntrance(play, index)}>
      <Box sx={statTileSx(stat.highlighted)}>
        <Box aria-hidden sx={statContentSx()}>
          <Icon name={stat.icon} variant="solid" size="sm" color={stat.tone} />
          <Box component="span" sx={statValueSx()}>
            {stat.value}
          </Box>
          <Text variant="caption" tone="muted" align="center" lines={2}>
            {stat.caption}
          </Text>
        </Box>
        <VisuallyHidden>{stat.spoken}</VisuallyHidden>
        {stat.badge ? (
          <MotionBox aria-hidden sx={statBadgeSx()} {...badgeEntrance(play)}>
            <Text variant="label" weight="bold" tone="inherit">
              {stat.badge}
            </Text>
          </MotionBox>
        ) : null}
      </Box>
    </MotionItem>
  );
}
