# NEXUS STEP 19 — GOLDEN POLICY SELFTEST HARNESS (v1.9)

## Objective
Add an offline deterministic selftest harness for `scripts/nexus-golden-policy-check.js` that validates strict stdout/stderr contracts for pre-network branches only.

## Locked Scope
Allowed changes only:
- `scripts/nexus-golden-policy-selftest.js`
- `package.json` (one scripts entry only)
- `ops/PLAN_STEP_19_GOLDEN_POLICY_SELFTEST_HARNESS.md`
- `ops/AUDIT_STEP_19_GOLDEN_POLICY_SELFTEST_HARNESS.md`
- `ops/PUSHLOG.md`

## Forbidden
- Any edits under `src/`
- Any dependency/lockfile edits
- Any edits to existing governance scripts:
  - `scripts/nexus-golden-policy-check.js`
  - `scripts/nexus-json-snapshot*.js`
  - `scripts/nexus-json-contract.js`
  - `scripts/nexus-json-snapshot-refresh-golden.js`
- Any workflow edits
- Any unrelated refactors

## Test Matrix + Expected Results
1. Non-PR context
- env removes `GITHUB_ACTIONS`, `GITHUB_EVENT_NAME`, `GITHUB_EVENT_PATH`, `GITHUB_TOKEN`
- expected: exit 0, stdout `RESULT: PASS\n`, stderr empty

2. PR missing token
- env sets PR context + valid event file
- `GITHUB_TOKEN` removed
- expected: exit 1, stdout empty, stderr one line containing `[FAIL] missing GITHUB_TOKEN`

3. PR missing event path
- env sets PR context + token
- `GITHUB_EVENT_PATH` removed
- expected: exit 1, stdout empty, stderr one line containing `[FAIL] missing GITHUB_EVENT_PATH`

4. PR invalid JSON payload
- env sets PR context + token + malformed JSON file path
- expected: exit 1, stdout empty, stderr one line containing `[FAIL] invalid GitHub event payload JSON`

5. PR missing required fields
- env sets PR context + token + valid JSON missing `pull_request.number`
- expected: exit 1, stdout empty, stderr one line containing `[FAIL] missing pull_request.number in event payload`

## Harness Output Contract
- All tests pass: stdout exactly `RESULT: PASS\n`, exit 0, stderr empty
- Any test fails: stderr one-line reason only, stdout empty, exit 1
- No verbose stdout logs

## Strict Checklist
0. `git status --short`
1. Implement scoped files only
2. `pnpm lint`
3. `pnpm build`
4. `pnpm nexus:validate`
5. `pnpm nexus:json-contract`
6. `pnpm nexus:json-snapshot-verify`
7. `pnpm nexus:golden-policy-selftest`
8. `git status --short src/config/site.config.ts`
9. `git diff --name-only`
10. `date -Iseconds`
11. Append Step 19 PUSHLOG entry
12. `git add scripts/nexus-golden-policy-selftest.js package.json ops/PLAN_STEP_19_GOLDEN_POLICY_SELFTEST_HARNESS.md ops/AUDIT_STEP_19_GOLDEN_POLICY_SELFTEST_HARNESS.md ops/PUSHLOG.md`
13. `git commit -m "NEXUS STEP 19 — GOLDEN POLICY SELFTEST (v1.9)"`
14. `git status --short`
15. `git show --name-only --pretty=format: HEAD`

## Commit Message
`NEXUS STEP 19 — GOLDEN POLICY SELFTEST (v1.9)`
