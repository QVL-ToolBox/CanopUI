import { barChartGap } from "./barChartGap";

export interface CanopBarChartBar {
  id?: string;
  label: string;
  value: number;
  ariaLabel?: string;
}

export interface CanopBarChartValueLane {
  edge: "left" | "right";
  offset: string;
  span: string;
}

export interface CanopBarChartBarView {
  key: string;
  label: string;
  value: number;
  valueText: string;
  spokenText: string;
  isPeak: boolean;
  showsTick: boolean;
  fillHeight: string;
  valueOffset: string;
  valueLane: CanopBarChartValueLane;
}

interface BarChartViewsParams {
  bars: readonly CanopBarChartBar[];
  tickEvery: number;
  highlightMax: boolean;
  formatValue: (value: number) => string;
}

const PLOT_HEADROOM_PERCENT = 86;
const MIN_FILL = "0.3rem";
const EMPTY_FILL = "0.125rem";
const VALUE_GAP = "0.25rem";
const PLOT_WIDTH = "100cqw";
const PLOT_GAP = barChartGap("cqw");
const PLOT_FLOOR_PER_BAR = "0.25rem";

function columnPitch(count: number): string {
  return `((${PLOT_WIDTH} + ${PLOT_GAP}) / ${count})`;
}

function barChartValueLane(index: number, count: number): CanopBarChartValueLane {
  const mirrored = count - 1 - index;
  const anchoredLeft = index <= mirrored;
  const columnsToEdge = anchoredLeft ? index : mirrored;
  const pitch = columnPitch(count);
  return {
    edge: anchoredLeft ? "left" : "right",
    offset: `calc(-1 * ${columnsToEdge} * ${pitch})`,
    span: `calc(${2 * columnsToEdge + 1} * ${pitch} - ${PLOT_GAP})`,
  };
}

function barChartPeakIndex(values: readonly number[]): number | null {
  return values.reduce<number | null>(
    (best, value, index) => (value > 0 && (best === null || value > values[best]) ? index : best),
    null,
  );
}

function fillHeight(value: number, max: number): string {
  if (value <= 0 || max <= 0) return EMPTY_FILL;
  const percent = Number(((value / max) * PLOT_HEADROOM_PERCENT).toFixed(2));
  return `max(${MIN_FILL}, ${percent}%)`;
}

function tickStep(tickEvery: number): number {
  return Number.isFinite(tickEvery) ? Math.max(1, Math.round(tickEvery)) : 1;
}

export function barChartPlotFloor(count: number): string {
  return `calc(${count} * ${PLOT_FLOOR_PER_BAR})`;
}

export function toBarChartViews({
  bars,
  tickEvery,
  highlightMax,
  formatValue,
}: BarChartViewsParams): CanopBarChartBarView[] {
  const values = bars.map((bar) => bar.value);
  const max = Math.max(0, ...values);
  const peak = highlightMax ? barChartPeakIndex(values) : null;
  const step = tickStep(tickEvery);

  return bars.map((bar, index) => {
    const height = fillHeight(bar.value, max);
    const valueText = formatValue(bar.value);
    return {
      key: bar.id ?? `${bar.label}-${index}`,
      label: bar.label,
      value: bar.value,
      valueText,
      spokenText: bar.ariaLabel ?? `${bar.label} : ${valueText}`,
      isPeak: index === peak,
      showsTick: index % step === 0,
      fillHeight: height,
      valueOffset: `calc(${height} + ${VALUE_GAP})`,
      valueLane: barChartValueLane(index, bars.length),
    };
  });
}
