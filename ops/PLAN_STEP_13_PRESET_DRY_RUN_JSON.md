# NEXUS STEP 13 — PRESET DRY-RUN JSON OUTPUT (v1.3)

## Objective
Add machine-readable output for preset dry-run so CI can parse deterministic preview and validation results without touching runtime config.

## Locked Scope
Allowed file changes only:
- `scripts/nexus-apply-preset.js`
- `ops/PLAN_STEP_13_PRESET_DRY_RUN_JSON.md`
- `ops/AUDIT_STEP_13_PRESET_DRY_RUN_JSON.md`
- `ops/PUSHLOG.md`

Forbidden:
- Any change under `src/`
- Any dependency/package script changes
- Any feature outside `--dry-run --json`

## JSON Contract
Command:
- `node scripts/nexus-apply-preset.js <preset> --dry-run --json`

Behavior:
- `--json` valid only with `--dry-run`.
- JSON mode prints exactly one JSON line to stdout (+ newline), no extra logs.
- Validator output is suppressed in JSON mode.
- Dry-run JSON never writes `src/config/site.config.ts`.
- Exit `0` on validator pass; otherwise exit `1`.

Required keys/order:
- `mode`
- `preset`
- `presetPath`
- `targetPath`
- `sha256`
- `lines`
- `diff`
- `validate`
- optional `error` (final key, JSON mode failures only)

## Strict Checklist
1. `pnpm lint`
2. `pnpm build`
3. `pnpm nexus:validate`
4. `pnpm nexus:preset saas --dry-run --json`
5. `pnpm nexus:preset clinic --dry-run --json`
6. `pnpm nexus:preset agency --dry-run --json`
7. `git status --short src/config/site.config.ts`
8. JSON parse + single-line proof:
   - `pnpm nexus:preset saas --dry-run --json > /tmp/nexus-step13.json`
   - `node -e "const fs=require('fs');const s=fs.readFileSync('/tmp/nexus-step13.json','utf8');JSON.parse(s); if (s.split('\\n').filter(Boolean).length!==1) process.exit(2);"`
9. `git diff --name-only`
10. `git add scripts/nexus-apply-preset.js ops/PLAN_STEP_13_PRESET_DRY_RUN_JSON.md ops/AUDIT_STEP_13_PRESET_DRY_RUN_JSON.md ops/PUSHLOG.md`
11. `git commit -m "NEXUS STEP 13 — DRY-RUN JSON OUTPUT (v1.3)"`
12. `git status --short`
