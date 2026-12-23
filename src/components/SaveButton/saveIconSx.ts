import type { Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";

interface SaveIconOptions {
  hidden: boolean;
  animated: boolean;
}

const ICON_SWAP = [
  "opacity var(--canop-motion-duration-fast) var(--canop-motion-ease-standard)",
  "transform var(--canop-motion-duration-base) var(--canop-motion-ease-spring-soft)",
].join(", ");

export function saveIconSx({ hidden, animated }: SaveIconOptions): SystemStyleObject<Theme> {
  return {
    "& button > svg": {
      opacity: hidden ? 0 : 1,
      transform: hidden ? "scale(0.6)" : "none",
      transition: animated ? ICON_SWAP : "none",
    },
  };
}
