import { useModeColor, type ModeColor } from "../../theme/useModeColor";

export type CanopStatCardVariant = "stat" | "frosted";

export type CanopStatCardTrend = "up" | "down" | "flat";

type Verdict = "favorable" | "unfavorable" | "neutral";

interface UseStatCardParams {
  variation?: number;
  positiveIsGood: boolean;
  variant?: CanopStatCardVariant;
  formatVariation?: (variation: number) => string;
}

interface UseStatCardResult {
  hasVariation: boolean;
  trend: CanopStatCardTrend;
  variationColor: string;
  variationText: string;
}

const SECONDARY_INK = "var(--canop-palette-text-secondary)";

const statInks: Record<Verdict, string> = {
  favorable: "var(--canop-palette-success-main)",
  unfavorable: "var(--canop-palette-error-main)",
  neutral: SECONDARY_INK,
};

const frostedLightInks: Record<Verdict, string> = {
  favorable: "var(--canop-palette-success-dark)",
  unfavorable: "var(--canop-palette-error-dark)",
  neutral: SECONDARY_INK,
};

function frostedInk(verdict: Verdict, modeColor: ModeColor): string {
  if (verdict === "neutral") return SECONDARY_INK;
  return modeColor(frostedLightInks[verdict], statInks[verdict]);
}

function resolveTrend(variation: number): CanopStatCardTrend {
  if (variation > 0) return "up";
  if (variation < 0) return "down";
  return "flat";
}

function verdictOf(trend: CanopStatCardTrend, positiveIsGood: boolean): Verdict {
  if (trend === "flat") return "neutral";
  const favorable = trend === "up" ? positiveIsGood : !positiveIsGood;
  return favorable ? "favorable" : "unfavorable";
}

function defaultVariationText(variation: number): string {
  return `${variation > 0 ? "+" : ""}${variation}%`;
}

export function useStatCard({
  variation,
  positiveIsGood,
  variant = "stat",
  formatVariation = defaultVariationText,
}: UseStatCardParams): UseStatCardResult {
  const modeColor = useModeColor();
  const hasVariation = variation !== undefined;
  const trend = hasVariation ? resolveTrend(variation) : "flat";
  const verdict = verdictOf(trend, positiveIsGood);

  return {
    hasVariation,
    trend,
    variationColor: variant === "frosted" ? frostedInk(verdict, modeColor) : statInks[verdict],
    variationText: hasVariation ? formatVariation(variation) : "",
  };
}
