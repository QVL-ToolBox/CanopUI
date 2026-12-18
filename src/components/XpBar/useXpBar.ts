import { useTranslation } from "../../i18n";
import { useCountUp, useReducedMotion } from "../../motion";
import { clamp } from "../_shared/clamp";
import { useXpGain, type XpGain } from "./useXpGain";

export type CanopXpBarVariant = "xp" | "session";

export interface UseXpBarParams {
  value: number;
  max: number;
  variant: CanopXpBarVariant;
  label?: string;
  showValue: boolean;
  animated: boolean;
  ariaLabel?: string;
}

export interface UseXpBarResult {
  current: number;
  safeMax: number;
  ratio: number;
  play: boolean;
  accessibleName: string;
  valueText: string;
  displayText?: string;
  gain: XpGain | null;
  gainText?: string;
  announcement: string;
}

const LABEL_KEY: Record<CanopXpBarVariant, string> = {
  xp: "canop.xpBar.xpLabel",
  session: "canop.xpBar.sessionLabel",
};

const VALUE_KEY: Record<CanopXpBarVariant, string> = {
  xp: "canop.xpBar.xpValue",
  session: "canop.xpBar.sessionValue",
};

const DISPLAY_KEY: Record<CanopXpBarVariant, string> = {
  xp: "canop.xpBar.xpDisplay",
  session: "canop.xpBar.sessionDisplay",
};

export function useXpBar({
  value,
  max,
  variant,
  label,
  showValue,
  animated,
  ariaLabel,
}: UseXpBarParams): UseXpBarResult {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const play = animated && !reduced;
  const safeMax = Math.max(0, max);
  const current = clamp(value, 0, safeMax);
  const ratio = safeMax === 0 ? 0 : current / safeMax;
  const counted = useCountUp(current, { disabled: !play || variant === "session" });
  const gain = useXpGain(current, variant === "xp");
  const gainAmount = gain ? Math.round(gain.amount) : 0;

  return {
    current,
    safeMax,
    ratio,
    play,
    accessibleName: ariaLabel ?? label ?? t(LABEL_KEY[variant]),
    valueText: t(VALUE_KEY[variant], { value: Math.round(current), max: safeMax }),
    displayText: showValue
      ? t(DISPLAY_KEY[variant], { value: Math.round(counted), max: safeMax })
      : undefined,
    gain,
    gainText: gain ? t("canop.xpBar.gain", { amount: gainAmount }) : undefined,
    announcement: gain ? t("canop.xpBar.gainAnnounce", { amount: gainAmount }) : "",
  };
}
