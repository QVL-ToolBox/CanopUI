import { DecorOverlayLayer } from "../_shared/DecorOverlayLayer";
import { ChristmasGarland } from "./ChristmasGarland";
import { ChristmasSleigh } from "./ChristmasSleigh";
import { useChristmasOverlay } from "./useChristmasOverlay";

export function ChristmasSeasonOverlay() {
  const { garland, sleigh, animated, tabHidden, revealed, zIndex, toneVariables } =
    useChristmasOverlay();

  return (
    <DecorOverlayLayer
      scope="viewport"
      tabHidden={tabHidden}
      revealed={revealed}
      zIndex={zIndex}
      toneVariables={toneVariables}
    >
      <ChristmasGarland spec={garland} animated={animated} />
      {animated ? <ChristmasSleigh spec={sleigh} /> : null}
    </DecorOverlayLayer>
  );
}
