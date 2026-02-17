#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const CONFIRM_TOKEN = "I_UNDERSTAND_UPDATING_GOLDEN";
const projectRoot = process.cwd();
const goldenDir = path.join(projectRoot, "ops", "golden");
const goldenPath = path.join(goldenDir, "nexus-json-snapshot.golden.json");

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
    JSON.parse(line);
  } catch {
    fail(`[FAIL] ${label}: invalid JSON`);
  }
}

function runProcess(command, label) {
  const result = spawnSync(process.execPath, command, {
    cwd: projectRoot,
    encoding: "utf8",
  });

  if (result.error) {
    fail(`[FAIL] ${label}: spawn error: ${result.error.message}`);
  }

  if (result.signal) {
    fail(`[FAIL] ${label}: terminated by signal ${result.signal}`);
  }

  return result;
}

function main() {
  const args = process.argv.slice(2);
  const envConfirmed = process.env.NEXUS_GOLDEN_REFRESH === "1";
  const flagConfirmed = args.includes(`--confirm=${CONFIRM_TOKEN}`);

  if (!envConfirmed && !flagConfirmed) {
    fail(
      `[FAIL] confirmation required: set NEXUS_GOLDEN_REFRESH=1 or pass --confirm=${CONFIRM_TOKEN}`,
    );
  }

  fs.mkdirSync(goldenDir, { recursive: true });

  const snapshotResult = runProcess(["scripts/nexus-json-snapshot.js"], "snapshot generation");

  if (snapshotResult.status !== 0) {
    fail(`[FAIL] snapshot generation exited with code ${String(snapshotResult.status)}`);
  }

  const snapshotLine = getSingleNonEmptyLine(snapshotResult.stdout ?? "", "snapshot generation");
  parseJson(snapshotLine, "snapshot generation");

  fs.writeFileSync(goldenPath, `${snapshotLine}\n`, "utf8");

  const verifyResult = runProcess(["scripts/nexus-json-snapshot-verify.js"], "verify gate");

  if (verifyResult.status !== 0) {
    const verifyStderr = (verifyResult.stderr ?? "").trim();
    if (verifyStderr.length > 0) {
      fail(`[FAIL] verify gate failed: ${verifyStderr}`);
    }

    fail(`[FAIL] verify gate exited with code ${String(verifyResult.status)}`);
  }

  process.stdout.write("RESULT: GOLDEN UPDATED\n");
  process.exit(0);
}

main();
