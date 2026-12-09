import Box from "@mui/material/Box";
import { memo } from "react";
import { decorLayerSx } from "../_shared/decorLayerSx";
import { useDecorLayerPause } from "../_shared/useDecorLayerPause";
import { ChristmasLandscape } from "./ChristmasLandscape";
import type { ChristmasSnowflakeSpec } from "./christmasSceneTypes";
import { ChristmasSnowflake } from "./ChristmasSnowflake";
import { starFieldSx } from "./skySx";
import type { ChristmasDecorState } from "./useChristmasDecor";

function snowfall(flakes: ChristmasSnowflakeSpec[], animated: boolean) {
  return flakes.map((flake) => (
    <ChristmasSnowflake key={flake.id} spec={flake} animated={animated} />
  ));
}

export const ChristmasSceneLayer = memo(function ChristmasSceneLayer({
  scene,
  animated,
  tabHidden,
  revealed,
  starry,
  toneVariables,
}: ChristmasDecorState) {
  const { ref, paused } = useDecorLayerPause(tabHidden);

  return (
    <Box
      ref={ref}
      aria-hidden="true"
      data-paused={paused ? "true" : "false"}
      sx={[decorLayerSx({ scope: "viewport", paused, revealed }), toneVariables]}
    >
      {revealed ? (
        <>
          {starry
            ? scene.stars.map((group) => (
                <Box key={group.id} component="svg" sx={starFieldSx(group, animated)}>
                  {group.stars.map((star) => (
                    <circle
                      key={star.id}
                      cx={star.cx}
                      cy={star.cy}
                      r={star.radius}
                      opacity={star.brightness}
                    />
                  ))}
                </Box>
              ))
            : null}
          {snowfall(scene.snow.far, animated)}
          <ChristmasLandscape firs={scene.firs} snowman={scene.snowman} animated={animated} />
          {snowfall(scene.snow.mid, animated)}
          {snowfall(scene.snow.near, animated)}
        </>
      ) : null}
    </Box>
  );
});
