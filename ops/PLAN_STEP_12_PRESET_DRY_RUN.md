# NEXUS STEP 12 — PRESET DRY-RUN (v1.2)

## Objective
Add `--dry-run` support to preset application so presets can be previewed and validated with zero writes to `src/config/site.config.ts`.

## Scoped Changes
- `scripts/nexus-validate.js`
  - Add config-path override via `NEXUS_CONFIG_PATH` env var with default fallback to `src/config/site.config.ts`.
- `scripts/nexus-apply-preset.js`
  - Add CLI flag parsing for `--dry-run` in either position.
  - In dry-run mode: never write target config, print deterministic summary, run validator against preset via env override.
  - Keep existing non-dry-run apply+validate+restore flow unchanged.
- Ops docs:
  - `ops/AUDIT_STEP_12_PRESET_DRY_RUN.md`
  - `ops/PUSHLOG.md` Step 12 entry.

## Non-Negotiables
- No changes under `src/components` or `src/app`.
- No dependency changes.
- No `package.json` script changes.

## Execution Checklist (Strict)
1. `pnpm lint`
2. `pnpm build`
3. `pnpm nexus:validate`
4. `pnpm nexus:preset saas --dry-run`
5. `pnpm nexus:preset clinic --dry-run`
6. `pnpm nexus:preset agency --dry-run`
7. `pnpm nexus:preset saas`
8. `git diff --name-only`
9. `git add scripts/ ops/`
10. `git commit -m "NEXUS STEP 12 — PRESET DRY-RUN (v1.2)"`
11. `git status --short`
