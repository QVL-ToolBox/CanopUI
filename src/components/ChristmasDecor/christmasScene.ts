import type { DecorBudget } from "../_shared/decorLayerSx";
import { byTone, CHASE_FRAMES, chasedTone } from "./christmasGeometry";
import type {
  ChristmasBulbTone,
  ChristmasDepth,
  ChristmasFirSpec,
  ChristmasGarlandFrameSpec,
  ChristmasGarlandSpec,
  ChristmasHaloSpec,
  ChristmasScene,
  ChristmasSnowflakeSpec,
  ChristmasSnowmanSpec,
  ChristmasStarGroupSpec,
  ChristmasStarSpec,
} from "./christmasSceneTypes";
import {
  garlandBulbs,
  garlandGlints,
  garlandTile,
  haloCenter,
  type GarlandBulb,
} from "./garlandGeometry";

const GOLDEN_RATIO_CONJUGATE = 0.618034;
const SILVER_STEP = 0.382;
const EDGE_BAND_WIDTH = 22;

interface SnowPlane {
  count: Record<DecorBudget, number>;
  minSize: number;
  sizeRange: number;
  opacity: number;
  fall: number;
  fallStep: number;
  offset: number;
  edgesOnly: boolean;
}

const snowPlanes: Record<ChristmasDepth, SnowPlane> = {
  far: {
    count: { full: 14, lite: 7 },
    minSize: 0.16,
    sizeRange: 0.12,
    opacity: 0.55,
    fall: 24,
    fallStep: 1.7,
    offset: 0.11,
    edgesOnly: false,
  },
  mid: {
    count: { full: 12, lite: 6 },
    minSize: 0.28,
    sizeRange: 0.16,
    opacity: 0.75,
    fall: 16.5,
    fallStep: 1.3,
    offset: 0.47,
    edgesOnly: false,
  },
  near: {
    count: { full: 10, lite: 5 },
    minSize: 0.5,
    sizeRange: 0.3,
    opacity: 0.9,
    fall: 11,
    fallStep: 1.1,
    offset: 0.73,
    edgesOnly: true,
  },
};

const starCounts: Record<DecorBudget, number> = { full: 22, lite: 12 };

const starShimmers = [
  { shimmer: 5.5, delay: 0 },
  { shimmer: 7.1, delay: -2.4 },
  { shimmer: 8.6, delay: -5.1 },
];

const STAR_FIELD_HEIGHT = 40;

const garlandBulbCounts: Record<DecorBudget, number[]> = {
  full: [8, 9, 7],
  lite: [4, 4, 4],
};

const MOBILE_GAP = "0.125rem";
const LITE_RIGHT_FIR_INSET = "1.5%";
const LITE_RIGHT_FIR_SIZE = "clamp(2.75rem, 6.6vw, 5.5rem)";
const MOBILE_SNOWMAN_SIZE = "1.875rem";

function beside(...lengths: string[]): string {
  return `calc(${lengths.join(" + ")})`;
}

const MOBILE_SNOWMAN_INSET = beside(LITE_RIGHT_FIR_INSET, LITE_RIGHT_FIR_SIZE, MOBILE_GAP);
const MOBILE_BACK_FIR_INSET = beside(
  LITE_RIGHT_FIR_INSET,
  LITE_RIGHT_FIR_SIZE,
  MOBILE_GAP,
  MOBILE_SNOWMAN_SIZE,
  MOBILE_GAP,
);

const SNOWMAN_ON_MOBILE = {
  insetOnMobile: MOBILE_SNOWMAN_INSET,
  sizeOnMobile: MOBILE_SNOWMAN_SIZE,
};

const snowmen: Record<DecorBudget, ChristmasSnowmanSpec> = {
  full: {
    side: "right",
    inset: "8.9%",
    size: "clamp(1.75rem, 2.6vw, 2.5rem)",
    ...SNOWMAN_ON_MOBILE,
  },
  lite: {
    side: "right",
    inset: "9%",
    size: "clamp(1.5rem, 2.2vw, 2.125rem)",
    ...SNOWMAN_ON_MOBILE,
  },
};

