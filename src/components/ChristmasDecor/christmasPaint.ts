import type { CSSObject } from "@mui/material/styles";
import { christmasTone, type ChristmasToneName } from "./christmasTones";

export function filled(tone: ChristmasToneName): CSSObject {
  return { fill: christmasTone(tone) };
}

export function stroked(tone: ChristmasToneName, width?: string): CSSObject {
  return {
    fill: "none",
    stroke: christmasTone(tone),
    ...(width === undefined ? {} : { strokeWidth: width }),
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
}
