/** The scoring rule from StadiumPulse (src/lib/riskScoring.ts), same weights and thresholds. */
export type Snapshot = {
  occupancy: number;
  capacity: number;
  netFlowPerMin: number;
  exitCongestionPct: number;
  incidents: number;
  horizonMin: number;
};

const pct = (n: number) => Math.max(0, Math.min(100, n));

export function assess(s: Snapshot) {
  const projected = pct(((s.occupancy + s.netFlowPerMin * s.horizonMin) / s.capacity) * 100);
  const parts = {
    crowd: 0.55 * projected,
    exit: 0.25 * pct(s.exitCongestionPct),
    incidents: 0.2 * pct((s.incidents / 5) * 100),
  };
  const score = pct(parts.crowd + parts.exit + parts.incidents);
  const level = score >= 85 ? "critical" : score >= 65 ? "high" : score >= 35 ? "moderate" : "low";
  return { projected, parts, score, level };
}
