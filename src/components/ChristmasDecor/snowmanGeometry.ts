import { curveCommand, discs, pair, type Curve } from "./christmasGeometry";

interface Ball {
  cx: number;
  cy: number;
  right: number;
  bottom: number;
  left: number;
  top: number;
  lean: number;
}

export interface SnowBall {
  body: string;
  lit: string;
}

const KAPPA = 0.5523;
const LIT_SHIFT = 0.08;
const LIT_SCALE = 0.86;

function blob({ cx, cy, right, bottom, left, top, lean }: Ball): string {
  const east = { x: cx + right, y: cy };
  const south = { x: cx - lean, y: cy + bottom };
  const west = { x: cx - left, y: cy };
  const north = { x: cx + lean, y: cy - top };
  const quarters: Curve[] = [
    {
      from: east,
      c1: { x: east.x, y: cy + KAPPA * bottom },
      c2: { x: south.x + KAPPA * right, y: south.y },
      to: south,
    },
    {
      from: south,
      c1: { x: south.x - KAPPA * left, y: south.y },
      c2: { x: west.x, y: cy + KAPPA * bottom },
      to: west,
    },
    {
      from: west,
      c1: { x: west.x, y: cy - KAPPA * top },
      c2: { x: north.x - KAPPA * left, y: north.y },
      to: north,
    },
    {
      from: north,
      c1: { x: north.x + KAPPA * right, y: north.y },
      c2: { x: east.x, y: cy - KAPPA * top },
      to: east,
    },
  ];
  return `M${pair(east)}${quarters.map(curveCommand).join("")}Z`;
}

function litCore(ball: Ball): Ball {
  const shift = ((ball.right + ball.bottom + ball.left + ball.top) / 4) * LIT_SHIFT;
  return {
    cx: ball.cx + shift,
    cy: ball.cy - shift,
    right: ball.right * LIT_SCALE,
    bottom: ball.bottom * LIT_SCALE,
    left: ball.left * LIT_SCALE,
    top: ball.top * LIT_SCALE,
    lean: ball.lean * LIT_SCALE,
  };
}

function snowBall(ball: Ball): SnowBall {
  return { body: blob(ball), lit: blob(litCore(ball)) };
}

export const SNOWMAN_BALLS = {
  base: snowBall({ cx: 20, cy: 46.5, right: 11.6, bottom: 9.8, left: 11.1, top: 9.4, lean: 0.3 }),
  chest: snowBall({ cx: 20.5, cy: 31.8, right: 8.3, bottom: 7.2, left: 7.9, top: 7, lean: -0.2 }),
  head: snowBall({ cx: 19.9, cy: 19.9, right: 6.1, bottom: 5.6, left: 5.8, top: 5.9, lean: 0.2 }),
};

export const SNOWMAN_COAL = discs([
  { x: 17.7, y: 18.3, r: 0.75 },
  { x: 21.9, y: 18.1, r: 0.75 },
  { x: 17.6, y: 22.7, r: 0.34 },
  { x: 18.7, y: 23.3, r: 0.34 },
  { x: 20, y: 23.5, r: 0.34 },
  { x: 21.3, y: 23.2, r: 0.34 },
  { x: 20.9, y: 30.6, r: 0.75 },
  { x: 21.3, y: 33.6, r: 0.78 },
  { x: 21.4, y: 36.7, r: 0.72 },
]);

export const SNOWMAN_POMPOM = discs([{ x: 27.6, y: 8.2, r: 1.9 }]);
