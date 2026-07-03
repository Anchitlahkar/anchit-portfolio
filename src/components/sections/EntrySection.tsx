"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "motion/react";

export function EntrySection() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [nameRef.current, roleRef.current, tagRef.current, scrollRef.current].filter(Boolean) as HTMLElement[];
    els.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(24px)"; });

    animate(
      els,
      { opacity: 1, y: 0 },
      { duration: 1.1, delay: stagger(0.18, { startDelay: 0.3 }), ease: [0.16, 1, 0.3, 1] }
    );
  }, []);

  return (
    <section
      data-snap="center"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center section-pad"
      style={{ paddingTop: "10vh", paddingBottom: "10vh" }}
    >
      <p
        className="font-mono text-[0.65rem] tracking-[0.28em] mb-8"
        style={{ color: "var(--color-text-dim)", opacity: 0 }}
        ref={roleRef}
      >
        SRMIST · KATTANKULATHUR · 2025–2029
      </p>

      <h1
        ref={nameRef}
        className="font-display gradient-text leading-[0.92] tracking-[-0.04em] mb-8"
        style={{
          fontSize: "clamp(3.5rem, 12vw, 10rem)",
          fontWeight: 600,
          opacity: 0,
        }}
      >
        Anchit<br />Lahkar
      </h1>

      <p
        ref={tagRef}
        className="font-body max-w-[44ch] leading-[1.8]"
        style={{
          fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)",
          color: "var(--color-text-secondary)",
          fontWeight: 300,
          opacity: 0,
        }}
      >
        Building systems that model reality, secure information,<br className="hidden sm:block" />
        and reconstruct the world from first principles.
      </p>

      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ opacity: 0 }}
      >
        <span
          className="font-mono text-[0.62rem] tracking-[0.22em]"
          style={{ color: "var(--color-text-dim)" }}
        >
          EXPLORE
        </span>
        <div
          style={{
            width: "1px",
            height: "56px",
            background: "linear-gradient(to bottom, var(--color-lavender), transparent)",
            animation: "scrollPulse 2.2s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.08); }
        }
      `}</style>
    </section>
  );
}
