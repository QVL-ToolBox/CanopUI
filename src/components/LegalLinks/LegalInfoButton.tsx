import IconButton from "@mui/material/IconButton";
import { useTranslation } from "../../i18n";
import { Icon } from "../Icon";

interface LegalInfoButtonProps {
  href: string;
  raised: boolean;
}

const TOUCH_TARGET_SIZE = "2.75rem";

const buttonSx = { width: TOUCH_TARGET_SIZE, height: TOUCH_TARGET_SIZE, color: "inherit" } as const;

const raisedSx = {
  ...buttonSx,
  color: "text.primary",
  backgroundColor: "background.paper",
  borderRadius: "50%",
  boxShadow: 1,
  "&:hover": { backgroundColor: "background.paper" },
} as const;

export function LegalInfoButton({ href, raised }: LegalInfoButtonProps) {
  const { t } = useTranslation();
  return (
    <IconButton
      component="a"
      href={href}
      draggable={false}
      aria-label={t("canop.navbar.legalInfo")}
      sx={raised ? raisedSx : buttonSx}
    >
      <Icon name="info" size="sm" />
    </IconButton>
  );
}
