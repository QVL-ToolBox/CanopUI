import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { CheckListItemSwipePanel } from "./CheckListItemSwipePanel";
import { checkListItemSwipeFrameSx } from "./checkListItemSwipeSx";
import { useCheckListItemSwipe, type UseCheckListItemSwipeOptions } from "./useCheckListItemSwipe";

interface CheckListItemSwipeProps extends UseCheckListItemSwipeOptions {
  children: ReactNode;
}

export function CheckListItemSwipe({ children, ...options }: CheckListItemSwipeProps) {
  const { offset, reveal, handlers } = useCheckListItemSwipe(options);

  return (
    <Box {...handlers} sx={checkListItemSwipeFrameSx(options.enabled, reveal !== null)}>
      <motion.div style={{ x: offset, position: "relative" }}>
        {reveal ? <CheckListItemSwipePanel reveal={reveal} offset={offset} /> : null}
        {children}
      </motion.div>
    </Box>
  );
}
