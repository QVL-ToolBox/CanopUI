import { useTranslation, type CanopTranslate } from "../../i18n";
import { useCountUp, useReducedMotion } from "../../motion";
import { clamp } from "../_shared/clamp";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import type { CanopIconName } from "../Icon";

export type CanopSessionSummaryVariant = "lesson" | "daily";

export type SessionSummaryStatId = "score" | "xp" | "streak";

export interface SessionSummaryStat {
  id: SessionSummaryStatId;
  icon: CanopIconName;
  tone: CanopPaletteColorName;
  value: string;
  caption: string;
  spoken: string;
  highlighted: boolean;
  badge?: string;
}

export interface UseSessionSummaryParams {
  correct: number;
  total: number;
  xp: number;
  streak?: number;
  variant: CanopSessionSummaryVariant;
  title?: string;
  message?: string;
  continueLabel?: string;
  reviewLabel?: string;
  hasReviewAction: boolean;
  animated: boolean;
}

export interface UseSessionSummaryResult {
  daily: boolean;
  play: boolean;
  title: string;
  message: string;
  dailyBadge?: string;
  stats: SessionSummaryStat[];
  continueLabel: string;
  reviewLabel: string;
  showReview: boolean;
}

const DOUBLED_BADGE = "×2";
const PERFECT = 1;
const GREAT = 0.8;
const GOOD = 0.5;

function scoreMessageKey(ratio: number, total: number): string {
  if (total === 0) return "canop.sessionSummary.good";
  if (ratio >= PERFECT) return "canop.sessionSummary.perfect";
  if (ratio >= GREAT) return "canop.sessionSummary.great";
  if (ratio >= GOOD) return "canop.sessionSummary.good";
  return "canop.sessionSummary.keepGoing";
}

interface StatsParams {
  t: CanopTranslate;
  correct: number;
  total: number;
  xp: number;
  shownXp: number;
  streak?: number;
  daily: boolean;
}

function buildStats({
  t,
  correct,
  total,
  xp,
  shownXp,
  streak,
  daily,
}: StatsParams): SessionSummaryStat[] {
  const stats: SessionSummaryStat[] = [
    {
      id: "score",
      icon: "check",
      tone: "success",
      value: `${correct}/${total}`,
      caption: t("canop.sessionSummary.score"),
      spoken: t("canop.sessionSummary.scoreSpoken", { correct, total }),
      highlighted: false,
    },
    {
      id: "xp",
      icon: "lightning",
      tone: "accent",
      value: `+${shownXp}`,
      caption: t(daily ? "canop.sessionSummary.xpDoubled" : "canop.sessionSummary.xp"),
      spoken: t(daily ? "canop.sessionSummary.xpDoubledSpoken" : "canop.sessionSummary.xpSpoken", {
        xp,
      }),
      highlighted: daily,
      badge: daily ? DOUBLED_BADGE : undefined,
    },
  ];
  if (streak === undefined) return stats;
  return [
    ...stats,
    {
      id: "streak",
      icon: "fire",
      tone: "warning",
      value: String(streak),
      caption: t("canop.sessionSummary.streak", { count: streak }),
      spoken: t("canop.sessionSummary.streakSpoken", { count: streak }),
      highlighted: false,
    },
  ];
}

export function useSessionSummary({
  correct,
  total,
  xp,
  streak,
  variant,
  title,
  message,
  continueLabel,
  reviewLabel,
  hasReviewAction,
  animated,
}: UseSessionSummaryParams): UseSessionSummaryResult {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const play = animated && !reduced;
  const daily = variant === "daily";
  const safeTotal = Math.max(0, Math.round(total));
  const safeCorrect = clamp(Math.round(correct), 0, safeTotal);
  const safeXp = Math.max(0, Math.round(xp));
  const mistakes = safeTotal - safeCorrect;
  const ratio = safeTotal === 0 ? 0 : safeCorrect / safeTotal;
  const shownXp = Math.round(useCountUp(safeXp, { disabled: !play }));

  return {
    daily,
    play,
    title: title ?? t(daily ? "canop.sessionSummary.dailyTitle" : "canop.sessionSummary.title"),
    message: message ?? t(scoreMessageKey(ratio, safeTotal)),
    dailyBadge: daily ? t("canop.sessionSummary.dailyBadge") : undefined,
    stats: buildStats({
      t,
      correct: safeCorrect,
      total: safeTotal,
      xp: safeXp,
      shownXp,
      streak: streak === undefined ? undefined : Math.max(0, Math.round(streak)),
      daily,
    }),
    continueLabel: continueLabel ?? t("canop.sessionSummary.continue"),
    reviewLabel: reviewLabel ?? t("canop.sessionSummary.review", { count: mistakes }),
    showReview: hasReviewAction && mistakes > 0,
  };
}
