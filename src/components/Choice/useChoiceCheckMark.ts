import type { Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import { useReducedMotion } from "../../motion";
import { tokens } from "../../tokens";
import { TOUCH_TARGET_MIN } from "../_shared/touchTarget";
import type { CanopCheckboxIconState } from "../Checkbox/SquircleCheckboxIcon";
import type { CanopPressableSpacing } from "../Pressable";

export interface UseChoiceCheckMarkParams {
  checked: boolean;
  padding: CanopPressableSpacing;
}

export interface UseChoiceCheckMarkResult {
  iconState: CanopCheckboxIconState;
  sx: SystemStyleObject<Theme>;
}

const CHECK_MARK_SIZE = "1.5rem";
const POP = "canop-choice-check-pop";

const ENABLED_CHOICE = ".MuiButtonBase-root:not(.Mui-disabled)";
const HOVER_OR_KEYBOARD_FOCUS_OF_CHOICE = [
  `${ENABLED_CHOICE}:hover &`,
  `${ENABLED_CHOICE}:focus-visible &`,
  `${ENABLED_CHOICE}.Mui-focusVisible &`,
].join(", ");

const PRIMARY = "var(--canop-palette-primary-main)";
const RESTING = "var(--canop-palette-text-secondary)";

const popSx: SystemStyleObject<Theme> = {
  animation: `${POP} var(--canop-motion-duration-slow) var(--canop-motion-ease-spring-soft)`,
  [`@keyframes ${POP}`]: {
    "0%": { transform: "scale(0.6)", opacity: 0.4 },
    "100%": { transform: "scale(1)", opacity: 1 },
  },
};

const colorTransition: SystemStyleObject<Theme> = {
  transition: "color var(--canop-motion-duration-fast) var(--canop-motion-ease-standard)",
};

function heightReachingTouchTarget(padding: CanopPressableSpacing): string {
  const inset = padding === "none" ? "0rem" : tokens.spacing[padding];
  return `max(${CHECK_MARK_SIZE}, calc(${TOUCH_TARGET_MIN} - 2 * ${inset}))`;
}

export function useChoiceCheckMark({
  checked,
  padding,
}: UseChoiceCheckMarkParams): UseChoiceCheckMarkResult {
  const reduced = useReducedMotion();
  const animatesCheck = checked && !reduced;

  return {
    iconState: checked ? "checked" : "empty",
    sx: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      minHeight: heightReachingTouchTarget(padding),
      fontSize: CHECK_MARK_SIZE,
      color: checked ? PRIMARY : RESTING,
      ...(reduced ? {} : colorTransition),
      "& .MuiSvgIcon-root": {
        fontSize: "inherit",
        display: "block",
        ...(animatesCheck ? popSx : {}),
      },
      ...(checked ? {} : { [HOVER_OR_KEYBOARD_FOCUS_OF_CHOICE]: { color: PRIMARY } }),
    },
  };
}
