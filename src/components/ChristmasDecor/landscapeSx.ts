import type { CSSObject, Theme } from "@mui/material/styles";
import { keepAbovePageBottom } from "../_shared/pageBottomInset";
import { filled, stroked } from "./christmasPaint";
import type {
  ChristmasFirSpec,
  ChristmasGroundDepth,
  ChristmasSnowmanSpec,
} from "./christmasSceneTypes";
import { christmasTone } from "./christmasTones";
import { bulbPaintSx } from "./lightsSx";

const BANK_HEIGHT = "clamp(1.25rem, 3.6vh, 2.25rem)";
const BANK_HEIGHT_MOBILE = "clamp(0.75rem, 2.2vh, 1.125rem)";
const SNOWMAN_FOOTING = "28%";

const firFooting: Record<ChristmasGroundDepth, string> = {
  far: "34%",
  near: "14%",
};

const firTone: Record<ChristmasGroundDepth, string> = {
  far: christmasTone("firFar"),
  near: christmasTone("fir"),
};

const firShadeOpacity: Record<ChristmasGroundDepth, number> = {
  far: 0.3,
  near: 1,
};

export function groundSx(theme: Theme): CSSObject {
  return {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: keepAbovePageBottom(),
    height: BANK_HEIGHT,
    [theme.breakpoints.down("sm")]: { height: BANK_HEIGHT_MOBILE },
  };
}

export function groundUnderBarSx(): CSSObject {
  return {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: keepAbovePageBottom(),
    backgroundColor: christmasTone("hillNear"),
  };
}

export function bankSx(depth: ChristmasGroundDepth): CSSObject {
  return {
    position: "absolute",
    left: 0,
    bottom: 0,
    display: "block",
    width: "100%",
    height: "100%",
    overflow: "visible",
    "& [data-part='fill']": {
      fill: christmasTone(depth === "far" ? "hillFar" : "hillNear"),
    },
    "& [data-part='edge']": {
      fill: "none",
      stroke: christmasTone("hillEdge"),
      strokeWidth: "0.0625rem",
      vectorEffect: "non-scaling-stroke",
    },
  };
}

function insetOnMobile(theme: Theme, spec: ChristmasFirSpec): CSSObject {
  return spec.insetOnMobile
    ? { [theme.breakpoints.down("sm")]: { [spec.side]: spec.insetOnMobile } }
    : {};
}

export function firSx(theme: Theme, spec: ChristmasFirSpec): CSSObject {
  return {
    position: "absolute",
    bottom: firFooting[spec.depth],
    [spec.side]: spec.inset,
    ...insetOnMobile(theme, spec),
    width: spec.size,
    aspectRatio: "60 / 100",
    color: firTone[spec.depth],
    transform: spec.mirrored ? "scaleX(-1)" : "none",
    "& > svg": {
      position: "absolute",
      inset: 0,
      display: "block",
      width: "100%",
      height: "100%",
      overflow: "visible",
    },
    "& [data-part='shade']": {
      fill: christmasTone("firShade"),
      fillOpacity: firShadeOpacity[spec.depth],
    },
    "& [data-part='snow']": { fill: christmasTone("firSnow") },
    "& [data-part='trunk']": { fill: christmasTone("firTrunk") },
    ...bulbPaintSx(),
  };
}

export function snowmanSx(theme: Theme, spec: ChristmasSnowmanSpec): CSSObject {
  return {
    position: "absolute",
    bottom: SNOWMAN_FOOTING,
    [spec.side]: spec.inset,
    display: "block",
    width: spec.size,
    aspectRatio: "40 / 60",
    overflow: "visible",
    [theme.breakpoints.down("sm")]: { [spec.side]: spec.insetOnMobile, width: spec.sizeOnMobile },
    "& [data-part='body']": {
      ...filled("snowmanShade"),
      stroke: christmasTone("snowmanEdge"),
      strokeWidth: "0.65",
    },
    "& [data-part='lit']": filled("snowmanBody"),
    "& [data-part='shadow']": filled("snowmanShade"),
    "& [data-part='heap']": filled("hillNear"),
    "& [data-part='heapEdge']": stroked("hillEdge", "0.6"),
    "& [data-part='coal']": filled("snowmanCoal"),
    "& [data-part='carrot']": filled("snowmanCarrot"),
    "& [data-part='arm']": stroked("snowmanTwig", "0.9"),
    "& [data-part='twig']": stroked("snowmanTwig", "0.6"),
    "& [data-part='scarf']": filled("snowmanScarf"),
    "& [data-part='scarfFold']": stroked("snowmanScarfFold", "0.45"),
    "& [data-part='stripe']": filled("snowmanStripe"),
    "& [data-part='hat']": filled("snowmanHat"),
    "& [data-part='brim']": filled("snowmanHatFold"),
    "& [data-part='crease']": { ...stroked("snowmanCoal", "0.3"), strokeOpacity: 0.3 },
    "& [data-part='pompom']": {
      ...filled("snowmanBody"),
      stroke: christmasTone("snowmanEdge"),
      strokeWidth: "0.5",
    },
  };
}
