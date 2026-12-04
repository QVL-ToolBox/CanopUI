import { useMemo } from "react";
import { useTranslation } from "../../i18n";
import { useReducedMotion } from "../../motion";
import { intlLocale } from "../_shared/intlLocale";
import { toBarChartViews, type CanopBarChartBar, type CanopBarChartBarView } from "./barChartModel";

export interface UseBarChartParams {
  bars: readonly CanopBarChartBar[];
  tickEvery: number;
  highlightMax: boolean;
  animated: boolean;
  formatValue?: (value: number) => string;
}

export interface UseBarChartResult {
  views: CanopBarChartBarView[];
  shouldAnimate: boolean;
}

export function useBarChart({
  bars,
  tickEvery,
  highlightMax,
  animated,
  formatValue,
}: UseBarChartParams): UseBarChartResult {
  const { locale } = useTranslation();
  const reduced = useReducedMotion();

  const views = useMemo(() => {
    const format = formatValue ?? new Intl.NumberFormat(intlLocale(locale)).format;
    return toBarChartViews({ bars, tickEvery, highlightMax, formatValue: format });
  }, [bars, tickEvery, highlightMax, formatValue, locale]);

  return { views, shouldAnimate: animated && !reduced };
}
