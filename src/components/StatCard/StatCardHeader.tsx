import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { tokens } from "../../tokens";
import { squircleClip } from "../../squircle";
import { overlineSx } from "../_shared/overlineSx";
import { Icon, type CanopIconColor, type CanopIconName } from "../Icon";
import { useStatCardBadge } from "./useStatCardBadge";
import type { CanopStatCardVariant } from "./useStatCard";

export interface StatCardHeaderProps {
  label: string;
  icon?: CanopIconName;
  iconColor?: CanopIconColor;
  variant: CanopStatCardVariant;
}

export function StatCardHeader({ label, icon, iconColor, variant }: StatCardHeaderProps) {
  const { badgeSx, glyphColor } = useStatCardBadge(iconColor, variant);

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        alignItems: "flex-start",
        justifyContent: "space-between",
      }}
    >
      <Typography
        component="span"
        sx={{
          color: "text.secondary",
          fontFamily: tokens.typography.fontFamily,
          ...overlineSx,
        }}
      >
        {label}
      </Typography>
      {icon ? (
        <Stack
          sx={{
            alignItems: "center",
            justifyContent: "center",
            width: "2.5rem",
            height: "2.5rem",
            flexShrink: 0,
            ...squircleClip("var(--canop-radius-md)"),
            ...badgeSx,
          }}
        >
          <Icon name={icon} size="sm" color={glyphColor} />
        </Stack>
      ) : null}
    </Stack>
  );
}
