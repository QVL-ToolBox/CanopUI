import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { leaderboardListSx } from "./leaderboardRowSx";
import { useLeaderboardList } from "./useLeaderboardList";

export interface CanopLeaderboardListProps {
  ariaLabel?: string;
  busy?: boolean;
  animated?: boolean;
  children: ReactNode;
}

export function LeaderboardList({
  ariaLabel,
  busy = false,
  animated = true,
  children,
}: CanopLeaderboardListProps) {
  const { label, entrance } = useLeaderboardList(ariaLabel, animated);

  return (
    <motion.div initial={entrance.initial} animate={entrance.animate} variants={entrance.variants}>
      <Box component="ol" aria-label={label} aria-busy={busy || undefined} sx={leaderboardListSx}>
        {children}
      </Box>
    </motion.div>
  );
}
