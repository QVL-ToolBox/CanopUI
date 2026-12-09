import type { CSSObject } from "@mui/material/styles";
import { keyframes, loop, when } from "../_shared/decorMotion";
import type { ChristmasFlyingGait, FlyingLimbName } from "./christmasSceneTypes";

const STRIDE = 0.9;
const BODY_BOUND = "canop-christmas-bound-body";

type StridePhase = "push" | "soar" | "gather" | "unfold";

type LegSegment = "upper" | "lower";

type LimbAngles = Record<LegSegment, number>;

interface StridePose {
  stop: string;
  easing: string;
  lift: number;
  pitch: number;
  fore: LimbAngles;
  hind: LimbAngles;
}

const STRIDE_POSES: Record<StridePhase, StridePose> = {
  push: {
    stop: "0%, 100%",
    easing: "cubic-bezier(0.2, 0.75, 0.35, 1)",
    lift: 1,
    pitch: -6,
    fore: { upper: -50, lower: 6 },
    hind: { upper: 50, lower: 22 },
  },
  soar: {
    stop: "28%",
    easing: "cubic-bezier(0.45, 0, 0.55, 1)",
    lift: -2.6,
    pitch: -1.5,
    fore: { upper: -40, lower: 120 },
    hind: { upper: 25, lower: -30 },
  },
  gather: {
    stop: "56%",
    easing: "cubic-bezier(0.3, 0.6, 0.45, 1)",
    lift: -0.6,
    pitch: 5,
    fore: { upper: 18, lower: 45 },
    hind: { upper: -20, lower: -40 },
  },
  unfold: {
    stop: "78%",
    easing: "cubic-bezier(0.55, 0, 0.5, 1)",
    lift: 1.4,
    pitch: 1.5,
    fore: { upper: -15, lower: 75 },
    hind: { upper: 15, lower: -35 },
  },
};

const STRIDE_PHASES = Object.values(STRIDE_POSES);
const LIMBS: FlyingLimbName[] = ["fore", "hind"];
const SEGMENTS: LegSegment[] = ["upper", "lower"];
const LEG_PARTS = LIMBS.flatMap((limb) => SEGMENTS.map((segment) => ({ limb, segment })));

const segmentAttribute: Record<LegSegment, string> = {
  upper: "data-limb",
  lower: "data-joint",
};

const gaitLead: Record<ChristmasFlyingGait, number> = {
  stretch: 0.3,
  gather: 0.15,
  leap: 0,
};

const restingPhase: Record<ChristmasFlyingGait, StridePhase> = {
  leap: "soar",
  gather: "gather",
  stretch: "push",
};

function rounded(value: number): number {
  return Number(value.toFixed(4));
}

function bodyPose({ lift, pitch }: StridePose): string {
  const radians = (pitch * Math.PI) / 180;
  const cos = rounded(Math.cos(radians));
  const sin = rounded(Math.sin(radians));
  return `matrix(${cos}, ${sin}, ${-sin}, ${cos}, 0, ${lift})`;
}

function turn(degrees: number): string {
  return `rotate(${degrees}deg)`;
}

function segmentBound(limb: FlyingLimbName, segment: LegSegment): string {
  return `canop-christmas-bound-${limb}-${segment}`;
}

function strideKeyframes(name: string, poseOf: (pose: StridePose) => string): CSSObject {
  return keyframes(
    name,
    Object.fromEntries(
      STRIDE_PHASES.map((pose) => [
        pose.stop,
        { transform: poseOf(pose), animationTimingFunction: pose.easing },
      ]),
    ),
  );
}

const SEGMENT_KEYFRAMES = LEG_PARTS.map(({ limb, segment }) =>
  strideKeyframes(segmentBound(limb, segment), (pose) => turn(pose[limb][segment])),
);

const BOUND_KEYFRAMES: CSSObject = SEGMENT_KEYFRAMES.reduce<CSSObject>(
  (all, frames) => ({ ...all, ...frames }),
  strideKeyframes(BODY_BOUND, bodyPose),
);

function stride(name: string, gait: ChristmasFlyingGait): string {
  return loop(name, STRIDE, -gaitLead[gait] * STRIDE, "normal", "linear");
}

function segmentSx(
  limb: FlyingLimbName,
  segment: LegSegment,
  gait: ChristmasFlyingGait,
  galloping: boolean,
): [string, CSSObject] {
  const rest = STRIDE_POSES[restingPhase[gait]][limb][segment];
  return [
    `& [${segmentAttribute[segment]}='${limb}']`,
    {
      transform: turn(rest),
      ...when(galloping, { animation: stride(segmentBound(limb, segment), gait) }),
    },
  ];
}

function gaitSx(gait: ChristmasFlyingGait, galloping: boolean): CSSObject {
  return {
    "& [data-bound]": when(galloping, { animation: stride(BODY_BOUND, gait) }),
    ...Object.fromEntries(
      LEG_PARTS.map(({ limb, segment }) => segmentSx(limb, segment, gait, galloping)),
    ),
  };
}

export function teamBoundSx(galloping: boolean, gaits: ChristmasFlyingGait[]): CSSObject {
  return {
    ...when(galloping, BOUND_KEYFRAMES),
    ...Object.fromEntries(
      gaits.map((gait) => [`& [data-gait='${gait}']`, gaitSx(gait, galloping)]),
    ),
  };
}
