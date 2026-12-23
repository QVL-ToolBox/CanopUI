import type { CSSObject } from "@mui/material/styles";

export const MENU_CASCADE_ATTRIBUTE = "data-menu-cascade";

export type MenuCascade = "down" | "up";

const ENTRY = "canop-menu-entry";
const ENTRY_SHIFT_VAR = "--canop-menu-entry-shift";
const ENTRY_SHIFT = "0.375rem";
const STAGGER_MS = 18;
const STAGGERED_ENTRIES = 8;

const ENTRIES = ".MuiMenu-list > *";

function staggerFrom(edge: "nth-of-type" | "nth-last-of-type"): CSSObject {
  return Object.fromEntries(
    Array.from({ length: STAGGERED_ENTRIES }, (_, rank) => [
      `& ${ENTRIES}:${edge}(n + ${rank + 1})`,
      { animationDelay: `${rank * STAGGER_MS}ms` },
    ]),
  );
}

function cascade(shift: string, edge: "nth-of-type" | "nth-last-of-type"): CSSObject {
  return {
    [ENTRY_SHIFT_VAR]: shift,
    [`& ${ENTRIES}`]: {
      animation: `${ENTRY} var(--canop-motion-duration-base) var(--canop-motion-ease-organic) backwards`,
    },
    ...staggerFrom(edge),
  };
}

export const menuCascadeSx: CSSObject = {
  [`@keyframes ${ENTRY}`]: {
    from: { opacity: 0, transform: `translateY(var(${ENTRY_SHIFT_VAR}))` },
  },
  [`&[${MENU_CASCADE_ATTRIBUTE}="down"]`]: cascade(`-${ENTRY_SHIFT}`, "nth-of-type"),
  [`&[${MENU_CASCADE_ATTRIBUTE}="up"]`]: cascade(ENTRY_SHIFT, "nth-last-of-type"),
};
