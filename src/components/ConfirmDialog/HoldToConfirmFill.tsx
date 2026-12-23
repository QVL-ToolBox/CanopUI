import Box from "@mui/material/Box";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { SQUIRCLE_CLIP_VAR } from "../../squircle/squircleSx";

export interface HoldToConfirmFillProps {
  progress: MotionValue<number>;
  color: string;
}

const fillLayer = { position: "absolute", inset: 0 } as const;

export function HoldToConfirmFill({ progress, color }: HoldToConfirmFillProps) {
  const scaleX = useTransform(progress, (held: number) => Math.min(Math.max(held, 0), 1));

  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        ...fillLayer,
        zIndex: -1,
        pointerEvents: "none",
        clipPath: `var(${SQUIRCLE_CLIP_VAR}, none)`,
      }}
    >
      <motion.span style={{ ...fillLayer, scaleX, originX: 0, backgroundColor: color }} />
    </Box>
  );
}
