import { useCallback, type KeyboardEvent, type KeyboardEventHandler } from "react";

interface UseAnswerSheetKeyboardParams {
  onContinue: () => void;
  onClose?: () => void;
}

function pressedOnThePanelItself(event: KeyboardEvent<HTMLElement>): boolean {
  return event.target === event.currentTarget && !event.repeat;
}

export function useAnswerSheetKeyboard({
  onContinue,
  onClose,
}: UseAnswerSheetKeyboardParams): KeyboardEventHandler<HTMLElement> {
  return useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "Escape" && onClose) {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === "Enter" && pressedOnThePanelItself(event)) {
        event.preventDefault();
        onContinue();
      }
    },
    [onContinue, onClose],
  );
}
