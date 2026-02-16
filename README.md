# Omega Nexus Template

Omega Nexus is a config-first, multi-page Next.js template designed for productized client delivery. It ships with two public routes (`/` and `/pricing`), tokenized visuals, route-aware navigation, and proof-gated engineering workflow.

## Quickstart

```bash
pnpm install
pnpm dev
```

Local default: `http://localhost:3000`

Quality gates:

```bash
pnpm lint
pnpm build
pnpm start --port 3100
```

Production preview URL: `http://localhost:3100`

## Deployment

## Vercel
1. Import this repository into Vercel.
2. Keep defaults for a standard Next.js App Router build.
3. Deploy from the main branch.

## Generic Node host

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start --port 3100
```

## Project Structure

```text
src/
  app/
    page.tsx            # Home route
    pricing/page.tsx    # Pricing route
    layout.tsx          # Global token/CSS-var wiring + transition shell
  components/
    layout/             # Header/footer
    motion/             # Reveal + page transition primitives
    sections/           # Hero/services/testimonials/trust/pricing/cta blocks
    ui/                 # Buttons/cards
  config/
    site.config.ts      # Single source of truth for copy/tokens/routes/motion
  lib/
    whatsapp.ts         # WhatsApp URL builder
ops/
  CONFIG_GUIDE.md       # Safe edit guide for site config
  PROOF_INDEX.md        # Artifact index + regeneration commands
  PUSHLOG.md            # Step-by-step engineering log
```

## Config-First Workflow

All business-facing customization happens in `src/config/site.config.ts`:
- brand metadata
- theme tokens (text/surface/border/overlay)
- routes/pages and nav behavior
- section copy/content
- contact details
- motion transition flags

Do not hardcode copy, contact data, or colors in components when using this template for resale/customization.

## Client Handoff Checklist

## What to customize
- `brand`: name, tagline, description, legal line
- `contact`: WhatsApp number/labels, email, address
- `theme`: color tokens and overlay values
- `pages` and `nav.items`: route links + home-section anchors
- `sections`: hero/services/testimonials/trust/cta/pricing content
- `motion.transitions`: `enabled` and `durationMs`
- `footer.capacityNote`

## What not to touch (unless scoped engineering task)
- `src/components/motion/reveal.tsx` transition internals
- CSS variable names in `src/app/layout.tsx`
- route/anchor coupling between `site.config.ts` section IDs and header resolver
- App Router route structure (`src/app/page.tsx`, `src/app/pricing/page.tsx`) when doing copy-only handoff work

## Related Ops Docs

- `ops/CONFIG_GUIDE.md`
- `ops/PROOF_INDEX.md`
- `ops/PUSHLOG.md`
