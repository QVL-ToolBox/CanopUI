const PEAK_CROSSINGS_PER_SECOND = 12;
const TRAVEL_STRETCH = 0.28;
const TRAVEL_FLATTEN = 0.16;

export interface SquashScale {
  scaleX: number;
  scaleY: number;
}

export function travelSquash(crossingsPerSecond: number): SquashScale {
  const intensity = Math.min(Math.abs(crossingsPerSecond) / PEAK_CROSSINGS_PER_SECOND, 1);
  return {
    scaleX: 1 + intensity * TRAVEL_STRETCH,
    scaleY: 1 - intensity * TRAVEL_FLATTEN,
  };
}
