import { Card } from "../Card";
import type { CanopHeadingLevel } from "../Heading";
import { Stack } from "../Stack";
import { SessionSummaryActions } from "./SessionSummaryActions";
import { SessionSummaryHeader } from "./SessionSummaryHeader";
import { SessionSummaryStats } from "./SessionSummaryStats";
import { useSessionSummary, type CanopSessionSummaryVariant } from "./useSessionSummary";

export type { CanopSessionSummaryVariant };

export interface CanopSessionSummaryProps {
  correct: number;
  total: number;
  xp: number;
  streak?: number;
  variant?: CanopSessionSummaryVariant;
  title?: string;
  message?: string;
  titleLevel?: CanopHeadingLevel;
  onContinue?: () => void;
  onReviewMistakes?: () => void;
  continueLabel?: string;
  reviewLabel?: string;
  animated?: boolean;
}

export function SessionSummary({
  correct,
  total,
  xp,
  streak,
  variant = "lesson",
  title,
  message,
  titleLevel = 2,
  onContinue,
  onReviewMistakes,
  continueLabel,
  reviewLabel,
  animated = true,
}: CanopSessionSummaryProps) {
  const summary = useSessionSummary({
    correct,
    total,
    xp,
    streak,
    variant,
    title,
    message,
    continueLabel,
    reviewLabel,
    hasReviewAction: onReviewMistakes !== undefined,
    animated,
  });

  return (
    <Card variant="floating" radius="xl" data-variant={variant}>
      <Stack gap="lg" alignItems="stretch">
        <SessionSummaryHeader
          title={summary.title}
          message={summary.message}
          daily={summary.daily}
          dailyBadge={summary.dailyBadge}
          titleLevel={titleLevel}
          play={summary.play}
        />
        <SessionSummaryStats stats={summary.stats} play={summary.play} />
        <SessionSummaryActions
          continueLabel={summary.continueLabel}
          reviewLabel={summary.reviewLabel}
          showReview={summary.showReview}
          onContinue={onContinue}
          onReviewMistakes={onReviewMistakes}
        />
      </Stack>
    </Card>
  );
}
