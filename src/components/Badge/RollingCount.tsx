import Box from "@mui/material/Box";
import { AnimatePresence } from "framer-motion";
import { RollingCountLabel } from "./RollingCountLabel";
import { useRollingCount } from "./useRollingCount";

export interface RollingCountProps {
  value: number;
  label: string;
}

const countSx = {
  position: "relative",
  display: "inline-flex",
  whiteSpace: "nowrap",
  fontVariantNumeric: "tabular-nums",
} as const;

export function RollingCount({ value, label }: RollingCountProps) {
  const { reduced, direction } = useRollingCount(value);

  return (
    <Box component="span" sx={countSx}>
      {reduced ? (
        label
      ) : (
        <AnimatePresence initial={false} custom={direction}>
          <RollingCountLabel key={label} label={label} direction={direction} />
        </AnimatePresence>
      )}
    </Box>
  );
}
