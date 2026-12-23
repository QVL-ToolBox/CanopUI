import {
  useId,
  useMemo,
  useSyncExternalStore,
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { toastPlacement, type ToastPlacement } from "./toastPlacement";
import {
  engageToast,
  getServerToastStack,
  getToastStack,
  holdToastStackByTouch,
  releaseToast,
  subscribeToToastStack,
} from "./toastStack";

export interface ToastStackHandlers {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocus: () => void;
  onBlur: (event: FocusEvent) => void;
  onPointerDown: (event: ReactPointerEvent) => void;
}

export interface UseToastStackResult {
  id: string;
  depth: number;
  paused: boolean;
  stacked: boolean;
  placement: ToastPlacement | null;
  handlers: ToastStackHandlers;
}

const FRONT = 0;

export function useToastStack(): UseToastStackResult {
  const id = useId();
  const stack = useSyncExternalStore(subscribeToToastStack, getToastStack, getServerToastStack);
  const depth = stack.entries.findIndex((entry) => entry.id === id);

  const placement = useMemo(
    () => (depth < FRONT ? null : toastPlacement(stack, depth)),
    [stack, depth],
  );

  const handlers = useMemo<ToastStackHandlers>(
    () => ({
      onMouseEnter: () => engageToast(id, "hover"),
      onMouseLeave: () => releaseToast(id, "hover"),
      onFocus: () => engageToast(id, "focus"),
      onBlur: ({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) releaseToast(id, "focus");
      },
      onPointerDown: ({ pointerType }) => {
        if (pointerType === "touch") holdToastStackByTouch();
      },
    }),
    [id],
  );

  return {
    id,
    depth: Math.max(depth, FRONT),
    paused: stack.expanded,
    stacked: stack.entries.length > 1,
    placement,
    handlers,
  };
}
