"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    };

    const onDown = () => {
      animate(dot, { width: "5px", height: "5px" }, { duration: 0.15 });
      animate(ring, { scale: 0.75 }, { duration: 0.15 });
    };

    const onUp = () => {
      animate(dot, { width: "8px", height: "8px" }, { duration: 0.2 });
      animate(ring, { scale: 1 }, { duration: 0.2 });
    };

    // Ring follows with lag
    let rafId: number;
    const animRing = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.1;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.1;
      ring.style.left = `${ringPos.current.x}px`;
      ring.style.top = `${ringPos.current.y}px`;
      rafId = requestAnimationFrame(animRing);
    };
    rafId = requestAnimationFrame(animRing);

    // Hover effects on interactive elements
    const onEnterLink = () => {
      animate(dot, { scale: 0 }, { duration: 0.2 });
      animate(ring, { width: "52px", height: "52px", borderColor: "rgba(196,181,253,0.6)" }, { duration: 0.2 });
    };
    const onLeaveLink = () => {
      animate(dot, { scale: 1 }, { duration: 0.2 });
      animate(ring, { width: "36px", height: "36px", borderColor: "rgba(196,181,253,0.3)" }, { duration: 0.2 });
    };

    const updateLinks = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", onEnterLink);
        el.addEventListener("mouseleave", onLeaveLink);
      });
    };
    updateLinks();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
