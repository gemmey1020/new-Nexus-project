#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const projectRoot = process.cwd();
const goldenPath = path.join(
  projectRoot,
  "ops",
  "golden",
  "nexus-json-snapshot.golden.json",
);

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function getSingleNonEmptyLine(content, label) {
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.trim().length > 0);

  if (lines.length !== 1) {
    fail(`[FAIL] ${label}: expected exactly one non-empty line, got ${lines.length}`);
  }

  return lines[0];
}

function parseJson(line, label) {
  try {
    return JSON.parse(line);
  } catch {
    fail(`[FAIL] ${label}: invalid JSON`);
  }
}

function mismatchReason(goldenObj, freshObj) {
  if (goldenObj.snapshotVersion !== freshObj.snapshotVersion) {
    return `[FAIL] snapshot mismatch: snapshotVersion ${String(goldenObj.snapshotVersion)} != ${String(freshObj.snapshotVersion)}`;
  }

  if (goldenObj.contractVersion !== freshObj.contractVersion) {
    return `[FAIL] snapshot mismatch: contractVersion ${String(goldenObj.contractVersion)} != ${String(freshObj.contractVersion)}`;
  }

  const sections = ["presets", "missingPreset"];
  for (const section of sections) {
    if (JSON.stringify(goldenObj[section]) !== JSON.stringify(freshObj[section])) {
      return `[FAIL] snapshot mismatch: top-level section differs (${section})`;
    }
  }

  return "[FAIL] snapshot mismatch: content differs";
}

function main() {
  if (!fs.existsSync(goldenPath)) {
    fail(`[FAIL] golden snapshot not found: ${path.relative(projectRoot, goldenPath)}`);
  }

  const goldenContent = fs.readFileSync(goldenPath, "utf8");
  const goldenLine = getSingleNonEmptyLine(goldenContent, "golden snapshot");
  const goldenObject = parseJson(goldenLine, "golden snapshot");

  const freshResult = spawnSync(process.execPath, ["scripts/nexus-json-snapshot.js"], {
    cwd: projectRoot,
    encoding: "utf8",
  });

  if (freshResult.error) {
    fail(`[FAIL] fresh snapshot spawn error: ${freshResult.error.message}`);
  }

  if (freshResult.signal) {
    fail(`[FAIL] fresh snapshot terminated by signal ${freshResult.signal}`);
  }

  if (freshResult.status !== 0) {
    fail(`[FAIL] fresh snapshot exited with code ${String(freshResult.status)}`);
  }

  const freshLine = getSingleNonEmptyLine(freshResult.stdout ?? "", "fresh snapshot");
  const freshObject = parseJson(freshLine, "fresh snapshot");

  if (goldenLine !== freshLine) {
    fail(mismatchReason(goldenObject, freshObject));
  }

  process.stdout.write("RESULT: PASS\n");
  process.exit(0);
}

main();
