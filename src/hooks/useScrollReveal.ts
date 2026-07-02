"use client";

import { useEffect, useRef } from "react";
import { useInView, animate } from "motion/react";

interface RevealOptions {
  delay?: number;
  duration?: number;
  y?: number;
  once?: boolean;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {}
) {
  const { delay = 0, duration = 0.7, y = 32, once = true } = options;
  const ref = useRef<T>(null);
  const isInView = useInView(ref, { margin: "0px 0px -80px 0px", once });

  useEffect(() => {
    if (!ref.current) return;
    if (isInView) {
      animate(
        ref.current,
        { opacity: 1, y: 0 },
        { duration, delay, ease: [0.16, 1, 0.3, 1] }
      );
    } else if (!once) {
      animate(ref.current, { opacity: 0, y }, { duration: 0.3 });
    }
  }, [isInView, delay, duration, y, once]);

  // Set initial hidden state
  useEffect(() => {
    if (ref.current) {
      ref.current.style.opacity = "0";
      ref.current.style.transform = `translateY(${y}px)`;
    }
  }, [y]);

  return ref;
}

export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  count: number,
  options: RevealOptions = {}
) {
  const { delay = 0, duration = 0.6, y = 24 } = options;
  const containerRef = useRef<T>(null);
  const isInView = useInView(containerRef, { margin: "0px 0px -60px 0px", once: true });

  useEffect(() => {
    if (!containerRef.current || !isInView) return;
    const children = Array.from(containerRef.current.children) as HTMLElement[];
    children.forEach((child, i) => {
      animate(
        child,
        { opacity: 1, y: 0 },
        { duration, delay: delay + i * 0.1, ease: [0.16, 1, 0.3, 1] }
      );
    });
  }, [isInView, delay, duration, count]);

  useEffect(() => {
    if (!containerRef.current) return;
    const children = Array.from(containerRef.current.children) as HTMLElement[];
    children.forEach((child) => {
      (child as HTMLElement).style.opacity = "0";
      (child as HTMLElement).style.transform = `translateY(${y}px)`;
    });
  }, [y]);

  return containerRef;
}
