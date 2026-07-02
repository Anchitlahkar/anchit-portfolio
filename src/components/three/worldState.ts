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
  /** DOM-measured camera progress (0..1) at which each project chapter is centered */
  chapterU: [] as number[],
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
