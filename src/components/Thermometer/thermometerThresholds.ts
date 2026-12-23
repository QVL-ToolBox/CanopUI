import type { CanopPaletteColorName } from "../_shared/paletteColorVar";

export type CanopThermometerLevel = "low" | "normal" | "high" | "critical";

export type ThermometerAlertLevel = Exclude<CanopThermometerLevel, "normal">;

export interface CanopThermometerThreshold {
  value: number;
  label?: string;
  color?: CanopPaletteColorName;
}

export interface ThermometerThresholds {
  low?: number | CanopThermometerThreshold;
  high: number | CanopThermometerThreshold;
  critical: number | CanopThermometerThreshold;
}

export interface ResolvedThreshold {
  level: ThermometerAlertLevel;
  value: number;
  label?: string;
  color: CanopPaletteColorName;
}

const defaultColor: Record<ThermometerAlertLevel, CanopPaletteColorName> = {
  low: "info",
  high: "warning",
  critical: "error",
};

function resolveThreshold(
  level: ThermometerAlertLevel,
  threshold: number | CanopThermometerThreshold,
): ResolvedThreshold {
  if (typeof threshold === "number") return { level, value: threshold, color: defaultColor[level] };
  return { level, ...threshold, color: threshold.color ?? defaultColor[level] };
}

export function resolveThresholds({
  low,
  high,
  critical,
}: ThermometerThresholds): ResolvedThreshold[] {
  return [
    resolveThreshold("critical", critical),
    resolveThreshold("high", high),
    ...(low === undefined ? [] : [resolveThreshold("low", low)]),
  ];
}

export function reachedThreshold(
  value: number,
  thresholds: readonly ResolvedThreshold[],
): ResolvedThreshold | undefined {
  return thresholds.find((threshold) =>
    threshold.level === "low" ? value <= threshold.value : value >= threshold.value,
  );
}
