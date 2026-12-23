const LONGEST_CONTENT_WAIT_MS = 3000;
const REACHED_TOLERANCE = 1;
const USER_TAKES_OVER = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

export function jumpTo(scroller: HTMLElement, top: number): void {
  const { scrollBehavior } = scroller.style;
  scroller.style.scrollBehavior = "auto";
  scroller.scrollTop = top;
  scroller.style.scrollBehavior = scrollBehavior;
}

export interface ScrollRestoration {
  isPending: () => boolean;
  stop: () => void;
}

export function restoreScroll(scroller: HTMLElement, top: number): ScrollRestoration {
  let pending = true;
  const cleanups: (() => void)[] = [];

  const stop = () => {
    pending = false;
    cleanups.splice(0).forEach((cleanup) => cleanup());
  };
  const reach = () => {
    jumpTo(scroller, top);
    if (Math.abs(scroller.scrollTop - top) <= REACHED_TOLERANCE) stop();
  };

  reach();
  const content = scroller.firstElementChild;
  if (pending && content && typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(reach);
    observer.observe(content);
    cleanups.push(() => observer.disconnect());

    const giveUp = window.setTimeout(stop, LONGEST_CONTENT_WAIT_MS);
    cleanups.push(() => window.clearTimeout(giveUp));

    USER_TAKES_OVER.forEach((type) => {
      window.addEventListener(type, stop, { capture: true, passive: true });
      cleanups.push(() => window.removeEventListener(type, stop, true));
    });
  } else {
    stop();
  }

  return { isPending: () => pending, stop };
}
