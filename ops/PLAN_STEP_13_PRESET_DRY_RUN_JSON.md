# NEXUS STEP 13.1 — DRY-RUN JSON OUTPUT PATCH (v1.3.1)

## Objective
Patch Step 13 JSON mode to remove stdout truncation behavior and tighten `error` semantics without changing runtime scope.

## Locked Scope
Allowed file changes only:
- `scripts/nexus-apply-preset.js`
- `ops/PLAN_STEP_13_PRESET_DRY_RUN_JSON.md`
- `ops/AUDIT_STEP_13_PRESET_DRY_RUN_JSON.md`
- `ops/PUSHLOG.md`

Forbidden:
- Any `src/` changes
- Any dependency/package changes
- Any unrelated feature additions

## Required Patch Rules
1. `writeJsonLine` must only write:
   - `process.stdout.write(JSON + "\\n")`
   - no truncate/ftruncate/writeSync hacks.
2. `error` field appears only for:
   - invalid/missing preset
   - validator spawn error
   - validator terminated by signal
3. Validation non-zero exit must set:
   - `validate.exitCode` and `validate.ok=false`
   - no `error` field for that case.
4. `--json` without `--dry-run` remains invalid:
   - usage text (non-JSON), exit 1.

## Strict Checklist
1. `pnpm lint`
2. `pnpm build`
3. `pnpm nexus:validate`
4. `pnpm nexus:preset saas --dry-run --json`
5. `pnpm nexus:preset clinic --dry-run --json`
6. `pnpm nexus:preset agency --dry-run --json`
7. `git status --short src/config/site.config.ts`
8. JSON parse + single-line proof (node direct):
   - `node scripts/nexus-apply-preset.js saas --dry-run --json > /tmp/nexus-step13.json`
   - `node -e "const fs=require('fs');const s=fs.readFileSync('/tmp/nexus-step13.json','utf8');JSON.parse(s); if (s.split('\\n').filter(Boolean).length!==1) process.exit(2);"`
9. `git diff --name-only`
10. `git add scripts/nexus-apply-preset.js ops/PLAN_STEP_13_PRESET_DRY_RUN_JSON.md ops/AUDIT_STEP_13_PRESET_DRY_RUN_JSON.md ops/PUSHLOG.md`
11. `git commit -m "NEXUS STEP 13.1 — DRY-RUN JSON OUTPUT PATCH (v1.3.1)"`
12. `git status --short`
