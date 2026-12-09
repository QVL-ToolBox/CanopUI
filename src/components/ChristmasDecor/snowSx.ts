import type { CSSObject } from "@mui/material/styles";
import { keyframes, loop, when } from "../_shared/decorMotion";
import type { ChristmasDepth, ChristmasSnowflakeSpec } from "./christmasSceneTypes";
import { christmasTone } from "./christmasTones";

const SNOW_FALL = "canop-christmas-snow-fall";
const CRYSTAL_SPIN = "canop-christmas-crystal-spin";
const GLOW_REACH = "0.3rem";

const swayKeyframes: Record<ChristmasDepth, string> = {
  far: "canop-christmas-snow-sway-far",
  mid: "canop-christmas-snow-sway-mid",
  near: "canop-christmas-snow-sway-near",
};

const swayReach: Record<ChristmasDepth, string> = {
  far: "0.4rem",
  mid: "0.8rem",
  near: "1.3rem",
};

const SVG_BLOCK: CSSObject = {
  display: "block",
  width: "100%",
  height: "auto",
  overflow: "visible",
};

export function flakeSx(spec: ChristmasSnowflakeSpec, animated: boolean): CSSObject {
  const sway = swayKeyframes[spec.depth];
  const reach = swayReach[spec.depth];
  return {
    position: "absolute",
    top: 0,
    left: spec.left,
    width: spec.size,
    height: "100%",
    opacity: spec.opacity,
    transform: `translateY(${spec.restY})`,
    ...when(animated, {
      animation: [
        loop(SNOW_FALL, spec.fall, spec.delay, "normal", "linear"),
        loop(sway, spec.sway, spec.delay, "alternate"),
      ].join(", "),
      ...keyframes(SNOW_FALL, {
        "0%": { transform: "translateY(-6%)" },
        "100%": { transform: "translateY(104%)" },
      }),
      ...keyframes(sway, {
        "0%": { translate: `calc(-1 * ${reach}) 0` },
        "100%": { translate: `${reach} 0` },
      }),
    }),
  };
}

export function flakeDotSx(): CSSObject {
  return {
    display: "block",
    width: `calc(100% + 2 * ${GLOW_REACH})`,
    margin: `calc(-1 * ${GLOW_REACH})`,
    aspectRatio: "1",
    backgroundImage: `radial-gradient(circle closest-side, ${christmasTone("flake")} calc(100% - ${GLOW_REACH}), ${christmasTone("flakeGlow")} calc(100% - 0.25rem), transparent 100%)`,
  };
}

export function flakeCrystalSx(spec: ChristmasSnowflakeSpec, animated: boolean): CSSObject {
  return {
    display: "block",
    color: christmasTone("flake"),
    "& > svg": SVG_BLOCK,
    "& [data-part='halo']": { stroke: christmasTone("flakeGlow") },
    ...when(animated, {
      animation: loop(CRYSTAL_SPIN, spec.spin, spec.delay, "normal", "linear"),
      ...keyframes(CRYSTAL_SPIN, {
        "0%": { transform: "rotate(0deg)" },
        "100%": { transform: "rotate(360deg)" },
      }),
    }),
  };
}
