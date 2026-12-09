import { DecorOverlayLayer } from "../_shared/DecorOverlayLayer";
import type {
  CanopHalloweenDecorScope,
  HalloweenSpiderSpec,
  HalloweenWitchSpec,
} from "./halloweenSceneTypes";
import { HalloweenSpider } from "./HalloweenSpider";
import { HalloweenWitch } from "./HalloweenWitch";

interface HalloweenOverlayLayerProps {
  witch: HalloweenWitchSpec;
  spiders: HalloweenSpiderSpec[];
  scope: CanopHalloweenDecorScope;
  animated: boolean;
  tabHidden: boolean;
  revealed: boolean;
  zIndex: number;
  toneVariables: Record<string, string>;
}

export function HalloweenOverlayLayer({
  witch,
  spiders,
  scope,
  animated,
  tabHidden,
  revealed,
  zIndex,
  toneVariables,
}: HalloweenOverlayLayerProps) {
  return (
    <DecorOverlayLayer
      scope={scope}
      tabHidden={tabHidden}
      revealed={revealed}
      zIndex={zIndex}
      toneVariables={toneVariables}
    >
      {spiders.map((spec) => (
        <HalloweenSpider key={spec.id} spec={spec} animated={animated} />
      ))}
      {animated ? <HalloweenWitch spec={witch} /> : null}
    </DecorOverlayLayer>
  );
}
