import type { UseStaggerOptions } from "../../motion";

export const LEADERBOARD_ROW_STAGGER_SECONDS = 0.05;
export const LEADERBOARD_STAGGERED_ROWS = 10;

export const LEADERBOARD_ENTRANCE: UseStaggerOptions = {
  stagger: LEADERBOARD_ROW_STAGGER_SECONDS,
  direction: "up",
  distance: "0.75rem",
  duration: "slow",
  easing: "organic",
};

export function leaderboardRowDelay(index: number): number {
  return Math.min(index, LEADERBOARD_STAGGERED_ROWS) * LEADERBOARD_ROW_STAGGER_SECONDS;
}
