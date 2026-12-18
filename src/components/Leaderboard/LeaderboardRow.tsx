import { LeaderboardEntryRow } from "./LeaderboardEntryRow";
import { LeaderboardRowSkeleton } from "./LeaderboardRowSkeleton";
import type { CanopLeaderboardEntry } from "./leaderboardTypes";

export interface CanopLeaderboardRowEntryProps extends CanopLeaderboardEntry {
  loading?: false;
}

export interface CanopLeaderboardRowLoadingProps {
  loading: true;
  rank?: never;
  pseudo?: never;
  xp?: never;
  current?: never;
}

export type CanopLeaderboardRowProps =
  CanopLeaderboardRowEntryProps | CanopLeaderboardRowLoadingProps;

export function LeaderboardRow(props: CanopLeaderboardRowProps) {
  if (props.loading === true) return <LeaderboardRowSkeleton />;
  return (
    <LeaderboardEntryRow
      rank={props.rank}
      pseudo={props.pseudo}
      xp={props.xp}
      current={props.current}
    />
  );
}
