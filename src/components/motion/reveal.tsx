"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

const DEFAULT_TRANSITIONS_ENABLED = true;
const DEFAULT_TRANSITION_DURATION_MS = 320;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
};

type ExitTransitionHandler = () => Promise<void>;

type GsapTarget = object | string | null;
type GsapVars = Record<string, unknown>;

type GsapRuntime = {
  to: (target: GsapTarget, vars: GsapVars) => unknown;
  set: (target: GsapTarget, vars: GsapVars) => unknown;
  killTweensOf: (target: GsapTarget) => void;
};

let exitTransitionHandler: ExitTransitionHandler | null = null;
let pendingHashTarget: string | null = null;
let gsapApi: GsapRuntime | null = null;
let gsapPromise: Promise<GsapRuntime | null> | null = null;
let gsapLoadFailed = false;

function isGsapRuntime(value: unknown): value is GsapRuntime {
  if (!value || typeof value !== "object") {
    return false;
  }

  const maybeGsap = value as Partial<GsapRuntime>;
  return (
    typeof maybeGsap.to === "function" &&
    typeof maybeGsap.set === "function" &&
    typeof maybeGsap.killTweensOf === "function"
  );
}

function getCachedGsap(): GsapRuntime | null {
  return gsapApi;
}

async function getGsap(): Promise<GsapRuntime | null> {
  if (gsapApi) {
    return gsapApi;
  }

  if (gsapLoadFailed) {
    return null;
  }

  if (gsapPromise) {
    return gsapPromise;
  }

  gsapPromise = (async () => {
    try {
      const gsapModule = await import("gsap");
      const direct = (gsapModule as { gsap?: unknown }).gsap;
      const moduleDefault = (gsapModule as { default?: unknown }).default;
      const nestedDefault =
        (moduleDefault as { gsap?: unknown } | undefined)?.gsap;
      const candidate = direct ?? nestedDefault ?? moduleDefault;

      if (isGsapRuntime(candidate)) {
        gsapApi = candidate;
        return gsapApi;
      }

      gsapLoadFailed = true;
      return null;
    } catch {
      gsapLoadFailed = true;
      return null;
    } finally {
      gsapPromise = null;
    }
  })();

  return gsapPromise;
}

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

function readRootCssVar(varName: string): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();

  return value || null;
}

function transitionsEnabled(): boolean {
  const value = readRootCssVar("--nexus-motion-transitions-enabled");

  if (value === "1") {
    return true;
  }

  if (value === "0") {
    return false;
  }

  return DEFAULT_TRANSITIONS_ENABLED;
}

function transitionDurationSec(): number {
  const rawDuration = readRootCssVar("--nexus-motion-transition-duration-ms");
  const parsedDuration = rawDuration ? Number(rawDuration) : NaN;

  if (!Number.isFinite(parsedDuration) || parsedDuration < 0) {
    return DEFAULT_TRANSITION_DURATION_MS / 1000;
  }

  return parsedDuration / 1000;
}

function hideOverlay(overlay: HTMLDivElement): void {
  overlay.style.opacity = "0";
  overlay.style.visibility = "hidden";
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

type PageTransitionShellProps = {
  children: ReactNode;
};

export function PageTransitionShell({ children }: PageTransitionShellProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();

  const runExit = useCallback(async (): Promise<void> => {
    const overlay = overlayRef.current;
    if (!overlay) {
      return;
    }

    if (prefersReducedMotion || !transitionsEnabled()) {
      hideOverlay(overlay);
      return;
    }

    const gsap = getCachedGsap();
    if (!gsap) {
      void getGsap();
      hideOverlay(overlay);
      return;
    }

    gsap.killTweensOf(overlay);

    await new Promise<void>((resolve) => {
      gsap.to(overlay, {
        autoAlpha: 1,
        duration: transitionDurationSec(),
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
    if (prefersReducedMotion || !transitionsEnabled()) {
      return;
    }

    void getGsap();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) {
      return;
    }

    const consumeAndScrollHashTarget = () => {
      const hashTarget = consumePendingHashTarget();
      if (hashTarget) {
        scrollToPendingHashTarget(hashTarget);
      }
    };

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      hideOverlay(overlay);
      consumeAndScrollHashTarget();
      return;
    }

    if (prefersReducedMotion || !transitionsEnabled()) {
      hideOverlay(overlay);
      consumeAndScrollHashTarget();
      return;
    }

    const gsap = getCachedGsap();
    if (!gsap) {
      void getGsap();
      hideOverlay(overlay);
      consumeAndScrollHashTarget();
      return;
    }

    gsap.killTweensOf(overlay);
    gsap.to(overlay, {
      autoAlpha: 0,
      duration: transitionDurationSec(),
      ease: "power2.out",
    });

    consumeAndScrollHashTarget();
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
          visibility: "hidden",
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

      if (!transitionsEnabled() || !getCachedGsap()) {
        void getGsap();
        router.push(href);
        return;
      }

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
