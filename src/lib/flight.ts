/**
 * A toy single-pass survey. A drone flies a straight line past a small block
 * of buildings. A point counts as measured once the drone has seen it from two
 * directions at least MIN_PARALLAX apart, with nothing in the way.
 */
type V3 = [number, number, number];
type Box = { min: V3; max: V3 };

export const STEPS = 28;
const MIN_PARALLAX = (12 * Math.PI) / 180;
const RANGE = 11;
const NEVER = 255;

const BOXES: Box[] = [
  { min: [-5.2, -1.6, 0], max: [-3.4, 0.4, 2.4] },
  { min: [-2.4, 0.2, 0], max: [-0.6, 2.4, 1.4] },
  { min: [0.4, -1.4, 0], max: [1.6, -0.2, 3.4] },
  { min: [0.6, 1.4, 0], max: [2.9, 2.6, 1.1] },
  { min: [3.6, -0.8, 0], max: [5.4, 1.4, 1.9] },
];

export const PATH: V3[] = Array.from({ length: STEPS }, (_, i) => [-8 + (16 * i) / (STEPS - 1), -4.4, 5.2]);

export type Scene = { positions: Float32Array; normals: Int8Array; shade: Float32Array; seenAt: Uint8Array; count: number };

function blocked(p: V3, cam: V3) {
  const d: V3 = [cam[0] - p[0], cam[1] - p[1], cam[2] - p[2]];
  for (const b of BOXES) {
    let t0 = 0.004;
    let t1 = 1;
    for (let k = 0; k < 3 && t0 < t1; k++) {
      const inv = 1 / (d[k] || 1e-9);
      const a = (b.min[k] - p[k]) * inv;
      const c = (b.max[k] - p[k]) * inv;
      t0 = Math.max(t0, Math.min(a, c));
      t1 = Math.min(t1, Math.max(a, c));
    }
    if (t0 < t1) return true;
  }
  return false;
}

export function buildScene(): Scene {
  // Small seeded generator, so every visitor gets the same scene.
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pts: { p: V3; n: V3 }[] = [];

  for (let i = 0; i < 9000; i++) {
    const x = rnd() * 14 - 7;
    const y = rnd() * 8 - 4;
    if (BOXES.some((b) => x > b.min[0] && x < b.max[0] && y > b.min[1] && y < b.max[1])) continue;
    pts.push({ p: [x, y, 0.06 * Math.sin(x * 1.7) * Math.cos(y * 1.3)], n: [0, 0, 1] });
  }
  for (const b of BOXES) {
    const size: V3 = [b.max[0] - b.min[0], b.max[1] - b.min[1], b.max[2] - b.min[2]];
    for (const [axis, side] of [[0, 0], [0, 1], [1, 0], [1, 1], [2, 1]] as const) {
      const [u, v] = [0, 1, 2].filter((k) => k !== axis);
      const n = Math.round(size[u] * size[v] * 330);
      const normal: V3 = [0, 0, 0];
      normal[axis] = side ? 1 : -1;
      for (let i = 0; i < n; i++) {
        const p: V3 = [0, 0, 0];
        p[axis] = side ? b.max[axis] : b.min[axis];
        p[u] = b.min[u] + rnd() * size[u];
        p[v] = b.min[v] + rnd() * size[v];
        pts.push({ p, n: normal });
      }
    }
  }

  const count = pts.length;
  const positions = new Float32Array(count * 3);
  const normals = new Int8Array(count * 3);
  const shade = new Float32Array(count);
  const seenAt = new Uint8Array(count).fill(NEVER);
  pts.forEach(({ p, n }, i) => {
    positions.set(p, i * 3);
    normals.set(n, i * 3);
    shade[i] = n[2] ? (p[2] > 0.5 ? 1 : 0.42) : n[1] < 0 ? 0.82 : 0.64;
    const views: V3[] = [];
    for (let s = 0; s < STEPS; s++) {
      const cam = PATH[s];
      const d: V3 = [cam[0] - p[0], cam[1] - p[1], cam[2] - p[2]];
      const len = Math.hypot(...d);
      if (len > RANGE || (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]) / len < 0.12 || blocked(p, cam)) continue;
      const u: V3 = [d[0] / len, d[1] / len, d[2] / len];
      if (views.some((w) => Math.acos(Math.min(1, w[0] * u[0] + w[1] * u[1] + w[2] * u[2])) >= MIN_PARALLAX)) {
        seenAt[i] = s;
        break;
      }
      views.push(u);
    }
  });
  return { positions, normals, shade, seenAt, count };
}
