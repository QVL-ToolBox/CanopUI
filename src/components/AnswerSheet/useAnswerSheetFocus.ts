import { useEffect, useRef, type RefObject } from "react";

function focusHasNotMovedElsewhere(panel: HTMLElement | null): boolean {
  const active = document.activeElement;
  return active === null || active === document.body || Boolean(panel?.contains(active));
}

export function useAnswerSheetFocus(): RefObject<HTMLElement | null> {
  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const previous = document.activeElement;
    panel?.focus({ preventScroll: true });

    return () => {
      if (!(previous instanceof HTMLElement) || !previous.isConnected) return;
      if (focusHasNotMovedElsewhere(panel)) previous.focus({ preventScroll: true });
    };
  }, []);

  return panelRef;
}
