import SvgIcon from "@mui/material/SvgIcon";
import { motion } from "framer-motion";
import { squirclePath } from "../../squircle";
import { useCheckboxIconMotion, type CheckboxIconLayerMotion } from "./useCheckboxIconMotion";

export type CanopCheckboxIconState = "empty" | "checked" | "indeterminate";

export interface SquircleCheckboxIconProps {
  state: CanopCheckboxIconState;
}

interface CheckboxMarkProps {
  path: string;
  layer: CheckboxIconLayerMotion;
}

const BOX_INSET = 3;
const BOX_SIZE = 18;
const BOX_RADIUS = 8;
const STROKE = 2;
const MARK_STROKE = 2.2;

const CHECK_PATH = "M 4 9.4 L 7.3 12.7 L 14 5.6";
const DASH_PATH = "M 4.5 9 L 13.5 9";

const outline = squirclePath(BOX_SIZE - STROKE, BOX_SIZE - STROKE, BOX_RADIUS - STROKE / 2);
const solid = squirclePath(BOX_SIZE, BOX_SIZE, BOX_RADIUS);

function CheckboxMark({ path, layer }: CheckboxMarkProps) {
  return (
    <motion.path
      {...layer}
      d={path}
      fill="none"
      stroke="var(--canop-palette-primary-contrastText)"
      strokeWidth={MARK_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function SquircleCheckboxIcon({ state }: SquircleCheckboxIconProps) {
  const layers = useCheckboxIconMotion(state);

  return (
    <SvgIcon viewBox="0 0 24 24">
      <g transform={`translate(${BOX_INSET} ${BOX_INSET})`}>
        <motion.g {...layers.outline}>
          <path
            d={outline}
            transform={`translate(${STROKE / 2} ${STROKE / 2})`}
            fill="none"
            stroke="currentColor"
            strokeWidth={STROKE}
          />
        </motion.g>
        <motion.path {...layers.solid} d={solid} fill="currentColor" />
        <CheckboxMark path={CHECK_PATH} layer={layers.check} />
        <CheckboxMark path={DASH_PATH} layer={layers.dash} />
      </g>
    </SvgIcon>
  );
}
