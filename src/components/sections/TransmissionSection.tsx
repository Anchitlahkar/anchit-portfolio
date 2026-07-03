"use client";

import { Reveal, Stagger } from "@/components/ui/Reveal";
import { PERSONAL } from "@/lib/data";

export function TransmissionSection() {
  return (
    <section
      id="contact"
      data-snap="center"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center section-pad text-center"
      style={{ paddingTop: "12vh", paddingBottom: "12vh" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 80%, rgba(196,181,253,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-[700px]">
        <Reveal>
          <div
            className="flex items-center gap-3 px-4 py-2 border"
            style={{ borderColor: "rgba(52,211,153,0.25)", background: "rgba(52,211,153,0.05)" }}
          >
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ background: "var(--color-bio)", animation: "channelPulse 1.8s ease-in-out infinite" }}
            />
            <p className="font-mono text-[0.65rem] tracking-[0.28em]" style={{ color: "var(--color-bio)" }}>
              TRANSMISSION CHANNEL OPEN
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2
            className="font-display font-600 leading-[0.95] tracking-[-0.04em] gradient-text"
            style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
          >
            Let&rsquo;s build<br />something real.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p
            className="font-body leading-[1.85] max-w-[42ch]"
            style={{
              fontSize: "clamp(0.88rem, 1.3vw, 1.05rem)",
              color: "var(--color-text-secondary)",
              fontWeight: 300,
            }}
          >
            Looking for research collaborations, internships, and problems worth solving. Especially in quantum information science, post-quantum cryptography, and systems-level engineering.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href={`mailto:${PERSONAL.email}`}
            className="inline-block glass card-accent shine-border font-mono text-[0.8rem] tracking-[0.15em] px-10 py-5 transition-all duration-400 max-w-full break-all text-center"
            style={{
              color: "var(--color-lavender)",
              ["--accent" as string]: "var(--color-lavender)",
            } as React.CSSProperties}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "";
            }}
          >
            {PERSONAL.email} →
          </a>
        </Reveal>

        <Stagger className="flex flex-wrap justify-center gap-4" delay={0.4}>
          {[
            { label: "GITHUB", href: PERSONAL.github, accent: "var(--color-lavender)" },
            { label: "LINKEDIN", href: PERSONAL.linkedin, accent: "var(--color-signal)" },
            { label: "PHONE", href: `tel:${PERSONAL.phone}`, accent: "var(--color-bio)" },
            { label: "RESUME", href: "/resume.pdf", accent: "var(--color-amber)" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label !== "PHONE" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="glass card-accent font-mono text-[0.65rem] tracking-[0.15em] px-6 py-3 transition-all duration-300"
              style={{
                color: "var(--color-text-secondary)",
                ["--accent" as string]: link.accent,
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = link.accent;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--color-text-secondary)";
                e.currentTarget.style.transform = "";
              }}
            >
              {link.label} ↗
            </a>
          ))}
        </Stagger>

        {/* Coordinates */}
        <Reveal delay={0.5}>
          <p
            className="font-mono text-[0.58rem] tracking-[0.2em]"
            style={{ color: "var(--color-text-dim)", opacity: 0.5 }}
          >
            {PERSONAL.location} · INDIA
          </p>
        </Reveal>
      </div>

      {/* Bottom wordmark */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center">
        <p
          className="font-display font-600 tracking-[-0.06em] select-none"
          style={{
            fontSize: "clamp(3rem, 10vw, 8rem)",
            color: "transparent",
            WebkitTextStroke: "1px rgba(196,181,253,0.09)",
          }}
        >
          ANCHIT LAHKAR
        </p>
      </div>

      <style>{`
        @keyframes channelPulse {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 8px rgba(52,211,153,0.8); }
          50% { opacity: 0.4; transform: scale(0.8); box-shadow: 0 0 2px rgba(52,211,153,0.3); }
        }
      `}</style>
    </section>
  );
}
