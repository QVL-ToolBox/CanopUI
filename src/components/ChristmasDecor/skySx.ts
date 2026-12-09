import type { CSSObject } from "@mui/material/styles";
import { keyframes, loop, SINE, when } from "../_shared/decorMotion";
import { filled, stroked } from "./christmasPaint";
import type { ChristmasSleighSpec, ChristmasStarGroupSpec } from "./christmasSceneTypes";
import { christmasTone } from "./christmasTones";

const STAR_SHIMMER = "canop-christmas-star-shimmer";
const SLEIGH_TRAVERSE = "canop-christmas-sleigh-traverse";
const SLEIGH_ARC = "canop-christmas-sleigh-arc";
const SLEIGH_PITCH = "canop-christmas-sleigh-pitch";

const SLEIGH_SIZE = "clamp(6rem, 13vw, 10.5rem)";
const SLEIGH_EXIT = `translateX(calc(112% + ${SLEIGH_SIZE}))`;
const FLIGHT_SHARE = 24;
const FLIGHT_END = `${FLIGHT_SHARE}%`;
const ARC_EASE = "cubic-bezier(0.45, 0, 0.55, 1)";

export function starFieldSx(group: ChristmasStarGroupSpec, animated: boolean): CSSObject {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    display: "block",
    width: "100%",
    height: "40%",
    overflow: "visible",
    fontSize: "1rem",
    opacity: 0.6,
    "& circle": {
      fill: christmasTone("star"),
      stroke: christmasTone("starGlow"),
      strokeWidth: "0.14em",
    },
    ...when(animated, {
      animation: loop(STAR_SHIMMER, group.shimmer, group.delay, "alternate"),
      ...keyframes(STAR_SHIMMER, {
        "0%": { opacity: 0.3 },
        "100%": { opacity: 0.8 },
      }),
    }),
  };
}

export function sleighTrackSx(spec: ChristmasSleighSpec): CSSObject {
  return {
    "@media (prefers-reduced-motion: reduce)": { display: "none" },
    position: "absolute",
    top: "22%",
    left: 0,
    width: "100%",
    opacity: 0,
    transform: "translateX(-14%)",
    animation: loop(SLEIGH_TRAVERSE, spec.cycle, spec.delay, "normal", "linear"),
    ...keyframes(SLEIGH_TRAVERSE, {
      "0%": { opacity: 0, transform: "translateX(-14%)" },
      "1.5%, 22.5%": { opacity: 1 },
      [`${FLIGHT_END}, 100%`]: { opacity: 0, transform: SLEIGH_EXIT },
    }),
  };
}

export function sleighArcSx(spec: ChristmasSleighSpec): CSSObject {
  return {
    transform: "translateY(10vh)",
    animation: loop(SLEIGH_ARC, spec.cycle, spec.delay, "normal", ARC_EASE),
    ...keyframes(SLEIGH_ARC, {
      "0%": { transform: "translateY(10vh)" },
      "11%": { transform: "translateY(-10vh)" },
      [`${FLIGHT_END}, 100%`]: { transform: "translateY(8vh)" },
    }),
  };
}

function pose(degrees: number, scale: number): CSSObject {
  return { transform: `translateX(-100%) rotate(${degrees}deg) scale(${scale})` };
}

export function sleighPitchSx(spec: ChristmasSleighSpec): CSSObject {
  return {
    width: SLEIGH_SIZE,
    transformOrigin: "50% 60%",
    transform: "translateX(-100%) rotate(-10deg) scale(0.62)",
    animation: loop(SLEIGH_PITCH, spec.cycle, spec.delay, "normal", SINE),
    ...keyframes(SLEIGH_PITCH, {
      "0%": pose(-10, 0.62),
      "3%": pose(-12.5, 0.7),
      "6%": pose(-6, 0.8),
      "9%": pose(-4.5, 0.92),
      "11%": pose(0, 1),
      "13.5%": pose(2.5, 0.98),
      "16%": pose(5, 0.9),
      "19%": pose(9, 0.8),
      "21.5%": pose(7, 0.72),
      [`${FLIGHT_END}, 100%`]: pose(10, 0.64),
    }),
  };
}

export function sleighFigureSx(): CSSObject {
  return {
    position: "relative",
    display: "block",
    color: christmasTone("sleighRein"),
    "& > svg": { display: "block", width: "100%", height: "auto", overflow: "visible" },
    "& [data-part='line']": { fill: "none", stroke: "currentColor", strokeLinecap: "round" },
    "& [data-part='trail']": { ...stroked("sleighTrail"), strokeOpacity: 0.7 },
    "& [data-part='spark']": filled("sleighTrail"),
    "& [data-part='gilt']": stroked("sleighGilt"),
    "& [data-part='gold']": filled("sleighGilt"),
    "& [data-part='shell']": filled("sleighShell"),
    "& [data-part='seam']": stroked("sleighShell"),
    "& [data-part='sack']": filled("sleighSack"),
    "& [data-part='gift']": filled("sleighGift"),
    "& [data-part='coat']": filled("santaCoat"),
    "& [data-part='fur']": {
      ...filled("santaFur"),
      stroke: christmasTone("santaFurEdge"),
      strokeWidth: "0.3",
    },
    "& [data-part='skin']": filled("santaSkin"),
    "& [data-part='belt']": filled("santaBelt"),
    "& [data-part='flyer']": filled("flyerCoat"),
    "& [data-part='flyerPale']": filled("reindeerPale"),
    "& [data-part='flyerLeg']": stroked("flyerCoat"),
    "& [data-part='flyerFar']": stroked("flyerFar"),
    "& [data-part='antler']": stroked("reindeerAntler"),
    "& [data-part='antlerFar']": stroked("reindeerAntlerFar"),
  };
}
