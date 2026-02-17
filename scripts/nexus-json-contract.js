#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const { spawnSync } = require("node:child_process");

const APPLY_SCRIPT = "scripts/nexus-apply-preset.js";

function runApply(args) {
  const result = spawnSync(process.execPath, [APPLY_SCRIPT, ...args], {
    cwd: process.cwd(),
    encoding: "utf8",
  });

  if (result.error) {
    throw new Error(`spawn error: ${result.error.message}`);
  }

  return result;
}

function getSingleJsonLine(stdout) {
  const nonEmptyLines = stdout
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0);

  if (nonEmptyLines.length !== 1) {
    throw new Error(`stdout must contain exactly one non-empty JSON line, got ${nonEmptyLines.length}`);
  }

  return nonEmptyLines[0];
}

function parseJsonPayload(stdout) {
  const line = getSingleJsonLine(stdout);
  try {
    return JSON.parse(line);
  } catch {
    throw new Error("stdout line is not valid JSON");
  }
}

function assertExactKeyOrder(objectValue, expectedKeys, context) {
  const keys = Object.keys(objectValue);

  if (keys.length !== expectedKeys.length) {
    throw new Error(`${context} keys length mismatch: expected ${expectedKeys.length}, got ${keys.length}`);
  }

  for (let index = 0; index < expectedKeys.length; index += 1) {
    if (keys[index] !== expectedKeys[index]) {
      throw new Error(`${context} key order mismatch at index ${index}: expected "${expectedKeys[index]}", got "${keys[index]}"`);
    }
  }
}

function isInteger(value) {
  return Number.isInteger(value);
}

function isLowerHex64(value) {
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
}

function validateSuccessPayload(payload, preset, exitCode) {
  assertExactKeyOrder(
    payload,
    [
      "mode",
      "preset",
      "presetPath",
      "targetPath",
      "sha256",
      "lines",
      "diff",
      "validate",
    ],
    "payload",
  );

  if (payload.mode !== "dry-run") {
    throw new Error(`mode must be "dry-run", got "${String(payload.mode)}"`);
  }

  if (payload.preset !== preset) {
    throw new Error(`preset mismatch: expected "${preset}", got "${String(payload.preset)}"`);
  }

  if (payload.presetPath !== `presets/${preset}/site.config.ts`) {
    throw new Error(`presetPath mismatch: got "${String(payload.presetPath)}"`);
  }

  if (payload.targetPath !== "src/config/site.config.ts") {
    throw new Error(`targetPath mismatch: got "${String(payload.targetPath)}"`);
  }

  assertExactKeyOrder(payload.sha256, ["original", "preset"], "sha256");
  if (!isLowerHex64(payload.sha256.original) || !isLowerHex64(payload.sha256.preset)) {
    throw new Error("sha256 hashes must be lowercase 64-char hex strings");
  }

  assertExactKeyOrder(payload.lines, ["original", "preset"], "lines");
  if (!isInteger(payload.lines.original) || payload.lines.original <= 0) {
    throw new Error("lines.original must be an integer > 0");
  }
  if (!isInteger(payload.lines.preset) || payload.lines.preset <= 0) {
    throw new Error("lines.preset must be an integer > 0");
  }

  assertExactKeyOrder(payload.diff, ["changedLinesCount", "firstDifferingLines"], "diff");
  if (!isInteger(payload.diff.changedLinesCount) || payload.diff.changedLinesCount < 0) {
    throw new Error("diff.changedLinesCount must be an integer >= 0");
  }
  if (!Array.isArray(payload.diff.firstDifferingLines)) {
    throw new Error("diff.firstDifferingLines must be an array");
  }
  for (const lineNumber of payload.diff.firstDifferingLines) {
    if (!isInteger(lineNumber)) {
      throw new Error("diff.firstDifferingLines must contain only integers");
    }
  }

  assertExactKeyOrder(payload.validate, ["exitCode", "ok"], "validate");
  if (!isInteger(payload.validate.exitCode)) {
    throw new Error("validate.exitCode must be an integer");
  }
  if (typeof payload.validate.ok !== "boolean") {
    throw new Error("validate.ok must be a boolean");
  }

  if (exitCode !== 0 || payload.validate.exitCode !== 0 || payload.validate.ok !== true) {
    throw new Error(
      `success contract failed: processExit=${exitCode}, validate.exitCode=${payload.validate.exitCode}, validate.ok=${payload.validate.ok}`,
    );
  }

  if (Object.prototype.hasOwnProperty.call(payload, "error")) {
    throw new Error("error field must not exist in success payload");
  }
}

function validateMissingPresetPayload(payload, exitCode) {
  assertExactKeyOrder(
    payload,
    [
      "mode",
      "preset",
      "presetPath",
      "targetPath",
      "sha256",
      "lines",
      "diff",
      "validate",
      "error",
    ],
    "missing-preset payload",
  );

  if (exitCode !== 1) {
    throw new Error(`missing preset process exit code must be 1, got ${exitCode}`);
  }

  if (typeof payload.error !== "string" || payload.error.trim().length === 0) {
    throw new Error("missing preset payload must include non-empty error string");
  }

  if (!payload.validate || payload.validate.ok !== false || payload.validate.exitCode !== 1) {
    throw new Error("missing preset payload must report validate.ok=false and validate.exitCode=1");
  }
}

function testSuccessPreset(preset) {
  const result = runApply([preset, "--dry-run", "--json"]);
  const payload = parseJsonPayload(result.stdout);
  validateSuccessPayload(payload, preset, result.status);
}

function testMissingPreset() {
  const result = runApply(["__missing__", "--dry-run", "--json"]);
  const payload = parseJsonPayload(result.stdout);
  validateMissingPresetPayload(payload, result.status);
}

function main() {
  console.log("NEXUS JSON CONTRACT REPORT");
  console.log("--------------------------------");

  let hasFailures = false;

  const tests = [
    { label: "preset: saas", run: () => testSuccessPreset("saas") },
    { label: "preset: clinic", run: () => testSuccessPreset("clinic") },
    { label: "preset: agency", run: () => testSuccessPreset("agency") },
    { label: "missing preset emits error", run: testMissingPreset },
  ];

  for (const test of tests) {
    try {
      test.run();
      console.log(`[PASS] ${test.label}`);
    } catch (error) {
      hasFailures = true;
      const message = error instanceof Error ? error.message : String(error);
      console.log(`[FAIL] ${test.label} — ${message}`);
    }
  }

  if (hasFailures) {
    console.log("RESULT: FAIL");
    process.exit(1);
  }

  console.log("RESULT: PASS");
  process.exit(0);
}

main();
