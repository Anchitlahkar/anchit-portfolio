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
