import type { CSSObject } from "@mui/material/styles";
import { PHONE_MEDIA } from "./phoneMedia";
import { scrollbarSx } from "./scrollbarSx";

export function pageScrollbarSx(): CSSObject {
  return {
    ...scrollbarSx(),
    [PHONE_MEDIA]: scrollbarSx("hidden"),
  };
}
