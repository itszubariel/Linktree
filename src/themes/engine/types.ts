import type { Shape } from "./sprites";

export type Kind =
  | "snow"
  | "petals"
  | "leaves"
  | "hearts"
  | "confetti"
  | "lanterns"
  | "embers"
  | "motes"
  | "stars"
  | "rain";

export interface Engine {
  kind: Kind;
  density: number;
  fireworks?: string[];
  bats?: boolean;
  shooting?: boolean;
  glyphs?: string[];
  shapes?: [Shape, string][];
}

export interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vr: number;
  a: number;
  ph: number;
  c: string;
  g?: string;
  life?: number;
}
