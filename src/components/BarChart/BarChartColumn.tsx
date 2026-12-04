import Box from "@mui/material/Box";
import { motion, type Transition } from "framer-motion";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { VisuallyHidden } from "../VisuallyHidden";
import type { CanopBarChartBarView } from "./barChartModel";
import {
  barChartColumnSx,
  barChartFillSx,
  barChartShineSx,
  barChartTickSx,
  barChartTrackSx,
  barChartValueLaneSx,
  barChartValueSx,
} from "./barChartSx";

const MotionBox = motion.create(Box);

const BAR_STAGGER_SECONDS = 0.025;
const BAR_SPRING: Transition = { type: "spring", stiffness: 180, damping: 20, mass: 0.9 };
const FILL_HIDDEN = { scaleY: 0 };
const FILL_SHOWN = { scaleY: 1 };

export interface BarChartColumnProps {
  view: CanopBarChartBarView;
  index: number;
  color: CanopPaletteColorName;
  animated: boolean;
  focusable: boolean;
  touched: boolean;
  registerRef: (node: HTMLElement | null) => void;
  onFocus: (index: number) => void;
  onPointerDown: (index: number, pointerType: string) => void;
}

export function BarChartColumn({
  view,
  index,
  color,
  animated,
  focusable,
  touched,
  registerRef,
  onFocus,
  onPointerDown,
}: BarChartColumnProps) {
  return (
    <Box
      component="li"
      ref={registerRef}
      tabIndex={focusable ? 0 : -1}
      data-touched={touched}
      onFocus={() => onFocus(index)}
      onPointerDown={(event) => onPointerDown(index, event.pointerType)}
      sx={barChartColumnSx(animated)}
    >
      <VisuallyHidden>{view.spokenText}</VisuallyHidden>
      <Box aria-hidden data-part="track" sx={barChartTrackSx}>
        <MotionBox
          sx={barChartFillSx(view, color)}
          initial={animated ? FILL_HIDDEN : false}
          animate={FILL_SHOWN}
          transition={animated ? { ...BAR_SPRING, delay: index * BAR_STAGGER_SECONDS } : undefined}
        />
        <Box data-part="shine" sx={barChartShineSx(view, color)} />
        <Box component="span" sx={barChartValueLaneSx(view)}>
          <Box component="span" data-part="value" sx={barChartValueSx(view)}>
            {view.valueText}
          </Box>
        </Box>
      </Box>
      <Box component="span" aria-hidden sx={barChartTickSx}>
        {view.showsTick ? view.label : null}
      </Box>
    </Box>
  );
}
