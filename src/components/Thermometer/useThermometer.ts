import { useId } from "react";
import { useTranslation } from "../../i18n";
import { useReducedMotion } from "../../motion";
import { paletteColorVar, type CanopPaletteColorName } from "../_shared/paletteColorVar";
import { intlLocale } from "../_shared/intlLocale";
import { columnOffset, ratioOf } from "./thermometerGeometry";
import { thermometerGraduations, type CanopThermometerGraduation } from "./thermometerGraduations";
import {
  reachedThreshold,
  resolveThresholds,
  type CanopThermometerLevel,
  type ThermometerThresholds,
} from "./thermometerThresholds";

export type CanopThermometerScaleFormat = "number" | "value" | ((value: number) => string);

export interface UseThermometerParams extends ThermometerThresholds {
  value: number | null;
  min: number;
  max: number;
  unit: string;
  label?: string;
  ariaLabel?: string;
  formatValue?: (value: number) => string;
  formatScale: CanopThermometerScaleFormat;
  gaugeHeight: string;
  scaleFontSize: string;
  animated: boolean;
}

export interface UseThermometerResult {
  clipId: string;
  color: string;
  valueTone: CanopPaletteColorName;
  fillOffset: number;
  graduations: CanopThermometerGraduation[];
  valueText: string;
  accessibleName: string;
  ariaValueText: string;
  ariaValueNow: number | undefined;
  shouldAnimate: boolean;
  pulses: boolean;
}

const UNSAFE_ID_CHARACTERS = /[^a-zA-Z0-9_-]/g;
const EMPTY_VALUE = "—";
const UNKNOWN_COLOR = "var(--canop-palette-text-disabled)";
const NORMAL_TONE: CanopPaletteColorName = "success";

function clampToScale(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function useThermometer({
  value,
  min,
  max,
  low,
  high,
  critical,
  unit,
  label,
  ariaLabel,
  formatValue,
  formatScale,
  gaugeHeight,
  scaleFontSize,
  animated,
}: UseThermometerParams): UseThermometerResult {
  const { t, locale } = useTranslation();
  const reduced = useReducedMotion();
  const clipId = `canop-thermometer-${useId().replace(UNSAFE_ID_CHARACTERS, "")}`;
  const thresholds = resolveThresholds({ low, high, critical });
  const reached = value === null ? undefined : reachedThreshold(value, thresholds);
  const level: CanopThermometerLevel = reached?.level ?? "normal";
  const valueTone = reached?.color ?? NORMAL_TONE;
  const ratio = value === null ? 0 : ratioOf(value, min, max);
  const number = new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 1 });
  const formatMeasure = (measure: number) =>
    formatValue?.(measure) ?? `${number.format(measure)} ${unit}`;
  const formatMark = (mark: number) => {
    if (formatScale === "number") return number.format(mark);
    return formatScale === "value" ? formatMeasure(mark) : formatScale(mark);
  };
  const valueText = value === null ? EMPTY_VALUE : formatMeasure(value);
  const shouldAnimate = animated && !reduced;

  return {
    clipId,
    color: value === null ? UNKNOWN_COLOR : paletteColorVar[valueTone],
    valueTone,
    fillOffset: columnOffset(ratio),
    graduations: thermometerGraduations({
      thresholds,
      min,
      max,
      linePercent: (parseFloat(scaleFontSize) / parseFloat(gaugeHeight)) * 100,
      formatMark,
    }),
    valueText,
    accessibleName: ariaLabel ?? label ?? t("canop.thermometer.label"),
    ariaValueText:
      value === null
        ? t("canop.thermometer.unknown")
        : `${valueText}, ${reached?.label ?? t(`canop.thermometer.${level}`)}`,
    ariaValueNow: value === null ? undefined : clampToScale(value, min, max),
    shouldAnimate,
    pulses: shouldAnimate && level === "critical",
  };
}
