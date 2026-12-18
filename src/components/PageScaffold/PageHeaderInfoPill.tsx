import Stack from "@mui/material/Stack";
import { tokens } from "../../tokens";
import { Icon } from "../Icon";
import { shellChipSurfaceSx } from "../_shared/shellChip";
import { visuallyHiddenStyle } from "../_shared/visuallyHiddenStyle";
import type { CanopPageHeaderInfo } from "./pageHeaderInfo";

const { app, fontWeight } = tokens.typography;

export interface PageHeaderInfoPillProps {
  info: CanopPageHeaderInfo;
}

export function PageHeaderInfoPill({ info }: PageHeaderInfoPillProps) {
  const { label, icon, ariaLabel } = info;

  return (
    <Stack
      component="li"
      direction="row"
      spacing={0.75}
      useFlexGap
      sx={{
        alignItems: "center",
        paddingX: 1.5,
        flexShrink: 0,
        height: "2rem",
        whiteSpace: "nowrap",
        fontSize: app.label.fontSize,
        fontWeight: fontWeight.bold,
        lineHeight: 1,
        ...shellChipSurfaceSx(),
      }}
    >
      {icon ? <Icon name={icon} size="xs" color="primary" variant="solid" /> : null}
      <span aria-hidden={ariaLabel ? true : undefined}>{label}</span>
      {ariaLabel ? <span style={visuallyHiddenStyle}>{ariaLabel}</span> : null}
    </Stack>
  );
}
