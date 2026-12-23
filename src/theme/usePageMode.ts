import { useInsertionEffect } from "react";
import type { CanopThemeMode } from "./createCanopTheme";
import { PAGE_MODE_ATTRIBUTE } from "./pageMode";

interface PageModeClaim {
  mode: CanopThemeMode;
}

const claims: PageModeClaim[] = [];

function applyLatestClaim(): void {
  const latest = claims.at(-1);
  if (latest) document.documentElement.setAttribute(PAGE_MODE_ATTRIBUTE, latest.mode);
  else document.documentElement.removeAttribute(PAGE_MODE_ATTRIBUTE);
}

function claimPageMode(mode: CanopThemeMode): () => void {
  const claim: PageModeClaim = { mode };
  claims.push(claim);
  applyLatestClaim();
  return () => {
    claims.splice(claims.indexOf(claim), 1);
    applyLatestClaim();
  };
}

export function usePageMode(mode: CanopThemeMode, ownsPage: boolean): void {
  useInsertionEffect(() => {
    if (!ownsPage) return;
    return claimPageMode(mode);
  }, [mode, ownsPage]);
}
