import {
  bezier,
  circles,
  curveCommand,
  pair,
  rotated,
  shifted,
  swag,
  type Bulb,
  type Point,
} from "./christmasGeometry";

type Segment = readonly [string, ...number[]];

export interface GarlandBulb extends Bulb {
  tilt: number;
}

interface GarlandTileGeometry {
  wire: string;
  hooks: string;
  sockets: string;
  bulbs: GarlandBulb[];
}

export const GARLAND_TILE = { viewBox: "0 0 300 30", width: "30em", height: "3em" };
export const GARLAND_HALO_RADII = { core: 3.6, wide: 5.25 };

const GARLAND_HOOKS: Point[] = [
  { x: 0, y: 1.6 },
  { x: 96, y: 2.6 },
  { x: 206, y: 1.4 },
  { x: 300, y: 1.6 },
];
const GARLAND_DEPTHS = [13.5, 17.5, 12.5];
const GARLAND_TILTS = [-9, 6, -4, 10, -7, 3, -11, 5];
const GARLAND_HOOK_RADIUS = 0.9;
const HALO_CENTER: Point = { x: 0, y: 4.7 };

const BULB_SHAPE: Segment[] = [
  ["M", -0.75, 1.6],
  ["C", -0.75, 2.6, -2, 3.3, -2, 4.6],
  ["C", -2, 5.9, -1.1, 6.7, 0, 6.9],
  ["C", 1.1, 6.7, 2, 5.9, 2, 4.6],
  ["C", 2, 3.3, 0.75, 2.6, 0.75, 1.6],
];

const SOCKET_SHAPE: Segment[] = [
  ["M", -0.9, 0.1],
  ["Q", -0.9, -0.3, -0.5, -0.3],
  ["L", 0.5, -0.3],
  ["Q", 0.9, -0.3, 0.9, 0.1],
  ["L", 0.85, 1.9],
  ["L", -0.85, 1.9],
];

const GLINT_SHAPE: Segment[] = [
  ["M", -1.05, 3.6],
  ["Q", -1.25, 4.6, -0.7, 5.3],
  ["Q", -0.55, 4.4, -1.05, 3.6],
];

function hung(local: Point, bulb: GarlandBulb): Point {
  return shifted(rotated(local, bulb.tilt), bulb);
}

function placed(shape: Segment[], bulb: GarlandBulb): string {
  const commands = shape.map(([command, ...coords]) => {
    const points = coords
      .filter((_, index) => index % 2 === 0)
      .map((x, index) => hung({ x, y: coords[index * 2 + 1] }, bulb));
    return `${command}${points.map(pair).join(" ")}`;
  });
  return `${commands.join("")}Z`;
}

export function garlandTile(counts: number[]): GarlandTileGeometry {
  const spans = GARLAND_DEPTHS.map((depth, index) =>
    swag(GARLAND_HOOKS[index], GARLAND_HOOKS[index + 1], depth),
  );
  const bulbs = spans
    .flatMap((span, index) =>
      Array.from({ length: counts[index] }, (_, step) =>
        bezier(span, (step + 0.5) / counts[index]),
      ),
    )
    .map((point, index) => ({
      ...point,
      tilt: GARLAND_TILTS[index % GARLAND_TILTS.length],
      position: index,
    }));
  return {
    wire: `M${pair(GARLAND_HOOKS[0])}${spans.map(curveCommand).join("")}`,
    hooks: circles(GARLAND_HOOKS, GARLAND_HOOK_RADIUS),
    sockets: bulbs.map((bulb) => placed(SOCKET_SHAPE, bulb)).join(""),
    bulbs,
  };
}

export function garlandBulbs(bulbs: GarlandBulb[]): string {
  return bulbs.map((bulb) => placed(BULB_SHAPE, bulb)).join("");
}

export function garlandGlints(bulbs: GarlandBulb[]): string {
  return bulbs.map((bulb) => placed(GLINT_SHAPE, bulb)).join("");
}

export function haloCenter(bulb: GarlandBulb): Point {
  return hung(HALO_CENTER, bulb);
}
