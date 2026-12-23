import { useRef, type FormEvent, type RefObject } from "react";
import { useInvalidFieldGuidance } from "./useInvalidFieldGuidance";

export interface UseFormParams {
  onSubmit: () => void | Promise<void>;
}

export interface UseFormResult {
  formRef: RefObject<HTMLFormElement | null>;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function useForm({ onSubmit }: UseFormParams): UseFormResult {
  const formRef = useRef<HTMLFormElement>(null);
  const guideToFirstInvalidField = useInvalidFieldGuidance(formRef);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    formRef.current = event.currentTarget;
    const outcome = onSubmit();
    if (outcome instanceof Promise) void outcome.finally(guideToFirstInvalidField);
    else guideToFirstInvalidField();
  }

  return { formRef, handleSubmit };
}
