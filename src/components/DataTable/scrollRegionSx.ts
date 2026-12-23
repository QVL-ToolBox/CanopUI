import type { CSSObject } from "@mui/material/styles";
import { withoutFocusRing } from "../../interaction";
import { withoutImageDragGhost } from "../../interaction/nativeGestures";

export const scrollRegionSx: CSSObject = { ...withoutFocusRing, ...withoutImageDragGhost };
