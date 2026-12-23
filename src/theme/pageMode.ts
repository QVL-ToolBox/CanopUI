import type { CSSObject, Theme } from "@mui/material/styles";
import type { CanopThemeMode } from "./createCanopTheme";

export const PAGE_MODE_ATTRIBUTE = "data-canop-mode";

export const DARK_PAGE = `[${PAGE_MODE_ATTRIBUTE}="dark"]`;

export const INSIDE_DARK_PAGE = `*:where(${DARK_PAGE})`;

const DARK_ONLY_VAR = "--canop-dark-only";
const DARK_SHARE_VAR = "--canop-dark-share";
const DARK_ONLY = `var(${DARK_ONLY_VAR})`;
const DARK_SHARE = `var(${DARK_SHARE_VAR})`;
const VALID_BUT_EMPTY = "var(--canop-empty,)";
const INVALIDATES_THE_DECLARATION = "initial";

export function pageModeVariables(mode: CanopThemeMode): Record<string, string> {
  return mode === "dark"
    ? { [DARK_ONLY_VAR]: VALID_BUT_EMPTY, [DARK_SHARE_VAR]: "100%" }
    : { [DARK_ONLY_VAR]: INVALIDATES_THE_DECLARATION, [DARK_SHARE_VAR]: "0%" };
}

export function colorFollowingPage(light: string, dark: string): string {
  return `color-mix(in srgb, ${dark} ${DARK_SHARE}, ${light})`;
}

export function followsPageMode(theme: Theme): boolean {
  return "colorSchemeSelector" in theme && theme.colorSchemeSelector === PAGE_MODE_ATTRIBUTE;
}

function isNestedRule(key: string, value: unknown): boolean {
  return typeof value === "object" && value !== null && !key.startsWith("@keyframes");
}

export function onlyOnDarkPage(style: CSSObject): CSSObject {
  const own: CSSObject = {};
  const nested: CSSObject = {};
  for (const [key, value] of Object.entries(style)) {
    if (isNestedRule(key, value)) nested[key] = value;
    else own[key] = typeof value === "string" ? `${DARK_ONLY} ${value}` : value;
  }
  return { ...own, [`${INSIDE_DARK_PAGE} &`]: nested };
}
