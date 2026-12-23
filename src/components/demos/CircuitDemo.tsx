"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  bloch,
  entangled,
  label,
  probabilities,
  QUBITS,
  run,
  wastedGates,
  type Cell,
  type Circuit,
  type Gate,
} from "@/lib/statevector";
import { useEnter } from "@/lib/useEnter";

const COLS = 6;
const TOOLS: (Gate | "CNOT")[] = ["H", "X", "Y", "Z", "S", "T", "CNOT"];

const blank = (): Circuit => Array.from({ length: COLS }, () => Array<Cell>(QUBITS).fill(null));
const fill = (...columns: Cell[][]): Circuit => [...columns, ...blank().slice(columns.length)];

const PRESETS: { name: string; note: string; circuit: Circuit }[] = [
  {
    name: "Bell pair",
    note: "The top two qubits always agree, yet neither has a direction of its own: their arrows shrink to nothing. Click a gate to remove it.",
    circuit: fill(["H", null, null], ["C", "+", null]),
  },
  {
    name: "GHZ",
    note: "All three qubits are linked. You only ever see 000 or 111.",
    circuit: fill(["H", null, null], ["C", "+", null], [null, "C", "+"]),
  },
  {
    name: "Phase kickback",
    note: "The CNOT leaves its target alone and flips the control from plus to minus. The last H makes that visible: the top qubit reads 1.",
    circuit: fill(["H", "X", null], [null, "H", null], ["C", "+", null], ["H", null, null]),
  },
];

function Bloch({ v, q }: { v: [number, number, number]; q: number }) {
  // Oblique projection: z up, y right, x toward the viewer.
  const [x, y, z] = v;
  const ex = 40 + (y - x * 0.45) * 28;
  const ey = 40 - (z - x * 0.32) * 28;
  const length = Math.hypot(x, y, z);
  return (
    <figure className="bloch">
      <svg viewBox="0 0 80 80" role="img" aria-label={`Qubit ${q}: arrow length ${length.toFixed(2)}, z ${z.toFixed(2)}`}>
        <circle cx="40" cy="40" r="30" className="bloch-rim" />
        <ellipse cx="40" cy="40" rx="30" ry="10" className="bloch-eq" />
        <line x1="40" y1="10" x2="40" y2="70" className="bloch-eq" />
        <line x1="40" y1="40" x2={ex} y2={ey} className="bloch-arrow" />
        <circle cx={ex} cy={ey} r="4" className="bloch-tip" />
      </svg>
      <figcaption>
        q<sub>{q}</sub>
      </figcaption>
    </figure>
  );
}

export function CircuitDemo() {
  const [circuit, setCircuit] = useState<Circuit>(PRESETS[0].circuit);
  const [tool, setTool] = useState<Gate | "CNOT">("H");
  const [note, setNote] = useState(PRESETS[0].note);
  const state = useMemo(() => run(circuit), [circuit]);
  const probs = probabilities(state);
  const linked = entangled(state);
  const wasted = wastedGates(circuit);

  // Builds the GHZ circuit gate by gate the first time it's seen, until someone touches it.
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const stop = () => window.clearInterval(timer.current);
  useEffect(() => stop, []);
  useEnter(box, () => {
    const ghz = PRESETS[1];
    let gates = 0;
    const next = () => {
      setCircuit(fill(...ghz.circuit.slice(0, gates)));
      if (gates++ < 3) return;
      setNote(ghz.note);
      stop();
    };
    setNote("Building a circuit, one gate at a time.");
    next();
    timer.current = window.setInterval(next, 900);
  });

  const place = (c: number, q: number) => {
    const next = circuit.map((column) => [...column]);
    const column = next[c];
    const here = column[q];
    const waiting = column.includes("C") && !column.includes("+");
    if (here) {
      if (here === "C" || here === "+") column.forEach((cell, i) => (cell === "C" || cell === "+") && (column[i] = null));
      else column[q] = null;
    } else if (waiting) {
      column[q] = "+";
    } else if (tool === "CNOT") {
      if (column.includes("C") || column.every((cell, i) => i === q || cell)) return;
      column[q] = "C";
      setNote("Now pick the target qubit in the same column.");
      setCircuit(next);
      return;
    } else {
      column[q] = tool;
    }
    setNote("Click a gate to remove it.");
    setCircuit(next);
  };

  return (
    <div className="demo" ref={box} onPointerDownCapture={stop} onKeyDownCapture={stop} onClickCapture={stop}>
      <div className="demo-row" role="group" aria-label="Load an example">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setCircuit(p.circuit);
              setNote(p.note);
            }}
          >
            {p.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setCircuit(blank());
            setNote("Pick a gate, then click a wire to place it.");
          }}
        >
          Clear
        </button>
      </div>

      <div className="demo-row" role="group" aria-label="Gate to place">
        {TOOLS.map((t) => (
          <button key={t} type="button" className="gate-tool" aria-pressed={tool === t} onClick={() => setTool(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="circuit">
        {Array.from({ length: QUBITS }, (_, q) => (
          <div className="wire" key={q}>
            <span className="wire-name">
              q<sub>{q}</sub>
            </span>
            {circuit.map((column, c) => {
              const cell = column[q];
              const a = column.indexOf("C");
              const b = column.indexOf("+");
              const linked = a >= 0 && b >= 0;
              const down = linked && q >= Math.min(a, b) && q < Math.max(a, b);
              return (
                <button
                  key={c}
                  type="button"
                  className={`slot${cell ? " has-gate" : ""}${cell === "C" ? " is-control" : ""}${cell === "+" ? " is-target" : ""}${down ? " links-down" : ""}`}
                  onClick={() => place(c, q)}
                  aria-label={`Qubit ${q}, step ${c + 1}: ${cell === "C" ? "CNOT control" : cell === "+" ? "CNOT target" : (cell ?? "empty")}`}
                >
                  <span>{cell === "C" ? "" : cell}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="circuit-out">
        <div className="histogram" role="img" aria-label={probs.map((p, i) => `${label(i)}: ${Math.round(p * 100)}%`).join(", ")}>
          {probs.map((p, i) => (
            <div key={i} className="bar">
              <span className="bar-value">{p > 0.004 ? `${Math.round(p * 100)}%` : ""}</span>
              <span className="bar-track">
                <span className="bar-fill" style={{ transform: `scaleY(${p})` }} />
              </span>
              <span className="bar-label">{label(i)}</span>
            </div>
          ))}
        </div>
        <div className="blochs">
          {Array.from({ length: QUBITS }, (_, q) => (
            <Bloch key={q} q={q} v={bloch(state, q)} />
          ))}
        </div>
      </div>
      <p className="insight">
        {linked.length ? `Entangled: ${linked.map((q) => `q${q}`).join(", ")}.` : "No entanglement."}{" "}
        {wasted ?? "No wasted gates."}
      </p>
      <p className="demo-note" aria-live="polite">
        {note}
      </p>
    </div>
  );
}
