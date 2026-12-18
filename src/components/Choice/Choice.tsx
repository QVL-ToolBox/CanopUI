import { Pressable, type CanopPressableSpacing } from "../Pressable";
import { Stack } from "../Stack";
import type { ReactNode } from "react";
import { ChoiceCheckMark } from "./ChoiceCheckMark";
import { ChoiceVerdict } from "./ChoiceVerdict";
import { useChoice, type CanopChoiceState, type CanopChoiceVerdict } from "./useChoice";
import { useChoiceGroupItem } from "./useChoiceGroupItem";

export type { CanopChoiceState, CanopChoiceVerdict };

export interface CanopChoiceProps {
  children: ReactNode;
  onClick?: () => void;
  state?: CanopChoiceState;
  multiple?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  padding?: CanopPressableSpacing;
  ariaLabel?: string;
}

export function Choice({
  children,
  onClick,
  state = "neutral",
  multiple,
  disabled = false,
  fullWidth = true,
  padding = "md",
  ariaLabel,
}: CanopChoiceProps) {
  const groupItem = useChoiceGroupItem(disabled);
  const choice = useChoice({ state, multiple: multiple ?? groupItem.multiple ?? false });

  return (
    <Pressable
      ref={groupItem.ref}
      onClick={onClick}
      disabled={disabled}
      dimWhenDisabled={choice.dimWhenDisabled}
      fullWidth={fullWidth}
      padding={padding}
      background={choice.background}
      selected={choice.ringSelected}
      role={choice.role}
      ariaChecked={choice.ariaChecked}
      ariaPressed={choice.ariaPressed}
      ariaLabel={ariaLabel}
    >
      <Stack direction="row" gap="sm" alignItems="center" justifyContent="space-between">
        {choice.showsCheckMark ? (
          <Stack direction="row" gap="sm" alignItems="center">
            <ChoiceCheckMark checked={choice.checked} padding={padding} />
            {children}
          </Stack>
        ) : (
          children
        )}
        {choice.verdict && <ChoiceVerdict verdict={choice.verdict} />}
      </Stack>
    </Pressable>
  );
}
