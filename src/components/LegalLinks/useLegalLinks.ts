import { LEGAL_PATHS } from "../../auth/navigation";
import { useTranslation } from "../../i18n";
import type { CanopLegalLink, CanopLegalLinksProps } from "./legalLinksTypes";

export function useLegalLinks(props: CanopLegalLinksProps): readonly CanopLegalLink[] {
  const { t } = useTranslation();

  if (props.links !== undefined) {
    return props.links;
  }

  const { authPortalUrl, cguPath = LEGAL_PATHS.cgu, cguLabel, noticeLabel } = props;
  const portalUrl = (path: string) => new URL(path, authPortalUrl).toString();

  return [
    { href: portalUrl(cguPath), label: cguLabel ?? t("canop.legal.cgu") },
    { href: portalUrl(LEGAL_PATHS.notice), label: noticeLabel ?? t("canop.legal.notice") },
    { href: portalUrl(LEGAL_PATHS.privacy), label: t("canop.legal.privacy") },
    { href: portalUrl(LEGAL_PATHS.cookies), label: t("canop.legal.cookies") },
  ];
}
