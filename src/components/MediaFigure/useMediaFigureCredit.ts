import { useTranslation } from "../../i18n";
import { useEnterAnimation, type UseEnterAnimationResult } from "../../motion";
import { safeHttpUrl } from "../_shared/safeHttpUrl";
import type { CanopMediaAttribution } from "./mediaFigureTypes";

export interface UseMediaFigureCreditResult {
  prefix: string;
  sourceHref: string | undefined;
  licenseHref: string | undefined;
  entry: UseEnterAnimationResult;
}

export function useMediaFigureCredit(
  attribution: CanopMediaAttribution,
  animated: boolean,
): UseMediaFigureCreditResult {
  const { t } = useTranslation();
  const entry = useEnterAnimation({
    direction: "up",
    distance: "0.375rem",
    duration: "base",
    disabled: !animated,
  });

  return {
    prefix: t("canop.mediaFigure.credit"),
    sourceHref: safeHttpUrl(attribution.sourceUrl),
    licenseHref: safeHttpUrl(attribution.licenseUrl),
    entry,
  };
}
