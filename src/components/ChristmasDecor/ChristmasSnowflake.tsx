import Box from "@mui/material/Box";
import { ChristmasSnowCrystal } from "./ChristmasSnowCrystal";
import type { ChristmasSnowflakeSpec } from "./christmasSceneTypes";
import { flakeDotSx, flakeSx } from "./snowSx";

interface ChristmasSnowflakeProps {
  spec: ChristmasSnowflakeSpec;
  animated: boolean;
}

export function ChristmasSnowflake({ spec, animated }: ChristmasSnowflakeProps) {
  return (
    <Box sx={flakeSx(spec, animated)}>
      {spec.crystal ? (
        <ChristmasSnowCrystal spec={spec} animated={animated} />
      ) : (
        <Box component="span" sx={flakeDotSx()} />
      )}
    </Box>
  );
}
