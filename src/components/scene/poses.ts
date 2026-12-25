import type { Stage } from "./state";

/**
 * Where each object sits at each stage of the page.
 * x and y are fractions of half the visible width and height, so 1 is the
 * edge of the screen. z is in world units, r in radians, s is scale.
 * lift is how fast the object leaves with the page as its section scrolls:
 * 0 stays put, 1 moves at page speed. It keeps objects clear of long content.
 */
export type Pose = {
  p: [number, number, number];
  r: [number, number, number];
  s: number;
  lift?: number;
};
export type PoseTrack = Partial<Record<Stage, Pose>>;
export type ActorPoses = { wide: PoseTrack; tall: PoseTrack };

export const platePoses: ActorPoses = {
  wide: {
    home: { p: [0.47, 0.2, 0], r: [0.12, -0.62, 0], s: 2.05 },
    creed: { p: [1.02, 0.05, -1], r: [0.1, -1.05, 0], s: 2.7 },
    transformations: { p: [1.4, 2.6, -3], r: [0.3, -1.5, 0], s: 2.4 },
    bmi: { p: [-1.02, 0.02, -1.5], r: [0.1, 0.75, 0], s: 2.3, lift: 0.9 },
    quiz: { p: [-1.6, -1.4, -3], r: [0.2, 1.2, 0], s: 2 },
  },
  tall: {
    home: { p: [0.42, 0.56, 0], r: [0.12, -0.6, 0], s: 1.12 },
    creed: { p: [0.9, 0.1, -2], r: [0.1, -1.1, 0], s: 2.2 },
    transformations: { p: [1.8, 1.7, -3], r: [0.3, -1.5, 0], s: 1.6 },
  },
};

export const dumbbellPoses: ActorPoses = {
  wide: {
    home: { p: [0.72, -0.1, 2.6], r: [0.35, 0.62, 0.5], s: 0.72 },
    creed: { p: [0.36, 1.6, 2], r: [0.9, 1.2, 1.1], s: 0.8 },
    transformations: { p: [0.9, 1.8, 0], r: [0.9, 1.4, 1.3], s: 0.8 },
    quiz: { p: [1.5, -1.6, 0], r: [0.3, -0.5, -0.4], s: 1 },
    contact: { p: [0.86, 0.34, -1], r: [0.35, -0.7, 0.7], s: 1.15, lift: 1 },
    coaching: { p: [1.2, 1.7, -1], r: [0.8, -0.2, 1.3], s: 1 },
  },
  tall: {
    home: { p: [-0.5, 0.6, 1.2], r: [0.35, 0.5, 0.55], s: 0.36 },
    creed: { p: [-0.6, 1.6, 1], r: [0.9, 1.1, 1.1], s: 0.5 },
  },
};

export const collarPoses: ActorPoses = {
  wide: {
    home: { p: [0.06, 0.56, 1.2], r: [0.3, 0.9, 0.4], s: 0.95 },
    creed: { p: [0.62, 0.72, 2], r: [1.2, 1.9, 0.9], s: 1.1 },
    transformations: { p: [0.3, 1.7, 1], r: [2, 2.4, 1.2], s: 1 },
    bmi: { p: [1.4, 1.6, 0], r: [0.4, 0.7, 0.5], s: 1.2 },
    quiz: { p: [1.5, 1.5, 0], r: [1, 1.2, 0.8], s: 1 },
  },
  tall: {
    home: { p: [-0.12, 0.8, 1], r: [0.3, 0.9, 0.4], s: 0.42 },
    creed: { p: [0.6, 1.6, 1], r: [1.2, 1.9, 0.9], s: 0.6 },
  },
};

export const barbellPoses: ActorPoses = {
  wide: {
    bmi: { p: [2.4, -1.4, -2], r: [0, -0.9, 0.2], s: 1.2 },
    quiz: { p: [0.5, -0.12, -4.2], r: [-0.05, -1.3, 0], s: 1.45 },
    contact: { p: [2.2, 1.6, -3], r: [0.2, -1.7, 0.3], s: 1.4 },
    coaching: { p: [-1.9, 1.3, -4], r: [0.1, 0.5, 0.5], s: 1.2 },
    about: { p: [0.55, -2.8, -5], r: [0.1, 0.4, -0.2], s: 1.2 },
    footer: { p: [0.06, -0.31, -4], r: [0.16, 0.24, 0], s: 1.28 },
  },
  tall: {
    about: { p: [0, -3.2, -6], r: [0.1, 0.4, -0.2], s: 0.7 },
    footer: { p: [0, -0.34, -7], r: [0.16, 0.5, 0], s: 0.56, lift: 1 },
  },
};

/** Environment brightness per stage. Even, so the pale equipment stays quiet behind dark text. */
export const lightLevels: Record<Stage, number> = {
  home: 1,
  creed: 1,
  transformations: 1,
  bmi: 1,
  quiz: 1,
  contact: 1,
  coaching: 1,
  about: 1,
  footer: 1,
};
