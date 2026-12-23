import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "../../motion";
import {
  firstMarkedInvalidField,
  focusField,
  isFirstNativelyInvalidField,
  scrollToField,
  shakeFieldOnceVisible,
} from "./invalidField";

export function useInvalidFieldGuidance(formRef: RefObject<HTMLFormElement | null>): () => void {
  const reduced = useReducedMotion();
  const [attempt, setAttempt] = useState(0);
  const guidedAttempt = useRef(0);
  const cancelShake = useRef<(() => void) | null>(null);

  const shake = useCallback(
    (field: HTMLElement) => {
      cancelShake.current?.();
      cancelShake.current = reduced ? null : shakeFieldOnceVisible(field);
    },
    [reduced],
  );

  useEffect(() => () => cancelShake.current?.(), []);

  useEffect(() => {
    if (attempt === guidedAttempt.current) return;
    guidedAttempt.current = attempt;
    const field = formRef.current ? firstMarkedInvalidField(formRef.current) : null;
    if (!field) return;
    focusField(field);
    scrollToField(field, reduced);
    shake(field);
  }, [attempt, formRef, reduced, shake]);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const shakeFirstRefusedByBrowser = ({ target }: Event) => {
      if (target instanceof HTMLElement && isFirstNativelyInvalidField(form, target)) shake(target);
    };
    form.addEventListener("invalid", shakeFirstRefusedByBrowser, true);
    return () => form.removeEventListener("invalid", shakeFirstRefusedByBrowser, true);
  }, [formRef, shake]);

  return useCallback(() => setAttempt((current) => current + 1), []);
}
