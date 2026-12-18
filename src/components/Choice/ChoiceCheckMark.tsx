import Box from "@mui/material/Box";
import { SquircleCheckboxIcon } from "../Checkbox/SquircleCheckboxIcon";
import type { CanopPressableSpacing } from "../Pressable";
import { useChoiceCheckMark } from "./useChoiceCheckMark";

export interface ChoiceCheckMarkProps {
  checked: boolean;
  padding: CanopPressableSpacing;
}

export function ChoiceCheckMark({ checked, padding }: ChoiceCheckMarkProps) {
  const { iconState, sx } = useChoiceCheckMark({ checked, padding });

  return (
    <Box component="span" aria-hidden sx={sx}>
      <SquircleCheckboxIcon state={iconState} />
    </Box>
  );
}
