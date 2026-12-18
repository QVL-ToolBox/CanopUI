import Box from "@mui/material/Box";
import { statsGridSx } from "./sessionSummarySx";
import { SessionSummaryStatTile } from "./SessionSummaryStatTile";
import type { SessionSummaryStat } from "./useSessionSummary";

interface SessionSummaryStatsProps {
  stats: SessionSummaryStat[];
  play: boolean;
}

export function SessionSummaryStats({ stats, play }: SessionSummaryStatsProps) {
  return (
    <Box component="ul" role="list" sx={statsGridSx(stats.length)}>
      {stats.map((stat, index) => (
        <SessionSummaryStatTile key={stat.id} stat={stat} index={index} play={play} />
      ))}
    </Box>
  );
}
