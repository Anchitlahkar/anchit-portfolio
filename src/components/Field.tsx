"use client";

import { useEffect, useRef } from "react";

/**
 * The lattice from the hero, carried on behind the rest of the page. Scrolling flies
 * over it in 3D. With `alive`, dots also break and get repaired on their own.
 * Decoration only: the real decoder is in the hero.
 */
const COLS = 23;
const ROWS = 30;
const FRAME = 1000 / 32;
const LIFE = 3200;

type Rgb = [number, number, number];
type Fault = { i: number; j: number; across: boolean; born: number };

const parse = (hex: string): Rgb => {
  const n = parseInt(hex.trim().slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

export function Field({ alive = false }: { alive?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const base = parse(getComputedStyle(document.documentElement).getPropertyValue("--cyan"));
    const bands = [...document.querySelectorAll<HTMLElement>(".band")].map((el) => ({
      el,
      color: parse(getComputedStyle(el).getPropertyValue("--cyan")),
    }));
    const hero = document.querySelector<HTMLElement>(".hero");

    // The lattice dims behind anything you might be reading.
    const words = [
      ...document.querySelectorAll<HTMLElement>(
        ".opening h1, .opening p, .feature-text, .index, .about > div, .timeline, .case-head, .facts, .case-body section",
      ),
    ];
    let quiet: DOMRect[] = [];

    const accent: Rgb = [...base];
    let faults: Fault[] = [];
    let width = 0;
    let height = 0;
    let scroll = window.scrollY;
    let speed = 0;
    let clock = 0;
    let last = 0;
    let nextFault = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const covered = (x: number, y: number) =>
      quiet.some((b) => x > b.left - 14 && x < b.right + 14 && y > b.top - 14 && y < b.bottom + 14);

    const draw = () => {
      quiet = words.map((el) => el.getBoundingClientRect()).filter((b) => b.bottom > 0 && b.top < height);
      ctx.clearRect(0, 0, width, height);
      const travel = scroll / 170;
      const front = Math.floor(travel);
      const turn = Math.sin(scroll / 2300) * 0.3;
      const pitch = 1.08 + Math.sin(scroll / 3100) * 0.16;
      const [ct, st, cp, sp] = [Math.cos(turn), Math.sin(turn), Math.cos(pitch), Math.sin(pitch)];
      const focal = Math.max(width, height * 0.9) * 0.62;
      const swell = 0.32 + Math.min(0.75, Math.abs(speed) * 0.012);

      const lift = (i: number, j: number) => Math.sin(i * 0.55 + clock * 0.0007) * Math.cos(j * 0.42 - clock * 0.0005) * swell;
      const project = (i: number, j: number): [number, number, number] => {
        const u = i;
        const v = j - travel - 7;
        const x = u * ct - v * st;
        const y = u * st + v * ct;
        const z = lift(i, j);
        const depth = 10 + y * sp - z * cp;
        const s = focal / Math.max(0.1, depth);
        return [width / 2 + x * s, height * 0.56 - (y * cp + z * sp) * s, depth];
      };
      const fade = (depth: number) => Math.max(0, Math.min(1, (depth - 2.5) / 3)) * Math.max(0, Math.min(1, (27 - depth) / 15));

      for (let r = 0; r < ROWS; r++) {
        const j = front + r - 4;
        for (let i = -COLS; i <= COLS; i++) {
          const [x, y, depth] = project(i, j);
          const f = fade(depth);
          if (f <= 0.02 || x < -9 || x > width + 9 || y < -9 || y > height + 9) continue;
          // Crests of the swell pick up the current project's colour.
          const crest = Math.max(0, lift(i, j) / swell) ** 2;
          ctx.globalAlpha = f * (0.36 + crest * 0.4) * (covered(x, y) ? 0.3 : 1);
          ctx.fillStyle = `rgb(${96 + (accent[0] - 96) * crest} ${88 + (accent[1] - 88) * crest} ${190 + (accent[2] - 190) * crest})`;
          const size = Math.min(6, (focal / depth) * 0.045);
          ctx.beginPath();
          ctx.arc(x, y, size, 0, 7);
          ctx.fill();
        }
      }

      for (const q of faults) {
        const t = (clock - q.born) / LIFE;
        const [di, dj] = q.across ? [1, 0] : [0, 1];
        const [ax, ay, depth] = project(q.i, q.j);
        const [bx, by] = project(q.i + di, q.j + dj);
        const f = fade(depth);
        if (f <= 0.02 || covered(ax, ay) || covered(bx, by)) continue;
        const unit = focal / depth;
        const fixed = Math.max(0, (t - 0.55) / 0.45);
        ctx.globalAlpha = f * Math.min(1, t * 9) * (1 - fixed);
        ctx.fillStyle = "#ff5480";
        for (const [x, y] of [
          [ax, ay],
          [bx, by],
        ]) {
          ctx.beginPath();
          ctx.arc(x, y, Math.min(9, unit * 0.085), 0, 7);
          ctx.fill();
        }
        if (t > 0.3) {
          ctx.strokeStyle = `rgb(${accent.map(Math.round).join(" ")})`;
          ctx.globalAlpha = f * Math.min(1, (t - 0.3) * 8) * (1 - fixed);
          ctx.lineWidth = Math.min(4, unit * 0.035);
          const reach = Math.min(1, (t - 0.3) * 5);
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(ax + (bx - ax) * reach, ay + (by - ay) * reach);
          ctx.stroke();
          if (fixed) {
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse((ax + bx) / 2, (ay + by) / 2, unit * (0.4 + fixed * 1.5), unit * (0.4 + fixed * 1.5) * cp, 0, 0, 7);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const busy = () => Math.abs(window.scrollY - scroll) > 0.4;
    const living = () => alive && !reduced.matches && document.documentElement.dataset.motion !== "paused";

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(80, now - last);
      if (dt >= FRAME - 3) {
        last = now;
        const target = window.scrollY;
        const eased = reduced.matches ? 0 : (target - scroll) * (1 - Math.exp(-dt / 130));
        speed += (eased - speed) * 0.25;
        scroll = Math.abs(target - scroll) < 0.4 ? target : scroll + eased;

        const mid = height / 2;
        let goal = base;
        for (const b of bands) {
          const box = b.el.getBoundingClientRect();
          if (box.top <= mid && box.bottom > mid) goal = b.color;
        }
        for (let c = 0; c < 3; c++) accent[c] += (goal[c] - accent[c]) * Math.min(1, dt / 260);

        if (living()) {
          clock += dt;
          if (clock > nextFault) {
            nextFault = clock + 320 + Math.random() * 480;
            faults.push({
              i: Math.round((Math.random() - 0.5) * 22),
              j: Math.floor(scroll / 170) + 1 + Math.floor(Math.random() * 15),
              across: Math.random() < 0.5,
              born: clock,
            });
          }
          faults = faults.filter((q) => clock - q.born < LIFE);
        } else {
          faults = [];
        }
        // Nothing to see while the hero covers the screen.
        if (!hero || hero.getBoundingClientRect().bottom < height) draw();
      }
      start();
    };
    const start = () => {
      if (!raf && !document.hidden && (living() || busy())) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!reduced.matches) start();
    };
    const onResize = () => {
      resize();
      draw();
    };
    const motion = new MutationObserver(start);

    onResize();
    start();
    motion.observe(document.documentElement, { attributeFilter: ["data-motion"] });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      motion.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
    };
  }, [alive]);

  return <canvas ref={ref} className="field-3d" aria-hidden="true" />;
}
