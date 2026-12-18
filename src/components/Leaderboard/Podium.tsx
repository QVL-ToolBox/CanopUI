import Box from "@mui/material/Box";
import { Card } from "../Card";
import type { CanopLeaderboardEntry } from "./leaderboardTypes";
import { PodiumPlace } from "./PodiumPlace";
import { PodiumSkeleton } from "./PodiumSkeleton";
import { podiumListSx } from "./podiumSx";
import { usePodium } from "./usePodium";

export interface CanopPodiumProps {
  entries: readonly CanopLeaderboardEntry[];
  loading?: boolean;
  animated?: boolean;
  ariaLabel?: string;
}

export function Podium({ entries, loading = false, animated = true, ariaLabel }: CanopPodiumProps) {
  const { label, youLabel, places } = usePodium(entries, ariaLabel);

  if (!loading && places.length === 0) return null;

  return (
    <Card radius="xl">
      <Box component="ol" aria-label={label} aria-busy={loading || undefined} sx={podiumListSx}>
        {loading ? (
          <PodiumSkeleton />
        ) : (
          places.map((model) => (
            <PodiumPlace key={model.place} model={model} youLabel={youLabel} animated={animated} />
          ))
        )}
      </Box>
    </Card>
  );
}
