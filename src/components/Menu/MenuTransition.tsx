import { useForkRef } from "@mui/material/utils";
import {
  cloneElement,
  type CSSProperties,
  type FocusEventHandler,
  type ReactElement,
  type Ref,
} from "react";
import { useMenuTransition, type MenuTransitionLifecycle } from "./useMenuTransition";

interface MenuPaperProps {
  ref?: Ref<HTMLElement>;
  style?: CSSProperties;
  tabIndex?: number;
  onFocus?: FocusEventHandler<HTMLElement>;
}

export type MenuTransitionProps = MenuTransitionLifecycle &
  Omit<MenuPaperProps, "style"> & { children: ReactElement<MenuPaperProps> };

export function MenuTransition({
  children,
  ref,
  tabIndex,
  onFocus,
  ...lifecycle
}: MenuTransitionProps) {
  const paperRef = useMenuTransition(lifecycle);
  const mergedRef = useForkRef<HTMLElement>(paperRef, children.props.ref, ref);

  return cloneElement(children, {
    ref: mergedRef,
    tabIndex,
    onFocus,
    style: { ...children.props.style, opacity: 0 },
  });
}
