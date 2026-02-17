# NEXUS STEP 16 — GOLDEN SNAPSHOT PIN + VERIFY GATE (v1.6)

## Objective
Pin a golden snapshot JSON file in-repo and add a strict verification gate that fails when fresh generated snapshot drifts from the golden snapshot.

## Locked Scope
Allowed changes only:
- `scripts/nexus-json-snapshot-verify.js`
- `ops/golden/nexus-json-snapshot.golden.json`
- `package.json` (scripts entry only)
- `.github/workflows/nexus-json-contract.yml` (append verify step only)
- `ops/PLAN_STEP_16_GOLDEN_SNAPSHOT_VERIFY_GATE.md`
- `ops/AUDIT_STEP_16_GOLDEN_SNAPSHOT_VERIFY_GATE.md`
- `ops/PUSHLOG.md`

Forbidden:
- Any `src/` edits
- Any dependency/lockfile edits
- Any edits to `scripts/nexus-apply-preset.js`
- Any edits to `scripts/nexus-json-contract.js`
- Any edits to `scripts/nexus-json-snapshot.js`
- Any unrelated refactors

## Requirements
1. Generate golden snapshot with direct node invocation:
   - `node scripts/nexus-json-snapshot.js > ops/golden/nexus-json-snapshot.golden.json`
2. Verify script rules:
   - read golden file
   - generate fresh snapshot by spawning `node scripts/nexus-json-snapshot.js`
   - both golden and fresh must be exactly one non-empty line and parseable JSON
   - compare exact drift via raw JSON line equality (after trimEnd normalization in line extraction)
   - on mismatch: stderr-only reason, stdout empty, exit 1
   - on match: stdout exactly `RESULT: PASS`, exit 0
3. Add package script only:
   - `nexus:json-snapshot-verify`
4. Append workflow verify step after existing snapshot artifact steps:
   - `run: pnpm nexus:json-snapshot-verify`

## Strict Checklist
0. `git status --short`
1. Implement scoped files only
2. `pnpm lint`
3. `pnpm build`
4. `pnpm nexus:validate`
5. `pnpm nexus:json-contract`
6. `pnpm nexus:json-snapshot`
7. `node scripts/nexus-json-snapshot.js > /tmp/nexus-step16-snapshot.json`
8. `node -e "const fs=require('fs');const s=fs.readFileSync('/tmp/nexus-step16-snapshot.json','utf8');const lines=s.split(/\r?\n/).filter(Boolean); if(lines.length!==1) process.exit(2); JSON.parse(lines[0]); console.log('SNAPSHOT_JSON_ONE_LINE_OK');"`
9. `node scripts/nexus-json-snapshot.js > ops/golden/nexus-json-snapshot.golden.json`
10. `pnpm nexus:json-snapshot-verify`
11. `git status --short src/config/site.config.ts`
12. `git diff --name-only`
13. `date -Iseconds`
14. Append Step 16 entry to `ops/PUSHLOG.md`
15. `git add scripts/nexus-json-snapshot-verify.js ops/golden/nexus-json-snapshot.golden.json package.json .github/workflows/nexus-json-contract.yml ops/PLAN_STEP_16_GOLDEN_SNAPSHOT_VERIFY_GATE.md ops/AUDIT_STEP_16_GOLDEN_SNAPSHOT_VERIFY_GATE.md ops/PUSHLOG.md`
16. `git commit -m "NEXUS STEP 16 — GOLDEN SNAPSHOT VERIFY GATE (v1.6)"`
17. `git status --short`
18. `git show --name-only --pretty=format: HEAD`

## Commit Message
`NEXUS STEP 16 — GOLDEN SNAPSHOT VERIFY GATE (v1.6)`
