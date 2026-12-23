import type { Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import type { RatingCascade, RatingCascadeDirection } from "./ratingCascade";

const FILL = "canop-rating-fill";
const DRAIN = "canop-rating-drain";
const FILLED_VAR = "--canop-rating-filled";
const EMPTY_VAR = "--canop-rating-empty";

const STAR_DURATION_MS = 320;
const STEP_MS = 55;
const CASCADE_MAX_MS = 260;

const animatedIcon: Record<RatingCascadeDirection, string> = {
  fill: ".MuiRating-iconFilled svg",
  drain: ".MuiRating-iconEmpty svg",
};

const animationName: Record<RatingCascadeDirection, string> = { fill: FILL, drain: DRAIN };

export function ratingCascadeSx(
  cascade: RatingCascade | null,
  filledColor: string,
  emptyColor: string,
): SystemStyleObject<Theme> {
  if (!cascade) return {};
  const { direction, steps } = cascade;
  const step = Math.min(STEP_MS, CASCADE_MAX_MS / steps.length);
  const stars = Object.fromEntries(
    steps.map(({ star, order }) => [
      `& .MuiRating-decimal:nth-of-type(${star}) ${animatedIcon[direction]}`,
      {
        animation: `${animationName[direction]} ${STAR_DURATION_MS}ms var(--canop-motion-ease-standard) both`,
        animationDelay: `${Math.round(order * step)}ms`,
      },
    ]),
  );

  return {
    [FILLED_VAR]: filledColor,
    [EMPTY_VAR]: emptyColor,
    ...stars,
    [`@keyframes ${FILL}`]: {
      "0%": { color: `var(${EMPTY_VAR})`, transform: "scale(1)" },
      "25%": { color: `var(${EMPTY_VAR})`, transform: "scale(0.72)" },
      "60%": { color: `var(${FILLED_VAR})`, transform: "scale(1.22)" },
      "100%": { color: `var(${FILLED_VAR})`, transform: "scale(1)" },
    },
    [`@keyframes ${DRAIN}`]: {
      "0%": { color: `var(${FILLED_VAR})`, transform: "scale(1)" },
      "50%": { color: `var(${EMPTY_VAR})`, transform: "scale(0.78)" },
      "100%": { color: `var(${EMPTY_VAR})`, transform: "scale(1)" },
    },
  };
}
