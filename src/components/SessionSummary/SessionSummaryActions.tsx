import Box from "@mui/material/Box";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { actionsSx } from "./sessionSummarySx";

interface SessionSummaryActionsProps {
  continueLabel: string;
  reviewLabel: string;
  showReview: boolean;
  onContinue?: () => void;
  onReviewMistakes?: () => void;
}

export function SessionSummaryActions({
  continueLabel,
  reviewLabel,
  showReview,
  onContinue,
  onReviewMistakes,
}: SessionSummaryActionsProps) {
  if (!onContinue && !showReview) return null;

  return (
    <Box sx={actionsSx()}>
      {onContinue ? (
        <Button
          size="large"
          fullWidth
          onClick={onContinue}
          endIcon={<Icon name="arrowRight" size="sm" />}
        >
          {continueLabel}
        </Button>
      ) : null}
      {showReview ? (
        <Button
          variant="secondary"
          size="large"
          fullWidth
          onClick={onReviewMistakes}
          startIcon={<Icon name="refresh" size="sm" />}
        >
          {reviewLabel}
        </Button>
      ) : null}
    </Box>
  );
}
