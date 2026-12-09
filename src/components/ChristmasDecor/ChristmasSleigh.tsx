import Box from "@mui/material/Box";
import { ChristmasFlyingReindeer } from "./ChristmasFlyingReindeer";
import { SLEIGH_TRAIL_SPARKS } from "./christmasGeometry";
import { ChristmasSanta } from "./ChristmasSanta";
import type { ChristmasFlyingGait, ChristmasSleighSpec } from "./christmasSceneTypes";
import { teamBoundSx } from "./flyerBoundSx";
import { sleighArcSx, sleighFigureSx, sleighPitchSx, sleighTrackSx } from "./skySx";

const TRAIL_STREAK = "M12.6 30.8C9.4 30 6 31.6 2.6 30.4";
const HARNESS =
  "M44.2 21C50.4 22 57.8 20.2 63.8 17.6C71.6 18.8 79.8 18.4 87.3 16C95 17 103 16.4 110.8 13.7";
const REINS = "M39.8 16.2C46 16.4 52 15 57.6 14.6C62.6 14.2 66.8 14.8 70 15.6";
const RUNNER =
  "M11 32.4C11.4 33.6 12.4 34.4 14 34.4H44C47.4 34.4 49.6 32.6 49.6 30C49.6 27.8 47.8 26.6 46.2 27.2C44.8 27.8 44.8 29.8 46.2 30.2C47.2 30.5 47.8 29.6 47.4 28.8";
const STRUTS =
  "M18.6 30.6C19 32 18.4 33.4 17.4 34.4M28 31.3C28.4 32.6 27.8 33.6 27.4 34.4M37.4 30.4C37.8 31.8 38.6 33.2 39.6 34.4";
const ARCHES = "M18.2 33C21.4 31.6 24.8 31.6 27.8 33M27.8 33C31 31.6 34.6 31.6 38.4 33";
const SHELL =
  "M17.6 30.2C15.6 29.4 14.4 27 14.2 24.2C14 21.2 14.4 18.2 15.4 16C16.2 14.4 17.8 13.6 19.4 14C20.8 14.4 21.4 15.8 22.2 17.4C23 19 24.6 19.8 27 19.9H34.6C37.4 19.9 39.6 18.8 41 16.6C42 15 42.2 13.2 41.6 11.8C41.2 10.8 41.8 9.8 43 9.8C44.6 9.8 45.6 11 45.4 12.8C45.3 14.6 44.4 16.4 44.2 18.4C44 20.8 44.4 23.2 43.4 25.6C42.4 27.8 40.8 29.4 38.6 30C32.6 31.6 23.6 31.6 17.6 30.2Z";
const TRIM =
  "M15.6 17.2C15.2 21 15.8 25.6 18 28.2C23.6 29.8 32.4 29.8 38 28.4C40.8 26 42.4 22 42.8 17.4";
const FLOURISH = "M22.6 25.8C24.4 22.6 28.8 22.4 31.4 24.4C33.2 25.8 31.4 27.6 29.8 26.4";
const SCROLLS =
  "M43.2 12.8C42.4 12.6 42.2 11.6 42.9 11.1C43.7 10.6 44.6 11.3 44.2 12.1M15.4 16.2C14 15.6 12.8 16.4 13 17.6C13.2 18.6 14.4 18.8 14.8 18";

const TEAM: { gait: ChristmasFlyingGait; placement: string }[] = [
  { gait: "leap", placement: "translate(48.4 9.6)" },
  { gait: "gather", placement: "translate(71.9 8)" },
  { gait: "stretch", placement: "translate(95.4 6.2) rotate(-5 10 8)" },
];

const TEAM_GAITS = TEAM.map(({ gait }) => gait);

interface ChristmasSleighProps {
  spec: ChristmasSleighSpec;
}

export function ChristmasSleigh({ spec }: ChristmasSleighProps) {
  return (
    <Box sx={sleighTrackSx(spec)}>
      <Box sx={sleighArcSx(spec)}>
        <Box sx={sleighPitchSx(spec)}>
          <Box component="span" sx={[sleighFigureSx(), teamBoundSx(spec.galloping, TEAM_GAITS)]}>
            <svg viewBox="0 0 120 40">
              <path data-part="trail" d={TRAIL_STREAK} strokeWidth="0.5" />
              <path data-part="spark" d={SLEIGH_TRAIL_SPARKS} />
              <path data-part="line" d={HARNESS} strokeWidth="0.45" />
              <path data-part="gilt" d={STRUTS} strokeWidth="0.8" />
              <path data-part="gilt" d={ARCHES} strokeWidth="0.5" />
              <path data-part="gilt" d={RUNNER} strokeWidth="1.1" />
              <ChristmasSanta />
              <path data-part="shell" d={SHELL} />
              <path data-part="gilt" d={TRIM} strokeWidth="0.55" />
              <path data-part="gilt" d={FLOURISH} strokeWidth="0.5" />
              <path data-part="gilt" d={SCROLLS} strokeWidth="0.7" />
              {TEAM.map(({ gait, placement }) => (
                <ChristmasFlyingReindeer key={gait} gait={gait} placement={placement} />
              ))}
              <path data-part="line" d={REINS} strokeWidth="0.4" />
            </svg>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
