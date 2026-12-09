import {
  bezier,
  byTone,
  CHASE_FRAMES,
  chasedTone,
  circles,
  curveCommand,
  format,
  pair,
  swag,
  type Bulb,
  type Curve,
  type Point,
} from "./christmasGeometry";
import type {
  ChristmasBulbTone,
  ChristmasFirShape,
  ChristmasFirStrands,
} from "./christmasSceneTypes";

interface FirLightFrame {
  bulbs: Record<ChristmasBulbTone, string>;
  halos: Record<ChristmasBulbTone, string>;
  wide: Record<ChristmasBulbTone, string>;
}

export interface FirLights {
  wire: string;
  unlit: string;
  frames: FirLightFrame[];
}

interface Tier {
  y: number;
  right: number;
  left: number;
}

interface FirOutline {
  top: number;
  base: number;
  tiers: Tier[];
}

interface FirGlyph {
  boughs: string;
  shade: string;
  snow: string;
  trunk: string;
  lights: Record<ChristmasFirStrands, FirLights | null>;
}

const AXIS = 30;
const NOTCH_SHARE = 0.42;
const NOTCH_LIFT = 1.8;
const SNOW_SAMPLES = [0.5, 0.65, 0.8, 0.92, 1];
const SNOW_BELLY = [1, 1.35, 0.85];

const STRAND_REACH = 0.85;
const STRAND_INSET = 2.4;
const STRAND_DROP = 0.9;
const STRAND_TILT = 0.9;
const STRAND_SAG = 0.15;
const STRAND_SPACING = 5;
const FIR_BULB_RADIUS = 1.3;
const FIR_HALO_RADIUS = 2.4;
const FIR_WIDE_RADIUS = 3.5;

const strandTiers: Record<ChristmasFirShape, Record<1 | 2, number[]>> = {
  spruce: { 1: [3], 2: [2, 4] },
  fir: { 1: [2], 2: [1, 3] },
};

const outlines: Record<ChristmasFirShape, FirOutline> = {
  spruce: {
    top: 2,
    base: 85,
    tiers: [
      { y: 13, right: 5.2, left: 4.6 },
      { y: 23, right: 8.4, left: 7.8 },
      { y: 34, right: 11.2, left: 12.2 },
      { y: 46, right: 15.4, left: 14.2 },
      { y: 58, right: 18, left: 18.8 },
      { y: 70, right: 22.4, left: 21.2 },
      { y: 82, right: 25.4, left: 26 },
    ],
  },
  fir: {
    top: 3,
    base: 84,
    tiers: [
      { y: 17, right: 8, left: 7.2 },
      { y: 32, right: 13.6, left: 14.4 },
      { y: 48, right: 19.8, left: 18.6 },
      { y: 64, right: 24.2, left: 25.2 },
      { y: 80, right: 28.6, left: 27.8 },
    ],
  },
};

function along(from: Point, to: Point, share: number): Point {
  return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
}

function branchEdge(from: Point, to: Point): Curve {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return {
    from,
    c1: { x: from.x + dx * 0.55, y: from.y + dy * 0.2 },
    c2: { x: to.x - dx * 0.12, y: to.y - dy * 0.35 },
    to,
  };
}

function underside(tip: Point, notch: Point): Curve {
  const sag = { x: tip.x - (tip.x - notch.x) * 0.5, y: tip.y + 1.2 };
  return { from: tip, c1: along(tip, sag, 0.66), c2: along(notch, sag, 0.66), to: notch };
}

function skirt(tip: Point, axis: number, base: number, direction: number): Curve {
  return {
    from: tip,
    c1: { x: tip.x - direction * 3, y: tip.y + 3 },
    c2: { x: axis + (tip.x - axis) * 0.45, y: base },
    to: { x: axis, y: base },
  };
}

function sideCurves(outline: FirOutline, direction: number): { edges: Curve[]; all: Curve[] } {
  const edges: Curve[] = [];
  const all: Curve[] = [];
  let previous: Point = { x: AXIS, y: outline.top };
  outline.tiers.forEach((tier, index) => {
    const reach = direction > 0 ? tier.right : tier.left;
    const tip = { x: AXIS + direction * reach, y: tier.y };
    const edge = branchEdge(previous, tip);
    edges.push(edge);
    all.push(edge);
    if (index === outline.tiers.length - 1) {
      all.push(skirt(tip, AXIS, outline.base, direction));
      return;
    }
    const notch = { x: AXIS + direction * reach * NOTCH_SHARE, y: tier.y - NOTCH_LIFT };
    all.push(underside(tip, notch));
    previous = notch;
  });
  return { edges, all };
}

function reversed({ from, c1, c2, to }: Curve): Curve {
  return { from: to, c1: c2, c2: c1, to: from };
}

