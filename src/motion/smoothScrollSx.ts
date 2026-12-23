import type { CSSObject } from "@mui/material/styles";

export const smoothScrollSx: CSSObject = {
  "@media (prefers-reduced-motion: no-preference)": { scrollBehavior: "smooth" },
};
