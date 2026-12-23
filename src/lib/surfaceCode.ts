/**
 * Rotated surface code, bit-flip errors only, on a cols × rows grid.
 *
 * Data qubits sit on grid points (x, y). Z-checks sit on the faces between
 * them, where (x + y) is even, plus weight-2 half faces on the left and right
 * edges. A bit flip lights every check it touches; a chain of flips lights
 * only its two ends. The top and bottom edges have no checks, so a chain that
 * runs from one to the other lights nothing at all. That is a logical error.
 */
export type Check = { x: number; y: number };
export type Correction = { from: Check; to: Check | null; qubits: number[]; path: Check[] };

export class SurfaceCode {
  readonly cols: number;
  readonly rows: number;
  readonly flipped: Uint8Array;

  constructor(cols: number, rows: number) {
    if (cols % 2 === 0 || rows % 2 === 0) throw new Error("Both sides must be odd.");
    this.cols = cols;
    this.rows = rows;
    this.flipped = new Uint8Array(cols * rows);
  }

  index(x: number, y: number) {
    return y * this.cols + x;
  }

  flip(x: number, y: number) {
    if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) return;
    this.flipped[this.index(x, y)] ^= 1;
  }

  private bit(x: number, y: number) {
    return x < 0 || y < 0 || x >= this.cols || y >= this.rows ? 0 : this.flipped[this.index(x, y)];
  }

  /** The only thing a decoder is allowed to see: checks with odd parity. */
  litChecks(): Check[] {
    const lit: Check[] = [];
    for (let y = 0; y < this.rows - 1; y++) {
      for (let x = -1; x < this.cols; x++) {
        if ((x + y) & 1) continue;
        if (this.bit(x, y) ^ this.bit(x + 1, y) ^ this.bit(x, y + 1) ^ this.bit(x + 1, y + 1)) lit.push({ x, y });
      }
    }
    return lit;
  }

  /** Flips needed to walk from one check to another. Every step is diagonal. */
  static distance(a: Check, b: Check) {
    return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  }

  private edgeDistance(c: Check) {
    return Math.min(c.y + 1, this.rows - 1 - c.y);
  }

  /** Greedy matching: pair the closest lit checks first, or send one to an edge. */
  decode(lit = this.litChecks()): Correction[] {
    const options: { d: number; a: number; b: number }[] = [];
    lit.forEach((a, i) => {
      const edge = this.edgeDistance(a);
      options.push({ d: edge, a: i, b: -1 });
      for (let j = i + 1; j < lit.length; j++) {
        const d = SurfaceCode.distance(a, lit[j]);
        if (d <= edge + this.edgeDistance(lit[j])) options.push({ d, a: i, b: j });
      }
    });
    options.sort((p, q) => p.d - q.d || q.b - p.b);

    const done = new Uint8Array(lit.length);
    const out: Correction[] = [];
    for (const { a, b } of options) {
      if (done[a] || (b >= 0 && done[b])) continue;
      done[a] = 1;
      if (b >= 0) done[b] = 1;
      out.push(this.route(lit[a], b >= 0 ? lit[b] : null));
    }
    return out;
  }

  private route(from: Check, to: Check | null): Correction {
    const path = [from];
    const qubits: number[] = [];
    let { x, y } = from;
    const up = from.y + 1 <= this.rows - 1 - from.y;
    const step = (dx: number, dy: number) => {
      // Moving between diagonal faces crosses exactly one data qubit.
      qubits.push(this.index(dx > 0 ? x + 1 : x, dy > 0 ? y + 1 : y));
      x += dx;
      y += dy;
      path.push({ x, y });
    };
    if (to) {
      while (x !== to.x || y !== to.y) {
        const dx = Math.sign(to.x - x) || (x < this.cols - 1 ? 1 : -1);
        const dy = Math.sign(to.y - y) || (y < this.rows - 2 ? 1 : -1);
        step(dx, dy);
      }
    } else {
      while (up ? y >= 0 : y < this.rows - 1) step(x >= 0 && (x & 1 || x === this.cols - 1) ? -1 : 1, up ? -1 : 1);
    }
    return { from, to, qubits, path };
  }

  apply(c: Correction) {
    for (const q of c.qubits) this.flipped[q] ^= 1;
  }

  /**
   * Call once no checks are lit. Whatever flips remain are either harmless
   * (a product of X-stabilisers, which leaves the encoded state alone) or a
   * logical error. The parity of any full row tells the two apart.
   */
  settle(): boolean {
    let parity = 0;
    for (let x = 0; x < this.cols; x++) parity ^= this.flipped[x];
    this.flipped.fill(0);
    return parity === 1;
  }
}
