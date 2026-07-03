"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Education", href: "#education" },
  { label: "Resume", href: "/resume.pdf" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Fade in after entry
    el.style.opacity = "0";
    animate(el, { opacity: 1 }, { duration: 1, delay: 2 });

    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={ref}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "py-4 border-b border-[rgba(255,255,255,0.04)] backdrop-blur-md bg-[rgba(5,7,9,0.7)]"
          : "py-6"
      )}
    >
      <div className="section-pad flex items-center justify-between max-w-[1400px] mx-auto">
        <a
          href="#"
          className="font-mono text-[0.7rem] tracking-[0.15em] text-[var(--color-text-dim)] hover:text-[var(--color-lavender)] transition-colors duration-300"
        >
          ANCHIT LAHKAR
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[0.68rem] tracking-[0.12em] text-[var(--color-text-dim)] hover:text-[var(--color-text-primary)] transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:anchitlahkar0202@gmail.com"
          className="hidden md:block font-mono text-[0.65rem] tracking-[0.12em] px-4 py-2 border border-[rgba(255,255,255,0.1)] text-[var(--color-text-secondary)] hover:border-[var(--color-lavender)] hover:text-[var(--color-lavender)] transition-all duration-300"
        >
          GET IN TOUCH
        </a>
      </div>
    </nav>
  );
}
