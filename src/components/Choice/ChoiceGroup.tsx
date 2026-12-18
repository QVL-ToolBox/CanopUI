import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import { tokens } from "../../tokens";
import { mapResponsive, type CanopResponsiveValue } from "../_shared/responsiveValue";
import type { CanopStackGap } from "../Stack";
import { ChoiceGroupContext } from "./choiceGroupContext";
import { useChoiceGroup } from "./useChoiceGroup";

export type CanopChoiceGroupOrientation = "vertical" | "horizontal";

export interface CanopChoiceGroupProps {
  children: ReactNode;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  multiple?: boolean;
  orientation?: CanopResponsiveValue<CanopChoiceGroupOrientation>;
  gap?: CanopStackGap;
}

const FLEX_DIRECTION: Record<CanopChoiceGroupOrientation, "column" | "row"> = {
  vertical: "column",
  horizontal: "row",
};

function flexDirectionOf(orientation: CanopChoiceGroupOrientation): "column" | "row" {
  return FLEX_DIRECTION[orientation];
}

export function ChoiceGroup({
  children,
  ariaLabel,
  ariaLabelledBy,
  multiple = false,
  orientation = "vertical",
  gap = "sm",
}: CanopChoiceGroupProps) {
  const { context, onKeyDown } = useChoiceGroup(multiple);

  return (
    <ChoiceGroupContext.Provider value={context}>
      <Box
        role="group"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onKeyDown={onKeyDown}
        sx={{
          display: "flex",
          flexDirection: mapResponsive(orientation, flexDirectionOf),
          alignItems: "stretch",
          gap: tokens.spacing[gap],
          minWidth: 0,
        }}
      >
        {children}
      </Box>
    </ChoiceGroupContext.Provider>
  );
}
