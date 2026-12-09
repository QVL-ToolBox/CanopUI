import type { ChristmasBulbTone } from "./christmasSceneTypes";

export interface Point {
  x: number;
  y: number;
}

interface Disc extends Point {
  r: number;
}

export interface Bulb extends Point {
  position: number;
}

export interface Curve {
  from: Point;
  c1: Point;
  c2: Point;
  to: Point;
}

export const BULB_TONES: ChristmasBulbTone[] = ["red", "gold", "green", "pale"];
export const CHASE_FRAMES = BULB_TONES.map((_, frame) => frame);

const SWAG_PULL = 0.75;

export function format(value: number): string {
  return Number(value.toFixed(2)).toString();
}

export function pair({ x, y }: Point): string {
  return `${format(x)} ${format(y)}`;
}

export function bezier({ from, c1, c2, to }: Curve, t: number): Point {
  const u = 1 - t;
  const weights = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  const points = [from, c1, c2, to];
  return points.reduce(
    (sum, point, index) => ({
      x: sum.x + point.x * weights[index],
      y: sum.y + point.y * weights[index],
    }),
    { x: 0, y: 0 },
  );
}

export function curveCommand({ c1, c2, to }: Curve): string {
  return `C${pair(c1)} ${pair(c2)} ${pair(to)}`;
}

export function discs(points: Disc[]): string {
  return points
    .map(({ x, y, r }) => {
      const radius = format(r);
      const span = format(r * 2);
      return `M${format(x - r)} ${format(y)}a${radius} ${radius} 0 1 0 ${span} 0a${radius} ${radius} 0 1 0 -${span} 0Z`;
    })
    .join("");
}

export function circles(points: Point[], r: number): string {
  return discs(points.map(({ x, y }) => ({ x, y, r })));
}

export function byTone(
  draw: (tone: ChristmasBulbTone) => string,
): Record<ChristmasBulbTone, string> {
  return { red: draw("red"), gold: draw("gold"), green: draw("green"), pale: draw("pale") };
}

export function chasedTone(position: number, frame: number): ChristmasBulbTone {
  const count = BULB_TONES.length;
  return BULB_TONES[(((position - frame) % count) + count) % count];
}

export function swag(from: Point, to: Point, depth: number): Curve {
  const width = to.x - from.x;
  const pull = depth / SWAG_PULL;
  return {
    from,
    c1: { x: from.x + width * 0.3, y: from.y + pull },
    c2: { x: to.x - width * 0.3, y: to.y + pull },
    to,
  };
}

export function rotated({ x, y }: Point, degrees: number): Point {
  const radians = (degrees * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return { x: x * cos - y * sin, y: x * sin + y * cos };
}

export function shifted({ x, y }: Point, origin: Point): Point {
  return { x: x + origin.x, y: y + origin.y };
}

const CRYSTAL_SEGMENTS: [Point, Point][] = [
  [
    { x: 0, y: 0 },
    { x: 0, y: -10 },
  ],
  [
    { x: 0, y: -5.5 },
    { x: -2.6, y: -8 },
  ],
  [
    { x: 0, y: -5.5 },
    { x: 2.6, y: -8 },
  ],
  [
    { x: 0, y: -2.8 },
    { x: -1.6, y: -4.4 },
  ],
  [
    { x: 0, y: -2.8 },
    { x: 1.6, y: -4.4 },
  ],
];

const TRAIL_SPARKLES: Disc[] = [
  { x: 9.4, y: 29.6, r: 1.5 },
  { x: 6.2, y: 32.2, r: 1 },
  { x: 3.6, y: 28.8, r: 1.1 },
  { x: 1.4, y: 31.4, r: 0.7 },
  { x: 7.8, y: 27.4, r: 0.5 },
  { x: 4.6, y: 34.2, r: 0.45 },
  { x: 2.2, y: 26.6, r: 0.4 },
  { x: 0.8, y: 28.8, r: 0.35 },
];

function sparkle({ x, y, r }: Disc): string {
  const center = pair({ x, y });
  const tips = [
    { x, y: y - r },
    { x: x + r, y },
    { x, y: y + r },
    { x: x - r, y },
  ];
  const [first] = tips;
  const arcs = [...tips.slice(1), first].map((tip) => `Q${center} ${pair(tip)}`);
  return `M${pair(first)}${arcs.join("")}Z`;
}

export const SLEIGH_TRAIL_SPARKS = TRAIL_SPARKLES.map(sparkle).join("");

export const CRYSTAL_PATH = [0, 60, 120, 180, 240, 300]
  .flatMap((angle) =>
    CRYSTAL_SEGMENTS.map(
      ([from, to]) => `M${pair(rotated(from, angle))}L${pair(rotated(to, angle))}`,
    ),
  )
  .join("");
