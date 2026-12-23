import Chip from "@mui/material/Chip";
import { useIsPresent } from "framer-motion";
import { isValidElement, type ReactNode } from "react";
import { keyboardFocus } from "../../interaction";

interface MultiSelectChipProps {
  icon: ReactNode;
  label: ReactNode;
  onRemove: () => void;
}

const CHIP_INSET_ALIGNED_WITH_TEXT = "0.75rem";
const CHIP_GAP_COMPENSATION = "-0.25rem";

const CHIP_BACKGROUND = "primary.main";

const CHIP_SX = {
  backgroundColor: CHIP_BACKGROUND,
  [keyboardFocus()]: { backgroundColor: CHIP_BACKGROUND },
  color: "primary.contrastText",
  "& .MuiChip-icon": {
    color: "primary.contrastText",
    marginLeft: CHIP_INSET_ALIGNED_WITH_TEXT,
    marginRight: CHIP_GAP_COMPENSATION,
  },
  "& .MuiChip-deleteIcon": {
    color: "primary.contrastText",
    marginRight: CHIP_INSET_ALIGNED_WITH_TEXT,
    marginLeft: CHIP_GAP_COMPENSATION,
    "&:hover": { color: "primary.contrastText", opacity: 0.8 },
  },
} as const;

function elementIcon(icon: ReactNode) {
  return isValidElement(icon) ? icon : undefined;
}

export function MultiSelectChip({ icon, label, onRemove }: MultiSelectChipProps) {
  const present = useIsPresent();

  return (
    <Chip
      aria-hidden={present ? undefined : true}
      icon={elementIcon(icon)}
      label={label}
      onDelete={() => {
        if (present) onRemove();
      }}
      sx={CHIP_SX}
    />
  );
}
