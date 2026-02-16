# Omega Nexus Config Guide

This guide defines the safe, deterministic way to customize Omega Nexus through `src/config/site.config.ts`.

## Editing Policy

- Primary rule: edit config first, not components.
- Keep copy/contact/theme values inside `site.config.ts`.
- Do not introduce hardcoded colors or text into UI files.
- Preserve client boundary: only `src/components/motion/reveal.tsx` should contain `"use client"`.

## Config Schema Map

Path: `src/config/site.config.ts`

## `brand`
Controls global identity and metadata:
- `name`
- `tagline`
- `description`
- `legalNotice` (supports `{year}` placeholder)

## `pages`
Defines route paths for public pages:
- `home.path` (`/`)
- `pricing.path` (`/pricing`)

## `theme`
Token source for visuals via CSS vars in `src/app/layout.tsx`.

- Color primitives: `primary`, `accent`, `bg`, `glow`
- Text tokens: `text.base`, `text.heading`, `text.muted`, `text.subtle`, `text.onPrimary`
- Surface tokens: `surface.header`, `surface.card`, `surface.cta`, `surface.chip`, `surface.trust`, `surface.icon`
- Border tokens: `border.soft`, `border.default`, `border.strong`, `border.focus`
- Overlay tokens: `overlay.gradientStart`, `overlay.gradientMiddle`, `overlay.gradientEnd`, `overlay.meshOpacity`, `overlay.noiseOpacity`, `overlay.cardGlowOpacity`, `overlay.cardOutlineOpacity`, `overlay.insetHighlight`

## `motion`
Page-transition controls (Step 8):
- `motion.transitions.enabled` (`true`/`false`)
- `motion.transitions.durationMs` (integer milliseconds)

These values are exported to CSS vars:
- `--nexus-motion-transitions-enabled`
- `--nexus-motion-transition-duration-ms`

## `contact`
- `whatsappNumber`
- `whatsappLabel`
- `email`
- `emailLabel`
- `address`
- `addressLabel`

## `nav.items`
Typed union items:
- page link: `{ label, type: "page", page: "home" | "pricing" }`
- home section link: `{ label, type: "homeSection", section: ... }`

Keep nav labels and route/section targets in config only.

## `sections`
Content blocks consumed by page components:
- `ids` (home/services/testimonials/trust/contact)
- `hero`
- `services`
- `testimonials`
- `trust`
- `cta`
- `pricing.hero`
- `pricing.teaser`
- `pricing.cta`

## `footer`
- `capacityNote`

## Common Edit Examples

## Rebrand name/tagline
```ts
brand: {
  name: "Your Brand",
  tagline: "Your promise",
  // ...
}
```

## Update transition behavior
```ts
motion: {
  transitions: {
    enabled: false,
    durationMs: 320,
  },
}
```

## Update CTA copy and WhatsApp message template
```ts
sections: {
  cta: {
    headline: "Ready to launch?",
    description: "Share your requirements and timeline.",
    buttonText: "Start on WhatsApp",
    messageTemplate: "Hi, I want to customize this template.",
  },
}
```

## Validation Workflow

Run these checks after config edits:

```bash
pnpm lint
pnpm build
rg -n '^"use client"' src
```

Expected client-boundary output:
- `src/components/motion/reveal.tsx` only.

For visual proof regeneration, use `ops/PROOF_INDEX.md`.

## Anti-Drift Rules

- Do not add new routes/pages during config-only customization.
- Do not change transition implementation internals unless step scope explicitly includes motion engineering.
- Do not move proof/log files out of `ops/`.
