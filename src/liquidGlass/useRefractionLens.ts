import { useEffect, useState } from "react";
import { whenIdle } from "../motion/whenIdle";
import type { DisplacementMapGeometry } from "./displacementMap";
import {
  cachedRefractionLens,
  createRefractionLens,
  type CanopRefractionTile,
} from "./refractionLens";

const PAINT_BUDGET = { timeout: 500, fallbackDelay: 1 };

export function useRefractionLens(
  geometry: DisplacementMapGeometry | null,
): CanopRefractionTile[] | null {
  const [painted, setPainted] = useState<CanopRefractionTile[] | null>(null);
  const ready = geometry ? cachedRefractionLens(geometry) : null;
  const missing = geometry !== null && ready === null;

  useEffect(() => {
    if (!geometry || !missing) return;
    return whenIdle(() => {
      const tiles = createRefractionLens(geometry);
      if (tiles !== null) setPainted(tiles);
    }, PAINT_BUDGET);
  }, [geometry, missing]);

  if (!geometry) return null;
  return ready ?? painted;
}
