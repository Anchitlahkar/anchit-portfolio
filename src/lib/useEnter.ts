import { useEffect, useRef, type RefObject } from "react";

/** Runs `play` once, when the element is properly on screen. Never runs if the visitor prefers less motion. */
export function useEnter(ref: RefObject<HTMLElement | null>, play: () => void) {
  const latest = useRef(play);
  useEffect(() => {
    latest.current = play;
  });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        latest.current();
      },
      { rootMargin: "-30% 0px" },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [ref]);
}
