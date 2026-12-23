"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useEnter } from "@/lib/useEnter";
import { buildScene, PATH, STEPS, type Scene } from "@/lib/flight";

export function FlightDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState<Scene | null>(null);
  const [step, setStep] = useState(STEPS - 1);
  const [guesses, setGuesses] = useState(true);
  const view = useRef({ yaw: 2.62, pitch: 0.62 });
  const drawRef = useRef<() => void>(() => {});

  // Build the scene only when it's about to be seen.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setScene(buildScene());
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStep(0);
      },
      { rootMargin: "400px" },
    );
    io.observe(canvasRef.current!);
    return () => io.disconnect();
  }, []);

  // Flies the pass once by itself, turning the view as it goes, until someone takes over.
  const box = useRef<HTMLDivElement>(null);
  const flying = useRef(0);
  const land = () => cancelAnimationFrame(flying.current);
  useEffect(() => land, []);
  useEnter(box, () => {
    const began = performance.now();
    const fly = (now: number) => {
      const t = Math.min(1, Math.max(0, now - began) / 6000);
      view.current.yaw = 1.75 + 0.87 * t * (2 - t);
      setStep(Math.round(t * (STEPS - 1)));
      drawRef.current();
      if (t < 1) flying.current = requestAnimationFrame(fly);
    };
    flying.current = requestAnimationFrame(fly);
  });

  const measured = useMemo(() => {
    if (!scene) return null;
    let n = 0;
    for (const s of scene.seenAt) if (s <= step) n++;
    return Math.round((n / scene.count) * 100);
  }, [scene, step]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (!scene) return;
      const accent = getComputedStyle(canvas).getPropertyValue("--cyan");
      const { yaw, pitch } = view.current;
      const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
      const scale = Math.min(width / 14, height / 11) * 18;
      const project = (x: number, y: number, z: number): [number, number, number] => {
        const rx = x * cy - y * sy;
        const ry = x * sy + y * cy;
        const depth = 18 + ry * cp - (z - 1.2) * sp;
        const up = ry * sp + (z - 1.2) * cp;
        return [width / 2 + (rx * scale) / depth, height * 0.64 - (up * scale) / depth, depth];
      };

      // Points facing away are hidden, so buildings read as solid.
      const eye = [-18 * sy * cp, -18 * cy * cp, 1.2 + 18 * sp];
      // Bucket by depth so nearer points land on top without a full sort.
      const buckets: number[][] = Array.from({ length: 48 }, () => []);
      const xy = new Float32Array(scene.count * 2);
      for (let i = 0; i < scene.count; i++) {
        if (scene.seenAt[i] > step && !guesses) continue;
        const [x, y, z] = scene.positions.subarray(i * 3, i * 3 + 3);
        const [nx, ny, nz] = scene.normals.subarray(i * 3, i * 3 + 3);
        if (nx * (eye[0] - x) + ny * (eye[1] - y) + nz * (eye[2] - z) <= 0) continue;
        const [px, py, d] = project(x, y, z);
        xy[i * 2] = px;
        xy[i * 2 + 1] = py;
        buckets[Math.max(0, Math.min(47, Math.floor((27 - d) * 2.7)))].push(i);
      }
      const size = Math.max(1.7, width / 270);
      for (const bucket of buckets)
        for (const i of bucket) {
          const s = scene.shade[i];
          ctx.fillStyle =
            scene.seenAt[i] <= step
              ? `rgb(${60 + 175 * s} ${66 + 166 * s} ${130 + 125 * s})`
              : `rgb(${120 + 135 * s} ${30 + 54 * s} ${70 + 58 * s})`;
          ctx.fillRect(xy[i * 2], xy[i * 2 + 1], size, size);
        }

      ctx.lineWidth = 2;
      ctx.strokeStyle = accent;
      ctx.beginPath();
      PATH.slice(0, step + 1).forEach((p, i) => {
        const [x, y] = project(...p);
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      });
      ctx.stroke();
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      PATH.slice(step).forEach((p, i) => {
        const [x, y] = project(...p);
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      });
      ctx.stroke();
      ctx.setLineDash([]);
      const [dx, dy] = project(...PATH[step]);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(dx, dy, 6, 0, Math.PI * 2);
      ctx.fill();
    };
    drawRef.current = draw;
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [scene, step, guesses]);

  const orbit = (dx: number, dy: number) => {
    view.current.yaw += dx;
    view.current.pitch = Math.max(0.15, Math.min(1.45, view.current.pitch + dy));
    requestAnimationFrame(() => drawRef.current());
  };

  return (
    <div className="demo" ref={box} onPointerDownCapture={land} onKeyDownCapture={land}>
      <canvas
        ref={canvasRef}
        className="flight-canvas"
        tabIndex={0}
        role="img"
        aria-label="A 3D point cloud of five buildings with a drone flying past. Use the arrow keys to turn it."
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.buttons) orbit(e.movementX * 0.008, e.pointerType === "touch" ? 0 : e.movementY * 0.006);
        }}
        onKeyDown={(e) => {
          const k = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[e.key];
          if (!k) return;
          e.preventDefault();
          orbit(k[0], k[1]);
        }}
      />
      <label className="field">
        <span>
          Fly the drone <b>{measured === null ? "" : `${measured}% of the scene measured`}</b>
        </span>
        <input
          type="range"
          min={0}
          max={STEPS - 1}
          value={step}
          aria-valuetext={`${measured ?? 0}% measured`}
          onChange={(e) => {
            land();
            setStep(Number(e.target.value));
          }}
        />
      </label>
      <label className="check">
        <input type="checkbox" checked={guesses} onChange={(e) => setGuesses(e.target.checked)} />
        Show guessed surfaces, in pink
      </label>
      <p className="demo-note">
        Drag to look around. The walls facing away from the flight path stay pink however far you fly. This is a made-up scene
        that shows the idea, not VANTAGE output.
      </p>
    </div>
  );
}
