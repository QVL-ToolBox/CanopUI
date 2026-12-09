import type { CSSObject, Theme } from "@mui/material/styles";
import { keyframes, when } from "../_shared/decorMotion";
import { BULB_TONES, CHASE_FRAMES } from "./christmasGeometry";
import type { ChristmasBulbTone } from "./christmasSceneTypes";
import { christmasTone, type ChristmasToneName } from "./christmasTones";
import { GARLAND_TILE } from "./garlandGeometry";

const CHASE = "canop-christmas-chase";
const CHASE_STEP = 0.3;
const CHASE_STEP_VAR = "--canop-christmas-chase-step";
const CHASE_FADE_SHARE = 0.5;
const frameCount = CHASE_FRAMES.length;
const GARLAND_SCALE = "1rem";
const GARLAND_SCALE_MOBILE = "1.125rem";

interface BulbPaint {
  bulb: ChristmasToneName;
  glow: ChristmasToneName;
}

const bulbPaints: Record<ChristmasBulbTone, BulbPaint> = {
  red: { bulb: "bulbRed", glow: "glowRed" },
  gold: { bulb: "bulbGold", glow: "glowGold" },
  green: { bulb: "bulbGreen", glow: "glowGreen" },
  pale: { bulb: "bulbPale", glow: "glowPale" },
};

function keyframeStop(share: number): string {
  return `${Number((share * 100).toFixed(3))}%`;
}

const chaseKeyframes = keyframes(CHASE, {
  "0%": { opacity: 1 },
  [keyframeStop((1 - CHASE_FADE_SHARE) / frameCount)]: { opacity: 1 },
  [keyframeStop(1 / frameCount)]: { opacity: 0 },
  [keyframeStop(1 - CHASE_FADE_SHARE / frameCount)]: { opacity: 0 },
  "100%": { opacity: 1 },
});

function chaseSteps(steps: number): string {
  return `calc(var(${CHASE_STEP_VAR}, ${CHASE_STEP}s) * ${steps})`;
}

function chaseAnimation(slot: number): string {
  const lead = (frameCount - slot) % frameCount;
  return `${CHASE} ${chaseSteps(frameCount)} linear ${chaseSteps(-lead)} infinite normal`;
}

export function chaseSlot(frame: number, mirrored: boolean): number {
  return mirrored ? (frameCount - frame) % frameCount : frame;
}

export function chaseFrameSx(slot: number, chasing: boolean): CSSObject {
  return {
    opacity: slot === 0 ? 1 : 0,
    ...when(chasing, {
      animation: chaseAnimation(slot),
      ...chaseKeyframes,
    }),
  };
}

function perTone(
  selector: (tone: ChristmasBulbTone) => string,
  paint: (tone: BulbPaint) => CSSObject,
): CSSObject {
  return Object.fromEntries(BULB_TONES.map((tone) => [selector(tone), paint(bulbPaints[tone])]));
}

const BULB_EDGE: CSSObject = { stroke: christmasTone("bulbEdge"), strokeWidth: "0.3" };

export function bulbPaintSx(): CSSObject {
  return {
    "& [data-part='strand']": {
      fill: "none",
      stroke: christmasTone("lightWire"),
      strokeLinecap: "round",
    },
    "& [data-part='unlit']": { ...BULB_EDGE, fill: christmasTone("bulbUnlit") },
    "& [data-bulb]": BULB_EDGE,
    ...perTone(
      (tone) => `& [data-bulb='${tone}']`,
      ({ bulb }) => ({ fill: christmasTone(bulb) }),
    ),
    ...perTone(
      (tone) => `& [data-halo='${tone}']`,
      ({ glow }) => ({ fill: christmasTone(glow) }),
    ),
    ...perTone(
      (tone) => `& [data-glow='${tone}'] stop`,
      ({ glow }) => ({ stopColor: christmasTone(glow) }),
    ),
  };
}

export function garlandSx(theme: Theme): CSSObject {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: GARLAND_TILE.height,
    fontSize: GARLAND_SCALE,
    [theme.breakpoints.down("sm")]: { fontSize: GARLAND_SCALE_MOBILE },
    "& > svg": {
      position: "absolute",
      inset: 0,
      display: "block",
      width: "100%",
      height: "100%",
    },
    "& [data-part='wire']": {
      fill: "none",
      stroke: christmasTone("lightWire"),
      strokeWidth: "0.5",
      strokeLinejoin: "round",
    },
    "& [data-part='hook'], & [data-part='socket']": { fill: christmasTone("lightSocket") },
    "& [data-part='glint']": { fill: christmasTone("bulbGlint") },
    ...bulbPaintSx(),
  };
}
