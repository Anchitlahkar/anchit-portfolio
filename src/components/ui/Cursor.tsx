"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mx = useRef(0);
  const my = useRef(0);
  const rx = useRef(0);
  const ry = useRef(0);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    dot.style.willChange = "transform";
    ring.style.willChange = "transform";

    const onMove = (e: PointerEvent) => {
      mx.current = e.clientX;
      my.current = e.clientY;
    };

    // NOTE: never animate `transform` here — the rAF loop below owns it.
    const onDown = () => {
      animate(dot, { width: "5px", height: "5px" }, { duration: 0.15 });
      animate(ring, { width: "28px", height: "28px" }, { duration: 0.15 });
    };

    const onUp = () => {
      animate(dot, { width: "8px", height: "8px" }, { duration: 0.2 });
      animate(ring, { width: "36px", height: "36px" }, { duration: 0.2 });
    };

    let rafId = 0;
    const tick = () => {
      dot.style.transform = `translate3d(${mx.current}px, ${my.current}px, 0) translate(-50%, -50%)`;
      rx.current += (mx.current - rx.current) * 0.22;
      ry.current += (my.current - ry.current) * 0.22;
      ring.style.transform = `translate3d(${rx.current}px, ${ry.current}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Hover effects — event delegation so dynamically-created elements
    // (like the project station's swapping cards) work too.
    let hovering = false;
    const onEnterLink = () => {
      animate(dot, { opacity: 0 }, { duration: 0.2 });
      animate(ring, { width: "52px", height: "52px", borderColor: "rgba(196,181,253,0.6)" }, { duration: 0.2 });
    };
    const onLeaveLink = () => {
      animate(dot, { opacity: 1 }, { duration: 0.2 });
      animate(ring, { width: "36px", height: "36px", borderColor: "rgba(196,181,253,0.3)" }, { duration: 0.2 });
    };
    const onOver = (e: MouseEvent) => {
      const hit = (e.target as Element | null)?.closest?.("a, button, [data-cursor]");
      if (hit && !hovering) {
        hovering = true;
        onEnterLink();
      } else if (!hit && hovering) {
        hovering = false;
        onLeaveLink();
      }
    };
    window.addEventListener("mouseover", onOver, { passive: true });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ willChange: "transform" }} />
      <div ref={ringRef} className="cursor-ring" style={{ willChange: "transform" }} />
    </>
  );
}
