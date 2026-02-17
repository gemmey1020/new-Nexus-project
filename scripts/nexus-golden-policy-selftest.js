#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");

function pass() {
  process.stdout.write("RESULT: PASS\n");
  process.exit(0);
}

function fail(reason) {
  const message = String(reason).replace(/\s+/g, " ").trim();
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function nonEmptyLines(value) {
  return String(value)
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.trim().length > 0);
}

function runCase(name, options) {
  const env = { ...process.env };

  for (const key of options.removedEnvKeys) {
    delete env[key];
  }

  for (const [key, value] of Object.entries(options.envOverrides)) {
    env[key] = value;
  }

  const result = spawnSync(
    process.execPath,
    ["scripts/nexus-golden-policy-check.js"],
    {
      cwd: process.cwd(),
      env,
      encoding: "utf8",
    },
  );

  if (result.error) {
    fail(`[FAIL] ${name}: spawn error: ${result.error.message}`);
  }

  if (result.signal) {
    fail(`[FAIL] ${name}: terminated by signal ${result.signal}`);
  }

  if (result.status !== options.expectedExit) {
    fail(
      `[FAIL] ${name}: exit code ${String(result.status)} (expected ${String(options.expectedExit)})`,
    );
  }

  const stdout = result.stdout ?? "";
  const stderr = result.stderr ?? "";

  if (stdout !== options.expectedStdout) {
    fail(`[FAIL] ${name}: stdout contract mismatch`);
  }

  if (options.expectedStderrIncludes === null) {
    if (stderr.length > 0) {
      fail(`[FAIL] ${name}: stderr must be empty`);
    }

    return;
  }

  const stderrLines = nonEmptyLines(stderr);
  if (stderrLines.length !== 1) {
    fail(`[FAIL] ${name}: stderr must contain exactly one non-empty line`);
  }

  if (!stderrLines[0].includes(options.expectedStderrIncludes)) {
    fail(`[FAIL] ${name}: stderr mismatch`);
  }
}

function main() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "nexus-step19-"));

  try {
    const validEventPath = path.join(tempDir, "valid-pr-event.json");
    const invalidJsonPath = path.join(tempDir, "invalid-json-event.json");
    const missingFieldsPath = path.join(tempDir, "missing-fields-event.json");

    fs.writeFileSync(
      validEventPath,
      JSON.stringify(
        {
          pull_request: {
            number: 123,
            head: {
              ref: "feature/non-refresh",
            },
          },
          repository: {
            full_name: "owner/repo",
          },
        },
        null,
        0,
      ),
      "utf8",
    );

    fs.writeFileSync(invalidJsonPath, "{\"pull_request\":", "utf8");

    fs.writeFileSync(
      missingFieldsPath,
      JSON.stringify(
        {
          pull_request: {
            head: {
              ref: "feature/non-refresh",
            },
          },
          repository: {
            full_name: "owner/repo",
          },
        },
        null,
        0,
      ),
      "utf8",
    );

    runCase("non-pr context", {
      envOverrides: {},
      removedEnvKeys: [
        "GITHUB_ACTIONS",
        "GITHUB_EVENT_NAME",
        "GITHUB_EVENT_PATH",
        "GITHUB_TOKEN",
      ],
      expectedExit: 0,
      expectedStdout: "RESULT: PASS\n",
      expectedStderrIncludes: null,
    });

    runCase("pr missing token", {
      envOverrides: {
        GITHUB_ACTIONS: "true",
        GITHUB_EVENT_NAME: "pull_request",
        GITHUB_EVENT_PATH: validEventPath,
      },
      removedEnvKeys: ["GITHUB_TOKEN"],
      expectedExit: 1,
      expectedStdout: "",
      expectedStderrIncludes: "[FAIL] missing GITHUB_TOKEN",
    });

    runCase("pr missing event path", {
      envOverrides: {
        GITHUB_ACTIONS: "true",
        GITHUB_EVENT_NAME: "pull_request",
        GITHUB_TOKEN: "dummy",
      },
      removedEnvKeys: ["GITHUB_EVENT_PATH"],
      expectedExit: 1,
      expectedStdout: "",
      expectedStderrIncludes: "[FAIL] missing GITHUB_EVENT_PATH",
    });

    runCase("pr invalid json", {
      envOverrides: {
        GITHUB_ACTIONS: "true",
        GITHUB_EVENT_NAME: "pull_request",
        GITHUB_TOKEN: "dummy",
        GITHUB_EVENT_PATH: invalidJsonPath,
      },
      removedEnvKeys: [],
      expectedExit: 1,
      expectedStdout: "",
      expectedStderrIncludes: "[FAIL] invalid GitHub event payload JSON",
    });

    runCase("pr missing required fields", {
      envOverrides: {
        GITHUB_ACTIONS: "true",
        GITHUB_EVENT_NAME: "pull_request",
        GITHUB_TOKEN: "dummy",
        GITHUB_EVENT_PATH: missingFieldsPath,
      },
      removedEnvKeys: [],
      expectedExit: 1,
      expectedStdout: "",
      expectedStderrIncludes:
        "[FAIL] missing pull_request.number in event payload",
    });
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  pass();
}

main();
