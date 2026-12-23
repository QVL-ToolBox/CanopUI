import type { ReactNode } from "react";
import type { CanopStackDirection } from "../Stack";

export interface CanopLegalLink {
  href: string;
  label: string;
}

interface LegalLinksCommonProps {
  direction?: CanopStackDirection;
  ariaLabel?: string;
  renderLink?: (href: string, label: string) => ReactNode;
}

interface LegalLinksFromPortal extends LegalLinksCommonProps {
  authPortalUrl: string;
  cguPath?: string;
  cguLabel?: string;
  noticeLabel?: string;
  links?: never;
}

interface LegalLinksFromList extends LegalLinksCommonProps {
  links: readonly CanopLegalLink[];
  authPortalUrl?: never;
}

/** Soit `authPortalUrl` et ses quatre liens, soit `links` et seulement les liens donnés. */
export type CanopLegalLinksProps = LegalLinksFromPortal | LegalLinksFromList;
