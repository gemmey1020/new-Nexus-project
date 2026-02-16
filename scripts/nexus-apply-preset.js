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

function toRepoRelative(filePath) {
  return path.relative(projectRoot, filePath).split(path.sep).join("/");
}

function parseCliArguments(args) {
  let presetName = null;
  let dryRun = false;
  let json = false;
  let invalidFlag = null;
  let tooManyPositionals = false;

  for (const arg of args) {
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }

    if (arg === "--json") {
      json = true;
      continue;
    }

    if (arg.startsWith("--")) {
      invalidFlag = arg;
      continue;
    }

    if (presetName !== null) {
      tooManyPositionals = true;
      continue;
    }

    presetName = arg;
  }

  return {
    presetName,
    dryRun,
    json,
    invalidFlag,
    tooManyPositionals,
  };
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
    "Usage: node scripts/nexus-apply-preset.js <presetName> [--dry-run] [--json]",
  );
  console.error(
    "   or: node scripts/nexus-apply-preset.js [--dry-run] [--json] <presetName>",
  );
  console.error("Allowed presetName values: saas | clinic | agency");
  console.error("Note: --json is only valid when used with --dry-run");
  process.exit(1);
}

function sha256(input) {
  return crypto.createHash("sha256").update(input, "utf8").digest("hex");
}

function lineDiff(originalText, presetText) {
  const originalLines = originalText.split("\n");
  const presetLines = presetText.split("\n");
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

function buildJsonPayload({
  presetName,
  presetPath,
  originalText,
  presetText,
  validationExitCode,
  validationOk,
  errorMessage,
}) {
  const summary = lineDiff(originalText, presetText);

  const payload = {
    mode: "dry-run",
    preset: presetName,
    presetPath: toRepoRelative(presetPath),
    targetPath: toRepoRelative(targetConfigPath),
    sha256: {
      original: sha256(originalText),
      preset: sha256(presetText),
    },
    lines: {
      original: summary.originalLineCount,
      preset: summary.presetLineCount,
    },
    diff: {
      changedLinesCount: summary.changedLinesCount,
      firstDifferingLines: summary.differingLineNumbers.slice(0, 30),
    },
    validate: {
      exitCode: validationExitCode,
      ok: validationOk,
    },
  };

  if (errorMessage) {
    payload.error = errorMessage;
  }

  return payload;
}

function writeJsonLine(payload, overwriteIfPossible = false) {
  const jsonLine = `${JSON.stringify(payload)}\n`;

  if (overwriteIfPossible) {
    try {
      fs.ftruncateSync(1, 0);
      fs.writeSync(1, jsonLine, 0, "utf8");
      return;
    } catch {
      // If stdout is a pipe/tty and cannot be truncated, fall back safely.
    }
  }

  process.stdout.write(jsonLine);
}

const parsedArgs = parseCliArguments(cliArgs);
const { presetName, dryRun, json, invalidFlag, tooManyPositionals } = parsedArgs;

if (json && !dryRun) {
  failWithUsage();
}

if (invalidFlag || tooManyPositionals) {
  failWithUsage();
}

const isPresetValid = Boolean(presetName) && allowedPresets.has(presetName);
const presetPath = presetName
  ? path.join(projectRoot, "presets", presetName, "site.config.ts")
  : null;

if (!isPresetValid) {
  if (dryRun && json) {
    let originalText = "";
    try {
      originalText = fs.readFileSync(targetConfigPath, "utf8");
    } catch {
      originalText = "";
    }

    const payload = buildJsonPayload({
      presetName: presetName ?? "invalid",
      presetPath:
        presetPath ?? path.join(projectRoot, "presets", "invalid", "site.config.ts"),
      originalText,
      presetText: "",
      validationExitCode: 1,
      validationOk: false,
      errorMessage: "Preset not found",
    });
    writeJsonLine(payload, true);
    process.exit(1);
  }

  failWithUsage();
}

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
  originalConfigText = fs.readFileSync(targetConfigPath, "utf8");

  if (!fs.existsSync(presetPath)) {
    if (dryRun && json) {
      const payload = buildJsonPayload({
        presetName,
        presetPath,
        originalText: originalConfigText,
        presetText: "",
        validationExitCode: 1,
        validationOk: false,
        errorMessage: "Preset not found",
      });
      writeJsonLine(payload, true);
      process.exit(1);
    }

    throw new Error(`Preset file not found: ${toRepoRelative(presetPath)}`);
  }

  const presetText = fs.readFileSync(presetPath, "utf8");

  if (dryRun && json) {
    let validationExitCode = 1;
    let validationOk = false;
    let errorMessage;

    const validation = spawnSync(process.execPath, ["scripts/nexus-validate.js"], {
      cwd: projectRoot,
      stdio: "pipe",
      env: {
        ...process.env,
        NEXUS_CONFIG_PATH: presetPath,
      },
    });

    if (validation.error) {
      errorMessage = "Validator spawn error";
    } else if (validation.signal) {
      errorMessage = `Validator terminated by signal ${validation.signal}`;
    } else {
      validationExitCode = typeof validation.status === "number" ? validation.status : 1;
      validationOk = validationExitCode === 0;
      if (!validationOk) {
        errorMessage = "Validation failed";
      }
    }

    const payload = buildJsonPayload({
      presetName,
      presetPath,
      originalText: originalConfigText,
      presetText,
      validationExitCode,
      validationOk,
      errorMessage,
    });

    writeJsonLine(payload, true);
    process.exit(validationOk ? 0 : 1);
  }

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
