import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";
import Portal from "@mui/material/Portal";
import Snackbar from "@mui/material/Snackbar";
import { useTheme } from "@mui/material/styles";
import { ToastSurface, type CanopToastSeverity } from "./ToastSurface";
import { useToastHandlers, type CanopToastAction } from "./useToastHandlers";
import { useToastStack } from "./useToastStack";

export type { CanopToastAction } from "./useToastHandlers";
export type { CanopToastSeverity } from "./ToastSurface";

export interface CanopToastProps {
  open: boolean;

  message: string;

  onClose: () => void;

  severity?: CanopToastSeverity;

  duration?: number;

  action?: CanopToastAction;

  /** Shows the close button. It also appears on its own as soon as messages are stacked. */
  closable?: boolean;
}

const DEFAULT_TOAST_DURATION = 3000;
const ACTION_TOAST_DURATION = 6000;

export function Toast({
  open,
  message,
  onClose,
  severity = "success",
  duration,
  action,
  closable = false,
}: CanopToastProps) {
  const { zIndex } = useTheme();
  const hideDuration = duration ?? (action ? ACTION_TOAST_DURATION : DEFAULT_TOAST_DURATION);
  const { handleSnackbarClose, handleAction } = useToastHandlers(onClose, action);
  const { id, depth, paused, stacked, placement, handlers } = useToastStack();
  return (
    <Portal>
      <Snackbar
        open={open}
        autoHideDuration={paused ? null : hideDuration}
        resumeHideDuration={hideDuration}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        slots={{ transition: Fade }}
        style={{ zIndex: zIndex.snackbar - depth }}
        sx={{ pointerEvents: "none" }}
        {...handlers}
      >
        <Box sx={{ maxWidth: "35rem" }}>
          <ToastSurface
            id={id}
            open={open}
            message={message}
            severity={severity}
            actionLabel={action?.label}
            closable={closable}
            stacked={stacked}
            placement={placement}
            onAction={handleAction}
            onClose={onClose}
          />
        </Box>
      </Snackbar>
    </Portal>
  );
}
