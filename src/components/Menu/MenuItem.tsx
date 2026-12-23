import MuiMenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import type { ReactNode } from "react";

export interface CanopMenuItemProps {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
}

const WRAP_LONG_LABEL = { whiteSpace: "normal", overflowWrap: "anywhere" } as const;

export function MenuItem({ label, icon, onClick, disabled, danger }: CanopMenuItemProps) {
  return (
    <MuiMenuItem
      onClick={onClick}
      disabled={disabled}
      role="menuitem"
      sx={{ ...WRAP_LONG_LABEL, ...(danger ? { color: "error.main" } : null) }}
    >
      {icon && <ListItemIcon sx={{ color: "inherit" }}>{icon}</ListItemIcon>}
      <ListItemText>{label}</ListItemText>
    </MuiMenuItem>
  );
}
