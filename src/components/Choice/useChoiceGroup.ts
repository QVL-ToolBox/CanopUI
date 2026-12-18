import { useCallback, useMemo, useRef, type KeyboardEvent } from "react";
import type { ChoiceGroupContextValue, ChoiceGroupEntry } from "./choiceGroupContext";

export interface UseChoiceGroupResult {
  context: ChoiceGroupContextValue;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

function inDocumentOrder(first: HTMLElement, second: HTMLElement): number {
  return first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

function targetIndex(key: string, current: number, count: number): number | null {
  switch (key) {
    case "ArrowDown":
    case "ArrowRight":
      return (current + 1) % count;
    case "ArrowUp":
    case "ArrowLeft":
      return (current - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

function hasModifier(event: KeyboardEvent<HTMLElement>): boolean {
  return event.altKey || event.ctrlKey || event.metaKey;
}

export function useChoiceGroup(multiple: boolean): UseChoiceGroupResult {
  const entries = useRef(new Map<string, ChoiceGroupEntry>());

  const register = useCallback((id: string, entry: ChoiceGroupEntry) => {
    entries.current.set(id, entry);
    return () => {
      entries.current.delete(id);
    };
  }, []);

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLElement>) => {
    const target = event.target;
    if (hasModifier(event) || !(target instanceof Node)) return;
    const enabled = [...entries.current.values()]
      .filter((entry) => !entry.disabled)
      .map((entry) => entry.node)
      .sort(inDocumentOrder);
    const current = enabled.findIndex((node) => node.contains(target));
    if (current < 0) return;
    const next = targetIndex(event.key, current, enabled.length);
    if (next === null) return;
    event.preventDefault();
    enabled[next].focus();
  }, []);

  const context = useMemo<ChoiceGroupContextValue>(
    () => ({ multiple, register }),
    [multiple, register],
  );

  return { context, onKeyDown };
}
