import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { motion } from "framer-motion";
import { useStagger } from "../../motion";
import { Skeleton } from "../Skeleton";
import { LEADERBOARD_ENTRANCE } from "./leaderboardEntrance";
import {
  leaderboardFixedSx,
  leaderboardPseudoSx,
  leaderboardRankPlaceholderSx,
  leaderboardRowSx,
} from "./leaderboardRowSx";

const MotionStack = motion.create(Stack);

export function LeaderboardRowSkeleton() {
  const { item } = useStagger(LEADERBOARD_ENTRANCE);

  return (
    <li aria-hidden data-loading="true">
      <MotionStack
        variants={item.variants}
        direction="row"
        spacing={1.5}
        useFlexGap
        sx={leaderboardRowSx(false)}
      >
        <Box sx={leaderboardRankPlaceholderSx}>
          <Skeleton width="1.75rem" height="1rem" />
        </Box>
        <Box sx={leaderboardFixedSx}>
          <Skeleton width="2rem" height="2rem" />
        </Box>
        <Stack direction="row" sx={leaderboardPseudoSx}>
          <Skeleton width="60%" height="0.875rem" />
        </Stack>
        <Box sx={leaderboardFixedSx}>
          <Skeleton width="3.5rem" height="0.875rem" />
        </Box>
      </MotionStack>
    </li>
  );
}
