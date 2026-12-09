import type { CanopSeason } from "./createCanopTheme";

const HALLOWEEN_FIRST_MONTH_DAY = 1015;
const HALLOWEEN_LAST_MONTH_DAY = 1101;
const CHRISTMAS_FIRST_MONTH_DAY = 1215;
const CHRISTMAS_LAST_MONTH_DAY = 115;

function localMonthDay(date: Date): number {
  return (date.getMonth() + 1) * 100 + date.getDate();
}

export function canopSeasonAt(date: Date): CanopSeason | null {
  const monthDay = localMonthDay(date);
  if (monthDay >= HALLOWEEN_FIRST_MONTH_DAY && monthDay <= HALLOWEEN_LAST_MONTH_DAY) {
    return "halloween";
  }
  if (monthDay >= CHRISTMAS_FIRST_MONTH_DAY || monthDay <= CHRISTMAS_LAST_MONTH_DAY) {
    return "christmas";
  }
  return null;
}
