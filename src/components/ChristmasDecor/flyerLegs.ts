import { pair, rotated, shifted, type Point } from "./christmasGeometry";
import type { FlyingLimbName } from "./christmasSceneTypes";

interface LegDrawing {
  root: Point;
  joint: Point;
  hoof: Point;
  farRootTurn: number;
  farHoofTurn: number;
}

interface LegPair {
  near: string;
  far: string;
}

interface FlyerLeg {
  placement: string;
  bend: string;
  upper: LegPair;
  lower: LegPair;
}

const legDrawings: Record<FlyingLimbName, LegDrawing> = {
  fore: {
    root: { x: 13, y: 9.7 },
    joint: { x: 13.5, y: 13.9 },
    hoof: { x: 13.5, y: 17.6 },
    farRootTurn: -18,
    farHoofTurn: 20,
  },
  hind: {
    root: { x: 6, y: 9.4 },
    joint: { x: 4.6, y: 13.4 },
    hoof: { x: 5, y: 17 },
    farRootTurn: 16,
    farHoofTurn: -20,
  },
};

const ORIGIN: Point = { x: 0, y: 0 };

function offset(point: Point, from: Point): Point {
  return { x: point.x - from.x, y: point.y - from.y };
}

function stroke(from: Point, to: Point): string {
  return `M${pair(from)}L${pair(to)}`;
}

function flyerLeg({ root, joint, hoof, farRootTurn, farHoofTurn }: LegDrawing): FlyerLeg {
  const bend = offset(joint, root);
  const shin = offset(hoof, joint);
  const farRoot = shifted(bend, rotated(offset(root, joint), farRootTurn));
  return {
    placement: `translate(${pair(root)})`,
    bend: `translate(${pair(bend)})`,
    upper: { near: stroke(ORIGIN, bend), far: stroke(farRoot, bend) },
    lower: { near: stroke(ORIGIN, shin), far: stroke(ORIGIN, rotated(shin, farHoofTurn)) },
  };
}

export const flyerLegs: Record<FlyingLimbName, FlyerLeg> = {
  fore: flyerLeg(legDrawings.fore),
  hind: flyerLeg(legDrawings.hind),
};
