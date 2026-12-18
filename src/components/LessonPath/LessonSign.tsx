import Box from "@mui/material/Box";
import { Icon, type CanopIconName, type CanopIconSize } from "../Icon";
import { haloSx, signFaceSx, signGlyphSx, signLayerSx, signRootSx } from "./lessonPathSx";
import type { CanopLessonSign, CanopLessonStatus } from "./lessonPathTypes";
import {
  SIGN_DEPTH,
  SIGN_INNER_SCALE,
  SIGN_VIEWBOX_SIZE,
  glyphShiftPercent,
} from "./lessonSignGeometry";
import { lessonSignColors } from "./lessonSignPalette";
import { LessonSignShape } from "./LessonSignShape";
import type { ReactNode } from "react";

const GLYPH: Record<CanopLessonStatus, CanopIconName> = {
  done: "check",
  current: "play",
  locked: "lock",
};

const GLYPH_SIZE: Record<CanopLessonSign, CanopIconSize> = {
  diamond: "lg",
  triangle: "md",
  octagon: "lg",
  disc: "lg",
};

const EDGE_VIEWBOX = `0 0 ${SIGN_VIEWBOX_SIZE} ${SIGN_VIEWBOX_SIZE + SIGN_DEPTH}`;
const FACE_VIEWBOX = `0 0 ${SIGN_VIEWBOX_SIZE} ${SIGN_VIEWBOX_SIZE}`;

interface LessonSignProps {
  sign: CanopLessonSign;
  status: CanopLessonStatus;
  play: boolean;
  children?: ReactNode;
}

export function LessonSign({ sign, status, play, children }: LessonSignProps) {
  const colors = lessonSignColors(sign, status);
  const current = status === "current";

  return (
    <Box aria-hidden data-sign={sign} sx={signRootSx(current)}>
      {current ? <Box sx={haloSx(play)} /> : null}
      <Box component="svg" viewBox={EDGE_VIEWBOX} sx={signLayerSx(true)}>
        <LessonSignShape sign={sign} fill={colors.edge} offsetY={SIGN_DEPTH} />
      </Box>
      <Box data-sign-face sx={signFaceSx()}>
        <Box component="svg" viewBox={FACE_VIEWBOX} sx={signLayerSx(false)}>
          <LessonSignShape sign={sign} fill={colors.rim} />
          <LessonSignShape sign={sign} fill={colors.face} scale={SIGN_INNER_SCALE[sign]} />
        </Box>
        <Box sx={signGlyphSx(glyphShiftPercent(sign), colors.glyph)}>
          <Icon name={GLYPH[status]} variant="solid" size={GLYPH_SIZE[sign]} />
        </Box>
      </Box>
      {children}
    </Box>
  );
}
