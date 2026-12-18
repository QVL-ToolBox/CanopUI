import type { CSSObject } from "@mui/material/styles";
import { NAVBAR_MOBILE_BAR_HIDDEN_SPACE, NAVBAR_MOBILE_BAR_SPACE } from "./navbarStyles";

const SLIDE_TRANSITION = [
  "transform var(--canop-motion-duration-slow) var(--canop-motion-ease-organic)",
  "opacity var(--canop-motion-duration-base) var(--canop-motion-ease-standard)",
].join(", ");

export function navbarMobileBarSpace(hidden: boolean): string {
  return hidden ? NAVBAR_MOBILE_BAR_HIDDEN_SPACE : NAVBAR_MOBILE_BAR_SPACE;
}

export function navbarMobileVisibilitySx(hidden: boolean): CSSObject {
  return {
    transform: hidden ? `translateY(calc(100% + ${NAVBAR_MOBILE_BAR_SPACE}))` : "none",
    opacity: hidden ? 0 : 1,
    pointerEvents: hidden ? "none" : undefined,
    "@media (prefers-reduced-motion: no-preference)": { transition: SLIDE_TRANSITION },
  };
}
