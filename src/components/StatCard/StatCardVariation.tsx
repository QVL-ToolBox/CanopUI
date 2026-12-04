import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { tokens } from "../../tokens";
import { Icon, type CanopIconName } from "../Icon";
import { frostedVariationChipSx } from "./statCardFrostedSx";
import { StatCardVariationLabel } from "./StatCardVariationLabel";
import type { CanopStatCardTrend, CanopStatCardVariant } from "./useStatCard";

const trendIcon: Record<CanopStatCardTrend, CanopIconName> = {
  up: "arrowUp",
  down: "arrowDown",
  flat: "arrowRight",
};

const frostedRowSx = { alignItems: "center", flexWrap: "wrap" } as const;

export interface StatCardVariationProps {
  variant: CanopStatCardVariant;
  trend: CanopStatCardTrend;
  color: string;
  text: string;
  label?: string;
}

export function StatCardVariation({ variant, trend, color, text, label }: StatCardVariationProps) {
  if (variant === "frosted") {
    return (
      <Stack direction="row" spacing={1} useFlexGap sx={frostedRowSx}>
        <Box component="span" sx={frostedVariationChipSx(color)}>
          <Icon name={trendIcon[trend]} size="xs" color="inherit" />
          {text}
        </Box>
        {label ? <StatCardVariationLabel label={label} /> : null}
      </Stack>
    );
  }

  return (
    <Stack
      direction="row"
      spacing={0.75}
      sx={{
        alignItems: "baseline",
      }}
    >
      <Typography
        component="span"
        sx={{
          color,
          fontFamily: tokens.typography.fontFamily,
          ...tokens.typography.app.label,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {text}
      </Typography>
      {label ? <StatCardVariationLabel label={label} /> : null}
    </Stack>
  );
}
