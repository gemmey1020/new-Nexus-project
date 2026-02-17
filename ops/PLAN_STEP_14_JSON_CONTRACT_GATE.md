# NEXUS STEP 14 — JSON CONTRACT GATE + CI MATRIX HOOK (v1.4)

## Objective
Add a deterministic JSON contract gate for `--dry-run --json` preset output so local/CI validation fails on schema drift.

## Locked Scope
Allowed changes only:
- `scripts/nexus-json-contract.js`
- `package.json` (script entry only)
- `.github/workflows/nexus-json-contract.yml`
- `ops/PLAN_STEP_14_JSON_CONTRACT_GATE.md`
- `ops/AUDIT_STEP_14_JSON_CONTRACT_GATE.md`
- `ops/PUSHLOG.md`

Forbidden:
- Any changes under `src/`
- Any dependency changes / lockfile edits
- Any edits to `scripts/nexus-apply-preset.js`
- Any unrelated refactors

## Contract Requirements
### A) Success contract (`saas`, `clinic`, `agency`)
For each preset run:
- `node scripts/nexus-apply-preset.js <preset> --dry-run --json`

Assertions:
1. stdout contains exactly one non-empty JSON line
2. JSON.parse succeeds
3. Top-level keys exactly:
   - `mode`, `preset`, `presetPath`, `targetPath`, `sha256`, `lines`, `diff`, `validate`
4. `error` MUST NOT exist on success
5. Semantics:
   - `mode === "dry-run"`
   - `preset === <preset>`
   - `presetPath === presets/<preset>/site.config.ts`
   - `targetPath === src/config/site.config.ts`
   - `sha256.original`, `sha256.preset` are lowercase 64-char hex
   - `lines.original`, `lines.preset` are integers > 0
   - `diff.changedLinesCount` integer >= 0
   - `diff.firstDifferingLines` integer array
   - `validate.exitCode` integer
   - `validate.ok` boolean
   - success requires `validate.exitCode === 0` and `validate.ok === true`

### B) Error contract (`__missing__`)
Run:
- `node scripts/nexus-apply-preset.js __missing__ --dry-run --json`

Assertions:
1. stdout one JSON line, parseable
2. process exit code is `1`
3. JSON contains non-empty `error` string
4. `error` appears only in this error test and never in success payloads

## Contract Runner Output Format
Must print:
- Header lines
- One PASS/FAIL line per test
  - `[PASS] preset: saas`
  - `[PASS] preset: clinic`
  - `[PASS] preset: agency`
  - `[PASS] missing preset emits error`
- Final line:
  - `RESULT: PASS`
- If any fail:
  - print failure reason in FAIL line
  - end with `RESULT: FAIL`
  - exit non-zero

## Strict Checklist
0. `git status --short`
1. Implement scoped files only
2. `pnpm lint`
3. `pnpm build`
4. `pnpm nexus:validate`
5. `pnpm nexus:json-contract`
6. `git status --short src/config/site.config.ts`
7. `git diff --name-only`
8. `git add scripts/nexus-json-contract.js package.json ops/PLAN_STEP_14_JSON_CONTRACT_GATE.md ops/AUDIT_STEP_14_JSON_CONTRACT_GATE.md ops/PUSHLOG.md .github/workflows/nexus-json-contract.yml`
9. `git commit -m "NEXUS STEP 14 — JSON CONTRACT GATE (v1.4)"`
10. `git status --short`
11. `git show --name-only --pretty=format: HEAD`
