import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const linkButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--nexus-primary)] px-6 py-3 text-slate-950 hover:brightness-110 focus-visible:ring-[var(--nexus-primary)]",
        secondary:
          "border border-white/20 px-6 py-3 text-slate-100 hover:border-white/40 hover:bg-white/5 focus-visible:ring-white/40",
      },
      size: {
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof linkButtonVariants>;

export function LinkButton({
  className,
  variant,
  size,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={cn(linkButtonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
