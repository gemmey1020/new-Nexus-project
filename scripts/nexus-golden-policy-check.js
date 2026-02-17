#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const https = require("node:https");
const fs = require("node:fs");
const path = require("node:path");

const GOLDEN_PATH = "ops/golden/nexus-json-snapshot.golden.json";

function pass() {
  process.stdout.write("RESULT: PASS\n");
  process.exit(0);
}

function fail(reason) {
  const message = String(reason).replace(/\s+/g, " ").trim();
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function isPullRequestContext() {
  return (
    process.env.GITHUB_ACTIONS === "true" &&
    process.env.GITHUB_EVENT_NAME === "pull_request"
  );
}

function readEventPayload() {
  const eventPath = process.env.GITHUB_EVENT_PATH;

  if (!eventPath) {
    fail("[FAIL] missing GITHUB_EVENT_PATH");
  }

  let raw;
  try {
    raw = fs.readFileSync(path.resolve(eventPath), "utf8");
  } catch (error) {
    fail(`[FAIL] unable to read GITHUB_EVENT_PATH: ${error.message}`);
  }

  try {
    return JSON.parse(raw);
  } catch {
    fail("[FAIL] invalid GitHub event payload JSON");
  }
}

function extractPullRequestContext(payload) {
  const prNumber = payload?.pull_request?.number;
  const headRef = payload?.pull_request?.head?.ref;
  const fullName = payload?.repository?.full_name ?? process.env.GITHUB_REPOSITORY;

  if (!Number.isInteger(prNumber) || prNumber <= 0) {
    fail("[FAIL] missing pull_request.number in event payload");
  }

  if (typeof headRef !== "string" || headRef.length === 0) {
    fail("[FAIL] missing pull_request.head.ref in event payload");
  }

  if (typeof fullName !== "string" || fullName.length === 0) {
    fail("[FAIL] missing repository.full_name and GITHUB_REPOSITORY");
  }

  return { prNumber, headRef, fullName };
}

function fetchPullRequestFilesPage(fullName, prNumber, page, token) {
  return new Promise((resolve, reject) => {
    const url = new URL(
      `https://api.github.com/repos/${fullName}/pulls/${prNumber}/files?per_page=100&page=${page}`,
    );

    const request = https.request(
      url,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "nexus-golden-policy-check",
        },
      },
      (response) => {
        let body = "";

        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          body += chunk;
        });

        response.on("end", () => {
          if (!response.statusCode || response.statusCode < 200 || response.statusCode >= 300) {
            reject(new Error(`GitHub API request failed with status ${String(response.statusCode ?? "unknown")}`));
            return;
          }

          let payload;
          try {
            payload = JSON.parse(body);
          } catch {
            reject(new Error("GitHub API returned invalid JSON"));
            return;
          }

          if (!Array.isArray(payload)) {
            reject(new Error("GitHub API files response is not an array"));
            return;
          }

          resolve(payload);
        });
      },
    );

    request.on("error", (error) => {
      reject(error);
    });

    request.end();
  });
}

async function listPullRequestFilenames(fullName, prNumber, token) {
  const filenames = [];

  for (let page = 1; ; page += 1) {
    const pageFiles = await fetchPullRequestFilesPage(fullName, prNumber, page, token);

    for (const file of pageFiles) {
      if (!file || typeof file.filename !== "string" || file.filename.length === 0) {
        throw new Error("GitHub API files item missing filename");
      }

      filenames.push(file.filename);
    }

    if (pageFiles.length < 100) {
      break;
    }
  }

  return filenames;
}

async function main() {
  if (!isPullRequestContext()) {
    pass();
    return;
  }

  const token = process.env.GITHUB_TOKEN;
  if (typeof token !== "string" || token.length === 0) {
    fail("[FAIL] missing GITHUB_TOKEN");
  }

  const eventPayload = readEventPayload();
  const { prNumber, headRef, fullName } = extractPullRequestContext(eventPayload);
  const changedFiles = await listPullRequestFilenames(fullName, prNumber, token);

  if (!changedFiles.includes(GOLDEN_PATH)) {
    pass();
    return;
  }

  if (!headRef.startsWith("chore/golden-refresh-")) {
    fail("[FAIL] golden snapshot changes require head ref prefix chore/golden-refresh-");
  }

  const uniqueChangedFiles = [...new Set(changedFiles)];
  if (uniqueChangedFiles.length !== 1 || uniqueChangedFiles[0] !== GOLDEN_PATH) {
    fail(`[FAIL] golden snapshot PRs must change only ${GOLDEN_PATH}`);
  }

  pass();
}

main().catch((error) => {
  fail(`[FAIL] ${error.message}`);
});
