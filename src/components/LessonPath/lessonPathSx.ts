import type { CSSObject, Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import { hoverOrKeyboardFocus, withoutFocusRing } from "../../interaction";
import { squircleSurface } from "../../squircle";
import { tokens } from "../../tokens";
import {
  BUBBLE_DRIFT_REM,
  BUBBLE_GAP_REM,
  CURRENT_SCALE,
  MILESTONE_WIDTH_REM as ITEM_WIDTH_REM,
  SIGN_SIZE_REM,
  type LessonBubbleSide,
  type LessonPoint,
} from "./lessonPathGeometry";
import { SIGN_DEPTH, SIGN_VIEWBOX_SIZE } from "./lessonSignGeometry";
import type { CanopLessonStatus } from "./lessonPathTypes";

const SIGN_HEIGHT_REM = (SIGN_SIZE_REM * (SIGN_VIEWBOX_SIZE + SIGN_DEPTH)) / SIGN_VIEWBOX_SIZE;
const FACE_LIFT = "translateY(-0.1875rem)";
const FACE_PRESS = `translateY(${(SIGN_SIZE_REM * SIGN_DEPTH * 0.8) / SIGN_VIEWBOX_SIZE}rem)`;
const CAPTION_RADIUS = "0.625rem";
const BUBBLE_RADIUS = "0.75rem";
const HALO = "canop-lesson-halo";
const BOB = "canop-lesson-bubble";
const FACE_TRANSITION =
  "transform var(--canop-motion-duration-fast) var(--canop-motion-ease-spring-soft)";
const CAPTION_TRANSITION =
  "background-color var(--canop-motion-duration-fast) var(--canop-motion-ease-standard), color var(--canop-motion-duration-fast) var(--canop-motion-ease-standard)";

export function pathRootSx(height: number): SystemStyleObject<Theme> {
  return {
    position: "relative",
    width: "100%",
    maxWidth: { xs: "100%", md: "40rem" },
    marginInline: "auto",
    height: `${height}rem`,
  };
}

export function roadSvgSx(): CSSObject {
  return {
    position: "absolute",
    inset: 0,
    display: "block",
    width: "100%",
    height: "100%",
    overflow: "visible",
    pointerEvents: "none",
  };
}

export function milestoneListSx(): CSSObject {
  return {
    position: "absolute",
    inset: 0,
    margin: 0,
    padding: 0,
    listStyle: "none",
  };
}

export function milestoneItemSx(point: LessonPoint): CSSObject {
  return {
    position: "absolute",
    left: `${point.x - ITEM_WIDTH_REM / 2}rem`,
    top: `${point.y - SIGN_SIZE_REM / 2}rem`,
    width: `${ITEM_WIDTH_REM}rem`,
    display: "flex",
    justifyContent: "center",
  };
}

export function milestoneButtonSx(status: CanopLessonStatus): CSSObject {
  const locked = status === "locked";
  return {
    ...withoutFocusRing,
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.375rem",
    color: "inherit",
    textDecoration: "none",
    cursor: locked ? "default" : "pointer",
    WebkitTapHighlightColor: "transparent",
    [hoverOrKeyboardFocus(" [data-caption]")]: { color: "var(--canop-palette-primary-main)" },
    [hoverOrKeyboardFocus(" [data-caption]::before")]: {
      backgroundColor:
        "color-mix(in srgb, var(--canop-palette-primary-main) 14%, var(--canop-palette-background-paper))",
    },
    ...(locked
      ? {}
      : {
          [hoverOrKeyboardFocus(" [data-sign-face]")]: { transform: FACE_LIFT },
          "&:active [data-sign-face]": { transform: FACE_PRESS },
        }),
  };
}

export function signRootSx(current: boolean): CSSObject {
  return {
    position: "relative",
    width: `${SIGN_SIZE_REM}rem`,
    height: `${SIGN_HEIGHT_REM}rem`,
    transform: current ? `scale(${CURRENT_SCALE})` : "none",
    transformOrigin: "50% 40%",
  };
}

export function signLayerSx(withDepth: boolean): CSSObject {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    display: "block",
    width: `${SIGN_SIZE_REM}rem`,
    height: `${withDepth ? SIGN_HEIGHT_REM : SIGN_SIZE_REM}rem`,
    overflow: "visible",
  };
}

