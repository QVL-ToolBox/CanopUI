import { useMemo } from "react";
import { useTranslation } from "../../i18n";
import { useCountUp } from "../../motion";
import { intlLocale } from "../_shared/intlLocale";

interface UseStatValueParams {
  value: string | number;
  formatValue?: (value: number) => string;
  animated: boolean;
}

interface UseStatValueResult {
  isNumeric: boolean;
  shown: string;
  spoken: string;
}

const MAX_FRACTION_DIGITS = 3;

function fractionDigitsOf(value: number): number {
  if (Number.isInteger(value)) return 0;
  const decimals = value.toString().split(".")[1]?.length ?? MAX_FRACTION_DIGITS;
  return Math.min(decimals, MAX_FRACTION_DIGITS);
}

export function useStatValue({
  value,
  formatValue,
  animated,
}: UseStatValueParams): UseStatValueResult {
  const { locale } = useTranslation();
  const target = typeof value === "number" ? value : 0;
  const counted = useCountUp(target, { disabled: !animated || typeof value !== "number" });

  const format = useMemo(() => {
    if (formatValue) return formatValue;
    const digits = fractionDigitsOf(target);
    return new Intl.NumberFormat(intlLocale(locale), {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format;
  }, [formatValue, locale, target]);

  if (typeof value === "string") return { isNumeric: false, shown: value, spoken: value };
  return { isNumeric: true, shown: format(counted), spoken: format(value) };
}
