// Shared mutable state between the DOM scroll tracker and the R3F camera rig.
// Kept as a module singleton so we avoid React re-renders at 60fps.
export const worldState = {
  /** target camera progress along the journey curve, 0..1 */
  target: 0,
  /** normalized pointer for parallax, -1..1 */
  pointerX: 0,
  pointerY: 0,
  /** index of the section currently in view */
  section: 0,
  /** index of the currently displayed project in the project station */
  projectIndex: 0,
  /** total number of projects in the station */
  projectCount: 9,
  /** true while the project station is prominently on screen */
  stationLock: false,
};

export const ZONES = [
  "ORIGIN",
  "IDENTITY",
  "DOMAINS",
  "PROJECTS",
  "RESEARCH",
  "EDUCATION",
  "TRANSMISSION",
] as const;

/**
 * Camera-curve parameter (0..1) where project `index` of `count` parks.
 * Projects occupy the first 85% of the corridor (segment 3→4 of 7);
 * the remaining 15% is an empty runway before the research zone.
 */
export function projectU(index: number, count: number): number {
  return (3 + ((index + 0.5) / count) * 0.85) / 7;
}