function snowLump(edge: Curve, thickness: number, direction: number): string {
  const crest = SNOW_SAMPLES.map((t) => bezier(edge, t)).map((point, index, all) =>
    index === all.length - 1 ? point : { x: point.x, y: point.y - 0.45 },
  );
  const [first] = crest;
  const tip = edge.to;
  const droop = { x: tip.x - direction * 0.7, y: tip.y + thickness * 0.8 };
  const belly = [0.8, 0.65, 0.5].map((t, index) => {
    const point = bezier(edge, t);
    return { x: point.x, y: point.y + thickness * SNOW_BELLY[index] };
  });
  const outline = [droop, ...belly, first];
  const lower = outline.slice(1).map((point, index) => {
    const start = outline[index];
    const control = {
      x: (start.x + point.x) / 2,
      y: Math.max(start.y, point.y) + thickness * 0.55,
    };
    return `Q${pair(control)} ${pair(point)}`;
  });
  return [
    `M${pair(first)}`,
    ...crest.slice(1).map((point) => `L${pair(point)}`),
    `L${pair(droop)}`,
    ...lower,
    "Z",
  ].join("");
}

function shadeBand(outline: FirOutline): string {
  return outline.tiers
    .slice(0, -1)
    .map((tier) => {
      const right = tier.right * NOTCH_SHARE;
      const left = tier.left * NOTCH_SHARE;
      const top = tier.y - NOTCH_LIFT + 0.5;
      return `M${format(AXIS - left)} ${format(top)}Q${AXIS} ${format(tier.y + 3)} ${format(AXIS + right)} ${format(top)}Q${AXIS} ${format(tier.y + 1)} ${format(AXIS - left)} ${format(top)}Z`;
    })
    .join("");
}

function strandAnchor(edge: Curve, direction: number, lift: number): Point {
  const point = bezier(edge, STRAND_REACH);
  return { x: point.x - direction * STRAND_INSET, y: point.y + STRAND_DROP + lift };
}

interface FirStrand {
  wire: string;
  bulbs: Bulb[];
}

function firStrand(right: Curve[], left: Curve[], tier: number, index: number): FirStrand {
  const tilt = index % 2 === 0 ? STRAND_TILT : -STRAND_TILT;
  const from = strandAnchor(left[tier], -1, -tilt);
  const to = strandAnchor(right[tier], 1, tilt);
  const curve = swag(from, to, (to.x - from.x) * STRAND_SAG);
  const count = Math.round((to.x - from.x) / STRAND_SPACING) + 1;
  const bulbs = Array.from({ length: count }, (_, step) => ({
    ...bezier(curve, step / (count - 1)),
    position: step + index * 2,
  }));
  return { wire: `M${pair(from)}${curveCommand(curve)}`, bulbs };
}

function firLightFrame(bulbs: Bulb[], frame: number): FirLightFrame {
  const toned = (tone: ChristmasBulbTone) =>
    bulbs.filter((bulb) => chasedTone(bulb.position, frame) === tone);
  return {
    bulbs: byTone((tone) => circles(toned(tone), FIR_BULB_RADIUS)),
    halos: byTone((tone) => circles(toned(tone), FIR_HALO_RADIUS)),
    wide: byTone((tone) => circles(toned(tone), FIR_WIDE_RADIUS)),
  };
}

function firLights(right: Curve[], left: Curve[], tiers: number[]): FirLights {
  const strands = tiers.map((tier, index) => firStrand(right, left, tier, index));
  const bulbs = strands.flatMap((strand) => strand.bulbs);
  return {
    wire: strands.map((strand) => strand.wire).join(""),
    unlit: circles(bulbs, FIR_BULB_RADIUS),
    frames: CHASE_FRAMES.map((frame) => firLightFrame(bulbs, frame)),
  };
}

function firGlyph(outline: FirOutline, shape: ChristmasFirShape): FirGlyph {
  const right = sideCurves(outline, 1);
  const left = sideCurves(outline, -1);
  const tiers = strandTiers[shape];
  const contour = [...right.all, ...left.all.map(reversed).reverse()];
  const snow = [
    ...right.edges.map((edge, index) => ({ edge, direction: 1, tier: outline.tiers[index] })),
    ...left.edges.map((edge, index) => ({ edge, direction: -1, tier: outline.tiers[index] })),
  ]
    .map(({ edge, direction, tier }) =>
      snowLump(edge, 1.1 + (direction > 0 ? tier.right : tier.left) * 0.05, direction),
    )
    .join("");
  const trunkTop = outline.base - 3;
  return {
    boughs: `M${AXIS} ${outline.top}${contour.map(curveCommand).join("")}Z`,
    shade: shadeBand(outline),
    snow,
    trunk: `M${AXIS - 2.4} ${trunkTop}H${AXIS + 2.4}L${AXIS + 2.9} 97Q${AXIS} 98.2 ${AXIS - 2.9} 97Z`,
    lights: {
      0: null,
      1: firLights(right.edges, left.edges, tiers[1]),
      2: firLights(right.edges, left.edges, tiers[2]),
    },
  };
}

export const firGlyphs: Record<ChristmasFirShape, FirGlyph> = {
  spruce: firGlyph(outlines.spruce, "spruce"),
  fir: firGlyph(outlines.fir, "fir"),
};
