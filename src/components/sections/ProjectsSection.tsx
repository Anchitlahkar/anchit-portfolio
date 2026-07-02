"use client";

import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PROJECTS, type Project, type ProjectStatus } from "@/lib/data";

function StatusBadge({ status }: { status: ProjectStatus }) {
  const config: Record<ProjectStatus, { label: string; color: string; bg: string }> = {
    live: { label: "LIVE", color: "var(--color-bio)", bg: "var(--color-bio-dim)" },
    upcoming: { label: "IN PROGRESS", color: "var(--color-amber)", bg: "var(--color-amber-dim)" },
    research: { label: "RESEARCH", color: "var(--color-lavender)", bg: "var(--color-lavender-dim)" },
  };
  const c = config[status];
  return (
    <span
      className="font-mono text-[0.55rem] tracking-[0.18em] px-2 py-0.5"
      style={{ color: c.color, background: c.bg }}
    >
      {c.label}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const isUpcoming = project.status === "upcoming";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${(-dy * 4).toFixed(2)}deg) rotateY(${(dx * 5).toFixed(2)}deg)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
      className="relative group glass glass-hover spotlight-card card-accent shine-border tilt-card overflow-hidden max-w-[560px]"
      style={{
        opacity: isUpcoming ? 0.8 : 1,
        ["--accent" as string]: project.accentColor,
      } as React.CSSProperties}
    >
      {/* Upcoming overlay pattern */}
      {isUpcoming && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.015) 0, rgba(255,255,255,0.015) 1px, transparent 0, transparent 50%)",
            backgroundSize: "8px 8px",
          }}
        />
      )}

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)` }}
      />

      <div className="p-7 relative" style={{ zIndex: 2 }}>
        {/* Chapter progress line */}
        <p
          className="font-mono text-[0.55rem] tracking-[0.25em] mb-4"
          style={{ color: "var(--color-text-dim)" }}
        >
          PROJECT {project.number} / 009
        </p>

        {/* Header row */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-[0.6rem] tracking-[0.15em]"
              style={{ color: "var(--color-text-dim)" }}
            >
              {project.number}
            </span>
            <StatusBadge status={project.status} />
          </div>
          {project.achievement && (
            <span
              className="font-mono text-[0.55rem] tracking-[0.12em] px-2 py-0.5"
              style={{ color: "var(--color-amber)", background: "var(--color-amber-dim)" }}
            >
              {project.achievement}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          className="font-display font-600 mb-1 leading-tight tracking-[-0.02em]"
          style={{ fontSize: "clamp(1.15rem, 2vw, 1.5rem)", color: project.accentColor }}
        >
          {project.title}
        </h3>
        <p
          className="font-body text-[0.82rem] mb-4"
          style={{ color: "var(--color-text-dim)", fontWeight: 300 }}
        >
          {project.subtitle}
        </p>

        {/* Description */}
        <p
          className="font-body text-[0.88rem] leading-[1.8] mb-5"
          style={{ color: "var(--color-text-secondary)", fontWeight: 300 }}
        >
          {project.description}
        </p>

        {/* Expanded detail */}
        {expanded && (
          <p
            className="font-body text-[0.85rem] leading-[1.8] mb-5 border-t pt-4"
            style={{
              color: "var(--color-text-secondary)",
              fontWeight: 300,
              borderColor: "var(--color-border)",
              opacity: 0.8,
            }}
          >
            {project.detail}
          </p>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[0.6rem] tracking-[0.06em] px-2 py-1 border"
              style={{
                borderColor: "rgba(255,255,255,0.07)",
                color: "var(--color-text-dim)",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.65rem] tracking-[0.1em] px-4 py-2 border transition-all duration-300"
                style={{
                  borderColor: "rgba(255,255,255,0.1)",
                  color: "var(--color-text-secondary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = project.accentColor;
                  e.currentTarget.style.color = project.accentColor;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                }}
              >
                {link.label} ↗
              </a>
            ))}
            {isUpcoming && (
              <span
                className="font-mono text-[0.6rem] tracking-[0.12em] flex items-center gap-2"
                style={{ color: "var(--color-amber)" }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{
                    background: "var(--color-amber)",
                    animation: "pulse 2s ease-in-out infinite",
                  }}
                />
                COMING SOON
              </span>
            )}
          </div>

          {project.detail && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="font-mono text-[0.6rem] tracking-[0.12em] transition-colors duration-200"
              style={{ color: "var(--color-text-dim)" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-text-secondary)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-text-dim)"; }}
            >
              {expanded ? "LESS ↑" : "MORE ↓"}
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 section-pad">
      {/* Intro block */}
      <div className="min-h-[50vh] flex flex-col justify-center max-w-[1200px] mx-auto">
        <Reveal>
          <SectionLabel className="mb-4">Work</SectionLabel>
          <h2
            className="font-display font-600 leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "var(--color-text-primary)" }}
          >
            Projects
          </h2>
          <p
            className="font-body mt-4 max-w-[48ch] leading-[1.8]"
            style={{ fontSize: "clamp(0.88rem, 1.3vw, 1rem)", color: "var(--color-text-secondary)", fontWeight: 300 }}
          >
            Systems built to understand, secure, and reconstruct the world. Each project is a research question made real.
          </p>
        </Reveal>
      </div>

      {/* Chapters — one full-screen section per project, in array order */}
      {PROJECTS.map((p, i) => (
        <div
          key={p.id}
          data-chapter
          className="min-h-screen flex items-center max-w-[1200px] mx-auto relative"
        >
          {/* ghost numeral on the model side */}
          <span
            aria-hidden
            className={
              (i % 2 === 0 ? "right-0" : "left-0") +
              " absolute top-1/2 -translate-y-1/2 hidden md:block font-display font-600 select-none pointer-events-none"
            }
            style={{
              fontSize: "clamp(6rem, 14vw, 12rem)",
              color: "transparent",
              WebkitTextStroke: "1px rgba(255,255,255,0.05)",
              zIndex: 0,
            }}
          >
            {p.number}
          </span>
          <div className={"w-full md:w-[46%] " + (i % 2 === 0 ? "md:mr-auto" : "md:ml-auto")}>
            <Reveal>
              <ProjectCard project={p} />
            </Reveal>
          </div>
        </div>
      ))}
    </section>
  );
}
