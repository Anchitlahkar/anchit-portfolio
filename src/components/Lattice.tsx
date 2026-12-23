"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SurfaceCode, type Check, type Correction } from "@/lib/surfaceCode";

const COLOR = {
  ground: "#15123d",
  face: "#1c1950",
  qubit: "#443f8c",
  name: "#c6bfff",
  nameFlipped: "#ffc247",
  error: "#ff5480",
  check: "#4fe3e6",
};

const WAIT_MS = 700; // time to look at the damage before the decoder starts
const REPAIR_MS = 520;

type Stats = { flipped: number; repairs: number; fooled: number; logical: 0 | 1 };

/** Draws two words into a cols × rows bitmap, stretched to fill the grid. */
function rasterise(words: string[], cols: number, rows: number, family: string) {
  const S = 8;
  const canvas = document.createElement("canvas");
  canvas.width = cols * S;
  canvas.height = rows * S;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.font = `800 100px ${family}`;
  ctx.fillStyle = "#000";
  const padX = Math.max(2, Math.round(cols * 0.035));
  const padY = Math.max(3, Math.round(rows * 0.11));
  const gap = Math.max(2, Math.round(rows * 0.07));
  const lineH = (rows - 2 * padY - gap * (words.length - 1)) / words.length;
  const metrics = words.map((w) => ctx.measureText(w));
  const widest = Math.max(...metrics.map((m) => m.actualBoundingBoxRight + m.actualBoundingBoxLeft));
  const sx = ((cols - 2 * padX) * S) / widest;
  words.forEach((word, i) => {
    const m = metrics[i];
    const sy = Math.min((lineH * S) / m.actualBoundingBoxAscent, sx * 1.7);
    const bottom = (padY + (i + 1) * lineH + i * gap) * S;
    ctx.setTransform(sx, 0, 0, sy, padX * S + m.actualBoundingBoxLeft * sx, bottom);
    ctx.fillText(word, 0, 0);
  });
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const bits = new Uint8Array(cols * rows);
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      let sum = 0;
      for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) sum += data[((y * S + j) * canvas.width + x * S + i) * 4 + 3];
      bits[y * cols + x] = sum > 255 * S * S * 0.5 ? 1 : 0;
    }
  return bits;
}

