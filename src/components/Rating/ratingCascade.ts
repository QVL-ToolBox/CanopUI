export type RatingCascadeDirection = "fill" | "drain";

export interface RatingCascadeStep {
  star: number;
  order: number;
}

export interface RatingCascade {
  direction: RatingCascadeDirection;
  steps: RatingCascadeStep[];
}

function starsBetween(low: number, high: number): number[] {
  const first = Math.floor(low) + 1;
  const last = Math.ceil(high);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, index) => first + index);
}

export function ratingCascade(from: number, to: number): RatingCascade | null {
  if (from === to) return null;
  const direction = to > from ? "fill" : "drain";
  const rising = starsBetween(Math.min(from, to), Math.max(from, to));
  const stars = direction === "fill" ? rising : rising.reverse();
  return { direction, steps: stars.map((star, order) => ({ star, order })) };
}
