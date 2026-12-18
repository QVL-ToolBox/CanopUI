import type { CanopTitleLevel } from "../_shared/titleLevel";

export interface PageHeaderText {
  text: string;
  level: CanopTitleLevel;
}

export interface PageHeaderBrandContent {
  brand?: PageHeaderText;
  hiddenTitle?: PageHeaderText;
}

export interface ResolvePageHeaderBrandParams {
  navbarTitle?: string;
  navbarTitleLevel?: CanopTitleLevel;
  title?: string;
  titleLevel?: CanopTitleLevel;
}

export function resolvePageHeaderBrand({
  navbarTitle,
  navbarTitleLevel = 1,
  title,
  titleLevel = 1,
}: ResolvePageHeaderBrandParams): PageHeaderBrandContent {
  const pageTitle = title ? { text: title, level: titleLevel } : undefined;
  if (navbarTitle) {
    return {
      brand: { text: navbarTitle, level: navbarTitleLevel },
      hiddenTitle: navbarTitle === title ? undefined : pageTitle,
    };
  }
  return { brand: pageTitle };
}
