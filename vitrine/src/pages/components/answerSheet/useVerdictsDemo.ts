import { useCallback, useState } from "react";
import type { CanopAnswerVerdict } from "@canop/ui";

export interface UseVerdictsDemoResult {
  verdict: CanopAnswerVerdict;
  open: boolean;
  chooseVerdict: (verdict: CanopAnswerVerdict) => void;
  show: () => void;
  hide: () => void;
}

export function useVerdictsDemo(): UseVerdictsDemoResult {
  const [verdict, setVerdict] = useState<CanopAnswerVerdict>("partial");
  const [open, setOpen] = useState(false);

  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);

  return { verdict, open, chooseVerdict: setVerdict, show, hide };
}
