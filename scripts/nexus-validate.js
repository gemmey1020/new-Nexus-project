#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ts = require("typescript");

const projectRoot = process.cwd();
const configFilePath =
  process.env.NEXUS_CONFIG_PATH ??
  path.join(projectRoot, "src", "config", "site.config.ts");
const componentsDir = path.join(projectRoot, "src", "components");
const srcDir = path.join(projectRoot, "src");
const allowedClientFile = path.normalize(
  path.join("src", "components", "motion", "reveal.tsx"),
);

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function getValueByPath(object, dotPath) {
  return dotPath
    .split(".")
    .reduce(
      (accumulator, key) =>
        accumulator && typeof accumulator === "object"
          ? accumulator[key]
          : undefined,
      object,
    );
}

function collectFilesRecursively(directory) {
  const files = [];
  const entries = fs.readdirSync(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFilesRecursively(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

function loadSiteConfig() {
  const source = fs.readFileSync(configFilePath, "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });

  const moduleObj = { exports: {} };
  const context = vm.createContext({
    module: moduleObj,
    exports: moduleObj.exports,
    require,
    process,
    console,
  });

  vm.runInContext(transpiled.outputText, context, { filename: configFilePath });

  const siteConfig = moduleObj.exports.siteConfig;
  if (!siteConfig || typeof siteConfig !== "object") {
    throw new Error("siteConfig export is missing or invalid.");
  }

  return siteConfig;
}

function formatIssueLine(issue) {
  return `  - ${issue.file}:${issue.line} :: ${issue.content}`;
}

function main() {
  const results = [];
  let hasFailures = false;
  let siteConfig;

  const addPass = (name) => {
    results.push(`[PASS] ${name}`);
  };

  const addFail = (name, reason) => {
    hasFailures = true;
    results.push(`[FAIL] ${name} — ${reason}`);
  };

  try {
    siteConfig = loadSiteConfig();
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    addFail("Config Load", reason);
  }

  if (siteConfig) {
    const requiredBrandFields = [
      "brand.name",
      "brand.tagline",
      "brand.description",
    ];
    const missingBrandFields = requiredBrandFields.filter(
      (field) => !isNonEmptyString(getValueByPath(siteConfig, field)),
    );
    if (missingBrandFields.length === 0) {
      addPass("Brand Required Fields");
    } else {
      addFail(
        "Brand Required Fields",
        `missing/empty: ${missingBrandFields.join(", ")}`,
      );
    }

    const whatsappNumber = getValueByPath(siteConfig, "contact.whatsappNumber");
    if (typeof whatsappNumber === "string" && /^\+\d+$/.test(whatsappNumber)) {
      addPass("WhatsApp Format");
    } else {
      addFail(
        "WhatsApp Format",
        'contact.whatsappNumber must match /^\\+\\d+$/ (example: "+15551234567")',
      );
    }

    const requiredSections = [
      "sections.hero",
      "sections.services",
      "sections.testimonials",
      "sections.trust",
      "sections.cta",
      "sections.pricing.hero",
    ];
    const missingSections = requiredSections.filter(
      (field) => getValueByPath(siteConfig, field) === undefined,
    );
    if (missingSections.length === 0) {
      addPass("Required Sections");
    } else {
      addFail("Required Sections", `missing: ${missingSections.join(", ")}`);
    }

    const transitionsEnabled = getValueByPath(
      siteConfig,
      "motion.transitions.enabled",
    );
    const transitionDurationMs = getValueByPath(
      siteConfig,
      "motion.transitions.durationMs",
    );
    const motionIssues = [];

    if (typeof transitionsEnabled !== "boolean") {
      motionIssues.push("motion.transitions.enabled must be boolean");
    }

    if (
      typeof transitionDurationMs !== "number" ||
      !Number.isFinite(transitionDurationMs) ||
      transitionDurationMs <= 0 ||
      transitionDurationMs > 2000
    ) {
      motionIssues.push(
        "motion.transitions.durationMs must be a number > 0 and <= 2000",
      );
    }

    if (motionIssues.length === 0) {
      addPass("Motion Sanity");
    } else {
      addFail("Motion Sanity", motionIssues.join("; "));
    }
  } else {
    addFail("Brand Required Fields", "cannot validate without config load");
    addFail("WhatsApp Format", "cannot validate without config load");
    addFail("Required Sections", "cannot validate without config load");
    addFail("Motion Sanity", "cannot validate without config load");
  }

  const driftPatterns = [
    { name: "hex color literal", regex: /#[0-9A-Fa-f]{3,8}/g },
    { name: "phone-like pattern", regex: /\+?\d{7,}/g },
    { name: "email pattern", regex: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g },
    { name: "text-slate class", regex: /text-slate-/g },
    { name: "bg-slate class", regex: /bg-slate-/g },
    { name: "border-white class", regex: /border-white/g },
    { name: 'literal "hello@"', regex: /hello@/g },
  ];

  try {
    const files = collectFilesRecursively(componentsDir);
    const issues = [];

    for (const filePath of files) {
      const content = fs.readFileSync(filePath, "utf8");
      const lines = content.split(/\r?\n/);
      const relativePath = path.relative(projectRoot, filePath);

      for (let index = 0; index < lines.length; index += 1) {
        const line = lines[index];
        for (const pattern of driftPatterns) {
          pattern.regex.lastIndex = 0;
          if (pattern.regex.test(line)) {
            issues.push({
              file: relativePath,
              line: index + 1,
              content: line.trim(),
              pattern: pattern.name,
            });
          }
        }
      }
    }

    if (issues.length === 0) {
      addPass("Hardcoded Drift Scan");
    } else {
      addFail("Hardcoded Drift Scan", `${issues.length} match(es) found`);
      for (const issue of issues) {
        results.push(`${formatIssueLine(issue)} [${issue.pattern}]`);
      }
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    addFail("Hardcoded Drift Scan", reason);
  }

  try {
    const files = collectFilesRecursively(srcDir);
    const issues = [];
    const clientDirective = /["']use client["']/;

    for (const filePath of files) {
      const content = fs.readFileSync(filePath, "utf8");
      if (!clientDirective.test(content)) {
        continue;
      }

      const relativePath = path.normalize(path.relative(projectRoot, filePath));
      if (relativePath !== allowedClientFile) {
        issues.push(relativePath);
      }
    }

    if (issues.length === 0) {
      addPass("Client Boundary");
    } else {
      addFail(
        "Client Boundary",
        `unexpected \"use client\" in: ${issues.join(", ")}`,
      );
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    addFail("Client Boundary", reason);
  }

  console.log("NEXUS VALIDATION REPORT");
  console.log("--------------------------------");
  console.log("");
  for (const line of results) {
    console.log(line);
  }
  console.log("");

  if (hasFailures) {
    console.log("RESULT: NOT SAFE FOR RESALE");
    process.exit(1);
  }

  console.log("RESULT: SAFE FOR CLIENT HANDOFF");
  process.exit(0);
}

main();
