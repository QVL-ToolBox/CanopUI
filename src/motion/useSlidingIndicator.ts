import { useContext, useLayoutEffect, useRef, type RefObject } from "react";
import {
  SlidingIndicatorGroupContext,
  enterSlidingIndicatorGroup,
  leaveSlidingIndicatorGroup,
} from "./slidingIndicatorRegistry";
import { useReducedMotion } from "./useReducedMotion";

export interface SlidingIndicatorRefs {
  frameRef: RefObject<HTMLSpanElement | null>;
  pillRef: RefObject<HTMLSpanElement | null>;
}

export type SlideIndicator = (pill: HTMLElement, from: DOMRect, target: HTMLElement) => void;

export function useSlidingIndicator(slide: SlideIndicator): SlidingIndicatorRefs {
  const group = useContext(SlidingIndicatorGroupContext);
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const anchor = frameRef.current?.parentElement;
    const pill = pillRef.current;
    if (!group || !anchor || !pill) return undefined;

    const entry = { anchor, pill };
    const source = enterSlidingIndicatorGroup(group, entry);
    if (source && !reducedMotion) slide(pill, source, anchor);
    return () => leaveSlidingIndicatorGroup(group, entry);
  }, [group, reducedMotion, slide]);

  return { frameRef, pillRef };
}