export function Lattice() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const actions = useRef<{ scatter(): void; cut(): void } | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [stats, setStats] = useState<Stats>({ flipped: 0, repairs: 0, fooled: 0, logical: 0 });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-archivo") || "sans-serif";

    let code = new SurfaceCode(3, 3);
    let bits = new Uint8Array(9);
    let layers: HTMLCanvasElement[] = [];
    let pitch = 10;
    let ox = 0;
    let oy = 0;
    let dpr = 1;
    let logical: 0 | 1 = 0;
    let lit: Check[] = [];
    let repairing: { list: Correction[]; start: number } | null = null;
    let queued: [number, number][] = [];
    let decodeAt = 0;
    let announce = false;
    let raf = 0;
    let visible = true;
    let alive = true;
    const total: Stats = { flipped: 0, repairs: 0, fooled: 0, logical: 0 };

    const px = (x: number) => ox + (x + 0.5) * pitch;
    const py = (y: number) => oy + (y + 0.5) * pitch;

    function paintLayer(nameColor: string) {
      const layer = document.createElement("canvas");
      layer.width = canvas.width;
      layer.height = canvas.height;
      const c = layer.getContext("2d")!;
      c.scale(dpr, dpr);
      c.fillStyle = COLOR.ground;
      c.fillRect(0, 0, canvas.width, canvas.height);
      c.fillStyle = COLOR.face;
      for (let y = 0; y < code.rows - 1; y++)
        for (let x = 0; x < code.cols - 1; x++) if (!((x + y) & 1)) c.fillRect(px(x), py(y), pitch, pitch);
      for (const on of [0, 1]) {
        c.fillStyle = on ? nameColor : COLOR.qubit;
        const r = pitch * (on ? 0.43 : 0.13);
        c.beginPath();
        for (let i = 0; i < bits.length; i++) {
          if (bits[i] !== on) continue;
          const x = px(i % code.cols);
          const y = py(Math.floor(i / code.cols));
          c.moveTo(x + r, y);
          c.arc(x, y, r, 0, Math.PI * 2);
        }
        c.fill();
      }
      return layer;
    }

    function draw(now: number) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(layers[logical], 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = COLOR.check;
      ctx.globalAlpha = 0.85;
      for (const c of lit) {
        const x0 = Math.max(px(c.x), px(0));
        const x1 = Math.min(px(c.x + 1), px(code.cols - 1));
        ctx.fillRect(c.x < 0 ? x0 - pitch / 2 : x0, py(c.y), x1 - x0 || pitch / 2, pitch);
      }
      ctx.globalAlpha = 1;

      ctx.beginPath();
      const holes: number[] = [];
      for (let i = 0; i < code.flipped.length; i++) {
        if (!code.flipped[i]) continue;
        const x = px(i % code.cols);
        const y = py(Math.floor(i / code.cols));
        const r = pitch * 0.43;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
        if (bits[i]) holes.push(x, y);
      }
      ctx.fillStyle = COLOR.error;
      ctx.fill();
      // A flipped qubit inside the name goes hollow, so the letters lose a pixel.
      ctx.fillStyle = COLOR.ground;
      ctx.beginPath();
      for (let i = 0; i < holes.length; i += 2) {
        const r = pitch * 0.24;
        ctx.moveTo(holes[i] + r, holes[i + 1]);
        ctx.arc(holes[i], holes[i + 1], r, 0, Math.PI * 2);
      }
      ctx.fill();

      if (repairing) {
        const t = Math.min(1, (now - repairing.start) / REPAIR_MS);
        ctx.strokeStyle = COLOR.check;
        ctx.lineWidth = Math.max(2, pitch * 0.26);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        for (const { path } of repairing.list) {
          const end = t * (path.length - 1);
          ctx.moveTo(px(path[0].x + 0.5), py(path[0].y + 0.5));
          for (let i = 1; i <= Math.ceil(end); i++) {
            const f = Math.min(1, end - (i - 1));
            const a = path[i - 1];
            const b = path[i];
            ctx.lineTo(px(a.x + 0.5 + (b.x - a.x) * f), py(a.y + 0.5 + (b.y - a.y) * f));
          }
        }
        ctx.stroke();
      }
    }

    function report() {
      total.logical = logical;
      setStats({ ...total });
    }

    function finish() {
      repairing!.list.forEach((c) => code.apply(c));
      repairing = null;
      const fooled = code.settle();
      total.repairs++;
      if (fooled) {
        logical = logical ? 0 : 1;
        total.fooled++;
      }
      if (announce) setMessage(fooled ? "You broke it. The cut fooled the repair and the name turned gold." : "Repaired.");
      announce = false;
      lit = [];
      report();
      if (queued.length) {
        const next = queued;
        queued = [];
        inject(next);
      }
    }

    function tick(now: number) {
      raf = 0;
      if (!alive) return;
      if (repairing && now - repairing.start >= REPAIR_MS) finish();
      if (!repairing && decodeAt && now >= decodeAt) {
        decodeAt = 0;
        repairing = { list: code.decode(lit), start: reduced.matches ? now - REPAIR_MS : now };
      }
      draw(now);
      if (repairing || decodeAt) wake();
    }
    function wake() {
      if (!raf && visible && alive) raf = requestAnimationFrame(tick);
    }

    function inject(cells: [number, number][]) {
      if (!cells.length) return;
      if (repairing) {
        queued.push(...cells);
        return;
      }
      for (const [x, y] of cells) code.flip(x, y);
      total.flipped += cells.length;
      lit = code.litChecks();
      decodeAt = performance.now() + WAIT_MS;
      report();
      wake();
    }

    function layout() {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      pitch = Math.max(6.2, Math.min(15, width / 100));
      const odd = (n: number) => Math.max(3, n % 2 ? n : n - 1);
      const cols = odd(Math.floor(width / pitch));
      const rows = odd(Math.floor(height / pitch));
      ox = (width - cols * pitch) / 2;
      oy = (height - rows * pitch) / 2;
      // A small resize keeps the same grid, so keep whatever is happening on it.
      if (cols !== code.cols || rows !== code.rows) {
        code = new SurfaceCode(cols, rows);
        bits = rasterise(["Anchit", "Lahkar"], cols, rows, family);
        lit = [];
        queued = [];
        repairing = null;
        decodeAt = 0;
      }
      layers = [paintLayer(COLOR.name), paintLayer(COLOR.nameFlipped)];
      draw(performance.now());
    }

    // ── Pointer: hovering adds noise, pressing draws a solid line of flips. ──
    let last: [number, number] | null = null;
    const cellAt = (e: PointerEvent | MouseEvent): [number, number] => {
      const b = canvas.getBoundingClientRect();
      return [Math.floor((e.clientX - b.left - ox) / pitch), Math.floor((e.clientY - b.top - oy) / pitch)];
    };
    const inside = ([x, y]: [number, number]) => x >= 0 && y >= 0 && x < code.cols && y < code.rows;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const cell = cellAt(e);
      if (last && last[0] === cell[0] && last[1] === cell[1]) return;
      const pressed = e.buttons === 1;
      if (last && (pressed || (!reduced.matches && !pausedRef.current))) {
        const n = Math.max(Math.abs(cell[0] - last[0]), Math.abs(cell[1] - last[1]));
        const cells: [number, number][] = [];
        for (let i = 1; i <= n; i++) {
          const c: [number, number] = [
            Math.round(last[0] + ((cell[0] - last[0]) * i) / n),
            Math.round(last[1] + ((cell[1] - last[1]) * i) / n),
          ];
          if (inside(c) && (pressed || Math.random() < 0.3)) cells.push(c);
        }
        inject(cells);
      }
      last = cell;
    };
    const onLeave = () => {
      last = null;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      last = cellAt(e);
      if (inside(last)) inject([last]);
    };
    const onClick = (e: MouseEvent) => {
      if ((e as PointerEvent).pointerType !== "touch") return;
      const [cx, cy] = cellAt(e);
      const cells: [number, number][] = [];
      for (let y = -3; y <= 3; y++)
        for (let x = -3; x <= 3; x++)
          if (x * x + y * y <= 10 && Math.random() < 0.4 && inside([cx + x, cy + y])) cells.push([cx + x, cy + y]);
      inject(cells);
    };

    const scatter = (n: number) => {
      const cells = new Map<number, [number, number]>();
      while (cells.size < n) {
        const c: [number, number] = [Math.floor(Math.random() * code.cols), Math.floor(Math.random() * code.rows)];
        cells.set(c[1] * code.cols + c[0], c);
      }
      inject([...cells.values()]);
    };
    actions.current = {
      scatter() {
        announce = true;
        scatter(Math.round(code.cols * code.rows * 0.03));
      },
      cut() {
        announce = true;
        const x = Math.floor(code.cols * (0.2 + Math.random() * 0.6));
        inject(Array.from({ length: code.rows }, (_, y): [number, number] => [x, y]));
      },
    };

    const ambient = window.setInterval(() => {
      if (visible && !document.hidden && !pausedRef.current && !reduced.matches && !repairing && !decodeAt) scatter(7);
    }, 2600);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(canvas);
    let resizeTimer = 0;
    let lastWidth = 0;
    let lastHeight = 0;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (Math.abs(width - lastWidth) < 1 && Math.abs(height - lastHeight) < 1) return;
      lastWidth = width;
      lastHeight = height;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(layout, 80);
    });

    document.fonts.load(`800 100px ${family}`).catch(() => {}).then(() => {
      if (!alive) return;
      layout();
      ro.observe(canvas);
    });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("click", onClick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearInterval(ambient);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  const togglePause = useCallback(() => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    // The 3D layer behind the page listens to this too.
    document.documentElement.dataset.motion = pausedRef.current ? "paused" : "";
  }, []);

  return (
    <div className="lattice">
      <canvas
        ref={canvasRef}
        className="lattice-canvas"
        role="img"
        aria-label="The name Anchit Lahkar drawn in the qubits of a surface code. Errors appear and a decoder repairs them."
      />
      <div className="lattice-bar">
        <div className="lattice-buttons">
          <button type="button" onClick={() => actions.current?.scatter()}>
            Add damage
          </button>
          <button type="button" onClick={() => actions.current?.cut()}>
            Cut it in two
          </button>
          <button type="button" className="lattice-pause" onClick={togglePause}>
            {paused ? "Resume" : "Pause"}
          </button>
        </div>
        <dl className="lattice-stats">
          <div>
            <dt>Dots damaged</dt>
            <dd>{stats.flipped.toLocaleString("en")}</dd>
          </div>
          <div>
            <dt>Times you won</dt>
            <dd className={stats.logical ? "is-flipped" : undefined}>{stats.fooled}</dd>
          </div>
        </dl>
        <div className="lattice-note">
          <p className={stats.logical ? "is-off" : undefined}>
            <strong>Pink is damage. Watch my name repair itself.</strong>
            Move over it to do more damage. To beat the repair, cut straight down from top to bottom.
          </p>
          <p className={stats.logical ? "is-gold" : "is-off"}>
            <strong>You broke it.</strong>
            Your cut fooled the repair, so my name turned gold. Cut it again to turn it back.
          </p>
        </div>
        <p className="visually-hidden" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}
