"use client";

import { useState } from "react";
import { assess, type Snapshot } from "@/lib/risk";

const CAPACITY = 4000;
const START: Snapshot = {
  occupancy: 2600,
  capacity: CAPACITY,
  netFlowPerMin: 45,
  exitCongestionPct: 55,
  incidents: 1,
  horizonMin: 10,
};

const SLIDERS: { key: keyof Snapshot; label: string; min: number; max: number; step: number; show: (n: number) => string }[] = [
  { key: "occupancy", label: "People at the gate now", min: 0, max: CAPACITY, step: 50, show: (n) => n.toLocaleString("en") },
  { key: "netFlowPerMin", label: "Change per minute", min: -200, max: 200, step: 5, show: (n) => (n > 0 ? `+${n}` : `${n}`) },
  { key: "exitCongestionPct", label: "Nearest exit blocked", min: 0, max: 100, step: 1, show: (n) => `${n}%` },
  { key: "incidents", label: "Incidents in the last 15 minutes", min: 0, max: 5, step: 1, show: (n) => `${n}` },
];

export function RiskDemo() {
  const [s, setS] = useState(START);
  const a = assess(s);
  return (
    <div className="demo">
      <div className="risk-score" data-level={a.level}>
        <output aria-live="polite">
          <strong>{a.score.toFixed(0)}</strong>
          <span>{a.level} risk</span>
        </output>
        <div className="risk-bar" aria-hidden>
          <span className="part-crowd" style={{ width: `${a.parts.crowd}%` }} />
          <span className="part-exit" style={{ width: `${a.parts.exit}%` }} />
          <span className="part-incidents" style={{ width: `${a.parts.incidents}%` }} />
          {[35, 65, 85].map((t) => (
            <i key={t} style={{ left: `${t}%` }} />
          ))}
        </div>
        <ul className="risk-key">
          <li className="part-crowd">Crowd in 10 minutes: {a.parts.crowd.toFixed(0)} of 55</li>
          <li className="part-exit">Exit: {a.parts.exit.toFixed(0)} of 25</li>
          <li className="part-incidents">Incidents: {a.parts.incidents.toFixed(0)} of 20</li>
        </ul>
      </div>
      <div className="sliders">
        {SLIDERS.map((f) => (
          <label key={f.key} className="field">
            <span>
              {f.label} <b>{f.show(s[f.key])}</b>
            </span>
            <input
              type="range"
              min={f.min}
              max={f.max}
              step={f.step}
              value={s[f.key]}
              aria-valuetext={f.show(s[f.key])}
              onChange={(e) => setS({ ...s, [f.key]: Number(e.target.value) })}
            />
          </label>
        ))}
      </div>
      <p className="demo-note">
        For a gate that holds 4,000. In {s.horizonMin} minutes it will be {a.projected.toFixed(0)}% full. The marks at 35, 65 and
        85 are where the level changes.
      </p>
    </div>
  );
}
