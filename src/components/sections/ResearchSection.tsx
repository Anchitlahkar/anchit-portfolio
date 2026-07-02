import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RESEARCH, ACHIEVEMENTS } from "@/lib/data";

export function ResearchSection() {
  return (
    <section
      id="research"
      className="relative z-10 section-pad"
      style={{ paddingTop: "12vh", paddingBottom: "12vh" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal className="mb-16">
          <SectionLabel className="mb-4">Science</SectionLabel>
          <h2
            className="font-display font-600 leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "var(--color-text-primary)" }}
          >
            Research
          </h2>
        </Reveal>

        {/* Active research */}
        {RESEARCH.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.1} className="mb-16">
            <div
              className="glass glass-hover card-accent shine-border p-8 relative overflow-hidden"
              style={{ ["--accent" as string]: "var(--color-lavender)" } as React.CSSProperties}
            >
              {/* Active indicator */}
              <div className="absolute top-6 right-6 flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: "var(--color-bio)", animation: "researchPulse 2s ease-in-out infinite" }}
                />
                <span className="font-mono text-[0.6rem] tracking-[0.15em]" style={{ color: "var(--color-bio)" }}>
                  ACTIVE
                </span>
              </div>

              <p className="font-mono text-[0.6rem] tracking-[0.18em] mb-4" style={{ color: "var(--color-text-dim)" }}>
                {r.period}
              </p>
              <h3
                className="font-display font-500 mb-2 leading-tight"
                style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)", color: "var(--color-lavender)" }}
              >
                {r.title}
              </h3>
              <p className="font-mono text-[0.68rem] mb-6" style={{ color: "var(--color-text-dim)" }}>
                {r.institution} · Supervisor: {r.supervisor}
              </p>
              <p
                className="font-body leading-[1.85] mb-6"
                style={{ fontSize: "0.92rem", color: "var(--color-text-secondary)", fontWeight: 300, maxWidth: "72ch" }}
              >
                {r.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {r.domains.map((d) => (
                  <span
                    key={d}
                    className="font-mono text-[0.6rem] tracking-[0.08em] px-3 py-1"
                    style={{ background: "var(--color-lavender-dim)", color: "var(--color-lavender)" }}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        {/* Achievements */}
        <Reveal className="mb-8">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[0.6rem] tracking-[0.2em]" style={{ color: "var(--color-text-dim)" }}>
              RECOGNITION
            </span>
            <div className="h-px flex-1" style={{ background: "var(--color-border)" }} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1} className="h-full">
              <div
                className="glass glass-hover card-accent p-7 h-full"
                style={{ ["--accent" as string]: a.highlight ? "var(--color-lavender)" : "var(--color-signal)" } as React.CSSProperties}
              >
                <p className="font-mono text-[0.58rem] tracking-[0.18em] mb-4" style={{ color: "var(--color-text-dim)" }}>
                  {a.date} · {a.org}
                </p>
                <h3
                  className="font-display font-600 mb-1"
                  style={{ fontSize: "1.1rem", color: a.highlight ? "var(--color-lavender)" : "var(--color-text-primary)" }}
                >
                  {a.title}
                </h3>
                <p className="font-mono text-[0.68rem] mb-4" style={{ color: "var(--color-text-secondary)" }}>
                  {a.event}
                </p>
                <p
                  className="font-body text-[0.82rem] leading-[1.75]"
                  style={{ color: "var(--color-text-secondary)", fontWeight: 300 }}
                >
                  {a.description}
                </p>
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
