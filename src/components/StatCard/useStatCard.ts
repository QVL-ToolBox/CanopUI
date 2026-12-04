import { useTheme, type PaletteMode } from "@mui/material/styles";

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

const frostedInks: Record<PaletteMode, Record<Verdict, string>> = {
  light: {
    favorable: "var(--canop-palette-success-dark)",
    unfavorable: "var(--canop-palette-error-dark)",
    neutral: SECONDARY_INK,
  },
  dark: statInks,
};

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
  const mode = useTheme().palette.mode;
  const hasVariation = variation !== undefined;
  const trend = hasVariation ? resolveTrend(variation) : "flat";
  const inks = variant === "frosted" ? frostedInks[mode] : statInks;

  return {
    hasVariation,
    trend,
    variationColor: inks[verdictOf(trend, positiveIsGood)],
    variationText: hasVariation ? formatVariation(variation) : "",
  };
}
