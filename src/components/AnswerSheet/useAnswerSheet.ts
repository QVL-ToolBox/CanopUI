import { useIsPresent } from "framer-motion";
import { useCallback, useId, type KeyboardEventHandler, type RefObject } from "react";
import { useTranslation } from "../../i18n";
import {
  ANSWER_SHEET_VERDICTS,
  type AnswerSheetVerdictModel,
  type CanopAnswerVerdict,
} from "./answerSheetVerdicts";
import { useAnswerSheetFocus } from "./useAnswerSheetFocus";
import { useAnswerSheetKeyboard } from "./useAnswerSheetKeyboard";
import { useAnswerSheetMotion, type UseAnswerSheetMotionResult } from "./useAnswerSheetMotion";

export interface UseAnswerSheetParams {
  verdict: CanopAnswerVerdict;
  title?: string;
  continueLabel?: string;
  hasExplanation: boolean;
  onContinue: () => void;
  onClose?: () => void;
  animated: boolean;
}

export interface UseAnswerSheetResult {
  panelRef: RefObject<HTMLElement | null>;
  titleId: string;
  explanationId: string | undefined;
  verdictModel: AnswerSheetVerdictModel;
  titleText: string;
  continueText: string;
  closeLabel: string;
  handleKeyDown: KeyboardEventHandler<HTMLElement>;
  handleContinue: () => void;
  motion: UseAnswerSheetMotionResult;
}

export function useAnswerSheet({
  verdict,
  title,
  continueLabel,
  hasExplanation,
  onContinue,
  onClose,
  animated,
}: UseAnswerSheetParams): UseAnswerSheetResult {
  const { t } = useTranslation();
  const baseId = useId();
  const panelRef = useAnswerSheetFocus();
  const isPresent = useIsPresent();
  const handleContinue = useCallback(() => {
    if (isPresent) onContinue();
  }, [isPresent, onContinue]);
  const handleKeyDown = useAnswerSheetKeyboard({ onContinue: handleContinue, onClose });
  const motion = useAnswerSheetMotion(animated);
  const verdictModel = ANSWER_SHEET_VERDICTS[verdict];

  return {
    panelRef,
    titleId: `${baseId}-title`,
    explanationId: hasExplanation ? `${baseId}-explanation` : undefined,
    verdictModel,
    titleText: title ?? t(verdictModel.titleKey),
    continueText: continueLabel ?? t("canop.answerSheet.continue"),
    closeLabel: t("canop.answerSheet.close"),
    handleKeyDown,
    handleContinue,
    motion,
  };
}
