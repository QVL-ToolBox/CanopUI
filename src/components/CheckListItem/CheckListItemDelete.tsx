import IconButton from "@mui/material/IconButton";
import { useTranslation } from "../../i18n";
import { Icon } from "../Icon";
import { TOUCH_TARGET_MIN } from "../_shared/touchTarget";

interface CheckListItemDeleteProps {
  itemLabel: string;
  ariaLabel: string | undefined;
  disabled: boolean;
  onDelete: () => void;
}

export function CheckListItemDelete({
  itemLabel,
  ariaLabel,
  disabled,
  onDelete,
}: CheckListItemDeleteProps) {
  const { t } = useTranslation();

  return (
    <IconButton
      onClick={() => onDelete()}
      disabled={disabled}
      aria-label={ariaLabel ?? `${t("canop.deleteButton.confirm")} ${itemLabel}`}
      sx={{ width: TOUCH_TARGET_MIN, height: TOUCH_TARGET_MIN, color: "text.secondary" }}
    >
      <Icon name="trash" size="sm" />
    </IconButton>
  );
}
