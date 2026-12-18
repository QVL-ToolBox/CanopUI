import type { SxProps, Theme } from "@mui/material/styles";
import { withoutFocusRing } from "../../interaction";
import { tokens } from "../../tokens";
import { keepAbovePageBottom } from "../_shared/pageBottomInset";
import type { AnswerSheetVerdictTone } from "./answerSheetVerdicts";

const BREATHING_ABOVE_SCREEN_EDGE = `max(${tokens.spacing.sm}, env(safe-area-inset-bottom, 0rem))`;
const MARK_SIZE = "2.5rem";
const CONTINUE_MIN_WIDTH = "11rem";
const STICKY_ABOVE_QUESTION_CONTENT = 1;

export const answerSheetAnchorSx: SxProps<Theme> = {
  ...withoutFocusRing,
  position: "sticky",
  bottom: `calc(${keepAbovePageBottom()} + ${BREATHING_ABOVE_SCREEN_EDGE})`,
  zIndex: STICKY_ABOVE_QUESTION_CONTENT,
  marginTop: "auto",
  width: "100%",
  minWidth: 0,
};

export const answerSheetActionSx: SxProps<Theme> = {
  flexShrink: 0,
  alignSelf: { xs: "stretch", md: "flex-end" },
  minWidth: { md: CONTINUE_MIN_WIDTH },
};

export const answerSheetBodySx: SxProps<Theme> = {
  flex: { md: 1 },
  minWidth: 0,
};

const TONE_SHARE_KEEPING_TITLE_CONTRAST = "70%";

export function answerSheetTitleColor(tone: AnswerSheetVerdictTone): string {
  return `color-mix(in srgb, var(--canop-palette-${tone}-main) ${TONE_SHARE_KEEPING_TITLE_CONTRAST}, var(--canop-palette-text-primary))`;
}

export function answerSheetMarkSx(tone: AnswerSheetVerdictTone): SxProps<Theme> {
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: MARK_SIZE,
    height: MARK_SIZE,
    borderRadius: "var(--canop-radius-pill)",
    backgroundColor: `var(--canop-palette-${tone}-main)`,
    color: `var(--canop-palette-${tone}-contrastText)`,
  };
}
