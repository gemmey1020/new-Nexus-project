import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type GlowCardProps = HTMLAttributes<HTMLDivElement>;

export function GlowCard({ className, children, ...props }: GlowCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/12 bg-slate-900/55 p-6 shadow-[0_1px_0_rgba(255,255,255,0.08)_inset] transition duration-300 hover:-translate-y-1",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-8 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-40"
        style={{
          background:
            "radial-gradient(circle at top left, var(--nexus-glow) 0%, transparent 65%)",
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: "inset 0 0 0 1px var(--nexus-glow)" }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
