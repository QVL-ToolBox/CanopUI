import type { CanopCardTone } from "../Card";
import type { CanopIconName, CanopIconVariant } from "../Icon";

export type CanopAnswerVerdict = "correct" | "incorrect" | "partial";

export type AnswerSheetVerdictTone = Extract<CanopCardTone, "success" | "error" | "warning">;

export interface AnswerSheetVerdictModel {
  tone: AnswerSheetVerdictTone;
  icon: CanopIconName;
  iconVariant: CanopIconVariant;
  titleKey: string;
}

export const ANSWER_SHEET_VERDICTS: Record<CanopAnswerVerdict, AnswerSheetVerdictModel> = {
  correct: {
    tone: "success",
    icon: "check",
    iconVariant: "solid",
    titleKey: "canop.answerSheet.correct",
  },
  incorrect: {
    tone: "error",
    icon: "close",
    iconVariant: "solid",
    titleKey: "canop.answerSheet.incorrect",
  },
  partial: {
    tone: "warning",
    icon: "check",
    iconVariant: "outline",
    titleKey: "canop.answerSheet.partial",
  },
};
