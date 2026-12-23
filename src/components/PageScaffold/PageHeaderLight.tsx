import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import {
  NAVBAR_MOBILE_EDGE,
  NAVBAR_MOBILE_SETTINGS_SIZE,
  NAVBAR_MOBILE_SETTINGS_TOP,
  SAFE_AREA_LEFT,
} from "../Navbar/navbarStyles";
import { avoidPageTopRight } from "../_shared/pageTopRightInset";
import { titleTag } from "../_shared/titleLevel";
import { visuallyHiddenStyle } from "../_shared/visuallyHiddenStyle";
import { PageHeaderBrand } from "./PageHeaderBrand";
import { PageHeaderInfoList } from "./PageHeaderInfoList";
import type { PageHeaderBrandContent } from "./pageHeaderBrandContent";
import { hasPageHeaderInfo, type CanopPageHeaderInfo } from "./pageHeaderInfo";
import {
  DEFAULT_PAGE_HEADER_VARIANT,
  pageHeaderLightSurfaceSx,
  type CanopPageHeaderVariant,
} from "./pageHeaderVariant";

export interface PageHeaderLightProps extends PageHeaderBrandContent {
  info?: CanopPageHeaderInfo[];
  actions?: ReactNode;
  variant?: CanopPageHeaderVariant;
}

export function PageHeaderLight({
  brand,
  hiddenTitle,
  info,
  actions,
  variant = DEFAULT_PAGE_HEADER_VARIANT,
}: PageHeaderLightProps) {
  const infoList = hasPageHeaderInfo(info) ? info : undefined;
  if (!brand && !infoList && !actions) return null;

  return (
    <Stack
      component="header"
      direction="row"
      spacing={1.5}
      useFlexGap
      sx={{
        alignItems: "center",
        flexShrink: 0,
        boxSizing: "content-box",
        minHeight: NAVBAR_MOBILE_SETTINGS_SIZE,
        paddingTop: NAVBAR_MOBILE_SETTINGS_TOP,
        paddingLeft: `calc(${SAFE_AREA_LEFT} + ${NAVBAR_MOBILE_EDGE})`,
        paddingRight: avoidPageTopRight(NAVBAR_MOBILE_EDGE),
        color: "text.primary",
        ...pageHeaderLightSurfaceSx[variant],
      }}
    >
      {brand ? <PageHeaderBrand brand={brand} /> : null}
      {hiddenTitle ? (
        <Typography component={titleTag(hiddenTitle.level)} style={visuallyHiddenStyle}>
          {hiddenTitle.text}
        </Typography>
      ) : null}
      {infoList || actions ? (
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: "center", marginLeft: "auto", flexShrink: 0 }}
        >
          {infoList ? <PageHeaderInfoList info={infoList} /> : null}
          {actions}
        </Stack>
      ) : null}
    </Stack>
  );
}
