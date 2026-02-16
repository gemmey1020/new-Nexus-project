import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const linkButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--nexus-focus-offset)]",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--nexus-primary)] px-6 py-3 text-[var(--nexus-text-on-primary)] hover:brightness-110 focus-visible:ring-[var(--nexus-primary)]",
        secondary:
          "border border-[var(--nexus-border-default)] px-6 py-3 text-[var(--nexus-text-base)] hover:border-[var(--nexus-border-strong)] hover:bg-[var(--nexus-surface-chip)] focus-visible:ring-[var(--nexus-border-focus)]",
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
