import Box from "@mui/material/Box";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { LiveRegion } from "../LiveRegion";
import { Stack } from "../Stack";
import { useXpBar, type CanopXpBarVariant } from "./useXpBar";
import { XpBarGain } from "./XpBarGain";
import { XpBarHeader } from "./XpBarHeader";
import { XpBarTrack } from "./XpBarTrack";
import { xpBarFrameSx } from "./xpBarSx";

export type { CanopXpBarVariant };

export type CanopXpBarColor = CanopPaletteColorName;

export interface CanopXpBarProps {
  value: number;
  max: number;
  variant?: CanopXpBarVariant;
  label?: string;
  showValue?: boolean;
  color?: CanopXpBarColor;
  animated?: boolean;
  ariaLabel?: string;
}

const DEFAULT_COLOR: Record<CanopXpBarVariant, CanopXpBarColor> = {
  xp: "accent",
  session: "primary",
};

export function XpBar({
  value,
  max,
  variant = "xp",
  label,
  showValue = true,
  color,
  animated = true,
  ariaLabel,
}: CanopXpBarProps) {
  const bar = useXpBar({ value, max, variant, label, showValue, animated, ariaLabel });

  return (
    <Stack gap="xs" data-variant={variant}>
      <Box aria-hidden>
        <XpBarHeader label={label} displayText={bar.displayText} withXpIcon={variant === "xp"} />
      </Box>
      <Box sx={xpBarFrameSx()}>
        <XpBarTrack
          ratio={bar.ratio}
          current={bar.current}
          max={bar.safeMax}
          color={color ?? DEFAULT_COLOR[variant]}
          play={bar.play}
          accessibleName={bar.accessibleName}
          valueText={bar.valueText}
          gainKey={bar.gain?.key}
        />
        <XpBarGain text={bar.gainText} gainKey={bar.gain?.key} ratio={bar.ratio} play={bar.play} />
      </Box>
      <LiveRegion message={bar.announcement} announcementId={bar.gain?.key} />
    </Stack>
  );
}
