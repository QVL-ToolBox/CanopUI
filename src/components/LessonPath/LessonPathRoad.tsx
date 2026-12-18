import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { roadEntrance } from "./lessonPathMotion";
import { roadSvgSx } from "./lessonPathSx";

const VERGE = "color-mix(in srgb, var(--canop-palette-primary-main) 20%, transparent)";
const ASPHALT =
  "color-mix(in srgb, var(--canop-palette-text-primary) 76%, var(--canop-palette-background-default))";
const LANE = "var(--canop-palette-background-default)";
const TRAVELED_LANE = "var(--canop-palette-accent-main)";

const VERGE_WIDTH = 3.75;
const ASPHALT_WIDTH = 2.75;
const LANE_WIDTH = 0.2;
const TRAVELED_LANE_WIDTH = 0.34;
const LANE_DASHES = "0.9 0.8";

interface LessonPathRoadProps {
  width: number;
  height: number;
  road: string;
  traveled: string;
  play: boolean;
}

export function LessonPathRoad({ width, height, road, traveled, play }: LessonPathRoadProps) {
  return (
    <Box
      component="svg"
      aria-hidden
      focusable="false"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMinYMin meet"
      sx={roadSvgSx()}
    >
      <motion.g {...roadEntrance(play, false)} fill="none" strokeLinecap="round">
        <path d={road} stroke={VERGE} strokeWidth={VERGE_WIDTH} />
        <path d={road} stroke={ASPHALT} strokeWidth={ASPHALT_WIDTH} />
        <path d={road} stroke={LANE} strokeWidth={LANE_WIDTH} strokeDasharray={LANE_DASHES} />
      </motion.g>
      {traveled ? (
        <motion.g {...roadEntrance(play, true)} fill="none" strokeLinecap="round">
          <path
            data-traveled
            d={traveled}
            stroke={TRAVELED_LANE}
            strokeWidth={TRAVELED_LANE_WIDTH}
          />
        </motion.g>
      ) : null}
    </Box>
  );
}
