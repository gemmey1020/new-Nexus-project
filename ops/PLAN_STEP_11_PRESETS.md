# NEXUS STEP 11 — PRESETS PACK (v1.1)

## Objective
Add a resale presets pack and deterministic preset applier with zero runtime drift and no dependency changes.

## Locked Scope
- Add preset configs only:
  - `presets/saas/site.config.ts`
  - `presets/clinic/site.config.ts`
  - `presets/agency/site.config.ts`
- Add applier script only:
  - `scripts/nexus-apply-preset.js`
- Add one npm script only:
  - `"nexus:preset": "node scripts/nexus-apply-preset.js"`
- Add ops artifacts:
  - `ops/AUDIT_STEP_11_PRESETS.md`
  - Step 11 entry in `ops/PUSHLOG.md`

## Non-Negotiables
- No changes under `src/components` or `src/app`.
- No new dependencies.
- Preserve default `src/config/site.config.ts` at end of every preset run.
- Validator must pass before completion.

## Preset Rules
- Keep full `SiteConfig` shape and `siteConfig` export.
- Change business-facing fields only (`brand`, selected section copy, `contact.whatsappNumber`, `contact.email`).
- Validator-safe contacts:
  - saas: `+15550010001`, `hello@saaspreset.demo`
  - clinic: `+15550010002`, `hello@clinicpreset.demo`
  - agency: `+15550010003`, `hello@agencypreset.demo`

## Apply Script Contract
`node scripts/nexus-apply-preset.js <presetName>` where `<presetName>` is `saas|clinic|agency`:
1. Read preset text from `presets/<name>/site.config.ts`.
2. Read original `src/config/site.config.ts` into memory.
3. Overwrite target with preset text.
4. Run `node scripts/nexus-validate.js`.
5. On validation failure: restore original config, exit `1`.
6. On validation success: print success, restore original config, exit `0`.
7. On errors/signals: best-effort restore, exit `1`.

## Execution Checklist (Strict Order)
1. `pnpm lint`
2. `pnpm build`
3. `pnpm nexus:validate`
4. `pnpm nexus:preset saas`
5. `pnpm nexus:preset clinic`
6. `pnpm nexus:preset agency`
7. `git diff --name-only`
8. `git add presets/ scripts/ package.json ops/PLAN_STEP_11_PRESETS.md ops/AUDIT_STEP_11_PRESETS.md ops/PUSHLOG.md`
9. `git commit -m "NEXUS STEP 11 — PRESETS PACK (v1.1)"`
10. `git status --short` (must be clean)
