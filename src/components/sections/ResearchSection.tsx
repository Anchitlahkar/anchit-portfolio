"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RESEARCH, ACHIEVEMENTS } from "@/lib/data";

export function ResearchSection() {
  return (
    <section id="research" data-snap="start" className="relative z-10 section-pad" style={{ paddingTop: "12vh", paddingBottom: "12vh" }}>
      <div className="max-w-[1100px] mx-auto">
        <Reveal className="mb-16">
          <SectionLabel className="mb-4">Science</SectionLabel>
          <h2 className="font-display font-600 leading-[1.05] tracking-[-0.03em]" style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "var(--color-text-primary)" }}>Research</h2>
        </Reveal>

        {RESEARCH.map((r) => (
          <Reveal key={r.id}>
            <div
              className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 py-14"
              style={{ borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}
            >
              {/* Left — the question */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full" style={{ background: "var(--color-bio)", animation: "researchPulse 2s ease-in-out infinite" }} />
                  <span className="font-mono text-[0.6rem] tracking-[0.2em]" style={{ color: "var(--color-bio)" }}>ACTIVE RESEARCH</span>
                </div>
                <h3 className="font-display font-500 leading-[1.25] tracking-[-0.02em]" style={{ fontSize: "clamp(1.4rem, 2.6vw, 2.1rem)", color: "var(--color-text-primary)" }}>
                  {r.question}
                </h3>
              </div>
              {/* Right — the narrative */}
              <div className="flex flex-col gap-5">
                <p className="font-mono text-[0.65rem] tracking-[0.12em]" style={{ color: "var(--color-text-dim)" }}>
                  {r.period} · {r.institution} · SUPERVISOR: {r.supervisor.toUpperCase()}
                </p>
                <p className="font-body leading-[1.9]" style={{ fontSize: "0.95rem", color: "var(--color-text-secondary)", fontWeight: 300 }}>
                  {r.description}
                </p>
                <p className="font-mono text-[0.62rem] tracking-[0.1em]" style={{ color: "var(--color-text-dim)" }}>
                  {r.domains.join("  ·  ")}
                </p>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[0.65rem] tracking-[0.12em] px-5 py-2.5 border self-start transition-all duration-300"
                  style={{ borderColor: "rgba(196,181,253,0.25)", color: "var(--color-lavender)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--color-lavender-dim)"; e.currentTarget.style.borderColor = "var(--color-lavender)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(196,181,253,0.25)"; }}
                >
                  VIEW RESUME ↗
                </a>
              </div>
            </div>
          </Reveal>
        ))}

        {/* Recognition — ledger rows, not cards */}
        <div className="mt-20">
          <Reveal className="mb-2">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[0.6rem] tracking-[0.2em]" style={{ color: "var(--color-text-dim)" }}>RECOGNITION</span>
              <div className="h-px flex-1" style={{ background: "var(--color-border)" }} />
            </div>
          </Reveal>
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <div
                className="group grid grid-cols-1 md:grid-cols-[130px_1fr_auto] gap-1 md:gap-8 items-baseline py-6 transition-colors duration-300"
                style={{ borderBottom: "1px solid var(--color-border)" }}
              >
                <span className="font-mono text-[0.62rem] tracking-[0.15em]" style={{ color: "var(--color-text-dim)" }}>{a.date}</span>
                <div>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="font-display font-600 text-[1.05rem]" style={{ color: a.highlight ? "var(--color-lavender)" : "var(--color-text-primary)" }}>{a.title}</h3>
                    <span className="font-mono text-[0.6rem] tracking-[0.1em]" style={{ color: "var(--color-text-dim)" }}>{a.event}</span>
                  </div>
                  <p className="font-body text-[0.82rem] leading-[1.7] mt-1 max-w-[68ch]" style={{ color: "var(--color-text-secondary)", fontWeight: 300 }}>{a.description}</p>
                </div>
                <span className="hidden md:block font-mono text-[0.58rem] tracking-[0.1em]" style={{ color: "var(--color-text-dim)", opacity: 0.6 }}>{a.org}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes researchPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
      `}</style>
    </section>
  );
}
