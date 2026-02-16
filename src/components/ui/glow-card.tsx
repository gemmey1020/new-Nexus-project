import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type GlowCardProps = HTMLAttributes<HTMLDivElement>;

export function GlowCard({ className, children, style, ...props }: GlowCardProps) {
  const mergedStyle = {
    boxShadow: "0 1px 0 var(--nexus-overlay-inset-highlight) inset",
    ...style,
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[var(--nexus-border-default)] bg-[var(--nexus-surface-card)] p-6 transition duration-300 hover:-translate-y-1",
        className,
      )}
      style={mergedStyle}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-8 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-[var(--nexus-overlay-card-glow-opacity)]"
        style={{
          background:
            "radial-gradient(circle at top left, var(--nexus-glow) 0%, transparent 65%)",
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-[var(--nexus-overlay-card-outline-opacity)]"
        style={{ boxShadow: "inset 0 0 0 1px var(--nexus-glow)" }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
