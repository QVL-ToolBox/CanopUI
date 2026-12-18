import type { CanopIconName } from "../Icon";

export interface CanopPageHeaderInfo {
  id?: string;
  label: string;
  icon?: CanopIconName;
  ariaLabel?: string;
}

export function pageHeaderInfoKey(info: CanopPageHeaderInfo): string {
  return info.id ?? info.label;
}

export function hasPageHeaderInfo(info?: CanopPageHeaderInfo[]): info is CanopPageHeaderInfo[] {
  return Array.isArray(info) && info.length > 0;
}
