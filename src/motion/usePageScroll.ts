import { useCallback, useRef, type RefObject } from "react";
import { closestScrollContainer, visibleBoundsOf } from "./scrollContainer";
import { useReducedMotion } from "./useReducedMotion";

export interface UsePageScrollResult<T extends HTMLElement> {
  contentRef: RefObject<T | null>;
  scrollToTop: () => void;
  scrollToAnchor: (id: string) => void;
}

function lengthOf(value: string): number {
  return parseFloat(value) || 0;
}

function offsetWithin(container: Element, target: HTMLElement): number {
  const distance = target.getBoundingClientRect().top - visibleBoundsOf(container).top;
  const margin = lengthOf(getComputedStyle(target).scrollMarginTop);
  const padding = lengthOf(getComputedStyle(container).scrollPaddingTop);
  return container.scrollTop + distance - margin - padding;
}

function focusWithoutRing(target: HTMLElement): void {
  target.focus({ preventScroll: true });
  if (document.activeElement === target) return;
  target.tabIndex = -1;
  target.style.outline = "none";
  target.addEventListener(
    "blur",
    () => {
      target.removeAttribute("tabindex");
      target.style.removeProperty("outline");
    },
    { once: true },
  );
  target.focus({ preventScroll: true });
}

/**
 * Défilement doux vers le haut de page ou vers une ancre, dans le conteneur qui défile réellement :
 * celui de `PageContent`, ou la page. `contentRef` se pose sur n'importe quel élément du contenu.
 * L'ancre atteinte reçoit le focus. En mouvement réduit, le saut est immédiat.
 */
export function usePageScroll<T extends HTMLElement = HTMLDivElement>(): UsePageScrollResult<T> {
  const contentRef = useRef<T>(null);
  const behavior: ScrollBehavior = useReducedMotion() ? "instant" : "smooth";

  const scrollToTop = useCallback(() => {
    closestScrollContainer(contentRef.current).scrollTo({ top: 0, behavior });
  }, [behavior]);

  const scrollToAnchor = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      const container = closestScrollContainer(target.parentElement);
      container.scrollTo({ top: offsetWithin(container, target), behavior });
      focusWithoutRing(target);
    },
    [behavior],
  );

  return { contentRef, scrollToTop, scrollToAnchor };
}