const groveFirs: Record<DecorBudget, ChristmasFirSpec[]> = {
  full: [
    {
      id: "fir-left-back",
      side: "left",
      inset: "6.5%",
      size: "clamp(2rem, 3.6vw, 3.25rem)",
      depth: "far",
      shape: "fir",
      mirrored: true,
      strands: 0,
    },
    {
      id: "fir-left-back-tiny",
      side: "left",
      inset: "-0.5%",
      size: "clamp(1.75rem, 3vw, 2.75rem)",
      depth: "far",
      shape: "spruce",
      mirrored: false,
      strands: 0,
    },
    {
      id: "fir-right-back",
      side: "right",
      inset: "8%",
      size: "clamp(2rem, 3.4vw, 3rem)",
      depth: "far",
      shape: "spruce",
      mirrored: true,
      strands: 0,
    },
    {
      id: "fir-left-tall",
      side: "left",
      inset: "1.5%",
      size: "clamp(3rem, 6vw, 5.5rem)",
      depth: "near",
      shape: "spruce",
      mirrored: false,
      strands: 2,
    },
    {
      id: "fir-left-low",
      side: "left",
      inset: "10.5%",
      size: "clamp(2.25rem, 3.8vw, 3.5rem)",
      depth: "near",
      shape: "fir",
      mirrored: false,
      strands: 1,
    },
    {
      id: "fir-right-tall",
      side: "right",
      inset: "2%",
      size: "clamp(3.25rem, 6.6vw, 6rem)",
      depth: "near",
      shape: "fir",
      mirrored: true,
      strands: 2,
    },
    {
      id: "fir-right-low",
      side: "right",
      inset: "12.5%",
      size: "clamp(1.75rem, 3vw, 2.75rem)",
      depth: "near",
      shape: "spruce",
      mirrored: false,
      strands: 0,
    },
  ],
  lite: [
    {
      id: "fir-left-back",
      side: "left",
      inset: "10%",
      size: "clamp(1.75rem, 3.6vw, 3rem)",
      depth: "far",
      shape: "fir",
      mirrored: true,
      strands: 0,
    },
    {
      id: "fir-right-back",
      side: "right",
      inset: "11%",
      insetOnMobile: MOBILE_BACK_FIR_INSET,
      size: "clamp(1.75rem, 3.4vw, 2.75rem)",
      depth: "far",
      shape: "spruce",
      mirrored: true,
      strands: 0,
    },
    {
      id: "fir-left-tall",
      side: "left",
      inset: "1%",
      size: "clamp(2.5rem, 6vw, 5rem)",
      depth: "near",
      shape: "spruce",
      mirrored: false,
      strands: 1,
    },
    {
      id: "fir-right-tall",
      side: "right",
      inset: LITE_RIGHT_FIR_INSET,
      size: LITE_RIGHT_FIR_SIZE,
      depth: "near",
      shape: "fir",
      mirrored: true,
      strands: 1,
    },
  ],
};

function percent(value: number): string {
  return `${value.toFixed(2)}%`;
}

function rem(value: number): string {
  return `${value.toFixed(3)}rem`;
}

function fraction(index: number, step: number, offset: number): number {
  return (index * step + offset) % 1;
}

function generate<T>(count: number, build: (index: number) => T): T[] {
  return Array.from({ length: count }, (_, index) => build(index));
}

function edgeColumn(index: number, spread: number): number {
  const reach = spread * EDGE_BAND_WIDTH;
  return index % 2 === 0 ? 1 + reach : 99 - EDGE_BAND_WIDTH + reach;
}

