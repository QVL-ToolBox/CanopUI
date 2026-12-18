import { useMemo } from "react";
import { useTranslation } from "../../i18n";
import { intlLocale } from "../_shared/intlLocale";

export interface UseLeaderboardFormatResult {
  rankLabel: (rank: number) => string;
  xpLabel: (xp: number) => string;
  youLabel: string;
}

const TRANSLATED_ORDINALS = new Set<Intl.LDMLPluralRule>(["one", "two", "few", "other"]);

function rankKey(ordinal: Intl.PluralRules, rank: number): string {
  const rule = ordinal.select(rank);
  return `canop.leaderboard.rank.${TRANSLATED_ORDINALS.has(rule) ? rule : "other"}`;
}

const ordinalRules = new Map<string, Intl.PluralRules>();
const numberFormats = new Map<string, Intl.NumberFormat>();

function ordinalRuleFor(tag: string): Intl.PluralRules {
  let rule = ordinalRules.get(tag);
  if (!rule) {
    rule = new Intl.PluralRules(tag, { type: "ordinal" });
    ordinalRules.set(tag, rule);
  }
  return rule;
}

function numberFormatFor(tag: string): Intl.NumberFormat {
  let format = numberFormats.get(tag);
  if (!format) {
    format = new Intl.NumberFormat(tag);
    numberFormats.set(tag, format);
  }
  return format;
}

export function useLeaderboardFormat(): UseLeaderboardFormatResult {
  const { t, locale } = useTranslation();

  return useMemo<UseLeaderboardFormatResult>(() => {
    const tag = intlLocale(locale);
    const ordinal = ordinalRuleFor(tag);
    const number = numberFormatFor(tag);
    return {
      rankLabel: (rank) => t(rankKey(ordinal, rank), { rank: number.format(rank) }),
      xpLabel: (xp) => t("canop.leaderboard.xp", { xp: number.format(xp) }),
      youLabel: t("canop.leaderboard.you"),
    };
  }, [t, locale]);
}
