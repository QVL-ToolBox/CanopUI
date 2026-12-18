import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { motion } from "framer-motion";
import { Avatar } from "../Avatar";
import { Heading } from "../Heading";
import { Text } from "../Text";
import type { CanopLeaderboardEntry } from "./leaderboardTypes";
import { LeaderboardYouTag } from "./LeaderboardYouTag";
import {
  leaderboardAvatarSx,
  leaderboardPseudoSx,
  leaderboardRankSx,
  leaderboardRowSx,
} from "./leaderboardRowSx";
import { useLeaderboardRow } from "./useLeaderboardRow";

const MotionStack = motion.create(Stack);

export function LeaderboardEntryRow({ rank, pseudo, xp, current = false }: CanopLeaderboardEntry) {
  const { rankText, xpText, youLabel, variants } = useLeaderboardRow(rank, xp);

  return (
    <li value={rank} aria-current={current ? "true" : undefined}>
      <MotionStack
        variants={variants}
        direction="row"
        spacing={1.5}
        useFlexGap
        sx={leaderboardRowSx(current)}
      >
        <Box sx={leaderboardRankSx}>
          <Heading
            component="span"
            size={6}
            tone={current ? "primary" : "muted"}
            gutterBottom={false}
          >
            {rankText}
          </Heading>
        </Box>
        <Box component="span" aria-hidden sx={leaderboardAvatarSx}>
          <Avatar name={pseudo} size="sm" />
        </Box>
        <Stack direction="row" spacing={1} useFlexGap sx={leaderboardPseudoSx}>
          <Text weight="bold" noWrap>
            {pseudo}
          </Text>
          {current ? <LeaderboardYouTag label={youLabel} /> : null}
        </Stack>
        <Text variant="label" as="span" tabularNums tone={current ? "default" : "muted"} noWrap>
          {xpText}
        </Text>
      </MotionStack>
    </li>
  );
}
