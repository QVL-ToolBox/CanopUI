import Box from "@mui/material/Box";
import { tokens } from "../../tokens";

const { fontWeight, lineHeight } = tokens.typography;

export interface NavbarTabLabelProps {
  label: string;
}

export function NavbarTabLabel({ label }: NavbarTabLabelProps) {
  return (
    <Box
      component="span"
      sx={{
        display: "block",
        maxWidth: "100%",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        fontSize: "0.75rem",
        fontWeight: fontWeight.bold,
        lineHeight: lineHeight.snug,
      }}
    >
      {label}
    </Box>
  );
}
