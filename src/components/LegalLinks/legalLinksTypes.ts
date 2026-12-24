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
  /** Page où mène le bouton « i » sur mobile. Par défaut, la page de choix du portail, ou le lien s'il est seul et sans `renderLink`. */
  infoHref?: string;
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
