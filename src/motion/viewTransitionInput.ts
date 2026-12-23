const FOCUSABLE = "a[href], button, input, select, textarea, [tabindex]";

function forwardClickSwallowedByTransition(event: MouseEvent): void {
  if (event.target !== document.documentElement) return;
  const target = document.elementFromPoint(event.clientX, event.clientY);
  if (!target || target === document.documentElement) return;

  event.stopPropagation();
  target.closest<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });
  target.dispatchEvent(
    new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      composed: true,
      view: window,
      detail: event.detail,
      clientX: event.clientX,
      clientY: event.clientY,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
      shiftKey: event.shiftKey,
      altKey: event.altKey,
    }),
  );
}

export function skipTransitionOnInput(interrupt: () => void): () => void {
  const onPointerDown = () => {
    document.addEventListener("click", forwardClickSwallowedByTransition, {
      capture: true,
      once: true,
    });
    interrupt();
  };

  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("wheel", interrupt, { capture: true, passive: true });
  return () => {
    document.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("wheel", interrupt, true);
  };
}
