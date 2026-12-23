import type { Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import { FROSTED_BAR_SX } from "../../liquidGlass/frostedGlassSurface";

export type CanopPageHeaderVariant = "surface" | "frosted";

export const DEFAULT_PAGE_HEADER_VARIANT: CanopPageHeaderVariant = "surface";

export const pageHeaderBarSurfaceSx: Record<CanopPageHeaderVariant, SystemStyleObject<Theme>> = {
  surface: {
    bgcolor: "background.paper",
    boxShadow: "var(--canop-shadow-e2)",
  },
  frosted: FROSTED_BAR_SX,
};

export const pageHeaderLightSurfaceSx: Record<CanopPageHeaderVariant, SystemStyleObject<Theme>> = {
  surface: {},
  frosted: FROSTED_BAR_SX,
};
