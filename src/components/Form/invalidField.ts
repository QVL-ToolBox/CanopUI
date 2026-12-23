import { shakeElement } from "../../motion/shake";

const MARKED_INVALID = '[aria-invalid="true"]:not([aria-hidden="true"]):not([disabled])';
const FOCUSABLE = 'input:not([type="hidden"]), select, textarea, button, [tabindex]';
const FIELD_FRAME = ".MuiFormControl-root";

const ROOM_AROUND_FIELD = "5rem";
const FIELD_SHAKE_STRENGTH = 0.6;
const VISIBLE_SHARE_BEFORE_SHAKE = 0.9;
const LONGEST_SCROLL_MS = 1200;

function frameOf(field: HTMLElement): HTMLElement {
  return field.closest<HTMLElement>(FIELD_FRAME) ?? field;
}

export function firstMarkedInvalidField(form: HTMLFormElement): HTMLElement | null {
  return form.querySelector<HTMLElement>(MARKED_INVALID);
}

function isNativelyInvalid(element: Element): boolean {
  const { willValidate, validity } = element as HTMLInputElement;
  return willValidate && validity?.valid === false;
}

export function isFirstNativelyInvalidField(form: HTMLFormElement, field: Element): boolean {
  return Array.from(form.elements).find(isNativelyInvalid) === field;
}

export function focusField(field: HTMLElement): void {
  const target = field.matches(FOCUSABLE) ? field : field.querySelector<HTMLElement>(FOCUSABLE);
  target?.focus({ preventScroll: true });
}

export function scrollToField(field: HTMLElement, reduced: boolean): void {
  const frame = frameOf(field);
  const previousMargin = frame.style.scrollMarginBlock;
  frame.style.scrollMarginBlock = ROOM_AROUND_FIELD;
  frame.scrollIntoView?.({ block: "nearest", behavior: reduced ? "instant" : "smooth" });
  frame.style.scrollMarginBlock = previousMargin;
}

export function shakeFieldOnceVisible(field: HTMLElement): () => void {
  const frame = frameOf(field);
  if (typeof IntersectionObserver === "undefined") {
    shakeElement(frame, FIELD_SHAKE_STRENGTH);
    return () => undefined;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry || entry.intersectionRatio < VISIBLE_SHARE_BEFORE_SHAKE) return;
      stop();
      shakeElement(frame, FIELD_SHAKE_STRENGTH);
    },
    { threshold: VISIBLE_SHARE_BEFORE_SHAKE },
  );
  const giveUp = window.setTimeout(() => observer.disconnect(), LONGEST_SCROLL_MS);
  const stop = () => {
    window.clearTimeout(giveUp);
    observer.disconnect();
  };

  observer.observe(frame);
  return stop;
}
