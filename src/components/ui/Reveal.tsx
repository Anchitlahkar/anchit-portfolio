"use client";

import { useRef, useEffect } from "react";
import { useInView, animate } from "motion/react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: React.ElementType;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.75,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    margin: "0px 0px -60px 0px",
    once: true,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = `translateY(${y}px)`;
  }, [y]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isInView) return;
    animate(el, { opacity: 1, y: 0 }, { duration, delay, ease: [0.16, 1, 0.3, 1] });
  }, [isInView, delay, duration]);

  const TagComponent = Tag as React.ComponentType<{
    ref?: React.Ref<HTMLElement | null>;
    className?: string;
    children?: React.ReactNode;
  }>;

  return (
    <TagComponent ref={ref} className={cn(className)}>
      {children}
    </TagComponent>
  );
}

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  y?: number;
  style?: React.CSSProperties;
}

export function Stagger({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  y = 20,
  style,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "0px 0px -60px 0px", once: true });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    Array.from(el.children).forEach((child) => {
      (child as HTMLElement).style.opacity = "0";
      (child as HTMLElement).style.transform = `translateY(${y}px)`;
    });
  }, [y]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isInView) return;
    Array.from(el.children).forEach((child, i) => {
      animate(
        child as HTMLElement,
        { opacity: 1, y: 0 },
        { duration: 0.65, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] }
      );
    });
  }, [isInView, stagger, delay]);

  return (
    <div ref={ref} className={cn(className)} style={style}>
      {children}
    </div>
  );
}
