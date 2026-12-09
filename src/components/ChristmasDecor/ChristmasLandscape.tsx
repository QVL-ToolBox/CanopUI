import Box from "@mui/material/Box";
import { ChristmasFir } from "./ChristmasFir";
import type { ChristmasScene } from "./christmasSceneTypes";
import { ChristmasSnowman } from "./ChristmasSnowman";
import { bankSx, groundSx, groundUnderBarSx } from "./landscapeSx";

const FAR_BANK_EDGE =
  "M0 14C60 8 120 6 190 11C260 16 320 9 400 10C480 11 540 17 620 14C700 11 770 6 850 9C910 11 960 14 1000 12";
const NEAR_BANK_EDGE =
  "M0 26C80 21 150 23 230 27C320 31 390 24 480 24C580 24 650 30 740 28C830 26 910 22 1000 25";
const CLOSED_BANK = "V40H0Z";

interface ChristmasLandscapeProps {
  firs: ChristmasScene["firs"];
  snowman: ChristmasScene["snowman"];
  animated: boolean;
}

export function ChristmasLandscape({ firs, snowman, animated }: ChristmasLandscapeProps) {
  return (
    <>
      <Box sx={groundUnderBarSx()} />
      <Box sx={groundSx}>
        <Box component="svg" viewBox="0 0 1000 40" preserveAspectRatio="none" sx={bankSx("far")}>
          <path data-part="fill" d={`${FAR_BANK_EDGE}${CLOSED_BANK}`} />
          <path data-part="edge" d={FAR_BANK_EDGE} />
        </Box>
        {firs.far.map((spec) => (
          <ChristmasFir key={spec.id} spec={spec} animated={animated} />
        ))}
        {firs.near.map((spec) => (
          <ChristmasFir key={spec.id} spec={spec} animated={animated} />
        ))}
        <Box component="svg" viewBox="0 0 1000 40" preserveAspectRatio="none" sx={bankSx("near")}>
          <path data-part="fill" d={`${NEAR_BANK_EDGE}${CLOSED_BANK}`} />
          <path data-part="edge" d={NEAR_BANK_EDGE} />
        </Box>
        <ChristmasSnowman spec={snowman} />
      </Box>
    </>
  );
}