function snowflake(depth: ChristmasDepth, index: number): ChristmasSnowflakeSpec {
  const plane = snowPlanes[depth];
  const spread = fraction(index, GOLDEN_RATIO_CONJUGATE, plane.offset);
  const fall = plane.fall + (index % 4) * plane.fallStep;
  const crystal = depth === "near" && index % 2 === 0;
  const size = plane.minSize + fraction(index, SILVER_STEP, plane.offset) * plane.sizeRange;
  return {
    id: `snow-${depth}-${index}`,
    depth,
    crystal,
    left: percent(plane.edgesOnly ? edgeColumn(index, spread) : 1 + spread * 97),
    size: rem(crystal ? size * 1.7 : size),
    opacity: plane.opacity,
    fall,
    sway: 3.4 + (index % 3) * 0.9,
    spin: 14 + (index % 3) * 4,
    delay: -fall * fraction(index, SILVER_STEP, plane.offset + 0.29),
    restY: percent(4 + fraction(index, SILVER_STEP, plane.offset + 0.5) * 82),
  };
}

function snowPlane(depth: ChristmasDepth, budget: DecorBudget): ChristmasSnowflakeSpec[] {
  return generate(snowPlanes[depth].count[budget], (index) => snowflake(depth, index));
}

function star(index: number): ChristmasStarSpec {
  const depth = fraction(index, SILVER_STEP, 0.19);
  return {
    id: `star-${index}`,
    cx: percent(2 + fraction(index, GOLDEN_RATIO_CONJUGATE, 0.05) * 96),
    cy: percent(((2 + depth * 36) / STAR_FIELD_HEIGHT) * 100),
    radius: `${(0.05 + depth * 0.06).toFixed(3)}em`,
    brightness: Number((0.65 + (1 - depth) * 0.35).toFixed(2)),
  };
}

function starGroups(budget: DecorBudget): ChristmasStarGroupSpec[] {
  const stars = generate(starCounts[budget], star);
  return starShimmers.map(({ shimmer, delay }, group) => ({
    id: `stars-${group}`,
    shimmer,
    delay,
    stars: stars.filter((_, index) => index % starShimmers.length === group),
  }));
}

function garlandHalos(bulbs: GarlandBulb[], frame: number): ChristmasHaloSpec[] {
  return bulbs.map((bulb) => {
    const center = haloCenter(bulb);
    return {
      id: `halo-${bulb.position}`,
      cx: center.x,
      cy: center.y,
      tone: chasedTone(bulb.position, frame),
    };
  });
}

function bulbPaths(bulbs: GarlandBulb[], frame: number): Record<ChristmasBulbTone, string> {
  return byTone((tone) =>
    garlandBulbs(bulbs.filter((bulb) => chasedTone(bulb.position, frame) === tone)),
  );
}

function garlandFrame(bulbs: GarlandBulb[], frame: number): ChristmasGarlandFrameSpec {
  return {
    id: `frame-${frame}`,
    halos: garlandHalos(bulbs, frame),
    bulbs: bulbPaths(bulbs, frame),
  };
}

function garland(budget: DecorBudget): ChristmasGarlandSpec {
  const tile = garlandTile(garlandBulbCounts[budget]);
  return {
    wire: tile.wire,
    hooks: tile.hooks,
    sockets: tile.sockets,
    unlit: garlandBulbs(tile.bulbs),
    glints: garlandGlints(tile.bulbs),
    frames: CHASE_FRAMES.map((frame) => garlandFrame(tile.bulbs, frame)),
  };
}

export function christmasScene(budget: DecorBudget): ChristmasScene {
  const firs = groveFirs[budget];
  return {
    stars: starGroups(budget),
    snow: {
      far: snowPlane("far", budget),
      mid: snowPlane("mid", budget),
      near: snowPlane("near", budget),
    },
    firs: {
      far: firs.filter((fir) => fir.depth === "far"),
      near: firs.filter((fir) => fir.depth === "near"),
    },
    snowman: snowmen[budget],
    garland: garland(budget),
    sleigh: { cycle: 53, delay: 7, galloping: budget === "full" },
  };
}
