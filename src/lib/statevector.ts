/** Exact three-qubit simulator. Qubit 0 is the top wire and the leftmost bit. */
export const QUBITS = 3;
const DIM = 1 << QUBITS;

export type Gate = "H" | "X" | "Y" | "Z" | "S" | "T";
/** "C" is a CNOT control, "+" its target. They pair up within a column. */
export type Cell = Gate | "C" | "+" | null;
export type Circuit = Cell[][]; // [column][qubit]

export type State = { re: Float64Array; im: Float64Array };

const r = Math.SQRT1_2;
// Row-major 2×2 matrices as [re, im] pairs.
const MATRICES: Record<Gate, [number, number][]> = {
  H: [[r, 0], [r, 0], [r, 0], [-r, 0]],
  X: [[0, 0], [1, 0], [1, 0], [0, 0]],
  Y: [[0, 0], [0, -1], [0, 1], [0, 0]],
  Z: [[1, 0], [0, 0], [0, 0], [-1, 0]],
  S: [[1, 0], [0, 0], [0, 0], [0, 1]],
  T: [[1, 0], [0, 0], [0, 0], [r, r]],
};

const maskOf = (q: number) => 1 << (QUBITS - 1 - q);

export function zeroState(): State {
  const s = { re: new Float64Array(DIM), im: new Float64Array(DIM) };
  s.re[0] = 1;
  return s;
}

function applyGate(s: State, gate: Gate, q: number) {
  const m = MATRICES[gate];
  const mask = maskOf(q);
  for (let i = 0; i < DIM; i++) {
    if (i & mask) continue;
    const j = i | mask;
    const [ar, ai, br, bi] = [s.re[i], s.im[i], s.re[j], s.im[j]];
    s.re[i] = m[0][0] * ar - m[0][1] * ai + m[1][0] * br - m[1][1] * bi;
    s.im[i] = m[0][0] * ai + m[0][1] * ar + m[1][0] * bi + m[1][1] * br;
    s.re[j] = m[2][0] * ar - m[2][1] * ai + m[3][0] * br - m[3][1] * bi;
    s.im[j] = m[2][0] * ai + m[2][1] * ar + m[3][0] * bi + m[3][1] * br;
  }
}

function applyCnot(s: State, control: number, target: number) {
  const c = maskOf(control);
  const t = maskOf(target);
  for (let i = 0; i < DIM; i++) {
    if (!(i & c) || i & t) continue;
    const j = i | t;
    [s.re[i], s.re[j]] = [s.re[j], s.re[i]];
    [s.im[i], s.im[j]] = [s.im[j], s.im[i]];
  }
}

export function run(circuit: Circuit): State {
  const s = zeroState();
  for (const column of circuit) {
    const control = column.indexOf("C");
    const target = column.indexOf("+");
    if (control >= 0 && target >= 0) applyCnot(s, control, target);
    column.forEach((cell, q) => {
      if (cell && cell !== "C" && cell !== "+") applyGate(s, cell, q);
    });
  }
  return s;
}

export function probabilities(s: State): number[] {
  return Array.from(s.re, (re, i) => re * re + s.im[i] * s.im[i]);
}

/** Bloch vector of one qubit with the others traced out. Shorter means more entangled. */
export function bloch(s: State, q: number): [number, number, number] {
  const mask = maskOf(q);
  let x = 0;
  let y = 0;
  let z = 0;
  for (let i = 0; i < DIM; i++) {
    if (i & mask) continue;
    const j = i | mask;
    x += 2 * (s.re[i] * s.re[j] + s.im[i] * s.im[j]);
    y += 2 * (s.re[i] * s.im[j] - s.im[i] * s.re[j]);
    z += s.re[i] ** 2 + s.im[i] ** 2 - s.re[j] ** 2 - s.im[j] ** 2;
  }
  return [x, y, z];
}

/** One of Q-Insight's clean-up rules: a gate directly followed by itself does nothing. */
export function wastedGates(circuit: Circuit): string | null {
  for (let q = 0; q < QUBITS; q++) {
    let last: Cell = null;
    for (const column of circuit) {
      const cell = column[q];
      if (!cell) continue;
      if (cell === last && (cell === "H" || cell === "X" || cell === "Y" || cell === "Z")) {
        return `The two ${cell} gates in a row on q${q} cancel out. Remove both.`;
      }
      last = cell;
    }
  }
  return null;
}

export function entangled(s: State): number[] {
  return Array.from({ length: QUBITS }, (_, q) => q).filter((q) => Math.hypot(...bloch(s, q)) < 1 - 1e-6);
}

export const label = (i: number) => i.toString(2).padStart(QUBITS, "0");