export function signFaceSx(): CSSObject {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    width: `${SIGN_SIZE_REM}rem`,
    height: `${SIGN_SIZE_REM}rem`,
    transition: FACE_TRANSITION,
    willChange: "transform",
  };
}

export function signGlyphSx(shiftPercent: number, color: string): CSSObject {
  return {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color,
    transform: `translateY(${shiftPercent}%)`,
  };
}

export function haloSx(play: boolean): CSSObject {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    width: `${SIGN_SIZE_REM}rem`,
    height: `${SIGN_SIZE_REM}rem`,
    borderRadius: "50%",
    backgroundColor: "color-mix(in srgb, var(--canop-palette-accent-main) 45%, transparent)",
    opacity: play ? 0 : 0.35,
    transform: play ? "none" : "scale(1.2)",
    ...(play
      ? {
          animation: `${HALO} 2.2s var(--canop-motion-ease-decelerate) infinite`,
          [`@keyframes ${HALO}`]: {
            "0%": { opacity: 0.6, transform: "scale(0.9)" },
            "100%": { opacity: 0, transform: "scale(1.55)" },
          },
        }
      : {}),
  };
}

export function captionSx(locked: boolean): CSSObject {
  return {
    ...squircleSurface({
      radius: CAPTION_RADIUS,
      background: "var(--canop-palette-background-paper)",
      shape: "pill",
      shadow: "var(--canop-drop-shadow-e1)",
    }),
    maxWidth: `${ITEM_WIDTH_REM}rem`,
    paddingInline: "0.625rem",
    paddingBlock: "0.125rem",
    color: locked ? "var(--canop-palette-text-secondary)" : "var(--canop-palette-text-primary)",
    transition: CAPTION_TRANSITION,
    "&::before": { transition: CAPTION_TRANSITION },
  };
}

export function bubbleSx(side: LessonBubbleSide, play: boolean, maxWidthRem: number): CSSObject {
  const towardSign = side === "right" ? "left" : "right";
  const drift = `${side === "right" ? BUBBLE_DRIFT_REM : -BUBBLE_DRIFT_REM}rem`;
  return {
    position: "absolute",
    top: "50%",
    marginTop: "-1.125rem",
    [towardSign]: `calc(100% + ${BUBBLE_GAP_REM}rem)`,
    zIndex: 1,
    width: "max-content",
    maxWidth: `${maxWidthRem}rem`,
    paddingInline: "0.75rem",
    paddingBlock: "0.375rem",
    borderRadius: BUBBLE_RADIUS,
    backgroundColor: "var(--canop-palette-primary-main)",
    color: "var(--canop-palette-primary-contrastText)",
    fontFamily: tokens.typography.fontFamilyHeading,
    fontSize: "0.9375rem",
    lineHeight: 1.6,
    filter: "var(--canop-drop-shadow-e2)",
    "&::before": {
      content: '""',
      position: "absolute",
      top: "50%",
      [towardSign]: "-0.3125rem",
      width: "0.75rem",
      height: "0.75rem",
      marginTop: "-0.375rem",
      transform: "rotate(45deg)",
      borderRadius: "0.125rem",
      backgroundColor: "var(--canop-palette-primary-main)",
    },
    ...(play
      ? {
          animation: `${BOB} 1.4s var(--canop-motion-ease-standard) infinite alternate`,
          [`@keyframes ${BOB}`]: {
            from: { transform: "translateX(0)" },
            to: { transform: `translateX(${drift})` },
          },
        }
      : {}),
  };
}
