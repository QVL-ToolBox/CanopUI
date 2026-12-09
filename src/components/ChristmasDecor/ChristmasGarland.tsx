import Box from "@mui/material/Box";
import { useId, type ReactNode } from "react";
import { BULB_TONES } from "./christmasGeometry";
import type {
  ChristmasBulbTone,
  ChristmasGarlandFrameSpec,
  ChristmasGarlandSpec,
  ChristmasHaloSpec,
} from "./christmasSceneTypes";
import { GARLAND_HALO_RADII, GARLAND_TILE } from "./garlandGeometry";
import { chaseFrameSx, garlandSx } from "./lightsSx";

const UNSAFE_ID_CHARACTERS = /[^a-zA-Z0-9_-]/g;

function glowId(garlandId: string, tone: ChristmasBulbTone): string {
  return `${garlandId}-glow-${tone}`;
}

interface GarlandTileProps {
  id: string;
  children: ReactNode;
}

function GarlandTile({ id, children }: GarlandTileProps) {
  return (
    <>
      <pattern
        id={id}
        patternUnits="userSpaceOnUse"
        viewBox={GARLAND_TILE.viewBox}
        width={GARLAND_TILE.width}
        height={GARLAND_TILE.height}
      >
        {children}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </>
  );
}

interface GarlandHalosProps {
  garlandId: string;
  halos: ChristmasHaloSpec[];
  radius: number;
}

function GarlandHalos({ garlandId, halos, radius }: GarlandHalosProps) {
  return (
    <>
      {halos.map((halo) => (
        <circle
          key={halo.id}
          cx={halo.cx}
          cy={halo.cy}
          r={radius}
          fill={`url(#${glowId(garlandId, halo.tone)})`}
        />
      ))}
    </>
  );
}

interface GarlandFrameProps {
  garlandId: string;
  frame: ChristmasGarlandFrameSpec;
  slot: number;
  chasing: boolean;
}

function GarlandFrame({ garlandId, frame, slot, chasing }: GarlandFrameProps) {
  return (
    <Box component="svg" sx={chaseFrameSx(slot, chasing)}>
      <GarlandTile id={`${garlandId}-${frame.id}`}>
        <GarlandHalos garlandId={garlandId} halos={frame.halos} radius={GARLAND_HALO_RADII.wide} />
        <GarlandHalos garlandId={garlandId} halos={frame.halos} radius={GARLAND_HALO_RADII.core} />
        {BULB_TONES.map((tone) => (
          <path key={tone} data-bulb={tone} d={frame.bulbs[tone]} />
        ))}
      </GarlandTile>
    </Box>
  );
}

interface ChristmasGarlandProps {
  spec: ChristmasGarlandSpec;
  animated: boolean;
}

export function ChristmasGarland({ spec, animated }: ChristmasGarlandProps) {
  const garlandId = `canop-christmas-garland-${useId().replace(UNSAFE_ID_CHARACTERS, "")}`;
  const frames = animated ? spec.frames : spec.frames.slice(0, 1);
  return (
    <Box sx={garlandSx}>
      <svg>
        {BULB_TONES.map((tone) => (
          <radialGradient key={tone} id={glowId(garlandId, tone)} data-glow={tone}>
            <stop offset="0" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
        ))}
        <GarlandTile id={`${garlandId}-wire`}>
          <path data-part="wire" d={spec.wire} />
          <path data-part="hook" d={spec.hooks} />
          <path data-part="socket" d={spec.sockets} />
          <path data-part="unlit" d={spec.unlit} />
        </GarlandTile>
      </svg>
      {frames.map((frame, slot) => (
        <GarlandFrame
          key={frame.id}
          garlandId={garlandId}
          frame={frame}
          slot={slot}
          chasing={animated}
        />
      ))}
      <svg>
        <GarlandTile id={`${garlandId}-glints`}>
          <path data-part="glint" d={spec.glints} />
        </GarlandTile>
      </svg>
    </Box>
  );
}
