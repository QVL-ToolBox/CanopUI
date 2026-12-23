import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { smoothScrollSx } from "../../motion/smoothScrollSx";
import { pageScrollbarSx } from "../../scrollbar/pageScrollbarSx";
import { Heading } from "../Heading";
import { SkeletonScope } from "../Skeleton/SkeletonScope";
import { Stack } from "../Stack";
import { tokens } from "../../tokens";
import { keepAbovePageBottom } from "../_shared/pageBottomInset";
import { pageGutters } from "../_shared/pageGutters";
import { usePageContent, type CanopPageContentMaxWidth } from "./usePageContent";

export type { CanopPageContentMaxWidth } from "./usePageContent";

export interface CanopPageContentProps {
  title?: string;
  footer?: ReactNode;
  align?: "left" | "center";
  fillHeight?: boolean;
  hugContent?: boolean;
  maxWidth?: CanopPageContentMaxWidth;
  skeleton?: boolean;
  /**
   * Identifie la page pour retrouver sa position de défilement en y revenant. Une clé par entrée
   * d'historique ne la rétablit qu'au retour arrière ; une clé par chemin, à chaque visite. Sans
   * elle, le retour arrière de React Router est reconnu et rétablit la position tout seul.
   */
  scrollKey?: string;
  children: ReactNode;
}

export function PageContent({
  title,
  footer,
  align = "left",
  fillHeight = false,
  hugContent = false,
  maxWidth = "lg",
  skeleton = true,
  scrollKey,
  children,
}: CanopPageContentProps) {
  const { scrollerRef, isCompact, contentMaxWidth, enter } = usePageContent({
    title,
    maxWidth,
    scrollKey,
  });

  const columnStyle: CSSProperties = {
    width: "100%",
    maxWidth: contentMaxWidth,
    marginInline: "auto",
    paddingBottom: keepAbovePageBottom(),
    textAlign: align === "center" ? "center" : "left",
    ...(fillHeight && !hugContent
      ? { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }
      : {}),
  };

  return (
    <Box
      ref={scrollerRef}
      sx={[
        {
          ...(fillHeight && !hugContent ? { display: "flex", flexDirection: "column" } : {}),
          flex: hugContent ? undefined : 1,
          minHeight: 0,
          paddingX: pageGutters,
          paddingTop: { xs: tokens.spacing.md, md: tokens.spacing.xl },

          paddingBottom: hugContent
            ? 0
            : {
                xs: tokens.spacing.xl,
                md: fillHeight ? tokens.spacing["3xl"] : tokens.spacing.xl,
              },
        },
        hugContent
          ? {}
          : fillHeight
            ? { overflow: "hidden" }
            : { overflowY: "auto", ...smoothScrollSx, ...pageScrollbarSx() },
      ]}
    >
      <motion.div
        initial={enter.initial}
        animate={enter.animate}
        transition={enter.transition}
        style={columnStyle}
      >
        {title ? (
          <Heading level={2} size={isCompact ? 5 : 4}>
            {title}
          </Heading>
        ) : null}
        <Stack gap="md" fill={fillHeight}>
          <SkeletonScope surface="page" enabled={skeleton}>
            {children}
          </SkeletonScope>
        </Stack>
        {footer}
      </motion.div>
    </Box>
  );
}
