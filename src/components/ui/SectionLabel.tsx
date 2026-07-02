import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
}

export function SectionLabel({ children, className, color }: SectionLabelProps) {
  return (
    <p
      className={cn("font-mono text-[0.65rem] tracking-[0.25em] uppercase", className)}
      style={{ color: color ?? "var(--color-text-dim)" }}
    >
      {children}
    </p>
  );
}
