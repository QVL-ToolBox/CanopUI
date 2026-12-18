import { useContext, useId, useLayoutEffect, useRef, type RefObject } from "react";
import { ChoiceGroupContext } from "./choiceGroupContext";

export interface ChoiceGroupItemBinding {
  ref: RefObject<HTMLButtonElement | null>;
  multiple: boolean | undefined;
}

export function useChoiceGroupItem(disabled: boolean): ChoiceGroupItemBinding {
  const group = useContext(ChoiceGroupContext);
  const id = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const register = group?.register;

  useLayoutEffect(() => {
    const node = ref.current;
    if (register === undefined || node === null) return;
    return register(id, { node, disabled });
  }, [register, id, disabled]);

  return { ref, multiple: group?.multiple };
}
