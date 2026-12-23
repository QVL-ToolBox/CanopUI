import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import type { CanopIconName } from "../Icon";
import { StatusChipIcon } from "./StatusChipIcon";
import { statusChipLabelSx, statusChipSx } from "./statusChipSx";
import { useChipMorph } from "./useChipMorph";

export type CanopStatusTone = "success" | "warning" | "error" | "info" | "neutral";

export interface CanopStatusChipProps {
  tone?: CanopStatusTone;
  label: string;
  size?: "small" | "medium";
  /** Decorative icon placed before the label. It morphs into the next one when it changes. */
  icon?: CanopIconName;
}

const toneMapping = {
  success: "success",
  warning: "warning",
  error: "error",
  info: "info",
  neutral: "default",
} as const;

export function StatusChip({
  tone = "neutral",
  label,
  size = "small",
  icon,
}: CanopStatusChipProps) {
  const { chipRef, labelChanges, reduced } = useChipMorph({ label, icon, size });

  return (
    <Chip
      ref={chipRef}
      label={
        <Box
          key={labelChanges}
          component="span"
          sx={statusChipLabelSx(labelChanges > 0 && !reduced)}
        >
          {label}
        </Box>
      }
      icon={
        icon ? (
          <StatusChipIcon name={icon} size={size === "small" ? "xs" : "sm"} reduced={reduced} />
        ) : undefined
      }
      color={toneMapping[tone]}
      size={size}
      variant="filled"
      sx={statusChipSx(reduced)}
    />
  );
}
