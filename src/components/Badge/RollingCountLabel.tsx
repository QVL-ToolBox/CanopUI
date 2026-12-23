import { motion, useIsPresent } from "framer-motion";
import type { CSSProperties } from "react";
import { rollingCountVariants, type RollDirection } from "./useRollingCount";

export interface RollingCountLabelProps {
  label: string;
  direction: RollDirection;
}

const IN_FLOW: CSSProperties = { display: "inline-block" };

const OUT_OF_FLOW: CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  justifyContent: "center",
};

export function RollingCountLabel({ label, direction }: RollingCountLabelProps) {
  const present = useIsPresent();

  return (
    <motion.span
      aria-hidden={present ? undefined : true}
      custom={direction}
      variants={rollingCountVariants}
      initial="arriving"
      animate="shown"
      exit="leaving"
      style={present ? IN_FLOW : OUT_OF_FLOW}
    >
      {label}
    </motion.span>
  );
}
