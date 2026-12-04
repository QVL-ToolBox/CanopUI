import Stack from "@mui/material/Stack";
import type { ReactNode } from "react";
import { statCardFillSx } from "./statCardFillSx";

export interface StatCardTailProps {
  fill: boolean;
  variation: ReactNode;
  footer?: ReactNode;
}

export function StatCardTail({ fill, variation, footer }: StatCardTailProps) {
  if (!variation && !footer) return null;
  if (!footer && !fill) return variation;

  return (
    <Stack spacing={1.5} sx={fill ? { ...statCardFillSx, justifyContent: "flex-end" } : undefined}>
      {variation}
      {footer}
    </Stack>
  );
}
