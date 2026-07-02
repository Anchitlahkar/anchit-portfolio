"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { worldState, ZONES } from "./worldState";

const QuantumWorld = dynamic(
  () => import("./QuantumWorld").then((m) => m.QuantumWorld),
  { ssr: false }
);

/**
 * Tracks document scroll against the actual rendered section boundaries and
 * writes a normalized journey progress (0..1) into worldState. The camera rig
 * inside the canvas reads it every frame.
 */
function useJourneyTracker() {
  const [section, setSection] = useState(0);

  useEffect(() => {
    let boundaries: number[] = [];
    let raf = 0;

    const measure = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main > section")
      );
      if (!sections.length) return;
      boundaries = sections.map((s) => s.offsetTop);
      boundaries.push(document.documentElement.scrollHeight - window.innerHeight);

      if (boundaries.length >= 2) {
        const vh = window.innerHeight;
        const chapters = Array.from(
          document.querySelectorAll<HTMLElement>("[data-chapter]")
        );
        const nSeg = boundaries.length - 1;
        worldState.chapterU = chapters.map((el) => {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const yc = top - Math.max(0, (vh - rect.height) / 2); // scrollY at which this chapter is centered
          let i = 0;
          while (i < nSeg - 1 && yc >= boundaries[i + 1]) i++;
          const start = boundaries[i];
          const end = Math.max(boundaries[i + 1], start + 1);
          const frac = Math.min(Math.max((yc - start) / (end - start), 0), 1);
          return (i + frac) / nSeg;
        });
      }
    };

    const update = () => {
      raf = 0;
      if (boundaries.length < 2) measure();
      const probe = window.scrollY;
      const n = boundaries.length - 1; // number of segments
      let i = 0;
      while (i < n - 1 && probe >= boundaries[i + 1]) i++;
      const start = boundaries[i];
      const end = Math.max(boundaries[i + 1], start + 1);
      const frac = Math.min(Math.max((probe - start) / (end - start), 0), 1);
      worldState.target = (i + frac) / n;
      const sec = Math.min(i, ZONES.length - 1);
      worldState.section = sec;
      setSection(sec);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onPointer = (e: PointerEvent) => {
      worldState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      worldState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    measure();
    update();

    // Re-measure when layout changes (expanding project cards, resize).
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onPointer);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return section;
}

/* ── Journey HUD: vertical zone indicator on the right edge ── */
function JourneyHud({ active }: { active: number }) {
  return (
    <div
      className="hidden lg:flex fixed right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-4 pointer-events-none"
      aria-hidden
    >
      {ZONES.map((z, i) => {
        const isActive = i === active;
        return (
          <div key={z} className="flex items-center gap-3">
            <span
              className="font-mono tracking-[0.22em] transition-all duration-500"
              style={{
                fontSize: "0.55rem",
                color: isActive ? "var(--color-lavender)" : "var(--color-text-dim)",
                opacity: isActive ? 1 : 0.45,
              }}
            >
              {isActive ? z : ""}
            </span>
            <span
              className="block rounded-full transition-all duration-500"
              style={{
                width: isActive ? "22px" : "10px",
                height: "1.5px",
                background: isActive
                  ? "var(--color-lavender)"
                  : "rgba(255,255,255,0.18)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export function QuantumScene() {
  const section = useJourneyTracker();
  return (
    <>
      <QuantumWorld />
      <JourneyHud active={section} />
    </>
  );
}
