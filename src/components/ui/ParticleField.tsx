"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  speed: number;
}

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    if (!ctx) return;

    let W = 0, H = 0, rafId = 0;
    const N = 100;

    function rand(a: number, b: number) {
      return a + Math.random() * (b - a);
    }

    function resetParticle(p: Particle, init = false) {
      p.x = rand(0, W);
      p.y = rand(0, H);
      p.vx = rand(-0.12, 0.12);
      p.vy = rand(-0.12, 0.12);
      p.size = rand(0.4, 1.8);
      p.alpha = rand(0.1, 0.45);
      p.speed = rand(0.0004, 0.0009);
      p.life = init ? Math.random() : 0;
    }

    function resize() {
      W = canvas!.width = window.innerWidth;
      H = canvas!.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    });

    particles.current = Array.from({ length: N }, () => {
      const p = {} as Particle;
      resetParticle(p, true);
      return p;
    });

    function drawFrame() {
      ctx.clearRect(0, 0, W, H);

      for (const p of particles.current) {
        p.life += p.speed;
        if (p.life > 1) { resetParticle(p); continue; }

        // Subtle cursor gravity
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          const force = ((180 - dist) / 180) * 0.0006;
          p.vx += dx * force;
          p.vy += dy * force;
        }
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) { resetParticle(p); continue; }

        const a = p.alpha * Math.sin(p.life * Math.PI);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 170, 255, ${a})`;
        ctx.fill();
      }

      // Draw connections
      const pts = particles.current;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.strokeStyle = `rgba(196, 181, 253, ${0.035 * (1 - d / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.55,
      }}
    />
  );
}
