"use client";

import { Reveal, Stagger } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EDUCATION } from "@/lib/data";

export function EducationSection() {
  return (
    <section
      id="education"
      data-snap="start"
      className="relative z-10 section-pad"
      style={{ paddingTop: "12vh", paddingBottom: "12vh" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal className="mb-16">
          <SectionLabel className="mb-4">Academic Record</SectionLabel>
          <h2
            className="font-display font-600 leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "var(--color-text-primary)" }}
          >
            Education
          </h2>
        </Reveal>

        <Stagger className="flex flex-col gap-4">
          {EDUCATION.map((edu) => (
            <div
              key={edu.institution}
              className="relative glass glass-hover card-accent p-8 lg:p-10 group overflow-hidden"
              style={{ ["--accent" as string]: "var(--color-lavender)" } as React.CSSProperties}
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-start">
                <div>
                  <p
                    className="font-mono text-[0.6rem] tracking-[0.2em] mb-3"
                    style={{ color: "var(--color-text-dim)" }}
                  >
                    {edu.period} · {edu.location}
                  </p>
                  <h3
                    className="font-display font-600 mb-1 leading-tight"
                    style={{
                      fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                      color: edu.highlight ? "var(--color-lavender)" : "var(--color-text-primary)",
                    }}
                  >
                    {edu.institution}
                  </h3>
                  <p
                    className="font-body mb-3"
                    style={{ fontSize: "0.9rem", color: "var(--color-text-secondary)", fontWeight: 300 }}
                  >
                    {edu.degree}
                  </p>
                  {edu.rank && (
                    <p
                      className="font-mono text-[0.62rem] tracking-[0.1em]"
                      style={{ color: "var(--color-text-dim)" }}
                    >
                      {edu.rank}
                    </p>
                  )}
                </div>

                {/* Grade display */}
                <div className="flex items-start gap-6">
                  {edu.cgpa ? (
                    <div className="text-right">
                      <p className="font-mono text-[0.55rem] tracking-[0.18em] mb-1" style={{ color: "var(--color-text-dim)" }}>
                        CGPA
                      </p>
                      <p
                        className="font-display font-600 leading-none"
                        style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--color-lavender)" }}
                      >
                        {edu.cgpa.split(" ")[0]}
                      </p>
                      {edu.note && (
                        <p className="font-mono text-[0.55rem]" style={{ color: "var(--color-text-dim)" }}>
                          {edu.note}
                        </p>
                      )}
                    </div>
                  ) : edu.scores ? (
                    <div className="flex gap-6">
                      {edu.scores.map((s) => (
                        <div key={s.label} className="text-right">
                          <p className="font-mono text-[0.55rem] tracking-[0.18em] mb-1" style={{ color: "var(--color-text-dim)" }}>
                            {s.label.toUpperCase()}
                          </p>
                          <p
                            className="font-display font-500 leading-none"
                            style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", color: "var(--color-text-primary)" }}
                          >
                            {s.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
