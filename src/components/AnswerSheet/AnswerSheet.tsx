import { AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";
import type { CanopHeadingLevel } from "../Heading";
import { AnswerSheetPanel } from "./AnswerSheetPanel";
import type { CanopAnswerSource } from "./AnswerSheetSource";
import type { CanopAnswerVerdict } from "./answerSheetVerdicts";

export type { CanopAnswerSource, CanopAnswerVerdict };

export interface CanopAnswerSheetProps {
  open: boolean;
  verdict: CanopAnswerVerdict;
  explanation?: ReactNode;
  source?: CanopAnswerSource;
  title?: string;
  continueLabel?: string;
  onContinue: () => void;
  onClose?: () => void;
  headingLevel?: CanopHeadingLevel;
  animated?: boolean;
}

export function AnswerSheet({ open, ...panel }: CanopAnswerSheetProps) {
  return (
    <AnimatePresence>
      {open ? <AnswerSheetPanel key="answer-sheet" {...panel} /> : null}
    </AnimatePresence>
  );
}
