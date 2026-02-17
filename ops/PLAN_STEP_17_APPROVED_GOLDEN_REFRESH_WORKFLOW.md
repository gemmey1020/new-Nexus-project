# NEXUS STEP 17 — APPROVED GOLDEN REFRESH WORKFLOW + PR (v1.7)

## Objective
Add a confirmation-gated golden snapshot refresh path for local and CI manual usage, with PR automation and strict auditability.

## Locked Scope
Allowed changes only:
- `scripts/nexus-json-snapshot-refresh-golden.js`
- `.github/workflows/nexus-golden-refresh.yml`
- `package.json` (add one scripts entry only)
- `ops/PLAN_STEP_17_APPROVED_GOLDEN_REFRESH_WORKFLOW.md`
- `ops/AUDIT_STEP_17_APPROVED_GOLDEN_REFRESH_WORKFLOW.md`
- `ops/PUSHLOG.md`

Forbidden:
- Any edits under `src/`
- Any dependency/lockfile changes
- Any edits to:
  - `scripts/nexus-apply-preset.js`
  - `scripts/nexus-json-contract.js`
  - `scripts/nexus-json-snapshot.js`
  - `scripts/nexus-json-snapshot-verify.js`
- Any unrelated refactor

## Refresh Script Rules
- Shebang must be exactly: `#!/usr/bin/env node`
- Must refuse writes unless confirmed by one of:
  - `NEXUS_GOLDEN_REFRESH=1`
  - `--confirm=I_UNDERSTAND_UPDATING_GOLDEN`
- Without confirmation: stderr-only reason, stdout empty, exit 1.
- Confirmed path must:
  1. ensure `ops/golden/`
  2. generate one-line parseable snapshot from `scripts/nexus-json-snapshot.js`
  3. write exactly one line + newline to `ops/golden/nexus-json-snapshot.golden.json`
  4. run `scripts/nexus-json-snapshot-verify.js` and require exit 0
  5. print exactly `RESULT: GOLDEN UPDATED` on stdout and exit 0
- Any failure: stderr-only reason, stdout empty, exit 1.

## Workflow Rules
- `workflow_dispatch` only, inputs: `confirm` (required), `reason` (optional)
- Permissions: `contents: write`, `pull-requests: write`
- Job environment: `golden-refresh`
- Hard fail unless `confirm == I_UNDERSTAND_UPDATING_GOLDEN`
- Gate sequence:
  - `pnpm install`
  - `pnpm lint`
  - `pnpm build`
  - `pnpm nexus:validate`
  - `pnpm nexus:json-contract`
  - `pnpm nexus:json-snapshot-verify` (baseline)
  - `NEXUS_GOLDEN_REFRESH=1 node scripts/nexus-json-snapshot-refresh-golden.js`
  - `pnpm nexus:json-snapshot-verify` (post-refresh)
- Open PR via `peter-evans/create-pull-request@v6` with:
  - branch: `chore/golden-refresh-v1.7`
  - commit message: `NEXUS STEP 17 — REFRESH GOLDEN SNAPSHOT (v1.7)`
  - title: `Refresh golden JSON snapshot (v1.7)`
  - body includes provided reason input
  - `add-paths: ops/golden/nexus-json-snapshot.golden.json`

## Strict Checklist
0. `git status --short`
1. Implement scoped files only
2. `pnpm lint`
3. `pnpm build`
4. `pnpm nexus:validate`
5. `pnpm nexus:json-contract`
6. `pnpm nexus:json-snapshot-verify`
7. `node scripts/nexus-json-snapshot-refresh-golden.js`
8. `NEXUS_GOLDEN_REFRESH=1 node scripts/nexus-json-snapshot-refresh-golden.js`
9. `pnpm nexus:json-snapshot-verify`
10. `git status --short src/config/site.config.ts`
11. `git diff --name-only`
12. `date -Iseconds`
13. Append Step 17 to `ops/PUSHLOG.md`
14. `git add scripts/nexus-json-snapshot-refresh-golden.js .github/workflows/nexus-golden-refresh.yml package.json ops/PLAN_STEP_17_APPROVED_GOLDEN_REFRESH_WORKFLOW.md ops/AUDIT_STEP_17_APPROVED_GOLDEN_REFRESH_WORKFLOW.md ops/PUSHLOG.md`
15. `git commit -m "NEXUS STEP 17 — APPROVED GOLDEN REFRESH WORKFLOW (v1.7)"`
16. `git status --short`
17. `git show --name-only --pretty=format: HEAD`

## Commit Message
`NEXUS STEP 17 — APPROVED GOLDEN REFRESH WORKFLOW (v1.7)`
