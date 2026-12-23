import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import { Stack } from "../Stack";
import { CheckListItemBullet } from "./CheckListItemBullet";
import { CheckListItemDelete } from "./CheckListItemDelete";
import { CheckListItemSwipe } from "./CheckListItemSwipe";
import { CheckListItemText } from "./CheckListItemText";
import { CheckListItemToggle } from "./CheckListItemToggle";
import { checkListItemBodySx, type CanopCheckListItemCheckboxSize } from "./checkListItemSx";
import { useCheckListItem, type CanopCheckListItemCheckboxPlacement } from "./useCheckListItem";

export type { CanopCheckListItemCheckboxPlacement, CanopCheckListItemCheckboxSize };

export type CanopCheckListItemMarker = "none" | "bullet";

export interface CanopCheckListItemProps {
  label: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  muted?: boolean;
  disabled?: boolean;
  editor?: ReactNode;
  actions?: ReactNode;
  marker?: CanopCheckListItemMarker;
  checkboxPlacement?: CanopCheckListItemCheckboxPlacement;
  checkboxSize?: CanopCheckListItemCheckboxSize;
  /** Adds a delete button at the end of the row, and the matching swipe when `swipeable`. */
  onDelete?: () => void;
  /** Accessible name of the delete button. Defaults to "Delete" followed by the item label. */
  deleteLabel?: string;
  /**
   * Lets the row be swiped: rightwards to toggle it, leftwards to delete it. Each direction is
   * active only when its handler is given, so the checkbox and the delete button always offer the
   * same action to keyboard and assistive technology users.
   */
  swipeable?: boolean;
}

export function CheckListItem({
  label,
  checked = false,
  onCheckedChange,
  muted = false,
  disabled = false,
  editor,
  actions,
  marker = "none",
  checkboxPlacement = "start",
  checkboxSize = "medium",
  onDelete,
  deleteLabel,
  swipeable = false,
}: CanopCheckListItemProps) {
  const {
    content,
    toggleAtStart,
    toggleAtEnd,
    toggleDimmed,
    handleCheckedChange,
    stateAttributes,
  } = useCheckListItem({
    checked,
    muted,
    editor,
    checkboxPlacement,
    onCheckedChange,
  });

  const toggle = (
    <CheckListItemToggle
      label={label}
      checked={checked}
      disabled={disabled}
      labelHidden={content !== "toggle-label"}
      size={checkboxSize}
      dimmed={toggleDimmed}
      onCheckedChange={handleCheckedChange}
    />
  );

  const row = (
    <Stack direction="row" alignItems="center" gap="xs" {...stateAttributes}>
      <Box sx={checkListItemBodySx(muted)}>
        {marker === "bullet" ? <CheckListItemBullet struck={checked} /> : null}
        {toggleAtStart ? toggle : null}
        <CheckListItemText content={content} label={label} struck={checked} editor={editor} />
      </Box>
      {actions ? (
        <Stack direction="row" alignItems="center" gap="xs">
          {actions}
        </Stack>
      ) : null}
      {onDelete ? (
        <CheckListItemDelete
          itemLabel={label}
          ariaLabel={deleteLabel}
          disabled={disabled}
          onDelete={onDelete}
        />
      ) : null}
      {toggleAtEnd ? toggle : null}
    </Stack>
  );

  if (!swipeable) return row;

  return (
    <CheckListItemSwipe
      enabled={!disabled && content !== "editor"}
      checked={checked}
      onComplete={onCheckedChange ? () => onCheckedChange(!checked) : undefined}
      onDelete={onDelete}
    >
      {row}
    </CheckListItemSwipe>
  );
}
