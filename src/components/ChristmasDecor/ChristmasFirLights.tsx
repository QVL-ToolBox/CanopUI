import Box from "@mui/material/Box";
import { BULB_TONES } from "./christmasGeometry";
import type { FirLights } from "./firGeometry";
import { chaseFrameSx, chaseSlot } from "./lightsSx";

interface ChristmasFirLightsProps {
  lights: FirLights;
  mirrored: boolean;
  chasing: boolean;
}

export function ChristmasFirLights({ lights, mirrored, chasing }: ChristmasFirLightsProps) {
  const frames = chasing ? lights.frames : lights.frames.slice(0, 1);
  return (
    <>
      {frames.map((frame, index) => (
        <Box
          key={`frame-${index}`}
          component="svg"
          viewBox="0 0 60 100"
          sx={chaseFrameSx(chaseSlot(index, mirrored), chasing)}
        >
          {BULB_TONES.map((tone) => (
            <path key={`wide-${tone}`} data-halo={tone} d={frame.wide[tone]} />
          ))}
          {BULB_TONES.map((tone) => (
            <path key={`halo-${tone}`} data-halo={tone} d={frame.halos[tone]} />
          ))}
          {BULB_TONES.map((tone) => (
            <path key={`bulb-${tone}`} data-bulb={tone} d={frame.bulbs[tone]} />
          ))}
        </Box>
      ))}
    </>
  );
}
