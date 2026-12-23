import { motion } from "framer-motion";
import type { ReactNode, Ref } from "react";
import { QuickAddGlow } from "./QuickAddGlow";
import { useQuickAddListItemMotion } from "./useQuickAddListItemMotion";

export type CanopQuickAddListOrigin = "above" | "below";

interface QuickAddListItemProps {
  ref?: Ref<HTMLDivElement>;
  children: ReactNode;
  arriving: boolean;
  from: CanopQuickAddListOrigin;
  listSignature: string;
}

export function QuickAddListItem({
  ref,
  children,
  arriving,
  from,
  listSignature,
}: QuickAddListItemProps) {
  const { glowing, itemMotion } = useQuickAddListItemMotion({ arriving, from, listSignature });

  return (
    <motion.div ref={ref} {...itemMotion} style={{ position: "relative", minWidth: 0 }}>
      {glowing ? <QuickAddGlow /> : null}
      {children}
    </motion.div>
  );
}
