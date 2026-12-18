import { useCallback, useState } from "react";
import type { CanopAnswerVerdict, CanopChoiceState } from "@canop/ui";

export interface UseQuizDemoResult {
  answered: boolean;
  verdict: CanopAnswerVerdict;
  stateOf: (index: number) => CanopChoiceState;
  choose: (index: number) => void;
  restart: () => void;
}

export function useQuizDemo(correctIndex: number): UseQuizDemoResult {
  const [chosen, setChosen] = useState<number | null>(null);

  const stateOf = useCallback(
    (index: number): CanopChoiceState => {
      if (chosen === null) return "neutral";
      if (index === correctIndex) return "correct";
      return index === chosen ? "incorrect" : "neutral";
    },
    [chosen, correctIndex],
  );

  const choose = useCallback((index: number) => setChosen(index), []);
  const restart = useCallback(() => setChosen(null), []);

  return {
    answered: chosen !== null,
    verdict: chosen === correctIndex ? "correct" : "incorrect",
    stateOf,
    choose,
    restart,
  };
}
