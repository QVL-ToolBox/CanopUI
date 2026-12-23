export type CheckListItemSwipeSide = "complete" | "delete";

export type SwipeIntent = "undecided" | "horizontal" | "vertical";

export interface SwipeReach {
  side: CheckListItemSwipeSide | null;
  offset: number;
  armed: boolean;
}

const INTENT_SLOP = 8;
const THRESHOLD_SHARE = 0.32;
const THRESHOLD_MAX = 112;
const RESISTANCE_PAST_THRESHOLD = 0.45;
const RESISTANCE_WITHOUT_ACTION = 0.12;

export function swipeIntent(deltaX: number, deltaY: number): SwipeIntent {
  const across = Math.abs(deltaX);
  const along = Math.abs(deltaY);
  if (Math.max(across, along) < INTENT_SLOP) return "undecided";
  return across > along ? "horizontal" : "vertical";
}

export function swipeThreshold(rowWidth: number): number {
  return Math.min(rowWidth * THRESHOLD_SHARE, THRESHOLD_MAX);
}

export function swipeReach(
  travelled: number,
  threshold: number,
  allowed: Record<CheckListItemSwipeSide, boolean>,
): SwipeReach {
  const side: CheckListItemSwipeSide = travelled > 0 ? "complete" : "delete";
  if (travelled === 0 || !allowed[side]) {
    return { side: null, offset: travelled * RESISTANCE_WITHOUT_ACTION, armed: false };
  }
  const distance = Math.abs(travelled);
  const eased =
    distance <= threshold
      ? distance
      : threshold + (distance - threshold) * RESISTANCE_PAST_THRESHOLD;
  return { side, offset: Math.sign(travelled) * eased, armed: distance >= threshold };
}
