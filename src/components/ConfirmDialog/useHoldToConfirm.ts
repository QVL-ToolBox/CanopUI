import type { MotionValue } from "framer-motion";
import {
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type SyntheticEvent,
} from "react";
import { useHoldProgress, type UseHoldProgressOptions } from "./useHoldProgress";

export interface HoldToConfirmHandlers {
  onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerUp: () => void;
  onPointerLeave: () => void;
  onPointerCancel: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onKeyUp: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onBlur: () => void;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  onContextMenu: (event: SyntheticEvent) => void;
}

export interface UseHoldToConfirmResult {
  progress: MotionValue<number>;
  handlers: HoldToConfirmHandlers;
}

const PRIMARY_BUTTON = 0;
const CLICK_WITHOUT_POINTER = 0;

function isActivationKey(key: string): boolean {
  return key === "Enter" || key === " ";
}

function isScreenReaderPointer({ nativeEvent }: PointerEvent): boolean {
  const { width, height, pressure, pointerType } = nativeEvent;
  if (width === 0 && height === 0) return true;
  return (
    /Android/i.test(navigator.userAgent) &&
    width === 1 &&
    height === 1 &&
    pressure === 0 &&
    pointerType === "mouse"
  );
}

function letPointerLeaveWhileHeld({ target, pointerId }: PointerEvent) {
  if (target instanceof Element && target.hasPointerCapture?.(pointerId)) {
    target.releasePointerCapture(pointerId);
  }
}

export function useHoldToConfirm(options: UseHoldProgressOptions): UseHoldToConfirmResult {
  const { progress, press, release } = useHoldProgress(options);
  const screenReaderPress = useRef(false);

  return {
    progress,
    handlers: {
      onPointerDown: (event) => {
        screenReaderPress.current = isScreenReaderPointer(event);
        if (event.button !== PRIMARY_BUTTON || screenReaderPress.current) return;
        letPointerLeaveWhileHeld(event);
        press();
      },
      onPointerUp: release,
      onPointerLeave: release,
      onPointerCancel: release,
      onKeyDown: (event) => {
        if (!isActivationKey(event.key)) return;
        event.preventDefault();
        if (!event.repeat) press();
      },
      onKeyUp: (event) => {
        if (!isActivationKey(event.key)) return;
        event.preventDefault();
        release();
      },
      onBlur: release,
      onClick: (event) => {
        const activatedByScreenReader =
          screenReaderPress.current || event.detail === CLICK_WITHOUT_POINTER;
        screenReaderPress.current = false;
        if (activatedByScreenReader && options.open) options.onComplete();
      },
      onContextMenu: (event) => event.preventDefault(),
    },
  };
}
