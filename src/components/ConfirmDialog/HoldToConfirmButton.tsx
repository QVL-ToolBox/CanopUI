import MuiButton from "@mui/material/Button";
import { useTranslation } from "../../i18n";
import { useModeColor, type ModeColor } from "../../theme/useModeColor";
import { useButton } from "../Button/useButton";
import { LiveRegion } from "../LiveRegion";
import { useLiveAnnouncer } from "../LiveRegion/useLiveAnnouncer";
import { HoldToConfirmFill } from "./HoldToConfirmFill";
import { useHoldToConfirm } from "./useHoldToConfirm";

export interface HoldToConfirmButtonProps {
  open: boolean;
  label: string;
  describedBy: string;
  destructive: boolean;
  loading: boolean;
  onConfirm: () => void;
}

const LONG_PRESS_WITHOUT_BROWSER_GESTURE = {
  touchAction: "none",
  userSelect: "none",
  WebkitUserSelect: "none",
  WebkitTouchCallout: "none",
} as const;

function fillColor(destructive: boolean, modeColor: ModeColor): string {
  const color = destructive ? "error" : "primary";
  return modeColor(
    `color-mix(in srgb, var(--canop-palette-${color}-dark) 55%, var(--canop-palette-common-black))`,
    `color-mix(in srgb, var(--canop-palette-${color}-main) 45%, var(--canop-palette-common-white))`,
  );
}

export function HoldToConfirmButton({
  open,
  label,
  describedBy,
  destructive,
  loading,
  onConfirm,
}: HoldToConfirmButtonProps) {
  const { t } = useTranslation();
  const modeColor = useModeColor();
  const { muiVariant, muiColor, sx } = useButton(destructive ? "danger" : "primary", "medium");
  const { message, announcementId, announce } = useLiveAnnouncer();
  const { progress, handlers } = useHoldToConfirm({
    open,
    loading,
    onComplete: onConfirm,
    onReleasedEarly: () => announce(t("canop.confirmDialog.holdReleased")),
  });

  return (
    <>
      <MuiButton
        variant={muiVariant}
        color={muiColor}
        size="medium"
        type="button"
        loading={loading}
        disableRipple
        aria-describedby={describedBy}
        sx={[...(Array.isArray(sx) ? sx : [sx]), LONG_PRESS_WITHOUT_BROWSER_GESTURE]}
        {...handlers}
      >
        <HoldToConfirmFill progress={progress} color={fillColor(destructive, modeColor)} />
        {label}
      </MuiButton>
      <LiveRegion message={message} announcementId={announcementId} />
    </>
  );
}
