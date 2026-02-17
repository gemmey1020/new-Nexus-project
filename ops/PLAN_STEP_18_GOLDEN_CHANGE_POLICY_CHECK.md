# NEXUS STEP 18 — GOLDEN CHANGE POLICY CHECK (v1.8)

## Objective
Add a pull-request golden snapshot governance check that blocks unauthorized edits to `ops/golden/nexus-json-snapshot.golden.json`.

## Locked Scope
Allowed changes only:
- `scripts/nexus-golden-policy-check.js`
- `package.json` (one scripts entry only)
- `.github/workflows/nexus-json-contract.yml` (append one step only)
- `ops/PLAN_STEP_18_GOLDEN_CHANGE_POLICY_CHECK.md`
- `ops/AUDIT_STEP_18_GOLDEN_CHANGE_POLICY_CHECK.md`
- `ops/PUSHLOG.md`

## Forbidden
- Any changes under `src/`
- Any dependency/lockfile changes
- Any edits to:
  - `scripts/nexus-apply-preset.js`
  - `scripts/nexus-json-contract.js`
  - `scripts/nexus-json-snapshot.js`
  - `scripts/nexus-json-snapshot-verify.js`
  - `scripts/nexus-json-snapshot-refresh-golden.js`
  - `.github/workflows/nexus-golden-refresh.yml`
- Any unrelated edits/refactors

## Policy Rules
1. Local/non-PR context: pass immediately with stdout `RESULT: PASS` and exit 0.
2. PR context requires:
   - valid event payload from `GITHUB_EVENT_PATH`
   - `pull_request.number`
   - `pull_request.head.ref`
   - repo full name from payload or `GITHUB_REPOSITORY`
   - `GITHUB_TOKEN` set
3. Fetch PR file list from GitHub API with pagination (`per_page=100`, increment `page` until page size < 100).
4. Evaluate policy:
   - If golden file not changed: pass.
   - If golden file changed:
     - head ref must start with `chore/golden-refresh-`
     - changed files must be exactly one file: `ops/golden/nexus-json-snapshot.golden.json`
     - otherwise fail.
5. Output contract:
   - PASS: stdout only `RESULT: PASS\n`, exit 0
   - FAIL: stderr single-line reason only, stdout empty, exit 1

## Strict Checklist
0. `git status --short`
1. Implement scoped files only
2. `pnpm lint`
3. `pnpm build`
4. `pnpm nexus:validate`
5. `pnpm nexus:json-contract`
6. `pnpm nexus:json-snapshot-verify`
7. `node scripts/nexus-golden-policy-check.js`
8. `git status --short src/config/site.config.ts`
9. `git diff --name-only`
10. `date -Iseconds`
11. Append Step 18 entry to `ops/PUSHLOG.md`
12. `git add scripts/nexus-golden-policy-check.js package.json .github/workflows/nexus-json-contract.yml ops/PLAN_STEP_18_GOLDEN_CHANGE_POLICY_CHECK.md ops/AUDIT_STEP_18_GOLDEN_CHANGE_POLICY_CHECK.md ops/PUSHLOG.md`
13. `git commit -m "NEXUS STEP 18 — GOLDEN POLICY CHECK (v1.8)"`
14. `git status --short`
15. `git show --name-only --pretty=format: HEAD`

## Commit Message
`NEXUS STEP 18 — GOLDEN POLICY CHECK (v1.8)`
