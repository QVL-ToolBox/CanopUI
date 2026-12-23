import { useState } from "react";
import { useReducedMotion } from "../../motion";
import { ratingCascade, type RatingCascade } from "./ratingCascade";

export interface UseRatingCascadeOptions {
  value: number;
  animateOnMount: boolean;
}

export function useRatingCascade({
  value,
  animateOnMount,
}: UseRatingCascadeOptions): RatingCascade | null {
  const reduced = useReducedMotion();
  const [change, setChange] = useState({ from: animateOnMount ? 0 : value, to: value });

  if (change.to !== value) setChange({ from: change.to, to: value });

  return reduced ? null : ratingCascade(change.from, change.to);
}
