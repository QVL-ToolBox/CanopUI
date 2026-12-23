import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import type { CSSProperties } from "react";
import { tokens } from "../../tokens";
import type { CanopThermometerGraduation } from "./thermometerGraduations";

export interface ThermometerScaleProps {
  height: string;
  fontSize: string;
  graduations: CanopThermometerGraduation[];
}

const MARK_WIDTH = "0.375rem";
const LABEL_GAP = "0.25rem";
const LEADER_GAP = "0.625rem";
const LEADER_END_PERCENT = 80;

const leaderLineStyle: CSSProperties = { strokeWidth: "0.0625rem", strokeLinecap: "round" };

function scaleSx(height: string): SxProps<Theme> {
  return {
    position: "relative",
    display: "grid",
    gridTemplateRows: "100%",
    height,
    minWidth: "1.75rem",
  };
}

function markSx(graduation: CanopThermometerGraduation): SxProps<Theme> {
  return {
    position: "absolute",
    left: 0,
    top: `${graduation.topPercent}%`,
    transform: "translateY(-50%)",
    width: MARK_WIDTH,
    height: "0.125rem",
    borderRadius: "0.0625rem",
    backgroundColor: graduation.color,
  };
}

function labelSx(topPercent: number, gap: string, fontSize: string): SxProps<Theme> {
  return {
    gridArea: "1 / 1",
    alignSelf: "start",
    position: "relative",
    top: `${topPercent}%`,
    transform: "translateY(-50%)",
    paddingLeft: `calc(${MARK_WIDTH} + ${gap})`,
    fontSize,
    lineHeight: 1,
    fontWeight: tokens.typography.fontWeight.medium,
    fontVariantNumeric: "tabular-nums",
    color: "text.secondary",
    whiteSpace: "nowrap",
  };
}

const leadersStyle: CSSProperties = {
  position: "absolute",
  left: MARK_WIDTH,
  top: 0,
  width: LEADER_GAP,
  height: "100%",
  overflow: "visible",
};

export function ThermometerScale({ height, fontSize, graduations }: ThermometerScaleProps) {
  const displaced = graduations.filter((graduation) => graduation.displaced);
  const gap = displaced.length > 0 ? LEADER_GAP : LABEL_GAP;

  return (
    <Box aria-hidden sx={scaleSx(height)}>
      {graduations.map((graduation) => (
        <Box key={graduation.key} component="span" sx={markSx(graduation)} />
      ))}
      {displaced.length > 0 ? (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          focusable={false}
          style={leadersStyle}
        >
          {displaced.map((graduation) => (
            <line
              key={graduation.key}
              x1={0}
              y1={graduation.topPercent}
              x2={LEADER_END_PERCENT}
              y2={graduation.labelTopPercent}
              stroke={graduation.color}
              vectorEffect="non-scaling-stroke"
              style={leaderLineStyle}
            />
          ))}
        </svg>
      ) : null}
      {graduations.map((graduation) => (
        <Box
          key={graduation.key}
          component="span"
          sx={labelSx(graduation.labelTopPercent, gap, fontSize)}
        >
          {graduation.label}
        </Box>
      ))}
    </Box>
  );
}
