import { useMemo } from "react";
import type { MenuSource } from "./menuSource";

export interface UseMenuSourceOptions {
  anchorEl?: HTMLElement | null;
  position?: { top: number; left: number };
}

export function useMenuSource({ anchorEl, position }: UseMenuSourceOptions): MenuSource {
  const top = position?.top;
  const left = position?.left;

  return useMemo(
    () => ({
      anchorEl: anchorEl ?? null,
      point: top === undefined || left === undefined ? null : { top, left },
    }),
    [anchorEl, top, left],
  );
}
