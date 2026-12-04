import Box from "@mui/material/Box";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { BarChartColumn } from "./BarChartColumn";
import { barChartPlotSx } from "./barChartSx";
import { useBarChart } from "./useBarChart";
import { useBarChartFocus } from "./useBarChartFocus";
import type { CanopBarChartBar } from "./barChartModel";

export type CanopBarChartColor = CanopPaletteColorName;

export interface CanopBarChartProps {
  bars: readonly CanopBarChartBar[];
  ariaLabel: string;
  tickEvery?: number;
  formatValue?: (value: number) => string;
  color?: CanopBarChartColor;
  height?: string;
  highlightMax?: boolean;
  animated?: boolean;
}

const CHART_SX = { width: "100%", minWidth: 0 } as const;

export function BarChart({
  bars,
  ariaLabel,
  tickEvery = 1,
  formatValue,
  color = "primary",
  height = "9rem",
  highlightMax = true,
  animated = true,
}: CanopBarChartProps) {
  const { views, shouldAnimate } = useBarChart({
    bars,
    tickEvery,
    highlightMax,
    animated,
    formatValue,
  });
  const focus = useBarChartFocus(views.length);

  return (
    <Box role="group" aria-label={ariaLabel} sx={CHART_SX}>
      <Box
        component="ul"
        role="list"
        onKeyDown={focus.handleKeyDown}
        onBlur={focus.handleBlur}
        sx={barChartPlotSx(views.length, height)}
      >
        {views.map((view, index) => (
          <BarChartColumn
            key={view.key}
            view={view}
            index={index}
            color={color}
            animated={shouldAnimate}
            focusable={index === focus.focusableIndex}
            touched={index === focus.touchedIndex}
            registerRef={focus.registerBar(index)}
            onFocus={focus.focusBar}
            onPointerDown={focus.touchBar}
          />
        ))}
      </Box>
    </Box>
  );
}
