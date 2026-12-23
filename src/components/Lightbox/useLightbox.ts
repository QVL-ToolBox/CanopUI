import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Transition } from "framer-motion";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import {
  buildOverlayBackdropMotion,
  overlayExitTransition,
  reducedOverlayMotion,
  type CanopOverlayMotion,
} from "../../motion/overlayMotion";
import { focusableThumbnail } from "./lightboxFlight";

interface UseLightboxParams {
  open: boolean;
  onClose: () => void;
  itemsCount: number;
  index?: number;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  getThumbnail?: (index: number) => HTMLElement | null;
}

export type CanopLightboxMotion = CanopOverlayMotion;

interface UseLightboxResult {
  render: boolean;
  currentIndex: number;
  hasMultiple: boolean;
  goNext: () => void;
  goPrev: () => void;
  handleKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
  onExitComplete: () => void;
  getCurrentThumbnail: () => HTMLElement | null;
  controlsMotion: CanopLightboxMotion;
  backdropMotion: CanopLightboxMotion;
}

const BACKDROP_OPACITY = 0.82;

const enterTransition: Transition = {
  duration: motionDurationSeconds.base,
  ease: motionEasing.organic,
};

const fadeMotion: CanopLightboxMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0, transition: overlayExitTransition },
  transition: enterTransition,
};

export function useLightbox({
  open,
  onClose,
  itemsCount,
  index,
  initialIndex = 0,
  onIndexChange,
  getThumbnail,
}: UseLightboxParams): UseLightboxResult {
  const reduced = useReducedMotion();
  const [render, setRender] = useState(open);
  const [internalIndex, setInternalIndex] = useState(initialIndex);
  const openRef = useRef(open);
  const focusTargetRef = useRef<HTMLElement | null>(null);
  const isControlled = index !== undefined;
  const currentIndex = isControlled ? index : internalIndex;

  useEffect(() => {
    openRef.current = open;
    if (open) {
      setRender(true);
      if (!isControlled) setInternalIndex(initialIndex);
    }
  }, [open, isControlled, initialIndex]);

  const getCurrentThumbnail = useCallback(
    () => getThumbnail?.(currentIndex) ?? null,
    [currentIndex, getThumbnail],
  );

  const onExitComplete = useCallback(() => {
    if (openRef.current) return;
    focusTargetRef.current = focusableThumbnail(getCurrentThumbnail());
    setRender(false);
  }, [getCurrentThumbnail]);

  useEffect(() => {
    if (render) return;
    focusTargetRef.current?.focus();
    focusTargetRef.current = null;
  }, [render]);

  const setIndex = useCallback(
    (next: number) => {
      if (!isControlled) setInternalIndex(next);
      onIndexChange?.(next);
    },
    [isControlled, onIndexChange],
  );

  const goNext = useCallback(() => {
    if (itemsCount <= 1) return;
    setIndex((currentIndex + 1) % itemsCount);
  }, [currentIndex, itemsCount, setIndex]);

  const goPrev = useCallback(() => {
    if (itemsCount <= 1) return;
    setIndex((currentIndex - 1 + itemsCount) % itemsCount);
  }, [currentIndex, itemsCount, setIndex]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    },
    [goNext, goPrev, onClose],
  );

  return {
    render,
    currentIndex,
    hasMultiple: itemsCount > 1,
    goNext,
    goPrev,
    handleKeyDown,
    onExitComplete,
    getCurrentThumbnail,
    controlsMotion: reduced ? reducedOverlayMotion : fadeMotion,
    backdropMotion: buildOverlayBackdropMotion(BACKDROP_OPACITY, reduced),
  };
}
