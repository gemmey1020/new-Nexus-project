# NEXUS STEP 15 — CI JSON SNAPSHOT ARTIFACT (v1.5)

## Objective
Add a deterministic JSON snapshot generator for preset dry-run payloads and publish it as a CI artifact for audit/release evidence.

## Locked Scope
Allowed changes only:
- `scripts/nexus-json-snapshot.js`
- `package.json` (scripts entry only)
- `.github/workflows/nexus-json-contract.yml` (append steps only)
- `ops/PLAN_STEP_15_CI_JSON_SNAPSHOT_ARTIFACT.md`
- `ops/AUDIT_STEP_15_CI_JSON_SNAPSHOT_ARTIFACT.md`
- `ops/PUSHLOG.md`

Forbidden:
- Any `src/` edits
- Any dependency/lockfile edits
- Any edits to `scripts/nexus-apply-preset.js`
- Any edits to `scripts/nexus-json-contract.js`
- Any unrelated refactors

## Requirements
1. Snapshot runner executes direct node calls to `scripts/nexus-apply-preset.js` for:
   - `saas`, `clinic`, `agency` with `--dry-run --json`
   - `__missing__` with `--dry-run --json`
2. Per-run checks:
   - no spawn error
   - exactly one non-empty stdout line
   - JSON.parse success
   - exit code 0 for success presets, 1 for missing preset
3. Success output:
   - exactly one JSON line on stdout
   - no human logs on stdout
4. Snapshot JSON key order:
   - `snapshotVersion`, `contractVersion`, `presets`, `missingPreset`
   - `presets` keys: `saas`, `clinic`, `agency`
   - each value keys: `processExit`, `payload`
   - `missingPreset` keys: `processExit`, `payload`
5. Workflow appends after JSON contract gate:
   - generate snapshot: `node scripts/nexus-json-snapshot.js > nexus-json-snapshot.json`
   - upload artifact `nexus-json-snapshot` via `actions/upload-artifact@v4`

## Strict Checklist
0. `git status --short`
1. Implement scoped files only
2. `pnpm lint`
3. `pnpm build`
4. `pnpm nexus:validate`
5. `pnpm nexus:json-contract`
6. `node scripts/nexus-json-snapshot.js > /tmp/nexus-step15-snapshot.json`
7. `node -e "const fs=require('fs');const s=fs.readFileSync('/tmp/nexus-step15-snapshot.json','utf8');const lines=s.split(/\r?\n/).filter(Boolean); if(lines.length!==1) process.exit(2); JSON.parse(lines[0]); console.log('SNAPSHOT_JSON_ONE_LINE_OK');"`
8. `git status --short src/config/site.config.ts`
9. `git diff --name-only`
10. `date -Iseconds`
11. Append Step 15 entry to `ops/PUSHLOG.md`
12. `git add scripts/nexus-json-snapshot.js package.json .github/workflows/nexus-json-contract.yml ops/PLAN_STEP_15_CI_JSON_SNAPSHOT_ARTIFACT.md ops/AUDIT_STEP_15_CI_JSON_SNAPSHOT_ARTIFACT.md ops/PUSHLOG.md`
13. `git commit -m "NEXUS STEP 15 — CI JSON SNAPSHOT ARTIFACT (v1.5)"`
14. `git status --short`
15. `git show --name-only --pretty=format: HEAD`

## Commit Message
`NEXUS STEP 15 — CI JSON SNAPSHOT ARTIFACT (v1.5)`
