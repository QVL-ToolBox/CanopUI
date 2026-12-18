import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { Heading, type CanopHeadingLevel } from "../Heading";
import { Icon } from "../Icon";
import { Stack } from "../Stack";
import { Text } from "../Text";
import { emblemEntrance } from "./sessionSummaryMotion";
import { dailyBadgeSx, emblemSx } from "./sessionSummarySx";

const MotionBox = motion.create(Box);

interface SessionSummaryHeaderProps {
  title: string;
  message: string;
  daily: boolean;
  dailyBadge?: string;
  titleLevel: CanopHeadingLevel;
  play: boolean;
}

export function SessionSummaryHeader({
  title,
  message,
  daily,
  dailyBadge,
  titleLevel,
  play,
}: SessionSummaryHeaderProps) {
  return (
    <Stack gap="sm" alignItems="center">
      <MotionBox aria-hidden sx={emblemSx(daily ? "accent" : "primary")} {...emblemEntrance(play)}>
        <Icon name={daily ? "star" : "award"} variant="solid" size="lg" />
      </MotionBox>
      {dailyBadge ? (
        <Box sx={dailyBadgeSx()}>
          <Icon name="calendar" size="xs" color="warning" />
          <Text variant="overline" tone="default">
            {dailyBadge}
          </Text>
        </Box>
      ) : null}
      <Stack gap="xs" alignItems="center">
        <Heading level={titleLevel} size={{ xs: 5, md: 4 }} align="center" gutterBottom={false}>
          {title}
        </Heading>
        <Text variant="body-md" tone="muted" align="center">
          {message}
        </Text>
      </Stack>
    </Stack>
  );
}
