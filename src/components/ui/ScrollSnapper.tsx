"use client";

import { useEffect } from "react";

/**
 * Gentle magnetic scroll: once scrolling settles, if a [data-snap] element is
 * within 30% of a viewport height from its ideal position, ease it into place.
 * data-snap="center" → element vertically centered; data-snap="start" → element
 * top aligned to viewport top. User input always interrupts.
 */
export function ScrollSnapper() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let settleTimer: number | null = null;
    let releaseTimer: number | null = null;
    let snapping = false;
    let snapTarget = 0;

    const settle = () => {
      if (snapping) return;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - vh;
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-snap]"));
      let best: { target: number; dist: number } | null = null;
      for (const el of els) {
        const rect = el.getBoundingClientRect();
        const top = rect.top + y;
        const target =
          el.dataset.snap === "start"
            ? top
            : top - Math.max(0, (vh - rect.height) / 2);
        const clamped = Math.min(Math.max(target, 0), max);
        const dist = Math.abs(clamped - y);
        if (dist < vh * 0.3 && (!best || dist < best.dist)) {
          best = { target: clamped, dist };
        }
      }
      if (best && best.dist > 10) {
        snapping = true;
        snapTarget = best.target;
        window.scrollTo({ top: snapTarget, behavior: "smooth" });
        releaseTimer = window.setTimeout(() => {
          snapping = false;
        }, 900);
      }
    };

    const onScroll = () => {
      if (snapping) {
        if (Math.abs(window.scrollY - snapTarget) < 2) snapping = false;
        return;
      }
      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 160);
    };

    const onUserInput = () => {
      // The user took over — abandon any snap in progress.
      if (snapping) {
        snapping = false;
        if (releaseTimer) window.clearTimeout(releaseTimer);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onUserInput, { passive: true });
    window.addEventListener("touchstart", onUserInput, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onUserInput);
      window.removeEventListener("touchstart", onUserInput);
      if (settleTimer) window.clearTimeout(settleTimer);
      if (releaseTimer) window.clearTimeout(releaseTimer);
    };
  }, []);

  return null;
}
