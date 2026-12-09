export type ChristmasSide = "left" | "right";

export type ChristmasDepth = "far" | "mid" | "near";

export type ChristmasGroundDepth = "far" | "near";

export type ChristmasFirShape = "spruce" | "fir";

export interface ChristmasStarSpec {
  id: string;
  cx: string;
  cy: string;
  radius: string;
  brightness: number;
}

export interface ChristmasStarGroupSpec {
  id: string;
  shimmer: number;
  delay: number;
  stars: ChristmasStarSpec[];
}

export interface ChristmasSnowflakeSpec {
  id: string;
  depth: ChristmasDepth;
  crystal: boolean;
  left: string;
  size: string;
  opacity: number;
  fall: number;
  sway: number;
  spin: number;
  delay: number;
  restY: string;
}

export type ChristmasFirStrands = 0 | 1 | 2;

export type ChristmasBulbTone = "red" | "gold" | "green" | "pale";

export interface ChristmasFirSpec {
  id: string;
  side: ChristmasSide;
  inset: string;
  size: string;
  depth: ChristmasGroundDepth;
  shape: ChristmasFirShape;
  mirrored: boolean;
  strands: ChristmasFirStrands;
  insetOnMobile?: string;
}

export interface ChristmasSnowmanSpec {
  side: ChristmasSide;
  inset: string;
  size: string;
  insetOnMobile: string;
  sizeOnMobile: string;
}

export interface ChristmasHaloSpec {
  id: string;
  cx: number;
  cy: number;
  tone: ChristmasBulbTone;
}

export interface ChristmasGarlandFrameSpec {
  id: string;
  halos: ChristmasHaloSpec[];
  bulbs: Record<ChristmasBulbTone, string>;
}

export interface ChristmasGarlandSpec {
  wire: string;
  hooks: string;
  sockets: string;
  unlit: string;
  glints: string;
  frames: ChristmasGarlandFrameSpec[];
}

export type ChristmasFlyingGait = "leap" | "gather" | "stretch";

export type FlyingLimbName = "fore" | "hind";

export interface ChristmasSleighSpec {
  cycle: number;
  delay: number;
  galloping: boolean;
}

export interface ChristmasScene {
  stars: ChristmasStarGroupSpec[];
  snow: Record<ChristmasDepth, ChristmasSnowflakeSpec[]>;
  firs: Record<ChristmasGroundDepth, ChristmasFirSpec[]>;
  snowman: ChristmasSnowmanSpec;
  garland: ChristmasGarlandSpec;
  sleigh: ChristmasSleighSpec;
}
