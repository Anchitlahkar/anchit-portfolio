"use client";

import { Reveal, Stagger } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const DOMAINS = [
  {
    number: "01",
    title: "Quantum Systems",
    desc: "Quantum-inspired optimization, protein folding across 10³⁰⁰ conformations, Qiskit circuit simulation, molecular energy landscapes.",
    color: "var(--color-lavender)",
    dim: "var(--color-lavender-dim)",
  },
  {
    number: "02",
    title: "Post-Quantum Cryptography",
    desc: "ML-KEM, Kyber768, NTRU Prime, lattice-based algorithms. NIST-standardized key exchange. Protecting data against harvest-now-decrypt-later.",
    color: "var(--color-bio)",
    dim: "var(--color-bio-dim)",
  },
  {
    number: "03",
    title: "Computer Vision",
    desc: "Photogrammetry pipelines, 3D reconstruction, adaptive frame selection, CNN training across architectures, OpenCV preprocessing.",
    color: "var(--color-signal)",
    dim: "var(--color-signal-dim)",
  },
  {
    number: "04",
    title: "Full-Stack Systems",
    desc: "Production web applications, real-time sync, REST + WebSocket APIs, React/Next.js front-ends. CI/CD to Vercel.",
    color: "var(--color-amber)",
    dim: "var(--color-amber-dim)",
  },
];

export function DomainsSection() {
  return (
    <section
      data-snap="center"
      className="relative z-10 section-pad"
      style={{ paddingTop: "8vh", paddingBottom: "8vh" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal className="mb-12">
          <SectionLabel className="mb-4">Research Domains</SectionLabel>
          <h2
            className="font-display font-500 leading-[1.1] tracking-[-0.025em]"
            style={{ fontSize: "clamp(1.4rem, 3vw, 2.4rem)", color: "var(--color-text-primary)", maxWidth: "24ch" }}
          >
            Four territories, one mind.
          </h2>
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DOMAINS.map((d) => (
            <div
              key={d.number}
              className="relative group glass glass-hover card-accent p-7 overflow-hidden"
              style={{ ["--accent" as string]: d.color } as React.CSSProperties}
            >
              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[2px] origin-top transition-transform duration-500 scale-y-0 group-hover:scale-y-100"
                style={{ background: d.color }}
              />

              <p
                className="font-mono text-[0.58rem] tracking-[0.18em] mb-5"
                style={{ color: "var(--color-text-dim)" }}
              >
                {d.number}
              </p>
              <h3
                className="font-display font-500 mb-3 leading-snug"
                style={{ fontSize: "1rem", color: "var(--color-text-primary)" }}
              >
                {d.title}
              </h3>
              <p
                className="font-body text-[0.82rem] leading-[1.7]"
                style={{ color: "var(--color-text-secondary)", fontWeight: 300 }}
              >
                {d.desc}
              </p>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
