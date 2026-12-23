import type { Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import { useState } from "react";
import { useReducedMotion } from "../../motion";

export interface UseStreakFlameResult {
  rises: number;
  flameSx: SystemStyleObject<Theme>;
}

const FLARE = "canop-streak-flare";

const restingSx: SystemStyleObject<Theme> = {
  display: "inline-flex",
  transformOrigin: "50% 90%",
};

const flareSx: SystemStyleObject<Theme> = {
  ...restingSx,
  animation: `${FLARE} var(--canop-motion-duration-slower) var(--canop-motion-ease-standard)`,
  [`@keyframes ${FLARE}`]: {
    "0%": { transform: "scale(1) skewX(0deg)" },
    "14%": { transform: "scale(1.12, 0.84) skewX(0deg)" },
    "36%": { transform: "scale(1.22, 1.4) skewX(-9deg)" },
    "54%": { transform: "scale(1.28, 1.3) skewX(7deg)" },
    "70%": { transform: "scale(1.12, 1.24) skewX(-4deg)" },
    "86%": { transform: "scale(1.05, 1.06) skewX(2deg)" },
    "100%": { transform: "scale(1) skewX(0deg)" },
  },
};

export function useStreakFlame(value: number): UseStreakFlameResult {
  const reduced = useReducedMotion();
  const [streak, setStreak] = useState({ value, rises: 0 });

  if (!Object.is(streak.value, value)) {
    setStreak({ value, rises: value > streak.value ? streak.rises + 1 : streak.rises });
  }

  return {
    rises: streak.rises,
    flameSx: streak.rises > 0 && !reduced ? flareSx : restingSx,
  };
}
