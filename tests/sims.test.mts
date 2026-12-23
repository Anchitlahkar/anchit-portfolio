import test from "node:test";
import assert from "node:assert/strict";
import { SurfaceCode } from "../src/lib/surfaceCode.ts";
import { entangled, wastedGates, run, probabilities, bloch, type Cell } from "../src/lib/statevector.ts";
import { agentPowers } from "../src/lib/agent.ts";
import { runRace } from "../src/lib/race.ts";
import { score, DEFAULTS } from "../src/lib/ranking.ts";
import { assess } from "../src/lib/risk.ts";

test("one flip never survives, wherever it lands", () => {
  const code = new SurfaceCode(21, 11);
  for (let y = 0; y < 11; y++)
    for (let x = 0; x < 21; x++) {
      code.flip(x, y);
      const lit = code.litChecks();
      assert.ok(lit.length === 1 || lit.length === 2, `${x},${y}: ${lit.length}`);
      code.decode().forEach((c) => code.apply(c));
      assert.equal(code.litChecks().length, 0);
      assert.equal(code.settle(), false, `logical error from ${x},${y}`);
    }
});

test("every correction clears every check, at any noise level", () => {
  const code = new SurfaceCode(41, 21);
  let failures = 0;
  for (let i = 0; i < 400; i++) {
    const p = (i % 20) / 40;
    for (let y = 0; y < 21; y++) for (let x = 0; x < 41; x++) if (Math.random() < p) code.flip(x, y);
    code.decode().forEach((c) => {
      assert.ok(c.qubits.every((q) => q >= 0 && q < 41 * 21));
      code.apply(c);
    });
    assert.equal(code.litChecks().length, 0);
    if (code.settle() && p <= 0.02) failures++;
  }
  assert.equal(failures, 0);
});

test("a straight cut is invisible and flips the logical qubit", () => {
  const code = new SurfaceCode(21, 11);
  for (let x = 0; x < 21; x++) {
    for (let y = 0; y < 11; y++) code.flip(x, y);
    assert.equal(code.litChecks().length, 0);
    assert.equal(code.settle(), true);
  }
});

const near = (a: number[], b: number[]) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 1e-9, `${a} vs ${b}`));
const col = (...c: Cell[]) => c;

test("Bell and GHZ states", () => {
  near(probabilities(run([col("H", null, null), col("C", "+", null)])), [0.5, 0, 0, 0, 0, 0, 0.5, 0]);
  const ghz = run([col("H", null, null), col("C", "+", null), col(null, "C", "+")]);
  near(probabilities(ghz), [0.5, 0, 0, 0, 0, 0, 0, 0.5]);
  near(bloch(ghz, 0), [0, 0, 0]);
});

test("gate identities and Bloch directions", () => {
  near(bloch(run([col("H", null, null)]), 0), [1, 0, 0]);
  near(bloch(run([col("H", null, null), col("S", null, null)]), 0), [0, 1, 0]);
  near(bloch(run([col("X", null, null)]), 0), [0, 0, -1]);
  near(bloch(run([col("Y", null, null)]), 0), [0, 0, -1]);
  near(bloch(run([col("H", null, null), col("T", null, null), col("T", null, null)]), 0), [0, 1, 0]);
});

test("phase kickback: the control moves, the target does not", () => {
  const s = run([col("H", "X", null), col(null, "H", null), col("C", "+", null)]);
  near(bloch(s, 0), [-1, 0, 0]);
  near(bloch(s, 1), [-1, 0, 0]);
});

test("risk score matches the StadiumPulse weights", () => {
  const a = assess({ occupancy: 3000, capacity: 4000, netFlowPerMin: 100, exitCongestionPct: 60, incidents: 1, horizonMin: 10 });
  assert.equal(a.projected, 100);
  assert.ok(Math.abs(a.score - 74) < 1e-9);
  assert.equal(a.level, "high");
});

test("ranking matches Alpha-Forge's default weights", () => {
  const s = score({ title: "", category: "AI Research", signal: 8, personal: 8 }, DEFAULTS);
  assert.ok(Math.abs(s - (8 * 0.7 + 8 * 0.15 + 10 * 0.15)) < 1e-9);
});

test("the agent gets the overlap of its owner's rights and the admin's switches", () => {
  const can = (o: [boolean, boolean], g: [boolean, boolean, boolean]) =>
    agentPowers({ review: o[0], decide: o[1] }, { use: g[0], review: g[1], advance: g[2] }).map((p) => p.allowed);
  assert.deepEqual(can([true, true], [true, true, true]), [true, true, true, false, false]);
  assert.deepEqual(can([true, false], [true, true, true]), [true, true, false, false, false]);
  assert.deepEqual(can([true, true], [false, true, true]), [false, false, false, false, false]);
  assert.deepEqual(can([false, false], [true, true, true]), [false, false, false, false, false]);
});

test("the guarded approval issues one receipt, the naive one issues two", () => {
  for (const first of [0, 1] as const) {
    assert.equal(runRace(true, first, 41).receipts.length, 1);
    assert.deepEqual(runRace(false, first, 41).receipts, ["DC-RCPT-2026-00041", "DC-RCPT-2026-00042"]);
  }
});

test("wasted gates and entanglement", () => {
  assert.match(wastedGates([col("H", null, null), col(null, "X", null), col("H", null, null)])!, /two H gates/);
  assert.equal(wastedGates([col("H", null, null), col("C", "+", null), col("H", null, null)]), null);
  assert.deepEqual(entangled(run([col("H", null, null), col("C", "+", null)])), [0, 1]);
  assert.deepEqual(entangled(run([col("H", null, null)])), []);
});
