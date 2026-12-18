import { IconActionButton } from "../IconActionButton";
import { Stack } from "../Stack";
import { TOUCH_TARGET_MIN } from "../_shared/touchTarget";
import { AnswerSheetVerdict, type AnswerSheetVerdictProps } from "./AnswerSheetVerdict";

export interface AnswerSheetHeaderProps extends AnswerSheetVerdictProps {
  closeLabel: string;
  onClose?: () => void;
}

export function AnswerSheetHeader({ closeLabel, onClose, ...verdict }: AnswerSheetHeaderProps) {
  return (
    <Stack direction="row" gap="sm" alignItems="start" justifyContent="space-between">
      <AnswerSheetVerdict {...verdict} />
      {onClose ? (
        <IconActionButton
          icon="close"
          variant="secondary"
          size={TOUCH_TARGET_MIN}
          iconSize="sm"
          ariaLabel={closeLabel}
          onClick={onClose}
        />
      ) : null}
    </Stack>
  );
}
