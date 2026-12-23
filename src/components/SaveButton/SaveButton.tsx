import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { useTranslation } from "../../i18n";
import { useModeColor, type ModeColor } from "../../theme/useModeColor";
import { visuallyHiddenStyle } from "../_shared/visuallyHiddenStyle";
import type { CanopIconSize } from "../Icon";
import { IconActionButton } from "../IconActionButton";
import { Toast } from "../Toast";
import { SaveButtonCheck } from "./SaveButtonCheck";
import { saveIconSx } from "./saveIconSx";
import { useSaveButton } from "./useSaveButton";
import { useSaveFeedback } from "./useSaveFeedback";

export interface CanopSaveButtonProps {
  onSave: () => void | Promise<void>;
  successMessage?: string;
  errorMessage?: string;
  disabled?: boolean;
  size?: string;
  iconSize?: CanopIconSize;
  ariaLabel?: string;
}

function checkColor(disabled: boolean, modeColor: ModeColor): string {
  if (disabled) return "action.disabled";
  return modeColor(
    "var(--canop-palette-common-white)",
    "var(--canop-palette-primary-contrastText)",
  );
}

export function SaveButton({
  onSave,
  successMessage,
  errorMessage,
  disabled = false,
  size = "2.5rem",
  iconSize = "md",
  ariaLabel,
}: CanopSaveButtonProps) {
  const { t } = useTranslation();
  const modeColor = useModeColor();
  const { state, save, dismiss } = useSaveButton(onSave);
  const { scale, confirmed, reduced, handleClick } = useSaveFeedback(state, save);
  const saving = state === "saving";

  return (
    <>
      <Box
        component="span"
        sx={{
          position: "relative",
          display: "inline-flex",
          flexShrink: 0,
          verticalAlign: "middle",
          ...saveIconSx({ hidden: confirmed, animated: !saving && !reduced }),
        }}
      >
        <motion.span style={{ position: "relative", display: "inline-flex", scale }}>
          <IconActionButton
            icon="save"
            variant="default"
            ariaLabel={ariaLabel ?? t("canop.saveButton.label")}
            onClick={handleClick}
            disabled={disabled}
            loading={saving}
            size={size}
            iconSize={iconSize}
          />
          <SaveButtonCheck
            shown={confirmed}
            reduced={reduced}
            iconSize={iconSize}
            color={checkColor(disabled, modeColor)}
          />
        </motion.span>
        <span aria-live="polite" style={visuallyHiddenStyle}>
          {saving ? t("canop.saveButton.saving") : ""}
        </span>
      </Box>
      <Toast
        open={state === "saved"}
        message={successMessage ?? t("canop.saveButton.success")}
        severity="success"
        onClose={dismiss}
      />
      <Toast
        open={state === "failed"}
        message={errorMessage ?? t("canop.saveButton.error")}
        severity="error"
        onClose={dismiss}
      />
    </>
  );
}
