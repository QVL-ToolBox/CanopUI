import Typography from "@mui/material/Typography";
import { useTranslation } from "../../i18n";
import { VisuallyHidden } from "../VisuallyHidden";

export interface HoldToConfirmHintProps {
  id: string;
}

export function HoldToConfirmHint({ id }: HoldToConfirmHintProps) {
  const { t } = useTranslation();
  return (
    <Typography id={id} variant="body2" sx={{ color: "text.secondary" }}>
      {t("canop.confirmDialog.holdHint")}{" "}
      <VisuallyHidden>{t("canop.confirmDialog.holdHintAssistive")}</VisuallyHidden>
    </Typography>
  );
}
