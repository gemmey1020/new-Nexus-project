"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  offsetY = 20,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const translateY = prefersReducedMotion ? 0 : offsetY;

  return (
    <motion.div
      className={cn(className)}
      initial={false}
      style={translateY ? { y: translateY } : undefined}
      whileInView={translateY ? { y: 0 } : undefined}
      viewport={translateY ? { once: true, amount: 0.25 } : undefined}
      transition={
        translateY
          ? {
              duration: 0.6,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
