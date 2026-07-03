"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, Stagger } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PERSONAL, SKILLS } from "@/lib/data";

export function AboutSection() {
  const [imgError, setImgError] = useState(false);
  return (
    <section
      id="about"
      data-snap="center"
      className="relative z-10 min-h-screen flex items-center section-pad"
      style={{ paddingTop: "12vh", paddingBottom: "12vh" }}
    >
      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* ── Photo side ── */}
        <Reveal delay={0.1}>
          <div className="relative">
            {/* Ambient glow behind photo */}
            <div
              className="absolute -inset-8 rounded-full blur-3xl"
              style={{ background: "radial-gradient(ellipse, rgba(196,181,253,0.07) 0%, transparent 70%)" }}
            />

            {/* Photo frame */}
            <div
              className="relative glass overflow-hidden"
              style={{
                borderRadius: "2px",
                aspectRatio: "3/4",
                maxWidth: "420px",
              }}
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l" style={{ borderColor: "var(--color-lavender)", opacity: 0.5 }} />
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r" style={{ borderColor: "var(--color-lavender)", opacity: 0.5 }} />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l" style={{ borderColor: "var(--color-lavender)", opacity: 0.5 }} />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r" style={{ borderColor: "var(--color-lavender)", opacity: 0.5 }} />

              {/* Actual photo — replace src with your image */}
              <Image
                src={PERSONAL.photoPlaceholder}
                alt="Anchit Lahkar"
                fill
                className="object-cover object-center"
                onError={() => setImgError(true)}
                style={{ objectPosition: "center top" }}
              />

              {/* Fallback placeholder — only shown when the photo fails to load */}
              {imgError && (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                  style={{ background: "rgba(12, 16, 24, 0.65)", backdropFilter: "blur(10px)" }}
                  id="photo-fallback"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center font-display text-2xl font-600"
                    style={{ background: "var(--color-lavender-dim)", color: "var(--color-lavender)" }}
                  >
                    AL
                  </div>
                  <p className="font-mono text-[0.6rem] tracking-[0.2em]" style={{ color: "var(--color-text-dim)" }}>
                    ANCHIT LAHKAR
                  </p>
                  <p className="font-mono text-[0.55rem] tracking-[0.15em] text-center px-6" style={{ color: "var(--color-text-dim)", opacity: 0.6 }}>
                    Add photo to<br />public/images/anchit.jpg
                  </p>
                </div>
              )}

              {/* Overlay gradient at bottom */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1/3"
                style={{ background: "linear-gradient(to top, rgba(5, 7, 9, 0.85), transparent)" }}
              />

              {/* Name badge on photo */}
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-[0.6rem] tracking-[0.2em]" style={{ color: "var(--color-text-dim)" }}>
                  SRMIST · B.TECH CSE · 2025
                </p>
              </div>
            </div>

            {/* Floating stat card */}
            <div
              className="absolute -bottom-5 -right-5 lg:-right-10 p-4 glass card-accent"
              style={{ minWidth: "140px", ["--accent" as string]: "var(--color-lavender)" } as React.CSSProperties}
            >
              <p className="font-mono text-[0.58rem] tracking-[0.18em] mb-1" style={{ color: "var(--color-text-dim)" }}>
                CGPA
              </p>
              <p
                className="font-display text-3xl font-600 leading-none"
                style={{ color: "var(--color-lavender)" }}
              >
                9.8
              </p>
              <p className="font-mono text-[0.55rem] mt-1" style={{ color: "var(--color-text-dim)" }}>
                / 10.0
              </p>
            </div>
          </div>
        </Reveal>

        {/* ── Text side ── */}
        <div className="flex flex-col gap-8">
          <Reveal>
            <SectionLabel>About</SectionLabel>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              className="font-display font-500 leading-[1.15] tracking-[-0.025em]"
              style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)", color: "var(--color-text-primary)" }}
            >
              A curious builder exploring{" "}
              <span style={{ color: "var(--color-lavender)" }}>complex systems</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p
              className="font-body leading-[1.85]"
              style={{
                fontSize: "clamp(0.9rem, 1.3vw, 1.05rem)",
                color: "var(--color-text-secondary)",
                fontWeight: 300,
                maxWidth: "48ch",
              }}
            >
              {PERSONAL.bio}
            </p>
          </Reveal>

          {/* Skills grid */}
          <Reveal delay={0.3}>
            <div className="flex flex-col gap-4">
              {[
                { label: "Languages", items: SKILLS.languages },
                { label: "Research Areas", items: SKILLS.research },
                { label: "Frameworks", items: SKILLS.frameworks.slice(0, 5) },
                { label: "Currently Learning", items: SKILLS.learning },
              ].map((group) => (
                <div key={group.label} className="flex gap-4 items-start">
                  <p
                    className="font-mono text-[0.58rem] tracking-[0.15em] shrink-0 pt-1 w-[120px]"
                    style={{ color: "var(--color-text-dim)" }}
                  >
                    {group.label.toUpperCase()}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[0.62rem] tracking-[0.06em] px-2.5 py-1 border"
                        style={{
                          borderColor: "rgba(255,255,255,0.07)",
                          color: "var(--color-text-secondary)",
                          background: "rgba(255,255,255,0.02)",
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Links */}
          <Stagger className="flex flex-wrap gap-4" delay={0.4}>
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.68rem] tracking-[0.1em] px-5 py-2.5 border transition-all duration-300"
              style={{
                borderColor: "rgba(255,255,255,0.12)",
                color: "var(--color-text-secondary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-lavender)";
                e.currentTarget.style.color = "var(--color-lavender)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                e.currentTarget.style.color = "var(--color-text-secondary)";
              }}
            >
              GITHUB ↗
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.68rem] tracking-[0.1em] px-5 py-2.5 border transition-all duration-300"
              style={{
                borderColor: "rgba(255,255,255,0.12)",
                color: "var(--color-text-secondary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-signal)";
                e.currentTarget.style.color = "var(--color-signal)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                e.currentTarget.style.color = "var(--color-text-secondary)";
              }}
            >
              LINKEDIN ↗
            </a>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
