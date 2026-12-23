"use client";

import { useEffect, useRef, useState } from "react";
import { useEnter } from "@/lib/useEnter";
import { runRace, type Race } from "@/lib/race";

const PEOPLE = ["Branch head", "Principal"];

export function RaceDemo() {
  const [safe, setSafe] = useState(false);
  const [race, setRace] = useState<Race | null>(null);
  const [shown, setShown] = useState(0);
  const [receipt, setReceipt] = useState(41);

  useEffect(() => {
    if (!race || shown >= race.steps.length) return;
    const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setShown(quick ? race.steps.length : shown + 1), quick ? 0 : 650);
    return () => window.clearTimeout(t);
  }, [race, shown]);

  const pick = (value: boolean) => {
    setSafe(value);
    setRace(null);
    setShown(0);
  };
  const start = () => {
    const next = runRace(safe, Math.random() < 0.5 ? 0 : 1, receipt);
    setReceipt(receipt + next.receipts.length);
    setRace(next);
    setShown(0);
  };
  const box = useRef<HTMLDivElement>(null);
  useEnter(box, () => {
    if (!race) start();
  });
  const finished = race && shown >= race.steps.length;

  return (
    <div className="demo" ref={box}>
      <div className="demo-row" role="group" aria-label="Version">
        <button type="button" aria-pressed={!safe} onClick={() => pick(false)}>
          The obvious way
        </button>
        <button type="button" aria-pressed={safe} onClick={() => pick(true)}>
          How it works here
        </button>
      </div>

      <div className="payment">
        <p>
          <strong>₹4,500</strong> Monthly fee, waiting for approval
        </p>
        <button type="button" className="go" onClick={start} disabled={Boolean(race && !finished)}>
          Both approve at once
        </button>
      </div>

      <div className="lanes">
        {PEOPLE.map((name, who) => (
          <section key={name} aria-label={name}>
            <h4>{name}</h4>
            <ol>
              {race?.steps.map((s, i) =>
                s.who === who ? (
                  <li key={i} style={{ gridRow: i + 1 }} className={`${i < shown ? "is-shown" : ""}${s.bad ? " is-bad" : ""}`}>
                    {s.text}
                  </li>
                ) : null,
              )}
            </ol>
          </section>
        ))}
      </div>

      <p className="race-result" role="status" data-bad={finished && race.receipts.length > 1 ? "" : undefined}>
        {finished
          ? race.receipts.length > 1
            ? "Two receipts for one payment."
            : "One payment, one receipt."
          : race
            ? "Approving…"
            : "Press the button to try it."}
      </p>
      <p className="demo-note">
        {safe
          ? "The check and the change are one step, so there's no gap for a second person to slip into."
          : "Both people check first and approve a moment later. In that gap, each still sees the payment as waiting."}
      </p>
    </div>
  );
}
