export type BarChartGapUnit = "%" | "cqw";

const BAR_CHART_GAP_FLOOR = "0.125rem";

export function barChartGap(unit: BarChartGapUnit): string {
  return `clamp(${BAR_CHART_GAP_FLOOR}, 1.2${unit}, 0.5rem)`;
}
