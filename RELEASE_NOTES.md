# Omega Nexus v1.0.0 — Release Notes

## What Shipped
- Config-first Omega Nexus template with centralized control in `src/config/site.config.ts`.
- Multi-page foundation with public routes `/` and `/pricing`.
- Tokenized dark visual system wired through CSS variables.
- Reveal-only client boundary plus route transition shell/link flow.
- Strict activation validator via `pnpm nexus:validate`.

## What’s Guaranteed
- Buildable Next.js App Router project with `pnpm lint` and `pnpm build` gates.
- Client boundary policy: only `src/components/motion/reveal.tsx` uses `"use client"`.
- Config-driven copy/theme/nav/contact/motion editing path.
- No dependency expansion beyond approved core stack.
- Deterministic ops trail via `ops/PUSHLOG.md` and proof docs.

## What’s Configurable
- Brand identity, legal line, and contact metadata.
- Theme tokens (text/surface/border/overlay + motion values).
- Navigation model (`page` routes and `homeSection` anchors).
- Section content for hero/services/testimonials/trust/cta/pricing.
- Transition toggle and duration (`motion.transitions`).

## What’s Not in v1
- No scroll-triggered animation effects.
- No preloader/WOW animation system.
- No additional public routes beyond `/` and `/pricing`.
