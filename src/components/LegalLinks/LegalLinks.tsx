import { Fragment, useContext } from "react";
import { useTranslation } from "../../i18n";
import { Link } from "../Link";
import { Stack } from "../Stack";
import { LegalInfoButton } from "./LegalInfoButton";
import { LegalLinksDisplayContext } from "./legalLinksDisplay";
import type { CanopLegalLinksProps } from "./legalLinksTypes";
import { legalInfoHref, useLegalLinks } from "./useLegalLinks";

export const LEGAL_NOTICE_ANCHOR = "mentions-legales";

export function LegalLinks(props: CanopLegalLinksProps) {
  const { direction = "row", ariaLabel, renderLink } = props;
  const { t } = useTranslation();
  const links = useLegalLinks(props);
  const display = useContext(LegalLinksDisplayContext);
  const infoHref = legalInfoHref(props);

  if (display !== "links" && infoHref !== undefined) {
    return <LegalInfoButton href={infoHref} raised={display === "pageButton"} />;
  }

  return (
    <Stack
      as="nav"
      direction={direction}
      gap="md"
      wrap={direction === "row"}
      alignItems="center"
      justifyContent="center"
      ariaLabel={ariaLabel ?? t("canop.legal.footerLabel")}
    >
      {links.map(({ href, label }) => (
        <Fragment key={href}>
          {renderLink?.(href, label) ?? (
            <Link href={href} size="small" color="secondary">
              {label}
            </Link>
          )}
        </Fragment>
      ))}
    </Stack>
  );
}
