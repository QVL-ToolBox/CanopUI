import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { tokens } from "../../tokens";
import { VisuallyHidden } from "../VisuallyHidden";
import { frostedValueSx } from "./statCardFrostedSx";
import type { CanopStatCardVariant } from "./useStatCard";

const statValueSx = {
  color: "text.primary",
  fontFamily: tokens.typography.fontFamily,
  ...tokens.typography.app.metric,
  fontVariantNumeric: "tabular-nums",
} as const;

const unitSx = {
  color: "text.secondary",
  fontFamily: tokens.typography.fontFamily,
  ...tokens.typography.app.label,
} as const;

export interface StatCardValueProps {
  shown: string;
  spoken: string;
  isNumeric: boolean;
  unit?: string;
  variant: CanopStatCardVariant;
}

export function StatCardValue({ shown, spoken, isNumeric, unit, variant }: StatCardValueProps) {
  const figure = (
    <Typography component="span" sx={variant === "frosted" ? frostedValueSx : statValueSx}>
      {isNumeric ? (
        <>
          <VisuallyHidden>{spoken}</VisuallyHidden>
          <span aria-hidden>{shown}</span>
        </>
      ) : (
        shown
      )}
    </Typography>
  );

  if (!unit) return figure;

  return (
    <Stack
      direction="row"
      spacing={0.75}
      useFlexGap
      sx={{ alignItems: "baseline", flexWrap: "wrap" }}
    >
      {figure}
      <Typography component="span" sx={unitSx}>
        {unit}
      </Typography>
    </Stack>
  );
}
