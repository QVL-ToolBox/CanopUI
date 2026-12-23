import { useLayoutEffect, useRef, type RefObject } from "react";
import { jumpTo, restoreScroll } from "./restoreScroll";

const positionByKey = new Map<string, number>();

/**
 * Mémorise la position de défilement de `scrollerRef` sous `key` et la rétablit quand la même clé
 * revient. Une clé jamais vue commence en haut. Sans clé, rien n'est mémorisé.
 */
export function useScrollRestoration(
  scrollerRef: RefObject<HTMLElement | null>,
  key: string | undefined,
  { startsAtTop = true }: { startsAtTop?: boolean } = {},
): void {
  const previousKey = useRef(key);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const keyChanged = previousKey.current !== key;
    previousKey.current = key;
    if (!scroller || key === undefined) return;

    const saved = positionByKey.get(key);
    if (saved === undefined && keyChanged) {
      if (startsAtTop) jumpTo(scroller, 0);
      else positionByKey.set(key, scroller.scrollTop);
    }
    const restoration = saved === undefined ? null : restoreScroll(scroller, saved);

    const remember = () => {
      if (!restoration?.isPending()) positionByKey.set(key, scroller.scrollTop);
    };
    scroller.addEventListener("scroll", remember, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", remember);
      restoration?.stop();
    };
  }, [key, scrollerRef, startsAtTop]);
}
