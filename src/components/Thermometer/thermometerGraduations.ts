import { paletteColorVar } from "../_shared/paletteColorVar";
import { spreadLabels } from "./spreadLabels";
import { columnTop, heightPercent, ratioOf } from "./thermometerGeometry";
import type { ResolvedThreshold, ThermometerAlertLevel } from "./thermometerThresholds";

export interface CanopThermometerGraduation {
  key: "min" | ThermometerAlertLevel;
  label: string;
  topPercent: number;
  labelTopPercent: number;
  displaced: boolean;
  color: string;
}

export interface ThermometerGraduationsParams {
  thresholds: readonly ResolvedThreshold[];
  min: number;
  max: number;
  linePercent: number;
  formatMark: (value: number) => string;
}

interface Mark {
  key: CanopThermometerGraduation["key"];
  value: number;
  label?: string;
  color: string;
}

const NEUTRAL_MARK = "var(--canop-palette-text-disabled)";
const VISIBLE_SHIFT_PERCENT = 0.1;

export function thermometerGraduations({
  thresholds,
  min,
  max,
  linePercent,
  formatMark,
}: ThermometerGraduationsParams): CanopThermometerGraduation[] {
  const marks: Mark[] = [
    ...thresholds.map(({ level, value, label, color }) => ({
      key: level,
      value,
      label,
      color: paletteColorVar[color],
    })),
    { key: "min" as const, value: min, color: NEUTRAL_MARK },
  ].sort((a, b) => b.value - a.value);
  const tops = marks.map((mark) => heightPercent(columnTop(ratioOf(mark.value, min, max))));
  const labelTops = spreadLabels(tops, linePercent);

  return marks.map(({ key, value, label, color }, index) => {
    const topPercent = tops[index] ?? 0;
    const labelTopPercent = labelTops[index] ?? topPercent;
    return {
      key,
      label: label ?? formatMark(value),
      topPercent,
      labelTopPercent,
      displaced: Math.abs(labelTopPercent - topPercent) > VISIBLE_SHIFT_PERCENT,
      color,
    };
  });
}
