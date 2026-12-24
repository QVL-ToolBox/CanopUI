import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import type { ReactNode } from "react";
import { tokens } from "../../tokens";
import { pageGutters } from "./pageGutters";

export interface PageFooterProps {
  compact: boolean;
  children: ReactNode;
}

const baseSx = {
  flexShrink: 0,
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: tokens.spacing.md,
  color: "text.secondary",
  "& a": { color: "text.primary" },
} as const;

const wideSx: SxProps<Theme> = {
  ...baseSx,
  paddingX: pageGutters,
  paddingY: tokens.spacing.md,
};

export function PageFooter({ compact, children }: PageFooterProps) {
  return (
    <Box component="footer" sx={compact ? baseSx : wideSx}>
      {children}
    </Box>
  );
}
