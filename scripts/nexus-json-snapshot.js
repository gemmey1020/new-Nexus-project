#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const { spawnSync } = require("node:child_process");

const commandMatrix = [
  {
    label: "saas",
    command: ["scripts/nexus-apply-preset.js", "saas", "--dry-run", "--json"],
    expectedExit: 0,
  },
  {
    label: "clinic",
    command: ["scripts/nexus-apply-preset.js", "clinic", "--dry-run", "--json"],
    expectedExit: 0,
  },
  {
    label: "agency",
    command: ["scripts/nexus-apply-preset.js", "agency", "--dry-run", "--json"],
    expectedExit: 0,
  },
  {
    label: "missing",
    command: [
      "scripts/nexus-apply-preset.js",
      "__missing__",
      "--dry-run",
      "--json",
    ],
    expectedExit: 1,
  },
];

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function getSingleJsonLine(stdout, label) {
  const nonEmptyLines = stdout
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (nonEmptyLines.length !== 1) {
    fail(
      `[FAIL] ${label}: stdout must contain exactly one non-empty line, got ${nonEmptyLines.length}`,
    );
  }

  return nonEmptyLines[0];
}

function parsePayload(line, label) {
  try {
    return JSON.parse(line);
  } catch {
    fail(`[FAIL] ${label}: stdout line is not valid JSON`);
  }
}

function runCase(runConfig) {
  const result = spawnSync(process.execPath, runConfig.command, {
    cwd: process.cwd(),
    encoding: "utf8",
  });

  if (result.error) {
    fail(`[FAIL] ${runConfig.label}: spawn error: ${result.error.message}`);
  }

  if (result.signal) {
    fail(
      `[FAIL] ${runConfig.label}: process terminated by signal ${result.signal}`,
    );
  }

  if (result.status !== runConfig.expectedExit) {
    fail(
      `[FAIL] ${runConfig.label}: exit code ${result.status} (expected ${runConfig.expectedExit})`,
    );
  }

  const jsonLine = getSingleJsonLine(result.stdout ?? "", runConfig.label);
  const payload = parsePayload(jsonLine, runConfig.label);

  return {
    processExit: result.status,
    payload,
  };
}

function main() {
  const saas = runCase(commandMatrix[0]);
  const clinic = runCase(commandMatrix[1]);
  const agency = runCase(commandMatrix[2]);
  const missingPreset = runCase(commandMatrix[3]);

  const snapshot = {
    snapshotVersion: "v1.5",
    contractVersion: "v1.4",
    presets: {
      saas: {
        processExit: saas.processExit,
        payload: saas.payload,
      },
      clinic: {
        processExit: clinic.processExit,
        payload: clinic.payload,
      },
      agency: {
        processExit: agency.processExit,
        payload: agency.payload,
      },
    },
    missingPreset: {
      processExit: missingPreset.processExit,
      payload: missingPreset.payload,
    },
  };

  process.stdout.write(`${JSON.stringify(snapshot)}\n`);
  process.exit(0);
}

main();
