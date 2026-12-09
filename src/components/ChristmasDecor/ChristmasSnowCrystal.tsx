import Box from "@mui/material/Box";
import { CRYSTAL_PATH } from "./christmasGeometry";
import type { ChristmasSnowflakeSpec } from "./christmasSceneTypes";
import { flakeCrystalSx } from "./snowSx";

interface ChristmasSnowCrystalProps {
  spec: ChristmasSnowflakeSpec;
  animated: boolean;
}

export function ChristmasSnowCrystal({ spec, animated }: ChristmasSnowCrystalProps) {
  return (
    <Box component="span" sx={flakeCrystalSx(spec, animated)}>
      <svg viewBox="-12 -12 24 24">
        <g fill="none" strokeLinecap="round">
          <path data-part="halo" d={CRYSTAL_PATH} strokeWidth="7" strokeOpacity="0.3" />
          <path data-part="halo" d={CRYSTAL_PATH} strokeWidth="4" strokeOpacity="0.55" />
          <path d={CRYSTAL_PATH} stroke="currentColor" strokeWidth="1.4" />
        </g>
      </svg>
    </Box>
  );
}
