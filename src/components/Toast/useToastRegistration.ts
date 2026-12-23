import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { forgetToast, pushToast, removeToast, resizeToast } from "./toastStack";

export function useToastRegistration(id: string, open: boolean): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!open || !node) return;

    const measured = () => ({ id, width: node.offsetWidth, height: node.offsetHeight });
    pushToast(measured());

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => resizeToast(measured()));
    observer?.observe(node);

    return () => {
      observer?.disconnect();
      removeToast(id);
    };
  }, [id, open]);

  useEffect(() => () => forgetToast(id), [id]);

  return ref;
}
