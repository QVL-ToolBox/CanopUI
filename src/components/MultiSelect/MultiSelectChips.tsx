import Box from "@mui/material/Box";
import { AnimatePresence, motion } from "framer-motion";
import type { CanopSelectOption } from "../Select";
import { MultiSelectChip } from "./MultiSelectChip";
import { useFluidHeight } from "./useFluidHeight";
import { useMultiSelectChipMotion } from "./useMultiSelectChipMotion";

interface MultiSelectChipsProps {
  options: CanopSelectOption[];
  value: string[];
  onRemove: (value: string) => void;
}

const FIELD_GAP = "0.5rem";

export function MultiSelectChips({ options, value, onRemove }: MultiSelectChipsProps) {
  const selectionKey = JSON.stringify(value);
  const frameRef = useFluidHeight(selectionKey);
  const chipMotion = useMultiSelectChipMotion(selectionKey);

  return (
    <Box ref={frameRef} sx={{ marginBottom: `-${FIELD_GAP}` }}>
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexWrap: "wrap",
          gap: FIELD_GAP,
          paddingBottom: value.length > 0 ? FIELD_GAP : 0,
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {value.map((item) => {
            const option = options.find((candidate) => candidate.value === item);
            return (
              <motion.div
                key={item}
                {...chipMotion}
                style={{ display: "inline-flex", minWidth: 0, maxWidth: "100%" }}
              >
                <MultiSelectChip
                  icon={option?.icon}
                  label={option?.label ?? item}
                  onRemove={() => onRemove(item)}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </Box>
    </Box>
  );
}
