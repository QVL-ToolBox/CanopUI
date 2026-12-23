import ButtonBase from "@mui/material/ButtonBase";
import { useTranslation } from "../../i18n";
import { hoverOrKeyboardFocus } from "../../interaction";
import { Icon } from "../Icon";

export interface ToastCloseButtonProps {
  onClick: () => void;
}

const closeSx = {
  width: "2.25rem",
  height: "2.25rem",
  borderRadius: "var(--canop-radius-sm)",
  color: "inherit",
  transition:
    "background-color var(--canop-motion-duration-fast) var(--canop-motion-ease-standard), transform var(--canop-motion-duration-fast) var(--canop-motion-ease-spring-soft)",
  [hoverOrKeyboardFocus()]: {
    backgroundColor: "color-mix(in srgb, currentColor 18%, transparent)",
  },
  "&:active": { transform: "scale(0.92)" },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:active": { transform: "none" },
  },
} as const;

export function ToastCloseButton({ onClick }: ToastCloseButtonProps) {
  const { t } = useTranslation();
  return (
    <ButtonBase aria-label={t("canop.toast.close")} onClick={onClick} sx={closeSx}>
      <Icon name="close" size="sm" />
    </ButtonBase>
  );
}
