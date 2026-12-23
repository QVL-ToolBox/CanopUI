import Box from "@mui/material/Box";
import { squircleSurface } from "../../squircle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { withoutFocusRing } from "../../interaction";
import { withoutTextSelection } from "../../interaction/nativeGestures";
import { GLOW_FILTER_TRANSITION, glowFilter, useNeonGlow } from "../../theme/neonGlow";
import { paletteColorVar, type CanopPaletteColorName } from "../_shared/paletteColorVar";
import { useFieldLabelling } from "../_shared/useFieldLabelling";
import { useToggleThumb } from "./useToggleThumb";

const MotionBox = motion.create(Box);

export type CanopToggleColor = Extract<
  CanopPaletteColorName,
  "primary" | "secondary" | "accent" | "success"
>;

export interface CanopToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  ariaLabel?: string;
  size?: "small" | "medium";
  color?: CanopToggleColor;
}

const sizes = {
  small: { track: { w: 40, h: 22 }, thumb: 16, offset: 3 },
  medium: { track: { w: 52, h: 28 }, thumb: 22, offset: 3 },
} as const;

const TRACK_OFF = "var(--canop-palette-grey-400)";
const TRACK_FILL_TRANSITION = "background-color 200ms ease";

export function Toggle({
  checked,
  onChange,
  disabled = false,
  label,
  ariaLabel,
  size = "medium",
  color = "accent",
}: CanopToggleProps) {
  const { labelId, labelledBy, accessibleName } = useFieldLabelling({ label, ariaLabel });
  const glowing = useNeonGlow() && checked && !disabled;
  const s = sizes[size];
  const { thumbStyle, pressHandlers } = useToggleThumb({
    checked,
    disabled,
    travelRem: (s.track.w - s.thumb - 2 * s.offset) / 16,
  });
  const toggle = () => !disabled && onChange(!checked);

  const control = (
    <Box
      component="button"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={accessibleName}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={toggle}
      {...pressHandlers}
      sx={[
        {
          width: `${s.track.w / 16}rem`,
          height: `${s.track.h / 16}rem`,
          padding: 0,
          border: "none",
          flexShrink: 0,
          ...squircleSurface({
            radius: `${s.track.h / 32}rem`,
            shape: "pill",
            background: checked ? paletteColorVar[color] : TRACK_OFF,
            shadowTransition: GLOW_FILTER_TRANSITION,
          }),
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? "default" : "pointer",
          ...withoutFocusRing,
          ...withoutTextSelection,
        },
        { "&::before": { transition: TRACK_FILL_TRANSITION } },
        glowing && { filter: glowFilter(color, "rest") },
      ]}
    >
      <MotionBox
        style={thumbStyle}
        sx={{
          top: `${s.offset / 16}rem`,
          left: `${s.offset / 16}rem`,
          width: `${s.thumb / 16}rem`,
          height: `${s.thumb / 16}rem`,
          bgcolor: "common.white",

          ...squircleSurface({
            radius: "50%",
            shape: "dot",
            background: "var(--canop-palette-common-white)",
            shadow: "var(--canop-drop-shadow-e1)",
          }),
          position: "absolute",
        }}
      />
    </Box>
  );

  if (!label) return control;

  return (
    <Stack
      direction="row"
      spacing="0.5rem"
      sx={{
        alignItems: "center",
      }}
    >
      {control}
      <Typography
        id={labelId}
        variant="body2"
        onClick={toggle}
        sx={{
          color: "text.secondary",
          cursor: disabled ? "default" : "pointer",
          opacity: disabled ? 0.5 : 1,
          userSelect: "none",
        }}
      >
        {label}
      </Typography>
    </Stack>
  );
}
