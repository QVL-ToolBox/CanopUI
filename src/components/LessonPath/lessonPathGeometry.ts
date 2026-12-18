export interface LessonPoint {
  x: number;
  y: number;
}

export type LessonBubbleSide = "left" | "right";

export interface LessonPathGeometry {
  width: number;
  height: number;
  points: LessonPoint[];
  road: string;
  traveled: string;
}

export const SIGN_SIZE_REM = 4.5;
export const MILESTONE_WIDTH_REM = 9;
export const CURRENT_SCALE = 1.1;
export const BUBBLE_GAP_REM = 0.75;
export const BUBBLE_DRIFT_REM = 0.25;
export const BUBBLE_MIN_WIDTH_REM = 4;

const COMPACT_STEP = 7.5;
const WIDE_STEP = 9;
const WIDE_FROM = 32;
const COMPACT_SWING_LIMIT = 6;
const WIDE_SWING_LIMIT = 11;
const EDGE_KEEPOUT = MILESTONE_WIDTH_REM / 2;
const TOP_PADDING = SIGN_SIZE_REM / 2 + 1;
const BOTTOM_PADDING = SIGN_SIZE_REM / 2 + 3.5;
const PHASE = Math.PI / 4;
const TANGENT = 0.5;
const PRECISION = 1000;

function round(value: number): number {
  return Math.round(value * PRECISION) / PRECISION;
}

function swingFor(width: number): number {
  const limit = width >= WIDE_FROM ? WIDE_SWING_LIMIT : COMPACT_SWING_LIMIT;
  return Math.max(0, Math.min(width / 2 - EDGE_KEEPOUT, limit));
}

function stepFor(width: number): number {
  return width >= WIDE_FROM ? WIDE_STEP : COMPACT_STEP;
}

function curveTo(from: LessonPoint, to: LessonPoint): string {
  const pull = (to.y - from.y) * TANGENT;
  return `C ${round(from.x)} ${round(from.y + pull)} ${round(to.x)} ${round(to.y - pull)} ${round(to.x)} ${round(to.y)}`;
}

function pathThrough(points: LessonPoint[]): string {
  if (points.length === 0) return "";
  const [first] = points;
  const curves = points.slice(1).map((point, index) => curveTo(points[index], point));
  return [`M ${round(first.x)} ${round(first.y)}`, ...curves].join(" ");
}

export function layoutLessonPath(
  count: number,
  width: number,
  reachedIndex: number,
): LessonPathGeometry {
  const step = stepFor(width);
  const swing = swingFor(width);
  const center = width / 2;
  const points = Array.from({ length: count }, (_, index) => ({
    x: round(center + swing * Math.sin(index * PHASE)),
    y: round(TOP_PADDING + index * step),
  }));
  const last = points[points.length - 1];
  const height = last ? last.y + BOTTOM_PADDING : 0;
  const roadStart = { x: center, y: 0 };
  const roadEnd = last ? { x: last.x, y: height } : roadStart;
  const reached = points.slice(0, Math.max(0, reachedIndex) + 1);

  return {
    width,
    height,
    points,
    road: pathThrough([roadStart, ...points, roadEnd]),
    traveled: reachedIndex >= 0 ? pathThrough([roadStart, ...reached]) : "",
  };
}

export function bubbleSideFor(point: LessonPoint, width: number): LessonBubbleSide {
  return point.x > width / 2 ? "left" : "right";
}

export function bubbleMaxWidthFor(
  point: LessonPoint,
  width: number,
  side: LessonBubbleSide,
): number {
  const distance = side === "right" ? width - point.x : point.x;
  const reserved = SIGN_SIZE_REM / 2 + BUBBLE_GAP_REM + BUBBLE_DRIFT_REM;
  return Math.max(BUBBLE_MIN_WIDTH_REM, distance / CURRENT_SCALE - reserved);
}
