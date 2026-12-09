import type { FlyingLimbName } from "./christmasSceneTypes";
import { flyerLegs } from "./flyerLegs";

interface ChristmasFlyingLimbProps {
  limb: FlyingLimbName;
}

export function ChristmasFlyingLimb({ limb }: ChristmasFlyingLimbProps) {
  const leg = flyerLegs[limb];
  return (
    <g transform={leg.placement}>
      <g data-limb={limb}>
        <path data-part="flyerFar" d={leg.upper.far} strokeWidth="1.05" />
        <path data-part="flyerLeg" d={leg.upper.near} strokeWidth="1.2" />
        <g transform={leg.bend}>
          <g data-joint={limb}>
            <path data-part="flyerFar" d={leg.lower.far} strokeWidth="1.05" />
            <path data-part="flyerLeg" d={leg.lower.near} strokeWidth="1.2" />
          </g>
        </g>
      </g>
    </g>
  );
}
