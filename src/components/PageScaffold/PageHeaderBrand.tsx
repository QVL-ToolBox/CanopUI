import Typography from "@mui/material/Typography";
import { tokens } from "../../tokens";
import { titleTag } from "../_shared/titleLevel";
import type { PageHeaderText } from "./pageHeaderBrandContent";

const { fontFamilyHeading, fontWeight, lineHeight } = tokens.typography;

export interface PageHeaderBrandProps {
  brand: PageHeaderText;
}

export function PageHeaderBrand({ brand }: PageHeaderBrandProps) {
  return (
    <Typography
      component={titleTag(brand.level)}
      color="primary"
      noWrap
      sx={{
        minWidth: 0,
        margin: 0,
        fontFamily: fontFamilyHeading,
        fontSize: "1.625rem",
        fontWeight: fontWeight.regular,
        lineHeight: lineHeight.tight,
      }}
    >
      {brand.text}
    </Typography>
  );
}
