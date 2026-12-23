import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import { useId, type ReactNode } from "react";
import { Button } from "../Button";
import { Feedback } from "../Feedback";
import { SkeletonScope } from "../Skeleton/SkeletonScope";
import { HoldToConfirmButton } from "./HoldToConfirmButton";
import { HoldToConfirmHint } from "./HoldToConfirmHint";

export interface CanopConfirmDialogProps {
  open: boolean;
  title: string;
  message?: ReactNode;
  error?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  /** Asks to keep the button pressed for one second before confirming, instead of a click. */
  holdToConfirm?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  error,
  confirmLabel = "Confirmer",
  cancelLabel = "Annuler",
  destructive = false,
  loading = false,
  holdToConfirm = false,
  onConfirm,
  onCancel,
}: CanopConfirmDialogProps) {
  const holdHintId = useId();
  return (
    <SkeletonScope surface={null}>
      <Dialog
        open={open}
        onClose={onCancel}
        aria-labelledby="canop-confirm-dialog-title"
        slotProps={{ paper: { elevation: 0 } }}
      >
        <DialogTitle id="canop-confirm-dialog-title">{title}</DialogTitle>
        {message || error || holdToConfirm ? (
          <DialogContent>
            <Stack spacing={2}>
              {message ? <DialogContentText>{message}</DialogContentText> : null}
              {holdToConfirm ? <HoldToConfirmHint id={holdHintId} /> : null}
              <Feedback severity="error">{error}</Feedback>
            </Stack>
          </DialogContent>
        ) : null}
        <DialogActions>
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </Button>
          {holdToConfirm ? (
            <HoldToConfirmButton
              open={open}
              label={confirmLabel}
              describedBy={holdHintId}
              destructive={destructive}
              loading={loading}
              onConfirm={onConfirm}
            />
          ) : (
            <Button
              variant={destructive ? "danger" : "primary"}
              onClick={onConfirm}
              loading={loading}
            >
              {confirmLabel}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </SkeletonScope>
  );
}
