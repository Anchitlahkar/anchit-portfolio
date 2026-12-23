"use client";

import { useState } from "react";
import { DEFAULTS, score, type Story, type Weights } from "@/lib/ranking";

const STORIES: Story[] = [
  { title: "Export rules tighten on advanced chips", category: "Geopolitics", signal: 9.2, personal: 4 },
  { title: "A faster decoder for the surface code", category: "Quantum Computing", signal: 7.4, personal: 10 },
  { title: "Central bank surprises with a rate cut", category: "Investing", signal: 8.6, personal: 6 },
  { title: "Small models that plan before they act", category: "AI Research", signal: 8, personal: 8 },
  { title: "This year's phones, ranked", category: "Consumer Tech", signal: 5.5, personal: 3 },
];

const SLIDERS: { key: keyof Weights; label: string }[] = [
  { key: "signal", label: "How important the story is" },
  { key: "personal", label: "How relevant it is to me" },
  { key: "category", label: "How much I like the topic" },
];

export function RankingDemo() {
  const [w, setW] = useState(DEFAULTS);
  const total = w.signal + w.personal + w.category || 1;
  const ranked = [...STORIES].sort((a, b) => score(b, w) - score(a, w));
  return (
    <div className="demo">
      <ol className="ranking" aria-label="Stories in ranked order">
        {STORIES.map((s) => {
          const place = ranked.indexOf(s);
          return (
            <li
              key={s.title}
              style={{ transform: `translateY(${place * 100}%)`, order: place }}
              className={place === 0 ? "is-lead" : undefined}
            >
              <b>{score(s, w).toFixed(1)}</b>
              <span>
                {s.title}
                <small>{s.category}</small>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="sliders sliders-3">
        {SLIDERS.map((f) => (
          <label key={f.key} className="field">
            <span>
              {f.label} <b>{Math.round((w[f.key] / total) * 100)}%</b>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={w[f.key]}
              onChange={(e) => setW({ ...w, [f.key]: Number(e.target.value) })}
            />
          </label>
        ))}
      </div>
      <p className="demo-note">
        The formula and topic weights are Alpha-Forge&apos;s own. The stories are made up.{" "}
        <button type="button" className="text-button" onClick={() => setW(DEFAULTS)}>
          Reset to its real settings
        </button>
      </p>
    </div>
  );
}
