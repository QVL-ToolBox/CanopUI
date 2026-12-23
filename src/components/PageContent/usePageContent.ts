import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useRef, type RefObject } from "react";
import { useEnterAnimation, type UseEnterAnimationResult } from "../../motion";
import { historyEntryKey } from "../../motion/historyEntryKey";
import { useScrollRestoration } from "../../motion/useScrollRestoration";

export type CanopPageContentMaxWidth = "sm" | "md" | "lg" | "full";

const contentMaxWidthValues: Record<CanopPageContentMaxWidth, string | undefined> = {
  sm: "48rem",
  md: "64rem",
  lg: "80rem",
  full: undefined,
};

interface UsePageContentParams {
  title: string | undefined;
  maxWidth: CanopPageContentMaxWidth;
  scrollKey: string | undefined;
}

interface UsePageContentResult {
  scrollerRef: RefObject<HTMLDivElement | null>;
  isCompact: boolean;
  contentMaxWidth: string | undefined;
  enter: UseEnterAnimationResult;
}

export function usePageContent({
  title,
  maxWidth,
  scrollKey,
}: UsePageContentParams): UsePageContentResult {
  const theme = useTheme();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const entryKey = historyEntryKey();
  const automaticKey = entryKey === undefined ? undefined : `${entryKey}:${title ?? ""}`;
  useScrollRestoration(scrollerRef, scrollKey ?? automaticKey, {
    startsAtTop: scrollKey !== undefined,
  });
  const isCompact = useMediaQuery(theme.breakpoints.down("md"));
  const enter = useEnterAnimation({ direction: "up", distance: "0.5rem", duration: "base" });
  return { scrollerRef, isCompact, contentMaxWidth: contentMaxWidthValues[maxWidth], enter };
}
