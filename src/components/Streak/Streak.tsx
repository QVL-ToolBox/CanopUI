import Box from "@mui/material/Box";
import { squircleSurface } from "../../squircle";
import { useTranslation } from "../../i18n";
import { Icon, type CanopIconName } from "../Icon";
import { Text } from "../Text";
import { useStreakFlame } from "./useStreakFlame";

export interface CanopStreakProps {
  value: number;
  multiplier?: number;
  icon?: CanopIconName;
  ariaLabel?: string;
}

export function Streak({ value, multiplier = 1, icon = "fire", ariaLabel }: CanopStreakProps) {
  const { t } = useTranslation();
  const { rises, flameSx } = useStreakFlame(value);
  const chaude = multiplier > 1;

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.375rem",
        paddingInline: "0.625rem",
        paddingBlock: "0.25rem",
        ...squircleSurface({
          radius: "0.75rem",
          background: chaude
            ? "color-mix(in srgb, var(--canop-palette-warning-main) 16%, var(--canop-palette-background-paper))"
            : "var(--canop-palette-surface-sunken, var(--canop-palette-background-paper))",
        }),
      }}
      aria-label={ariaLabel ?? t("canop.streak.label", { value })}
      role="status"
    >
      <Box key={rises} component="span" sx={flameSx}>
        <Icon
          name={icon}
          variant={chaude ? "solid" : "outline"}
          size="sm"
          color={chaude ? "warning" : "neutral"}
        />
      </Box>
      <Text variant="label" tabularNums tone={chaude ? "default" : "muted"}>
        {value}
      </Text>
      {chaude && (
        <Text variant="label" tabularNums tone="warning" weight="bold">
          ×{multiplier}
        </Text>
      )}
    </Box>
  );
}
