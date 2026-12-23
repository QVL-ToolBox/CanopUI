import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { squircleClip } from "../../squircle";
import { tokens } from "../../tokens";
import type { CanopFeedbackSeverity } from "../Feedback";
import { Icon, type CanopIconName } from "../Icon";
import { ToastActionButton } from "./ToastActionButton";
import { ToastCloseButton } from "./ToastCloseButton";
import { TOAST_GAP_REM, type ToastPlacement } from "./toastPlacement";
import { TOAST_ATTRIBUTE } from "./toastStack";
import { useToastMotion } from "./useToastMotion";
import { useToastRegistration } from "./useToastRegistration";
import { useToastSwipe } from "./useToastSwipe";
import { useWasStacked } from "./useWasStacked";

const MotionBox = motion.create(Box);

export type CanopToastSeverity = Extract<CanopFeedbackSeverity, "success" | "error" | "info">;

export interface ToastSurfaceProps {
  id: string;
  open: boolean;
  message: string;
  severity: CanopToastSeverity;
  actionLabel?: string;
  closable: boolean;
  stacked: boolean;
  placement: ToastPlacement | null;
  onAction: () => void;
  onClose: () => void;
}

const severityStyles: Record<CanopToastSeverity, { bg: string; fg: string; icon: CanopIconName }> =
  {
    success: { bg: "primary.main", fg: "primary.contrastText", icon: "check" },
    error: { bg: "error.main", fg: "error.contrastText", icon: "cancel" },
    info: { bg: "secondary.main", fg: "secondary.contrastText", icon: "shield" },
  };

const surfaceSx = {
  position: "relative",
  pointerEvents: "auto",
  filter: "var(--canop-drop-shadow-e3)",
  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    right: 0,
    bottom: "100%",
    height: `${TOAST_GAP_REM}rem`,
  },
} as const;

const closeSlotSx = {
  position: "absolute",
  top: 0,
  bottom: 0,
  right: "0.75rem",
  display: "flex",
  alignItems: "center",
} as const;

export function ToastSurface({
  id,
  open,
  message,
  severity,
  actionLabel,
  closable,
  stacked,
  placement,
  onAction,
  onClose,
}: ToastSurfaceProps) {
  const style = severityStyles[severity];
  const ref = useToastRegistration(id, open);
  const { stackStyle, contentOpacity } = useToastMotion(open, placement);
  const swipe = useToastSwipe(open, onClose);
  const wasStacked = useWasStacked(stacked);
  const showsClose = closable || wasStacked;

  return (
    <MotionBox ref={ref} {...{ [TOAST_ATTRIBUTE]: "" }} style={stackStyle} sx={surfaceSx}>
      <MotionBox {...swipe} sx={{ position: "relative", color: style.fg }}>
        <Box
          role="status"
          sx={[
            {
              paddingLeft: "1.75rem",
              paddingRight: showsClose ? "3.75rem" : "1.75rem",
              paddingY: "0.875rem",
              color: style.fg,
              bgcolor: style.bg,
              fontSize: "1.05rem",
              fontWeight: 500,
            },
            squircleClip(tokens.radius.md),
          ]}
        >
          <MotionBox
            style={{ opacity: contentOpacity }}
            sx={{ display: "flex", alignItems: "center", gap: "0.625rem" }}
          >
            <Icon name={style.icon} variant="solid" size="md" color="inherit" />
            {message}
            {actionLabel ? <ToastActionButton label={actionLabel} onClick={onAction} /> : null}
          </MotionBox>
        </Box>
        {showsClose ? (
          <MotionBox style={{ opacity: contentOpacity }} sx={closeSlotSx}>
            <ToastCloseButton onClick={onClose} />
          </MotionBox>
        ) : null}
      </MotionBox>
    </MotionBox>
  );
}
