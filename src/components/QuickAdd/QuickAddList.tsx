import Box from "@mui/material/Box";
import { AnimatePresence } from "framer-motion";
import { Children, isValidElement, type ReactNode } from "react";
import { tokens } from "../../tokens";
import type { CanopStackGap } from "../Stack";
import { QuickAddListItem, type CanopQuickAddListOrigin } from "./QuickAddListItem";
import { useArrivingKey } from "./useArrivingKey";

export type { CanopQuickAddListOrigin };

export interface CanopQuickAddListProps {
  /** Items of the list, each with a stable `key`. */
  children: ReactNode;
  /** Side of the field the new items come from: `above` when `QuickAdd` sits over the list. */
  from?: CanopQuickAddListOrigin;
  gap?: CanopStackGap;
}

/**
 * List fed by a `QuickAdd`. An item added on its own slides into place with a brief glow while the
 * others make room. Items present at first render, or loaded several at once, appear at rest.
 */
export function QuickAddList({ children, from = "above", gap }: CanopQuickAddListProps) {
  const items = Children.toArray(children).filter(isValidElement);
  const { signature, arriving } = useArrivingKey(items.map((item) => String(item.key)));

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: gap ? tokens.spacing[gap] : undefined,
      }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((item) => (
          <QuickAddListItem
            key={item.key}
            arriving={item.key === arriving}
            from={from}
            listSignature={signature}
          >
            {item}
          </QuickAddListItem>
        ))}
      </AnimatePresence>
    </Box>
  );
}
