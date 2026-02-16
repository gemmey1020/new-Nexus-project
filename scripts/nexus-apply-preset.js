#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const allowedPresets = new Set(["saas", "clinic", "agency"]);
const presetName = process.argv[2];
const projectRoot = process.cwd();
const targetConfigPath = path.join(projectRoot, "src", "config", "site.config.ts");

let originalConfigText = null;
let restored = false;

function restoreOriginalConfig(contextLabel) {
  if (originalConfigText === null || restored) {
    return;
  }

  fs.writeFileSync(targetConfigPath, originalConfigText, "utf8");
  restored = true;
  console.log(`[INFO] Restored original config (${contextLabel}).`);
}

function failWithUsage() {
  console.error("Usage: node scripts/nexus-apply-preset.js <presetName>");
  console.error("Allowed presetName values: saas | clinic | agency");
  process.exit(1);
}

if (!presetName || !allowedPresets.has(presetName)) {
  failWithUsage();
}

const presetPath = path.join(
  projectRoot,
  "presets",
  presetName,
  "site.config.ts",
);

let exitCode = 0;

const onSignal = (signal) => {
  try {
    restoreOriginalConfig(`signal ${signal}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[ERROR] Failed to restore config during ${signal}: ${message}`);
  }

  process.exit(1);
};

process.on("SIGINT", onSignal);
process.on("SIGTERM", onSignal);

try {
  if (!fs.existsSync(presetPath)) {
    throw new Error(`Preset file not found: ${path.relative(projectRoot, presetPath)}`);
  }

  originalConfigText = fs.readFileSync(targetConfigPath, "utf8");
  const presetText = fs.readFileSync(presetPath, "utf8");

  fs.writeFileSync(targetConfigPath, presetText, "utf8");
  console.log(`[INFO] Applied preset: ${presetName}`);

  const validation = spawnSync(process.execPath, ["scripts/nexus-validate.js"], {
    cwd: projectRoot,
    stdio: "inherit",
  });

  if (validation.error) {
    throw validation.error;
  }

  if (validation.signal || validation.status !== 0) {
    restoreOriginalConfig("validation failed");
    console.error(
      `[FAIL] Preset \"${presetName}\" failed validation (status=${validation.status ?? "null"}, signal=${validation.signal ?? "none"}).`,
    );
    exitCode = 1;
  } else {
    console.log(`[SUCCESS] Preset \"${presetName}\" validated successfully.`);
    console.log("Next steps: review this preset content and run additional preset checks as needed.");
    restoreOriginalConfig("success path");
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[ERROR] ${message}`);
  exitCode = 1;
} finally {
  try {
    restoreOriginalConfig("finalize");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[ERROR] Failed to restore original config in finalize: ${message}`);
    exitCode = 1;
  }

  process.removeListener("SIGINT", onSignal);
  process.removeListener("SIGTERM", onSignal);
}

process.exit(exitCode);
