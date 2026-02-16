#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const allowedPresets = new Set(["saas", "clinic", "agency"]);
const cliArgs = process.argv.slice(2);
const projectRoot = process.cwd();
const targetConfigPath = path.join(projectRoot, "src", "config", "site.config.ts");

let originalConfigText = null;
let restored = false;
let targetWasOverwritten = false;

function parseCliArguments(args) {
  let presetName = null;
  let dryRun = false;

  for (const arg of args) {
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }

    if (arg.startsWith("--")) {
      return { presetName: null, dryRun, isValid: false };
    }

    if (presetName !== null) {
      return { presetName: null, dryRun, isValid: false };
    }

    presetName = arg;
  }

  if (!presetName || !allowedPresets.has(presetName)) {
    return { presetName: null, dryRun, isValid: false };
  }

  return { presetName, dryRun, isValid: true };
}

function restoreOriginalConfig(contextLabel) {
  if (originalConfigText === null || restored || !targetWasOverwritten) {
    return;
  }

  fs.writeFileSync(targetConfigPath, originalConfigText, "utf8");
  restored = true;
  console.log(`[INFO] Restored original config (${contextLabel}).`);
}

function failWithUsage() {
  console.error(
    "Usage: node scripts/nexus-apply-preset.js <presetName> [--dry-run]",
  );
  console.error(
    "   or: node scripts/nexus-apply-preset.js [--dry-run] <presetName>",
  );
  console.error("Allowed presetName values: saas | clinic | agency");
  process.exit(1);
}

function sha256(input) {
  return crypto.createHash("sha256").update(input, "utf8").digest("hex");
}

function lineDiff(originalText, presetText) {
  const originalLines = originalText.split(/\r?\n/);
  const presetLines = presetText.split(/\r?\n/);
  const maxLines = Math.max(originalLines.length, presetLines.length);
  const differingLineNumbers = [];

  for (let index = 0; index < maxLines; index += 1) {
    if (originalLines[index] !== presetLines[index]) {
      differingLineNumbers.push(index + 1);
    }
  }

  return {
    originalLineCount: originalLines.length,
    presetLineCount: presetLines.length,
    changedLinesCount: differingLineNumbers.length,
    differingLineNumbers,
  };
}

const parsedArgs = parseCliArguments(cliArgs);
if (!parsedArgs.isValid) {
  failWithUsage();
}

const { presetName, dryRun } = parsedArgs;
const presetPath = path.join(projectRoot, "presets", presetName, "site.config.ts");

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
    throw new Error(
      `Preset file not found: ${path.relative(projectRoot, presetPath)}`,
    );
  }

  originalConfigText = fs.readFileSync(targetConfigPath, "utf8");
  const presetText = fs.readFileSync(presetPath, "utf8");

  if (dryRun) {
    const summary = lineDiff(originalConfigText, presetText);

    console.log(`[DRY-RUN] preset=${presetName}`);
    console.log(`[DRY-RUN] targetPath=${targetConfigPath}`);
    console.log(`[DRY-RUN] sha256(original)=${sha256(originalConfigText)}`);
    console.log(`[DRY-RUN] sha256(preset)=${sha256(presetText)}`);
    console.log(
      `[DRY-RUN] lineCount(original/preset)=${summary.originalLineCount}/${summary.presetLineCount}`,
    );
    console.log(`[DRY-RUN] changedLinesCount=${summary.changedLinesCount}`);
    console.log(
      `[DRY-RUN] first30DifferingLines=${summary.differingLineNumbers.slice(0, 30).join(",") || "none"}`,
    );

    const validation = spawnSync(process.execPath, ["scripts/nexus-validate.js"], {
      cwd: projectRoot,
      stdio: "inherit",
      env: {
        ...process.env,
        NEXUS_CONFIG_PATH: presetPath,
      },
    });

    if (validation.error) {
      throw validation.error;
    }

    if (validation.signal || validation.status !== 0) {
      console.error(
        `[FAIL] Dry-run preset "${presetName}" failed validation (status=${validation.status ?? "null"}, signal=${validation.signal ?? "none"}).`,
      );
      exitCode = 1;
    } else {
      console.log(`[SUCCESS] Dry-run preset "${presetName}" validated successfully.`);
      exitCode = 0;
    }
  } else {
    fs.writeFileSync(targetConfigPath, presetText, "utf8");
    targetWasOverwritten = true;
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
        `[FAIL] Preset "${presetName}" failed validation (status=${validation.status ?? "null"}, signal=${validation.signal ?? "none"}).`,
      );
      exitCode = 1;
    } else {
      console.log(`[SUCCESS] Preset "${presetName}" validated successfully.`);
      console.log(
        "Next steps: review this preset content and run additional preset checks as needed.",
      );
      restoreOriginalConfig("success path");
    }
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
