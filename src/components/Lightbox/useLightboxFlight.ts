import { animate, useMotionValue, usePresence, type ValueAnimationTransition } from "framer-motion";
import { useCallback, useLayoutEffect, useRef, type RefCallback } from "react";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import { concealThumbnail, drawFade, drawFlight, planFlight, restFrame } from "./lightboxFlight";

export interface UseLightboxFlightOptions {
  mediaKey: string;
  getThumbnail: () => HTMLElement | null;
}

const FADE_IN: ValueAnimationTransition<number> = {
  duration: motionDurationSeconds.base,
  ease: motionEasing.organic,
};

const FADE_OUT: ValueAnimationTransition<number> = {
  duration: motionDurationSeconds.fast,
  ease: motionEasing.accelerate,
};

function imageOf(frame: HTMLElement | null): HTMLImageElement | null {
  return frame?.querySelector("img") ?? null;
}

export function useLightboxFlight({
  mediaKey,
  getThumbnail,
}: UseLightboxFlightOptions): RefCallback<HTMLElement> {
  const reduced = useReducedMotion();
  const [isPresent, safeToRemove] = usePresence();
  const progress = useMotionValue(0);
  const frameRef = useRef<HTMLElement | null>(null);
  const revealThumbnail = useRef<(() => void) | null>(null);
  const awaitedImage = useRef<AbortController | null>(null);
  const shownMedia = useRef(mediaKey);
  const latest = useRef({ getThumbnail, reduced, safeToRemove });

  useLayoutEffect(() => {
    latest.current = { getThumbnail, reduced, safeToRemove };
  });

  const land = useCallback(() => {
    awaitedImage.current?.abort();
    awaitedImage.current = null;
    revealThumbnail.current?.();
    revealThumbnail.current = null;
  }, []);

  const travel = useCallback(
    (entering: boolean) => {
      const frame = frameRef.current;
      const target = entering ? 1 : 0;
      const arrive = () => {
        if (entering) {
          if (frame) restFrame(frame);
          return;
        }
        land();
        latest.current.safeToRemove?.();
      };

      if (!frame || latest.current.reduced) {
        progress.jump(target);
        arrive();
        return;
      }

      restFrame(frame);
      const thumbnail = imageOf(frame) ? latest.current.getThumbnail() : null;
      const route = thumbnail ? planFlight(frame, thumbnail) : null;
      if (thumbnail && route) revealThumbnail.current = concealThumbnail(thumbnail);

      const draw = (value: number) =>
        route ? drawFlight(frame, route, value) : drawFade(frame, value);
      const fade = entering ? FADE_IN : FADE_OUT;
      draw(progress.get());
      animate(progress, target, {
        ...(route ? motionSpring.soft : fade),
        onUpdate: draw,
        onComplete: arrive,
      });
    },
    [land, progress],
  );

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const image = imageOf(frame);
    const animatesEntrance = isPresent && !latest.current.reduced;

    if (frame && image && !image.complete && animatesEntrance && latest.current.getThumbnail()) {
      const loading = new AbortController();
      const depart = () => {
        loading.abort();
        travel(true);
      };
      awaitedImage.current = loading;
      frame.style.opacity = "0";
      image.addEventListener("load", depart, { signal: loading.signal });
      image.addEventListener("error", depart, { signal: loading.signal });
    } else {
      travel(isPresent);
    }

    return () => {
      progress.stop();
      land();
    };
  }, [isPresent, land, progress, travel]);

  useLayoutEffect(() => {
    if (shownMedia.current === mediaKey) return;
    shownMedia.current = mediaKey;
    land();
    progress.jump(1);
    if (frameRef.current) restFrame(frameRef.current);
  }, [land, mediaKey, progress]);

  return useCallback((node: HTMLElement | null) => {
    frameRef.current = node;
  }, []);
}
