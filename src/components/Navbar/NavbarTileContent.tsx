import Box from "@mui/material/Box";
import { Icon, type CanopIconName } from "../Icon";
import { NavbarActiveIndicator } from "./NavbarActiveIndicator";
import { NavbarTabLabel } from "./NavbarTabLabel";
import { navbarTileRadius, type NavbarTileShape } from "./navbarTile";

export interface NavbarTileContentProps {
  label: string;
  icon?: CanopIconName;
  active: boolean;
  shape?: NavbarTileShape;
}

export function NavbarTileContent({ label, icon, active, shape = "tile" }: NavbarTileContentProps) {
  const isTab = shape === "tab";

  return (
    <>
      {active && <NavbarActiveIndicator radius={navbarTileRadius(shape)} />}
      <Box
        component="span"
        sx={{
          position: "relative",
          zIndex: 1,
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.125rem",
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {icon ? (
          <Icon name={icon} size={isTab ? "sm" : "md"} variant={active ? "solid" : "outline"} />
        ) : null}
        {isTab ? <NavbarTabLabel label={label} /> : null}
        {!icon && !isTab ? label : null}
      </Box>
    </>
  );
}
