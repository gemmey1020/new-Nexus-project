# Omega Nexus Proof Index

This index tracks proof artifacts for Step 6, Step 7, and Step 8 and provides exact regeneration commands.

## Canonical Artifact Location

Current convention uses `/tmp` artifact paths.

Note: `/tmp` is ephemeral. Treat commands below as source of truth for regeneration.

## Step 6 Artifacts (Multi-page Foundation)

## Screenshots
- `/tmp/step6-home-desktop-1440.png`
- `/tmp/step6-home-mobile-390.png`
- `/tmp/step6-pricing-desktop-1440.png`
- `/tmp/step6-pricing-mobile-390.png`

## DOM proof
- `/tmp/step6-home-dom.html`

## Regeneration
```bash
pnpm build
pnpm start --port 3100

google-chrome --headless --disable-gpu --virtual-time-budget=12000 --window-size=1440,900 --screenshot=/tmp/step6-home-desktop-1440.png http://localhost:3100/
google-chrome --headless --disable-gpu --virtual-time-budget=12000 --window-size=390,844 --screenshot=/tmp/step6-home-mobile-390.png http://localhost:3100/
google-chrome --headless --disable-gpu --virtual-time-budget=12000 --window-size=1440,900 --screenshot=/tmp/step6-pricing-desktop-1440.png http://localhost:3100/pricing
google-chrome --headless --disable-gpu --virtual-time-budget=12000 --window-size=390,844 --screenshot=/tmp/step6-pricing-mobile-390.png http://localhost:3100/pricing
google-chrome --headless --disable-gpu --virtual-time-budget=8000 --dump-dom http://localhost:3100/ > /tmp/step6-home-dom.html
```

## Step 7 Artifacts (GSAP Page Transitions)

## Screenshots
- `/tmp/step7-home-desktop-1440.png`
- `/tmp/step7-pricing-desktop-1440.png`

## Required video checklist
- `V1`: Home -> Pricing -> Home (show transition behavior)
- `V2`: Pricing -> `/#services` (route + correct landing)

## Regeneration
```bash
pnpm build
pnpm start --port 3100

google-chrome --headless --disable-gpu --virtual-time-budget=8000 --window-size=1440,900 --screenshot=/tmp/step7-home-desktop-1440.png http://localhost:3100
google-chrome --headless --disable-gpu --virtual-time-budget=8000 --window-size=1440,900 --screenshot=/tmp/step7-pricing-desktop-1440.png http://localhost:3100/pricing
```

Manual video capture should follow the checklist above.

## Step 8 Artifacts (Transitions Hardening)

## Screenshots
- `/tmp/step8-home-desktop-1440.png`
- `/tmp/step8-pricing-desktop-1440.png`

## Regeneration
```bash
pnpm build
pnpm start --port 3100

google-chrome --headless --disable-gpu --virtual-time-budget=8000 --window-size=1440,900 --screenshot=/tmp/step8-home-desktop-1440.png http://localhost:3100/
google-chrome --headless --disable-gpu --virtual-time-budget=8000 --window-size=1440,900 --screenshot=/tmp/step8-pricing-desktop-1440.png http://localhost:3100/pricing
```

## Operational Notes

- Run `pnpm lint` and `pnpm build` before collecting proof assets.
- Keep proof naming deterministic (`stepX-<route>-<viewport>.png`).
- Log all regenerated artifacts in `ops/PUSHLOG.md` for audit continuity.
