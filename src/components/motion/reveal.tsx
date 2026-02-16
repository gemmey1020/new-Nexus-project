"use client";

import { gsap } from "gsap";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef } from "react";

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

type ExitTransitionHandler = () => Promise<void>;

let exitTransitionHandler: ExitTransitionHandler | null = null;
let pendingHashTarget: string | null = null;

function registerExitTransitionHandler(
  handler: ExitTransitionHandler | null,
): void {
  exitTransitionHandler = handler;
}

function runExitTransition(): Promise<void> {
  if (!exitTransitionHandler) {
    return Promise.resolve();
  }

  return exitTransitionHandler();
}

function setPendingHashTarget(hashTarget: string | null): void {
  pendingHashTarget = hashTarget;
}

function consumePendingHashTarget(): string | null {
  const hashTarget = pendingHashTarget;
  pendingHashTarget = null;

  return hashTarget;
}

function parseInternalUrl(href: string): URL | null {
  try {
    const parsedUrl = new URL(href, window.location.href);
    if (parsedUrl.origin !== window.location.origin) {
      return null;
    }

    return parsedUrl;
  } catch {
    return null;
  }
}

function parseHashTarget(parsedUrl: URL): string | null {
  const normalizedHash = parsedUrl.hash.replace(/^#/, "");
  if (!normalizedHash) {
    return null;
  }

  try {
    return decodeURIComponent(normalizedHash);
  } catch {
    return normalizedHash;
  }
}

function shouldInterceptTransitionClick(
  event: ReactMouseEvent<HTMLAnchorElement>,
  parsedUrl: URL | null,
): boolean {
  if (event.defaultPrevented) {
    return false;
  }

  if (event.button !== 0) {
    return false;
  }

  if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) {
    return false;
  }

  if (!parsedUrl) {
    return false;
  }

  const linkTarget = event.currentTarget.target;
  if (linkTarget && linkTarget !== "_self") {
    return false;
  }

  if (event.currentTarget.hasAttribute("download")) {
    return false;
  }

  return true;
}

function scrollToPendingHashTarget(hashTarget: string): void {
  let attemptsRemaining = 12;

  const attemptScroll = () => {
    const targetElement = document.getElementById(hashTarget);
    if (targetElement) {
      targetElement.scrollIntoView({ block: "start" });
      return;
    }

    attemptsRemaining -= 1;
    if (attemptsRemaining <= 0) {
      return;
    }

    window.setTimeout(attemptScroll, 80);
  };

  window.requestAnimationFrame(attemptScroll);
}

type PageTransitionShellProps = {
  children: ReactNode;
};

export function PageTransitionShell({ children }: PageTransitionShellProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();

  const runExit = useCallback((): Promise<void> => {
    const overlay = overlayRef.current;
    if (!overlay || prefersReducedMotion) {
      return Promise.resolve();
    }

    gsap.killTweensOf(overlay);

    return new Promise((resolve) => {
      gsap.to(overlay, {
        autoAlpha: 1,
        duration: 0.32,
        ease: "power2.out",
        onComplete: resolve,
      });
    });
  }, [prefersReducedMotion]);

  useEffect(() => {
    registerExitTransitionHandler(runExit);

    return () => {
      registerExitTransitionHandler(null);
    };
  }, [runExit]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) {
      return;
    }

    gsap.killTweensOf(overlay);

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(overlay, { autoAlpha: 0 });

      const initialHashTarget = consumePendingHashTarget();
      if (initialHashTarget) {
        scrollToPendingHashTarget(initialHashTarget);
      }
      return;
    }

    if (prefersReducedMotion) {
      gsap.set(overlay, { autoAlpha: 0 });
    } else {
      gsap.to(overlay, {
        autoAlpha: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    }

    const hashTarget = consumePendingHashTarget();
    if (hashTarget) {
      scrollToPendingHashTarget(hashTarget);
    }
  }, [prefersReducedMotion, pathname]);

  return (
    <>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70]"
        style={{
          opacity: 0,
          backgroundColor: "var(--nexus-bg)",
          backgroundImage:
            "linear-gradient(135deg, var(--nexus-overlay-gradient-start), var(--nexus-overlay-gradient-middle), var(--nexus-overlay-gradient-end))",
        }}
      />
    </>
  );
}

type TransitionLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function TransitionLink({
  href,
  className,
  children,
}: TransitionLinkProps) {
  const router = useRouter();

  const handleClick = useCallback(
    async (event: ReactMouseEvent<HTMLAnchorElement>) => {
      const parsedUrl = parseInternalUrl(href);

      if (
        parsedUrl &&
        parsedUrl.pathname === window.location.pathname &&
        parsedUrl.search === window.location.search &&
        !parsedUrl.hash
      ) {
        event.preventDefault();
        return;
      }

      if (!shouldInterceptTransitionClick(event, parsedUrl)) {
        return;
      }

      event.preventDefault();
      setPendingHashTarget(parsedUrl ? parseHashTarget(parsedUrl) : null);

      await runExitTransition();
      router.push(href);
    },
    [href, router],
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
